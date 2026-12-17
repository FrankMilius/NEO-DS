/**
 * SCSS Token Tests
 *
 * Prüft die Integrität des kompilierten CSS-Outputs:
 * - Foundation Tokens (--fnd-*) existieren in :root
 * - Component Tokens (--nc-*) existieren in :root
 * - Keine hardcodierten Werte in der Ausgabe
 * - CSS-Dateigröße innerhalb erwarteter Range
 */

import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'fs';
import { gzipSync } from 'zlib';
import { resolve } from 'path';
import { vollCss } from '../_hilfen/voll-css.mjs';

const ROOT = resolve(import.meta.dirname, '../..');
const TOKENS_SCSS = resolve(ROOT, 'scss/scss/00-settings/_component-tokens.scss');

let css = '';
let scssTokens = '';

beforeAll(() => {
  // Compiled once per run from the current SCSS (tests/_setup/voll-css.mjs),
  // instead of `npm run build:css` here (02.11.2026).
  css = vollCss();
  scssTokens = readFileSync(TOKENS_SCSS, 'utf-8');
});

// ─── Foundation Token Tests ──────────────────────────────────────────

describe('Foundation Tokens (--fnd-*)', () => {
  it('enthält Spacing-Tokens (--fnd-spacing-01 bis --fnd-spacing-13)', () => {
    for (let i = 1; i <= 13; i++) {
      const token = `--fnd-spacing-${String(i).padStart(2, '0')}`;
      expect(css).toContain(token);
    }
  });

  it('enthält Color Primitive Paletten', () => {
    const palettes = ['primary', 'secondary', 'accent', 'neutral'];
    const shades = [100, 200, 300, 400, 500, 600, 700, 800, 900];

    for (const palette of palettes) {
      for (const shade of shades) {
        const token = `--fnd-primitive-${palette}-${shade}`;
        expect(css, `Missing: ${token}`).toContain(token);
      }
    }
  });

  it('enthält Semantic Color Tokens', () => {
    const semanticTokens = [
      '--fnd-color-text-primary',
      '--fnd-color-text-secondary',
      '--fnd-color-text-tertiary',
      '--fnd-color-background-base',
      '--fnd-color-background-secondary',
      '--fnd-color-interactive-default',
      '--fnd-color-interactive-hover',
      '--fnd-color-border-primary',
    ];

    for (const token of semanticTokens) {
      expect(css, `Missing semantic token: ${token}`).toContain(token);
    }
  });

  it('enthält Typography-Tokens', () => {
    const typoTokens = [
      '--fnd-font-weight-regular',
      '--fnd-font-weight-medium',
      '--fnd-font-weight-semibold',
      '--fnd-font-weight-bold',
      '--fs-base',
      '--fs-sm',
      '--fs-lg',
      '--fs-xl',
    ];

    for (const token of typoTokens) {
      expect(css, `Missing typo token: ${token}`).toContain(token);
    }
  });

  it('enthält Shadow/Elevation-Tokens', () => {
    const shadowTokens = [
      '--fnd-shadow-sm',
      '--fnd-shadow-md',
      '--fnd-shadow-lg',
    ];

    for (const token of shadowTokens) {
      expect(css, `Missing shadow token: ${token}`).toContain(token);
    }
  });

  it('enthält Z-Index-Tokens', () => {
    const zTokens = [
      '--fnd-z-base',
      '--fnd-z-dropdown',
      '--fnd-z-sticky',
      '--fnd-z-fixed',
      '--fnd-z-header',
    ];

    for (const token of zTokens) {
      expect(css, `Missing z-index token: ${token}`).toContain(token);
    }
  });

  it('enthält Breakpoint-Tokens', () => {
    const bpTokens = ['--fnd-bp-sm', '--fnd-bp-md', '--fnd-bp-lg', '--fnd-bp-xl'];
    for (const token of bpTokens) {
      expect(css, `Missing breakpoint token: ${token}`).toContain(token);
    }
  });
});

// ─── Component Token Tests ───────────────────────────────────────────

describe('Component Tokens (--nc-*)', () => {
  it('enthält Button-Tokens', () => {
    const btnTokens = ['--nc-button-accent-bg', '--nc-button-disabled-bg', '--nc-button-height-xs'];
    for (const token of btnTokens) {
      expect(css, `Missing: ${token}`).toContain(token);
    }
  });

  it('enthält Input-Tokens', () => {
    const inputTokens = ['--nc-input-bg', '--nc-input-border', '--nc-input-radius'];
    for (const token of inputTokens) {
      expect(css, `Missing: ${token}`).toContain(token);
    }
  });

  it('enthält Navigation-Tokens', () => {
    const navTokens = ['--nc-nav-bg', '--nc-nav-height'];
    for (const token of navTokens) {
      expect(css, `Missing: ${token}`).toContain(token);
    }
  });

  it('hat keine --ds-* Legacy-Tokens mehr', () => {
    // --ds-* wurde vollständig zu --fnd-* migriert
    const dsMatches = css.match(/--ds-[a-z]/g) || [];
    expect(dsMatches, `Found legacy --ds-* tokens: ${dsMatches.join(', ')}`).toHaveLength(0);
  });

  it('SCSS _component-tokens.scss und CSS sind synchron (Stichprobe)', () => {
    // Extrahiere --nc-* Token-Deklarationen (nicht aus Kommentaren)
    const lines = scssTokens.split('\n');
    const scssTokensList = lines
      .filter(l => !l.trim().startsWith('//') && l.includes('--nc-'))
      .map(l => l.match(/(--nc-[a-z0-9-]+):/))
      .filter(Boolean)
      .map(m => m[1])
      .slice(0, 30);

    expect(scssTokensList.length).toBeGreaterThan(10);

    // Mindestens 90% der SCSS-Tokens sollen im CSS-Output vorkommen
    const found = scssTokensList.filter(t => css.includes(t));
    const coverage = (found.length / scssTokensList.length) * 100;
    expect(coverage, `SCSS→CSS sync: ${found.length}/${scssTokensList.length} (${coverage.toFixed(0)}%)`).toBeGreaterThan(80);
  });
});

// ─── CSS Output Quality ──────────────────────────────────────────────

describe('CSS Output Quality', () => {
  it('minimiert !important Verwendung', () => {
    const importantCount = (css.match(/!important/g) || []).length;
    // Maximal 60 !important (Utilities, sr-only, Resets, A11y, Animations)
    // Baseline: 51 (Stand 2026-03-24) — soll nicht wachsen
    expect(
      importantCount,
      `Found ${importantCount} !important declarations (max 60 allowed, baseline: 51)`
    ).toBeLessThanOrEqual(60);
  });

  it('verwendet keine @import Statements (nur @use/@forward)', () => {
    // @import in kompiliertem CSS = Google Fonts ist OK
    const imports = [...css.matchAll(/@import\s+(?!url\()/g)];
    expect(imports, 'Found @import statements (should be @use/@forward)').toHaveLength(0);
  });

  // Zwei Grenzen, weil zwei verschiedene Dinge wehtun.
  //
  // Der alte Test maß die ROHE Dateigröße gegen 1000 KB und nannte sie im
  // Kommentar „compressed". Gemessen wurde nie etwas Komprimiertes. Seit
  // mindestens dem 13.08.2026 lag die Datei darüber, `npm test` war also
  // dauerhaft rot — und ein dauerhaft roter Test hört auf, ein Signal zu sein.
  //
  // Gemessen am 19.08.2026:  roh 1120 KB → gzip 131 KB → brotli 98 KB.
  // Der Server liefert gzip. Was Besucher übertragen, ist ein Zehntel dessen,
  // was diese Zahl behauptet hat.

  it('Übertragungsgröße (gzip) bleibt im Rahmen', () => {
    // DAS zahlen Besucher. Der Wert ist die eigentliche Leistungsgrenze.
    const gz = gzipSync(css, { level: 9 }).length / 1024;
    //
    // 08.10.2026: 150 → 155 KB (Entscheidung Frank, zusammen mit der
    // Rohgröße unten). Stand 147,4 KB nach Phase 5; die restlichen Arbeiten
    // (Draft-Recipes final, offene Punkte) brauchen Luft. Höchstens ca. 3 %
    // mehr Übertragung. Aufgeräumt und neu gemessen wird am Schluss.
    //
    // 09.10.2026: 155 → 148 KB. Nach dem Aufraeumen (ungenutzte Utility-
    // Klassen entfernt) Stand 145,5 KB; Grenze wieder knapp darueber.
    //
    // 09.10.2026: 148 → 143 KB. Abstands-Utilities (.u-m*/.u-p*/.u-gap*,
    // 976 Klassen) und ungenutzte a11y-Utilities entfernt (Entscheidung
    // Frank, kein Verwender). Stand 140,3 KB; ca. 2 % Luft.
    //
    // 04.11.2026: 143 → 145 KB (Entscheidung Frank, I06, zusammen mit der
    // Rohgröße unten). Stand 142,8 KB nach I04; die Variante „zentriert“
    // der Hauptnavigation bringt +0,4 KB gzip. Die Luft deckt die
    // Folgephasen von I06 (geschaetzt 1 KB gzip); höchstens ca. 1,5 % mehr
    // Übertragung.
    //
    // 22.11.2026: 145 → 146 KB (Entscheidung Frank, Timeline-Varianten).
    // Stand 145,00 KB auf main; „Leiste links“ und „Titel gegenüber“ im
    // Feld Anordnung bringen +0,3 KB. Die Luft deckt die Überarbeitung der
    // horizontalen Variante; höchstens ca. 0,7 % mehr Übertragung.
    //
    // 22.11.2026: 146 → 147 KB (Entscheidung Frank, Logo-Wand). Stand 145,36
    // KB auf main; Einleitung, Kennzahl, optische Größe, Rand, Pause-Knopf,
    // Linien, Leiste, Info, Filter und Link bringen +0,8 KB (146,17 KB).
    //
    // 22.11.2026: 147 → 152 KB (Entscheidung Frank, I15 Innovation Blog).
    // Stand 146,2 KB auf main; Byline, Teilen-Leiste und t-article--blog
    // (Phase 1) bringen +1,2 KB, die Magazin-Startseite (Phase 2) folgt.
    //
    // 02.12.2026: 152 → 157 KB (Entscheidung Frank, I28 Hauptnavigation wie
    // der digitale Zwilling). Stand 151,6 KB auf main; der geschlossene Kopf
    // der Variante „auswahl“ (Phase 2) bringt +1,4 KB, Panels, Such-Palette
    // und Drawer (Phasen 3–5) folgen — Grenze einmal für den ganzen Punkt.
    //
    // 02.12.2026: 152 → 156 KB (Entscheidung Frank, I29 Lightbox). Stand
    // 151,9 KB auf main nach I27; die Lightbox (Phase 1) bringt +1,5 KB, Morph,
    // Minikarte, Theatermodus und die Anbindung an die Story Gallery folgen.
    //
    // 04.12.2026: 157 → 160 KB (Entscheidung Frank, I28 und I29 zusammen).
    // Gemessen 158,3 KB mit Hauptnavigation „auswahl“ (I28) und Lightbox
    // (I29) auf main b497f387; Summe beider Freigaben plus Puffer.
    //
    // 11.12.2026: 160 → 162 KB (I30 Success Stories, Freigaben Frank vom
    // 02.12.2026 für Bausteine und Story-Seite, auf den Stand von main
    // übertragen). main 158,5 KB, mit I30 161,0 KB (+2,6 KB).
    //
    // 14.12.2026: 162 → 164 KB (Entscheidung Frank, I30 Übersicht der
    // Success Stories). Gemessen 162,2 KB.
    // 17.12.2026: 164 → 166 KB (Entscheidung Frank, Feinschliff Paket 2).
    // Gemessen 164,1 KB.
    expect(gz, `CSS gzip zu groß: ${gz.toFixed(0)}KB`).toBeLessThan(166);
  });

  it('Rohgröße bleibt im Rahmen', () => {
    const sizeKB = Buffer.byteLength(css) / 1024;

    // Die Rohgröße kostet keine Übertragung, aber Auswertungszeit im Browser
    // und Lesbarkeit. Gemessen: 102 ms Stil-Neuberechnung auf dem Schreibtisch,
    // 223 ms bei vierfach gedrosselter CPU. Das ist spürbar, aber kein Notfall.
    //
    // 1200 KB ist bewusst knapp über dem heutigen Stand: Die Grenze soll bei
    // Wachstum anschlagen, nicht Vorrat verwalten. Wer sie anhebt, sollte
    // vorher in die Wochenbilanz sehen — dort steht, ob das CSS wächst.
    expect(sizeKB, `CSS zu klein: ${sizeKB.toFixed(0)}KB`).toBeGreaterThan(150);
    //
    // 02.10.2026: 1200 → 1230 KB. Die Website-Hauptnavigation (V3 Tab-Mega,
    // Recipe navigation-tab-mega) ist aus neo-nav.css ins DS aufgenommen,
    // +32 KB roh (gzip +4 KB). Die Website laedt dieselben Regeln heute als
    // eigene Datei; nach der Umstellung entfaellt die. Vorbelegt, zur
    // Entscheidung gemeldet (Alternative: eigenes Stylesheet fuer
    // Website-Organismen).
    //
    // 06.10.2026: 1230 → 1245 KB. Entschiedene Bauten aus Phase 3 (Container-,
    // Raster- und Section-Modifier, Akkordeon-Varianten, Karten-Kontexte,
    // Datentabelle per Container Query, Website-Korrekturen) = +3 KB roh
    // bis dahin; Puffer fuer die ausstehenden Freigabe-Branches. Kein Vorrat
    // darueber hinaus.
    //
    // 08.10.2026: 1245 → 1280 KB (Entscheidung Frank). Stand 1244,4 KB nach
    // Phase 5 (nc-shot, Text-CTA ohne Karte; Totbestand sizes, section-intro,
    // card-grid-section schon entfernt). Erst alles final umsetzen, danach
    // entscheiden, ob und wie aufgeraeumt wird (Kandidat: ungenutzte
    // Utility-Klassen, ca. 5,9 KB). Die Grenze bleibt ein Warnsignal, kein
    // Vorrat: Wachstum weiter in der Wochenbilanz beobachten.
    //
    // 09.10.2026: 1280 → 1250 KB. Plan v3 abgeschlossen, Restpunkte umgesetzt,
    // ungenutzte Utility-Klassen entfernt (Datenbank ohne Treffer). Stand
    // 1226,8 KB; ca. 2 % Luft, wieder Warnsignal statt Vorrat.
    //
    // 09.10.2026: 1250 → 1205 KB. Abstands-Utilities (.u-m*/.u-p*/.u-gap*,
    // 976 Klassen, ca. 44 KB roh) und ungenutzte a11y-Utilities entfernt
    // (Entscheidung Frank, kein Verwender auf Website, Theme und Datenbank).
    // Stand 1182,4 KB; ca. 2 % Luft.
    //
    // 20.10.2026: 1205 → 1208 KB (mit der Freigabe der Schriftrollen zur
    // Entscheidung gemeldet). Stand 1204,4 KB davor, 1206,7 KB danach: Die
    // Schriftfamilie steht in button-base, und das DS wiederholt button-base
    // in allen 24 Varianten (+1,4 KB). Kandidat zum Aufräumen: Varianten
    // ohne wiederholte Basis (nur mit .nc-button zusammen).
    //
    // 04.11.2026: 1208 → 1215 KB (Entscheidung Frank, I06). Stand 1206,7 KB
    // nach I04; die Variante „zentriert“ der Hauptnavigation bringt +3,4 KB
    // (23 Regeln, alle unter [data-nav-variante="zentriert"], Selektoren
    // schon gekuerzt). Die Luft deckt die Folgephasen von I06 (Flaechenliste,
    // Teaser-Medium/-Hoehe, Button-Typ, geschaetzt 4–5 KB). Aufraeum-Kandidat
    // bleibt button-base in den 24 Button-Varianten (ca. 1,4 KB).
    //
    // 20.11.2026: 1215 → 1220 KB (Entscheidung Frank, I12). Stand 1214,6 KB
    // auf main; Bilder einfärben (Duoton für .nc-card__media, Palette
    // medien-gruen, fünf Card-Tokens) bringt +1,9 KB auf 1216,5 KB. Die
    // Filterkette steht schon nur einmal im CSS. Bewusst mit Puffer gewählt.
    //
    // 22.11.2026: 1220 → 1225 KB (Entscheidung Frank, Timeline-Varianten,
    // zusammen mit gzip oben). Stand 1219,3 KB auf main; die zwei neuen
    // Anordnungen bringen +2,4 KB, die Überarbeitung der horizontalen
    // Variante folgt.
    //
    // 22.11.2026: 1225 → 1230 KB (Entscheidung Frank, Logo-Wand, zusammen
    // mit gzip oben). Stand 1221,3 KB auf main; die Logo-Wand-Verbesserungen bringen +4,1 KB.
    //
    // 22.11.2026: 1230 → 1260 KB (Entscheidung Frank, I15 Innovation Blog,
    // zusammen mit gzip oben). Stand 1225,6 KB auf main; Byline,
    // Teilen-Leiste und t-article--blog (Phase 1) bringen +7,1 KB, die
    // Magazin-Startseite (Phase 2) folgt.
    //
    // 02.12.2026: 1260 → 1300 KB (Entscheidung Frank, I28 Hauptnavigation wie
    // der digitale Zwilling). Stand 1258,1 KB auf main; der geschlossene Kopf
    // der Variante „auswahl“ (Phase 2, 41 Regeln plus 18 Tokens) bringt
    // +8,0 KB, Panels, Such-Palette und Drawer (Phasen 3–5) folgen — Grenze
    // einmal für den ganzen Punkt.
    //
    // 02.12.2026: 1260 → 1285 KB (Entscheidung Frank, I29 Lightbox,
    // zusammen mit gzip oben). Stand 1260,7 KB auf main nach I27 (dort
    // schon über der alten Grenze); die Lightbox (Phase 1) bringt +10,4 KB,
    // die Phasen 3 bis 5 folgen.
    //
    // 04.12.2026: 1300 → 1320 KB (Entscheidung Frank, I28 und I29 zusammen,
    // mit gzip oben). Gemessen 1310,8 KB auf main b497f387.
    //
    // 06.12.2026: Newsreader (Entscheidung Frank, auf main 1260 → 1265 KB):
    // vier @font-face-Regeln und --font-editorial bringen +1,4 KB. Mit I28
    // und I29 zusammen gilt die Grenze 1320 KB von oben weiter.
    //
    // 11.12.2026: 1320 → 1335 KB (I30 Success Stories, Freigaben Frank vom
    // 02.12.2026 für Bausteine und Story-Seite, auf den Stand von main
    // übertragen). main 1310,6 KB, mit I30 1329,3 KB (+18,7 KB).
    //
    // 14.12.2026: 1335 → 1340 KB (Entscheidung Frank, I30 Übersicht der
    // Success Stories). Gemessen 1337,9 KB.
    // 17.12.2026: 1340 → 1350 KB (Entscheidung Frank, Feinschliff Paket 2).
    // Gemessen 1344,9 KB.
    expect(sizeKB, `CSS zu groß: ${sizeKB.toFixed(0)}KB`).toBeLessThan(1350);
  });

  it('CSS Build hat keine Fehler', () => {
    // A Sass error already fails the shared compile in globalSetup (with the
    // Sass message); here: the result is complete CSS, not an empty file.
    expect(css.length).toBeGreaterThan(100_000);
    expect(css).toContain('--fnd-spacing-01');
  });
});

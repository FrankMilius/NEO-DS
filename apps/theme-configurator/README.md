# NEO Theme-Konfigurator

Vue-App zum Anpassen des NEO-Standard-Themes an das Corporate Design eines
Kunden: Markenfarben, semantische Rollen (hell/dunkel), Foundation
(Abstände, Radien, Schatten, Typografie …), Komponenten-Tokens, Schriften,
Icons. Die Vorschau zeigt echte Komponenten des NEO Design Systems.

**Zielbild:** Die App wird Teil der Config Tools der **neo Workplace
Plattform (Drupal 11)**; gespeichert wird in der Drupal-Instanz des Kunden
als Config Entity (nur Abweichungen vom NEO-Standard, ohne Revisionen), mit
Rechten und Kontrast-Prüfung vor dem Veröffentlichen
([ADR-002](../../docs/adr/ADR-002-speichern-in-drupal.md), angenommen 01.10.2026). Heute läuft sie
lokal mit dem Docs-Server und speichert im Browser.

| | |
| --- | --- |
| App-Version | `package.json` → `1.2.30` (19.10.2026; Vertrag 1.1.1, Drupal-Modul `neo_theme_konfigurator` in DRUPAL11) |
| Stack | Vue 3.5, Pinia 3, Vite 7, Vitest 4, Playwright 1.56 |
| Node | 24 (wie CI, seit 20.10.2026; Docker-Bildvergleiche mit eigenem Node im Playwright-Abbild) |
| Architektur-Entscheidungen | [ADR-001 Token-Quelle](../../docs/adr/ADR-001-eine-quelle-vier-ausgaben.md) · [ADR-002 Speichern](../../docs/adr/ADR-002-speichern-in-drupal.md) · [ADR-003 Store](../../docs/adr/ADR-003-store-pinia-setup-stores.md) · [ADR-004 Server/Auslieferung](../../docs/adr/ADR-004-server-und-auslieferung.md) |
| API-Entwurf (Drupal) | [`docs/api/theme-konfigurator.openapi.yaml`](../../docs/api/theme-konfigurator.openapi.yaml) |

Pfade ohne `apps/theme-configurator/` davor beziehen sich auf diesen Ordner;
`<wurzel>` ist das Repository (WEBSITE26).

---

## Schnellstart

```bash
# im Repository-Wurzelverzeichnis
npm ci
npm run build:css        # styles.css — Eingabe für Token-Skripte UND App (main.js importiert sie)
npm run tokens           # nur nötig, wenn Tokens/SCSS geändert wurden (Generate sind eingecheckt)

cd apps/theme-configurator && npm ci && cd ../..
npm run config:build     # baut config/theme-configurator/ + config/theme-config.html
npm run docs             # Docs-Server auf 127.0.0.1:3000
```

Dann öffnen: **http://localhost:3000/config/theme-config**
(ohne Build antwortet diese Adresse mit 503 und einer Anleitung).

### Entwicklung mit Hot Reload

```bash
npm run docs                                   # Terminal 1: API auf :3000
cd apps/theme-configurator && npm run dev      # Terminal 2: Vite
```

Öffnen: **http://localhost:5173/config/theme-configurator/** (Vite-`base`).
Vite leitet `/api` an `http://127.0.0.1:3000` weiter und darf Dateien aus
der Wurzel lesen (`styles.css`, Schriften, `data/*-recipe.json`), siehe
`vite.config.js`. Ohne Docs-Server läuft die App, aber Speichern auf den
Server und der Styleguide-Abgleich schlagen fehl; „Reset“ nutzt dann die
eingebauten Standardwerte.

### Nützliche Befehle

| Wo | Befehl | Zweck |
| --- | --- | --- |
| App | `npm test` / `npx vitest run` | Unit- und Komponententests |
| App | `npm run lint` / `npm run typecheck` | ESLint und Typprüfung (siehe „Lint und Typen“) |
| App | `npm run e2e` / `npm run e2e:visuell` | Playwright (siehe [e2e/README.md](e2e/README.md)) |
| App | `npx vite build` | Build nach `<wurzel>/config/theme-configurator/` |
| Wurzel | `npm run config:build` | Build + Prüfung des Einstiegs |
| Wurzel | `npm run config:budget` | Bundle-Budget (`bundle-budget.json`) |
| Wurzel | `npm run tokens` | Token-Pipeline (siehe unten) |
| Wurzel | `npm run tokens:semantik:check`, `tokens:werk:check`, `tokens:foundation:check`, `tokens:dtcg:check`, `lint:schwellen` | Drift-Wächter wie in CI |

---

## Architektur und Datenfluss

```mermaid
flowchart LR
  subgraph Quelle["Quelle (Wurzel)"]
    SCSS["scss/scss/**<br/>_mono-bridge.scss, _color-primitives.scss"]
    CSS["styles.css"]
    JSON["data/design-tokens.json"]
    REC["data/*-recipe.json<br/>data/markup/*.html"]
  end
  SCSS -- "npm run build:css" --> CSS
  CSS -- "primitives-/foundation-aus-quelle" --> JSON
  SCSS -- "semantik-aus-bruecke" --> JSON
  JSON -- "generate-tokens" --> GEN["src/data/tokens.generated.js"]
  GEN -- "generate-neo-defaults" --> DEF["data/neo-theme-defaults/<br/>neo-theme-defaults.json"]
  JSON -- "export-dtcg" --> DTCG["data/design-tokens.dtcg.json"]

  subgraph App["Theme-Konfigurator"]
    TOK["src/data/tokens.js"]
    STORE["Pinia useThemeStore<br/>(stores/theme/*)"]
    UI["Labor: Arenen / RecipeArena<br/>Inspector: Editoren"]
    EXP["Export: JSON · CSS · DTCG · Drupal"]
    SP["speicher/: lokal | drupal"]
  end
  GEN --> TOK --> STORE
  DEF -- "GET /api/neo-theme-defaults" --> STORE
  CSS -- "import in main.js" --> UI
  REC -- "import.meta.glob + recipe-sdk" --> UI
  STORE <--> UI
  STORE --> EXP
  STORE <--> SP
  SP -- "localStorage + POST /api/save-theme" --> LOK["Browser / Docs-Server"]
  SP -. "REST (Entwurf, ADR-002)" .-> DRU["Drupal 11"]
```

- **Token-Quelle** (ADR-001): `data/design-tokens.json`. Übergangsweise
  folgt sie der SCSS: Primitives und Foundation-Familien werden aus dem
  **kompilierten** `styles.css` übernommen, die Semantik aus
  `_mono-bridge.scss`. Deshalb vor `npm run tokens` immer
  `npm run build:css`. `npm run tokens` führt nacheinander aus:
  `primitives-aus-quelle` → `foundation-aus-quelle` → `semantik-aus-bruecke`
  → `generate-tokens` (→ `src/data/tokens.generated.js`, außerdem
  `data/design-tokens.css`, `_design-tokens.generated.scss`) →
  `generate-neo-defaults` → `export-dtcg`. Die Generate sind eingecheckt;
  CI bricht bei Drift ab.
- **`src/data/tokens.js`** reicht das Generat an die App weiter
  (`semanticDefaults`, `foundationTokens`, `componentTokenGroups`, …); nie
  von Hand ändern.
- **Store** hält beide Theme-Sets (`neo`, `customer`) × hell/dunkel plus
  alle Overrides; Details unten und in ADR-003.
- **Vorschau:** `main.js` lädt das gebaute `styles.css` des Design Systems
  (`--fnd-*`) und `src/style.css` (App-Chrome, `--cfg-*`). Arenen lösen
  Tokens über `composables/useTokenResolver.js` auf (Override im Store →
  Komponenten-Token → semantische Rolle → Standard).

### Verzeichnisstruktur

```text
apps/theme-configurator/
├── index.html, vite.config.js, vitest.config.js, playwright.config.js
├── build-info.js          Version/Commit/Build-Datum als Vite-define
├── bundle-budget.json     Obergrenzen für das Bundle (CI)
├── src/
│   ├── main.js, App.vue   Einstieg: Pinia, Header, Sidebar, Labor, Inspector
│   ├── stores/            theme.js (Fassade) + theme/*.js, branches.js,
│   │                      styleguide-sync.js, plugins/verlauf.js, pinia.js
│   ├── navigation/        hash-router.js, sektionen.js (Registry), sektions-ids.js
│   ├── components/        layout/ (Header, Sidebar, Inspector), laboratory/ (Arenen),
│   │                      foundation/, components/, editors/, workflow/ (Dialoge),
│   │                      templates/, ui/
│   ├── lib/               recipe-arena.js (Recipe → Zellen), app-version.js
│   ├── arena-templates/   Markup-Vorlagen je Recipe-ID (<id>.js)
│   ├── composables/       Token-Auflösung, Recipe-Loader, Arena-Resolver, Fokusfalle …
│   ├── speicher/          index.js (Auswahl), lokal.js, drupal.js, kontrast.js, fehler.js
│   ├── export/            dtcg.js, drupal-adapter.js, foundation-css.js, type-scale-css.js
│   ├── import/            theme-import.js (Prüfung + Vorschau)
│   ├── data/              tokens.generated.js (Generat), tokens.js, navigation-builder.js
│   └── utils/
├── tests/                 Vitest (a11y, arena, components, composables, export,
│                          import, navigation, speicher, stores, utils)
└── e2e/                   Playwright, axe-Basislinie, Screenshot-Baselines
```

Außerhalb der App: `<wurzel>/packages/recipe-sdk` und
`<wurzel>/packages/dtcg-export` (Vite-Aliase `recipe-sdk`, `dtcg-export`),
`<wurzel>/scripts/docs-server.js`, `<wurzel>/config/theme-config.vorlage.html`.

---

## Store und Verlauf

Entscheidung und Alternativen: [ADR-003](../../docs/adr/ADR-003-store-pinia-setup-stores.md).

- `useThemeStore()` (`stores/theme.js`) ist die einzige Schnittstelle für
  Komponenten: `state`, abgeleitete Werte (`currentSemanticTokens`,
  `isDirty`, …) und Aktionen. Umgesetzt sind sie in `stores/theme/*.js`
  (kern, getter, ui, token-aktionen, komponenten, verlauf, themes,
  persistenz, export, theme-sets, praesentation).
- **Theme-Inhalte** = `THEME_DATA_KEYS` (`stores/theme/verlauf.js`). Neues
  Feld → dort eintragen; `tests/stores/theme-schema.test.js` prüft das.
- **Undo/Redo:** Aktionen in `VERLAUF_AKTIONEN` legen über das Pinia-Plugin
  `stores/plugins/verlauf.js` automatisch einen Schritt an (nur bei echter
  Änderung; Folgen < 400 ms werden zusammengefasst; max. 50 Schritte).
  Neue ändernde Aktion → Namen in `VERLAUF_AKTIONEN` aufnehmen.
  Tastatur: Strg/Cmd+Z, Strg/Cmd+Shift+Z (außer in Textfeldern).
- **Auto-Save:** `stores/theme/persistenz.js` schreibt den Arbeitsstand bei
  jeder Änderung nach `localStorage`.
- Weitere Stores: `useBranchStore` (lokale Branches/Releases, Merge) und
  `useStyleguideSync` (Zusatzpaletten in den Styleguide, nur mit Docs-Server).
- Pinia-Instanz immer über `erzeugePinia()` (`stores/pinia.js`) – so haben
  App und Tests dasselbe Plugin.

---

## Navigation und Deep-Links

Die Sidebar entsteht aus `data/component-registry.json`
(`src/data/navigation-builder.js`; neu erzeugen mit `npm run registry` in der
Wurzel). `src/navigation/sektionen.js` ordnet jeder Sektion Labor-Ansicht
und Inspector zu: Foundation-Sektionen fest, `component-*`, `template-*`,
`module-*`, `utility-*` nach Präfix.

**URL-Schema** (`src/navigation/hash-router.js`): Sektions-ID am ersten `-`
geteilt.

| Sektion | Hash |
| --- | --- |
| `foundation-colors` (Start) | `#/foundation/colors` |
| `component-button` | `#/component/button` |
| `component-code-snippet` | `#/component/code-snippet` |
| Button, Customer-Set, dunkel | `#/component/button?set=customer&modus=dark` |

- `set` (`neo` | `customer`) und `modus` (`light` | `dark` | `split` |
  `matrix`) stehen nur in der URL, wenn sie vom Standard (`neo`, `light`)
  abweichen.
- Sektionswechsel legen einen Browser-Verlaufseintrag an (Zurück/Vor
  funktioniert), Set-/Modus-Wechsel ersetzen ihn.
- Beim Start gewinnt ein gültiger Hash vor dem gespeicherten Stand;
  unbekannte Sektionen führen zur Startsektion.
- Beispiel: `http://localhost:3000/config/theme-config#/component/badge?modus=dark`

---

## Arenen aus Recipes

Im Regelfall zeigt eine Komponente die **RecipeArena**
(`components/laboratory/RecipeArena.vue`): Sie baut die Vorschau aus
demselben Recipe, aus dem auch Drupal und Storybook die Komponente erzeugen.
Ablauf (`src/lib/recipe-arena.js`): Recipe normalisieren → Specimen-Matrix
(Achsen × Zustände, `recipe-sdk`) → Modell (Klassen, Attribute, Slots) →
Zelle aus der Vorlage `src/arena-templates/<id>.js` oder, ohne Vorlage, per
Slot-Heuristik. 46 Komponenten haben noch eine handgeschriebene Arena
(`SONDERFAELLE` in `composables/useArenaResolver.js`); sie hat Vorrang.

**Neue Vorlage anlegen**

1. Recipe `<wurzel>/data/<id>-recipe.json` (Schema:
   `<wurzel>/docs/recipes/schema.md`, `data/recipe-schema.json`; prüfen mit
   `npm run lint:recipes`). Die App findet es per `import.meta.glob`
   automatisch (`composables/useRecipeLoader.js`).
2. Echtes Markup in `<wurzel>/data/markup/<id>.html` ablegen (siehe
   `data/markup/LIESMICH.md`) – Quelle der Vorlage.
3. `src/arena-templates/<id>.js` anlegen:
   `export default (zelle, m) => \`<… class="${m.klasse}"${m.attrs}>…\``.
   `m` liefert `klasse`, `attrs`, `slot(name)`, `text`, `hat(zustand)`,
   `deaktiviert`, `wert(achse)`, `uid` (Beschreibung im Kopf von
   `arena-templates/index.js`). Registrierung ist automatisch; Dateien mit
   `_` sind Helfer.
4. In der Navigation erscheint die Komponente über
   `npm run registry` (Wurzel).
5. `npx vitest run tests/arena` – `vorlagen.test.js` verlangt, dass jede
   Zelle aus der Vorlage kommt und jede Vorlage zu einem Recipe gehört.
   Snapshots nur bei gewollter Änderung aktualisieren (`-u`).
6. Steht die ID in `SONDERFAELLE`, ist die Vorlage erst sichtbar, wenn der
   Eintrag dort entfernt wird. Danach `meta.pipeline.arena` im Recipe (und
   in `specs/<id>.spec.json`) auf `RecipeArena.vue` setzen und die alte
   `<Name>Arena.vue` löschen – `tests/arena/recipe-pipeline.test.js` prüft,
   dass der Pfad existiert.

---

## Speichern

Entscheidungen und Folgen: [ADR-002](../../docs/adr/ADR-002-speichern-in-drupal.md).
Code: `src/speicher/` (gemeinsame Schnittstelle, JSDoc in `index.js`).

| Adapter | Standard | Verhalten |
| --- | --- | --- |
| `lokal` | ja | Arbeitsstand, benannte Themes, Katalog im `localStorage`; „Speichern“ (Strg/Cmd+S) → `POST /api/save-theme` am Docs-Server; NEO-Standard über `GET /api/neo-theme-defaults` |
| `drupal` | nein | REST nach `docs/api/theme-konfigurator.openapi.yaml` (Vertrag 1.0.0): Sitzungs-Cookie + `X-CSRF-Token`, ETag = Inhalts-Hash/`If-Match` (412 veraltet, 428 fehlt, 409 Zustand), nur Abweichungen vom NEO-Standard (`speicher/abweichungen.js`), Aktivieren (genau eines aktiv), Veröffentlichen mit CSS und Kontrast-Tor (`speicher/kontrast.js`, Paarliste `data/kontrast-paare.json`) |

**Konfiguration** (`leseKonfiguration()` in `speicher/index.js`; `window`
gewinnt vor env):

```html
<script>
  window.NEO_KONFIGURATOR = {
    speicher: 'drupal',                          // 'lokal' | 'drupal'
    basisUrl: '/api/neo-theme-konfigurator/v1',
    csrfToken: '…',                              // oder csrfTokenUrl (Standard '/session/token')
    rechte: ['ansehen', 'bearbeiten']            // aus drupalSettings; lokal: alle
  }
</script>
```

Für die Entwicklung alternativ `VITE_NEO_SPEICHER`, `VITE_NEO_BASIS_URL`,
`VITE_NEO_CSRF_TOKEN_URL`, `VITE_NEO_RECHTE` (kommagetrennt; z. B. in
`.env.local`). Rechte abfragen: `darf('veroeffentlichen')` aus `speicher/index.js`.

localStorage-Schlüssel (lokal): `neo-theme-configurator` (Arbeitsstand),
`neo-theme-configurator-saved-themes` (Katalog), `neo-theme-<id>`
(benannte Themes), `neo-theme-branches`, `neo-theme-releases`. Im
Drupal-Betrieb zusätzlich `neo-theme-configurator-drupal-stand`
(Fingerabdruck des zuletzt gespeicherten Stands für die Statusanzeige).

### Oberfläche im Drupal-Betrieb

Lokal bleibt die Oberfläche unverändert. Mit `speicher: 'drupal'` ersetzt
`components/drupal/DrupalWerkzeuge.vue` im Header Neu/Theme-Auswahl/
Branches/Speichern/Löschen/Merge; Zustand und Abläufe in
`composables/useDrupalBetrieb.js`.

| Was | Verhalten |
| --- | --- |
| Theme-Auswahl | Themes der Instanz mit „aktiv“ und Status (Entwurf / Veröffentlicht / Geändert), Öffnen (fragt bei ungespeicherten Änderungen), **Neu anlegen** vom NEO-Standard (Set „Customer“), **Aktivieren** (nur veröffentlichte, Recht „veröffentlichen“), **Löschen** mit Bestätigung (das aktive nicht) |
| Speichern | Knopf und Strg/Cmd+S → `PUT` mit `If-Match`; Status „Gespeichert“ / „Ungespeicherte Änderungen“ / Fehler. Ohne Drupal-Theme: Dialog „Als neues Theme speichern“ |
| Konflikt (412) | Dialog „Das Theme wurde inzwischen geändert“: **Neu laden** (eigene Änderungen verwerfen) oder **Abbrechen** (weiterarbeiten, nichts gespeichert) |
| Veröffentlichen | Dialog mit der Kontrastprüfung der App (bestanden oder Befundliste mit Paaren und Werten); nur bei bestanden und gespeichertem Stand. Server-422 zeigt die Befunde des Servers; Erfolg erklärt die Auslieferung über die Theme-Library und bietet „Jetzt aktivieren“ |
| Rechte | ohne „bearbeiten“: Banner „Nur Ansicht“, Editoren im Inspector gesperrt (`<fieldset disabled>`), ändernde Store-Aktionen angehalten (`stores/plugins/schreibschutz.js`); ohne „veröffentlichen“: Veröffentlichen/Aktivieren gesperrt |
| Fehler | Netzwerk, 403 (Recht, CSRF), 413 u. a. als Hinweis-Dialog (`meldungFuer()` in `speicher/fehler.js`) |
| Ausgeblendet | Branches/Releases (Beschluss E), Styleguide-Merge (braucht den lokalen Docs-Server) |

### Drupal-Betrieb lokal ausprobieren

`scripts/drupal-attrappe.mjs` bildet den Vertrag 1.0.0 im Speicher nach (nur
Node-Builtins) — zum Ausprobieren, für die E2E-Tests und als lauffähige
Referenz für die Drupal-Entwicklung. ETag, Zusammenführen und Kontrastprüfung
rechnet sie mit denselben Modulen wie die App (`inhalts-hash.js`,
`abweichungen.js`, `kontrast.js` + `data/kontrast-paare.json`).

```bash
npm run config:build                 # Wurzel: App bauen (einmal)
npm run drupal:attrappe              # http://127.0.0.1:3200/
# mit Optionen:
node scripts/drupal-attrappe.mjs --port 3200 --rechte ansehen,bearbeiten \
     --datei /tmp/neo-themes.json --csrf-token geheim
```

- `/` zeigt Links zum Konfigurator mit allen Rechten, ohne „veröffentlichen“
  und „nur ansehen“; `/konfigurator?rechte=ansehen,bearbeiten` startet die App
  mit `window.NEO_KONFIGURATOR = { speicher: 'drupal', basisUrl, csrfToken, rechte }`
  und merkt die Rechte als Cookie (wie eine Drupal-Sitzung).
- Rechte für einzelne Anfragen: Kopfzeile `X-Neo-Rechte: ansehen,bearbeiten`
  (Vorrang vor Cookie und `--rechte`). CSRF-Token: `GET /session/token`.
- Prüft wie der Vertrag: `If-Match` (428/412 mit `aktuellerEtag`), 409
  (aktives löschen, Entwurf aktivieren), 422 (Schema `ThemeAbweichungen`,
  Kontrast-Tor auf dem gespeicherten Stand), 413 (> 1 MB), 403 (Recht, CSRF).
- Ohne `--datei` beginnt jeder Start leer. Nicht nachgebildet: Anmeldung,
  Ablage der CSS-Datei im Dateisystem, Cache-Leerung.

**Prüffälle für PHP:** `data/pruefvektoren/speicher-vertrag.json` enthält
Hash-, ETag-, Abweichungs-, Zusammenführungs-, Kontrast- und Schema-Fälle mit
dem erwarteten Ergebnis der App. Das Drupal-Modul spielt sie in seinen Tests
ab. Neu erzeugen mit `npm run drupal:pruefvektoren` (Wurzel), Drift-Prüfung mit
`npm run drupal:pruefvektoren:check` (läuft in CI).

---

## Export und Import

Alle Exporte beziehen sich auf das **aktive** Theme-Set (Header, Menü „Export“; dort auch Import und DTCG).

| Format | Datei | Inhalt |
| --- | --- | --- |
| Theme-JSON | `<name>.theme.json` | `exportAsJSON()`: `meta` (name, version, branch, generated, generator), `components`, `primitives`, `semantic.light/dark`, `foundation`, `typeScale`, `focusRingMode`. Ohne eigene Tokens, Schriften, Icons. |
| CSS-Variablen | `<name>.theme.css` | `exportAsCSSVars()` |
| DTCG (W3C Design Tokens) | `<name>.tokens.dtcg.json` | Dialog mit Hinweisliste; derselbe Exporter wie `scripts/export-dtcg.cjs` (`packages/dtcg-export`). Unverändertes NEO-Theme = byte-gleich mit `data/design-tokens.dtcg.json`; nicht Abbildbares steht in `$extensions["de.neocosmo"].themeExport.nichtAbgebildet`. |
| Drupal | `<name>-override.css`, `<name>-settings.json` | `export/drupal-adapter.js` |

**Import** (`src/import/theme-import.js`, Dialog im Header): nur das
Theme-JSON-Format. Die Datei wird vollständig geprüft (bekannte Schlüssel,
Typen, Farbwerte, bis 25 Fundstellen auf einmal) und abgelehnt, wenn ein
Fehler vorliegt; sonst Vorschau je Bereich, dann Übernahme als ein
Undo-Schritt. Eigene Tokens, Schriften und Icons bleiben unverändert.

---

## API

### Heute: Docs-Server (`scripts/docs-server.js`)

Nur lokal (`127.0.0.1:3000`, `HOST`/`PORT` änderbar), Host- und
Origin-Prüfung, max. 2 MB je Anfrage. Details: ADR-004.

| Methode, Pfad | Antwort / Wirkung |
| --- | --- |
| `GET /api/neo-theme-defaults` | `{ status: 'ok', defaults }` aus `data/neo-theme-defaults/neo-theme-defaults.json` |
| `POST /api/save-theme` | Pflicht `primitives`, `theme`; optional `semantic`, `components`, `foundation`, `typeScale`, `meta`. Schreibt `website/data/custom-theme.json` und `data/theme-overrides.css`, ggf. `ddev drush cr`. → `{ status, path, cssPath }`, bei Fehler 400 |
| `GET /api/styleguide-status` | `{ status, palettes: [{ id, base }] }` |
| `POST /api/preview-styleguide-update` | Trockenlauf für `{ palettes: [{ id, label, base }] }` → Diffs |
| `POST /api/update-styleguide` | schreibt neue Paletten in SCSS und Farb-Doku |
| `GET /*` | statische Dateien aus der Wurzel; `/` → `/docs/` |

### Drupal-REST (Vertrag 1.0.0, 01.10.2026)

[`docs/api/theme-konfigurator.openapi.yaml`](../../docs/api/theme-konfigurator.openapi.yaml)
(OpenAPI 3.1, Basis `/api/neo-theme-konfigurator/v1`, eine Instanz je Kunde):
`GET /neo-standard`; `GET|POST /themes` (Liste mit `aktiv`);
`GET|PUT|DELETE /themes/{themeId}` (If-Match Pflicht); `POST …/aktivieren`;
`POST …/veroeffentlichen` (Kontrast + CSS); `GET …/export?format=css|abweichungen`.
Rechte je Operation in `x-neo-recht`, Größenlimit 1 MB (`x-neo-max-bytes`, 413).
Gegenstück in der App: `src/speicher/drupal.js`. `tests/speicher/openapi.test.js`
prüft, dass jede URL des Adapters in der OpenAPI-Datei steht und
`ThemeAbweichungen` zu `THEME_DATA_KEYS` passt.

**Vor dem Ausrollen eines neuen NEO-Standards:** Abweichungen aller Themes
exportieren und `node scripts/pruefe-kunden-themes.mjs --standard <neu.json> <ordner>`
laufen lassen (Exit ≠ 0 = Kontrast-Befund).

---

## Lint und Typen

**ESLint** (`eslint.config.js`, ESLint 9 flat config, `eslint-plugin-vue`
„recommended“): `npm run lint` prüft `src/`, `tests/`, `e2e/` und die
Konfigurationsdateien und muss **0 Fehler und 0 Warnungen** melden
(`--max-warnings 0`, seit 05.10.2026 – neue Warnungen brechen CI und
`npm run ci:lokal`). Fehler-Regeln sind die
inhaltlichen (`no-undef`, `no-unused-vars`, `no-dupe-keys`,
`vue/no-mutating-props` …). Die reinen Layout-Regeln von eslint-plugin-vue
(Attribute je Zeile, Einrückung, Self-Closing …) sind aus, weil der Code
einen eigenen, konsistenten Stil hat; `vue/no-v-html` und
`vue/no-template-shadow` sind Warnungen – wegen `--max-warnings 0` aber
ebenso verbindlich. Ein `v-html` mit Inhalt aus dem Repo (Recipes) bekommt
pro Stelle ein begründetes
`<!-- eslint-disable-next-line vue/no-v-html -- Quelle: … -->`; kann
Inhalt aus Nutzereingaben (Konfigurator-Felder, importierte Themes,
localStorage) stammen, wird maskiert oder bereinigt statt unterdrückt. Ungenutzte Parameter
sind erlaubt (Render-Helfer mit fester Signatur), ungenutzte Variablen und
Importe nicht; bewusst Ungenutztes beginnt mit `_`.

**Prettier** ist bewusst nicht eingebunden: Schon „nur geänderte Dateien“
würde jede berührte Datei komplett umformatieren (Arenen mit langen
Render-Zeilen, ausgerichtete Token-Tabellen wie `MIRROR_TOKEN_MAP`) und
Diffs unlesbar machen. Formatierung bleibt Review-Sache.

**Typprüfung** ohne Umstellung auf TypeScript: `npm run typecheck`
(`tsc -p jsconfig.json`, TypeScript 5.9). Geprüft werden nur Dateien mit
`// @ts-check` in der ersten Zeile – heute alle Dateien unter
`src/stores/**`, `src/speicher/**`, `src/export/**` und `src/lib/**`.
Typen kommen aus JSDoc (`@param`, `@typedef`, z. B. `Speicher` in
`speicher/index.js`) und aus:

- `src/data/tokens.generated.d.ts` – erzeugt von
  `scripts/generate-tokens.cjs` (`npm run tokens`) neben
  `tokens.generated.js`: die Struktur jedes Exports, aus den Daten
  abgeleitet, plus `ThemeKey`, `SemanticTokenId`, `ComponentGroupId`.
  Nicht von Hand ändern; die CI prüft, dass sie aktuell ist.
- `src/env.d.ts` – Vite-`define` (`__APP_VERSION__` …) und
  `import.meta.env.VITE_NEO_*`.
- `src/pinia-optionen.d.ts` – Store-Optionen `verlauf` und `schreibschutz`
  der eigenen Pinia-Plugins.

Der Modus ist bewusst locker (`strict: false`). Weitere Dateien kommen
dazu, indem man `// @ts-check` ergänzt und die Meldungen behebt.

**Pre-Commit-Hook** (`.githooks/pre-commit`): ESLint läuft nur auf den
gestagten `.js`/`.vue`-Dateien der App (wie die Tests per `vitest
related`). **CI** (Job *App*): `npm run lint` und `npm run typecheck` vor
den Tests.

---

## Tests, CI, Release

| Ebene | Wo | Befehl |
| --- | --- | --- |
| Unit/Komponenten | `tests/` (Vitest, happy-dom; 33 Dateien, 780 Tests am 30.09.2026) | `npx vitest run` |
| E2E | `e2e/` (Playwright gegen das **gebaute** Bundle, Docs-Server auf Port 3100; Projekt `drupal` gegen die Drupal-Attrappe auf Port 3101) | `npm run e2e` |
| Barrierefreiheit | `e2e/axe.spec.js` mit Basislinie `e2e/axe-basislinie.json` (darf nur sinken); `tests/a11y/` | s. [e2e/README.md](e2e/README.md) |
| Visuell | `e2e/arenen.visuell.spec.js`, Linux-Baselines, kein Gate | `npm run e2e:visuell` |

**CI** (`.github/workflows/theme-configurator.yml`, bei Änderungen an App,
Paketen, Daten, SCSS, Skripten, Doku, Config): Token-Drift → Lint → Typen →
Vitest → Build → Einstieg → Bundle-Budget → Artefakt
`theme-configurator-<sha>` (30 Tage) → E2E. Screenshot-Vergleich nur per *Run workflow*.

**Release** (`.github/workflows/release-konfigurator.yml`):

1. `version` in `apps/theme-configurator/package.json` setzen (SemVer; bis
   zur abgestimmten Drupal-Schnittstelle `1.0.0-rc.N`), committen.
2. `git tag konfigurator-v<version> && git push origin konfigurator-v<version>`
3. Der Workflow prüft Tag = `package.json`, testet, baut und legt ein
   GitHub-Release mit `theme-configurator-<version>.zip`
   (`theme-config.html` + `theme-configurator/`) an, dazu das Modul-Paket
   `neo_theme_konfigurator-app-<version>.zip` (+ `.sha256`).

**Modul-Paket für Drupal** (`scripts/modul-paket.sh`, 19.10.2026): der Ordner
`app/` des Moduls `neo_theme_konfigurator` — gebaut mit dem Pfad des Moduls,
mit Icon-Listen und `HERKUNFT.txt`. Lokal `bash scripts/modul-paket.sh`
(Ziel `dist/modul-paket/`), auf dem Server im Modulordner
`rm -rf app && unzip -q neo_theme_konfigurator-app-<version>.zip`, danach
`drush cr`. Inhalt wie `scripts/app-uebernehmen.sh` im Modul, aber ohne
Zugriff auf DRUPAL11.

**Versionsanzeige:** Der Header zeigt „Theme v…“ (Version des bearbeiteten
Themes, `state.version`, Theme-Metadaten) und daneben „App <version> ·
<commit>“ (Build, aus `build-info.js`); das Build-Datum steht im Tooltip.

---

## Integration in Drupal

Umgesetzt im Drupal-Modul `neo_theme_konfigurator` (DRUPAL11, 14.10.2026):
Einstieg `/admin/appearance/neo-theme-konfigurator`, Schnittstelle nach der
OpenAPI, Kontrast-Tor in PHP (alle Prüffälle grün), das aktive Theme ersetzt
`css/theme-overrides.css` des Frontend-Themes.

Seit App und Vertrag 1.1.0 (Entscheidungen Frank, 14.10.2026):

- **Kunden-Theme auf NEO-Basis.** Im Drupal-Betrieb arbeitet die App im Set
  „neo“, der Umschalter „Neo / Customer“ ist ausgeblendet. Ein neues Theme
  startet als exakte Kopie des NEO Design Systems, Hell und Dunkel getrennt
  pflegbar. Das veröffentlichte CSS enthält nur Abweichungen
  (`exportAsCSSVars({ nurAbweichungen: true })`) auf den Klassen der Website
  (`.neo-light-theme`, `.neo-dark-theme`, `:root`) — Unverändertes folgt
  weiter dem Design System.
- **NEO-Standard aktivieren.** Fester Eintrag in der Theme-Liste; danach ist
  kein Theme aktiv, die Website zeigt reines NEO.
- **Website-Vorschau.** Nach Speichern, Anlegen und Öffnen sieht die
  angemeldete Person den gespeicherten Stand sofort auf der Website (mit
  Hinweis „Vorschau beenden“); Besucher erst nach Veröffentlichen. Schalter
  „Vorschau an/aus“ und „Website öffnen“ in der Werkzeugleiste.
- **Schriften auf dem Server.** Typografie → Inspector: hochladen
  (woff2/woff/ttf/otf, Recht „veröffentlichen“) oder aus dem Server-Ordner
  des Betriebs, als Body/Heading/Mono zuweisen. Ohne Anfragen an Dritte.
  Google-Fonts-Adressen eigener Schriften kommen als `@import` ins CSS.

App 1.2.0 (Befunde Frank beim Test, 15.10.2026):

- **Markenpaletten in jedem Theme.** Primary, Secondary und Accent sind
  übernommen und änderbar. Primary und Accent ziehen die semantischen
  Farben mit, die auf eine Stufe der Palette zeigen (hell und dunkel,
  `utils/farbskala.js`); das CSS gibt geänderte Skalen als
  `--fnd-neutral-*` (Primary) bzw. `--fnd-accent-*` aus — gleiche Rechnung
  wie `fn.generate-shade-scale()`. Eigene zusätzliche Paletten gibt es im
  Drupal-Betrieb nicht (bisher nur Browser-Speicher).
- **NEO ansehen.** Der NEO-Eintrag der Theme-Liste öffnet den Standard nur
  zum Ansehen (Schreibschutz, Hinweisleiste); Öffnen oder Anlegen beendet es.
- **Typografie.** Schrift je Rolle aus einer Liste (NEO, System, Google,
  Server) mit Wirkung und richtiger Variable; eigene Angabe bleibt möglich;
  Bühne nur Anzeige. Damit die Body-Schrift den Fließtext der Website
  erreicht, braucht neo_fe `--font-body` statt
  `--fnd-typography-fonts-body` (neo_fe 68b1052).
- **Lesbarkeit.** „Add“-Knöpfe und Kartenköpfe der Farb-Arena.

App 1.2.1 (Usability-Audit, 15.10.2026):

- **UX-01:** Öffnen, Laden, Anlegen und „NEO ansehen“ sind kein Undo-Schritt
  mehr, sondern leeren den Verlauf (`verlaufLeeren`). Vorher holte
  „Rückgängig“ direkt nach dem Öffnen die Werte des vorherigen Themes
  zurück, und Speichern schrieb sie in das neue.
- **UX-02:** CSS-Werte aus Eingaben können nicht mehr aus ihrem Block
  ausbrechen: Prüfung am Feld (Font-Stack, Google-Adresse), Sperre im Store,
  Ausgabe nur in der Grammatik der App (`utils/css-wert.js`), Server-Prüfung
  beim Veröffentlichen und bei der Vorschau (Vertrag 1.1.1, 422).

App 1.2.2 (Usability-Audit, Schutz vor Datenverlust, 15.10.2026):

- **UX-05:** „Aktivieren“ und „Jetzt aktivieren“ fragen nach und nennen,
  welches Theme (oder der NEO-Standard) abgelöst wird; „Jetzt aktivieren“ ist
  ein Sekundärknopf.
- **UX-06:** Mit ungespeicherten Änderungen (oder offenem Konflikt) fragt
  der Browser beim Verlassen der Seite nach (`beforeunload`).
- **UX-07:** Der Konfliktdialog nennt Zeit und Person der anderen Änderung
  und rettet die eigene: „Als neues Theme speichern“ (Kopie „… (meine
  Fassung)“) oder „Meine Fassung speichern“ (überschreibt, nach zweitem
  Klick mit Warnung).
- Rote Knöpfe (Gefahr) mit Schrift `on-danger` statt Weiß: 6:1 statt 3:1.

App 1.2.3 (Usability-Audit, Eingaben und Ausgabe, 15.10.2026):

- **UX-03:** Der Store prüft Token-Werte nach ihrer Art
  (`utils/token-pruefung.js`): Länge, Zahl, Farbe, Dauer, Seitenverhältnis,
  feste Bereiche (Opacity 0–1, Grid-Spalten 1–24, Schriftskala-Basis
  10–32 px, Verhältnis 1–1,618, Min ≤ Max). Ungültiges wird nicht übernommen;
  das Feld zeigt die Meldung (`aria-invalid`, `role="alert"`) und wieder den
  letzten gültigen Wert (`utils/feld-meldung.js`).
- **UX-15:** Spacing zeigt und speichert die echten Token-Namen
  (`--fnd-spacing-07` = 32 px). Vorher stand dort px ÷ 4 (`--fnd-spacing-08`).
- **UX-16:** Die Fokusring-Farbe (Hell und Dunkel getrennt) wird als
  `--fnd-focus-ring-color` auf den Theme-Klassen ausgegeben; vorher entfiel
  sie mit „im DS nicht vorhanden“.
- Bekannte Lücke: eigene Spacing-Tokens (`customSpacingTokens`) gehen nur in
  den DTCG-Export, nicht ins CSS. Semantische Abstände, die vor 1.2.3 auf
  Spacing gesetzt wurden, können auf den falschen Schritt zeigen.

App 1.2.4 (Usability-Audit, Farben und Schriften, 15.10.2026):

- **UX-08:** Die 4-Theme-Matrix bringt den Farb-Inspector nicht mehr zum
  Absturz. Ursache: Der bearbeitete Modus wurde aus der Vorschau abgeleitet,
  „matrix“ ergab keine Farbtabelle. Fehleranzeige eines Bereichs auf Deutsch,
  technische Meldung aufklappbar.
- **UX-13:** Eigener Bearbeitungsmodus (`state.bearbeitungsModus`,
  `store.editMode`, `setBearbeitungsModus`): Ein aufgeklapptes Farb-Token zeigt
  „Hell | Dunkel“ mit beiden Werten; der Kopf des Tokens nennt den Modus. Die
  Vorschau Hell/Dunkel stellt ihn mit um, Split und Matrix lassen ihn stehen.
- **UX-14:** Google-Schriften (`utils/google-schrift.js`): Ohne Adresse baut die
  App sie aus der ersten Schrift des Font-Stacks (Stärke 400); Adresse und
  Font-Stack müssen dieselbe Familie nennen; liefert Google die Familie nicht,
  steht „Nicht ladbar“ an der Schrift.

App 1.2.5 (Usability-Audit, Arena der Komponenten, 15.10.2026):

- **UX-09:** Die 4-Theme-Matrix zeigt je Quadrant Set und Modus seines
  Themes (Neo/Customer × Hell/Dunkel). Die KomponentenBuehne gibt sie per
  `provide('vorschauQuadrant')` an die RecipeArena; `vorschauVariablen`
  nimmt dafür ein festes Set.
- **UX-10:** Die Filterleiste wirkt: Die RecipeArena blendet Zellen nach
  Variante, Größe, weiteren Achsen und Zuständen aus (`filterAchse`), zeigt
  „Filter aktiv: x von y Vorschauen“, einen Leerzustand und „Filter
  zurücksetzen“.

App 1.2.6 (Usability-Audit, Finden und Einstellen, 15.10.2026):

- **UX-11:** 34 Komponenten haben keine eigene Token-Gruppe. Wo ihr SCSS die
  Tokens einer anderen nutzt, zeigt der Inspector diese mit Hinweis auf alle
  Mitnutzer (Modal/Alert-Dialog → `--nc-dialog-*`, Navigationsteile →
  `--nc-nav-*`, Checkbox-/Radio-Gruppe → `--nc-group-*`, Text-Blocks →
  `--nc-kicker-*`, Parallax). Sonst ein Leerzustand mit Links zur Foundation
  und zu den Bausteinen; Sync, Suche, Varianten und Aktionen entfallen dort.
- **UX-12:** Die Sidebar-Suche („Bereich oder Token suchen …“) findet
  Bereiche über Namen, Tokens und deutsche Begriffe
  (`navigation/sidebar-suche.js`), nennt den Treffergrund, klappt
  Treffergruppen auf, zeigt „Keine Treffer“, sagt die Zahl an
  (`aria-live`) und leert sich mit Escape.

App 1.2.7 (Usability-Audit, Layout in schmalen Fenstern, 15.10.2026):

- **UX-04:** Unter 1200 px (auch 200 % Zoom) zeigt die App Bühne und
  Inspector als Tabs „Bühne | Inspector“ in voller Breite; die Sidebar ist
  eine 44-px-Leiste und liegt aufgeklappt über dem Inhalt (schließt per
  Schleier, Escape oder Auswahl). Kopfleiste, Drupal-Werkzeuge und
  Arena-Filterleiste brechen um, statt Knöpfe abzuschneiden bzw. Chips zu
  überdecken. Ab 1200 px wie bisher, der Inspector höchstens 45 % breit.

App 1.2.8 (Testlauf Kundentheme NEU, 16.10.2026):

- **B7:** Dialogtitel mit eigener Zeilenhöhe und Laufweite (styles.css gab
  h2 die Werte der Display-Schrift, 51 px Zeilenhöhe), × oben rechts. Gilt
  für alle Überschriften in Kopfleiste, Sidebar, Inspector und Dialogen.
- **C1:** Jede Markenpalette nennt aufklappbar die Farbrollen, die sie auf
  der Website färbt (Primary, Accent); Secondary „wirkt derzeit nicht“.
- **E9:** Schriftdatei hochladen wie „Google-Schrift hinzufügen“: Karte mit
  Plus, Formular erst auf Klick, Familie/Gewicht/Stil aus dem Dateinamen
  (`utils/schrift-datei.js`), nach dem Hochladen zu und leer.
- **E12:** Schnitte haben einen sichtbaren Knopf „Löschen“.
- **UX-35/36/49/50:** Google-Formular deutsch mit Pflichtfeldern und
  Sperrgrund; „Als …“ übernimmt den eingegebenen Stack; Entfernen einer
  Schrift fragt nach und setzt zugewiesene Rollen auf die NEO-Schrift
  zurück; Upload-Fehler im Klartext (rot, `role="alert"`).

App 1.2.9 (Usability-Audit, Block 5a Speichern und Veröffentlichen, 16.10.2026):

- **UX-22:** Veröffentlichen-Dialog mit ungespeicherten Änderungen bietet
  „Speichern und prüfen“; geprüft und veröffentlicht wird derselbe Stand.
- **UX-23:** Kontrastbefunde mit Klarnamen, Farbmustern, Hex und Probe;
  „Farbe ändern“ springt zur Farbrolle im betroffenen Modus.
- **UX-24:** Neue Themes brauchen einen eindeutigen Namen und eine Version
  im Format 1.0.0; die Löschen-Rückfrage nennt Version und Datum.
- **UX-26:** Ein anderswo gelöschtes Theme lässt sich beim Speichern als
  „… (gerettet)“ neu anlegen statt „Nicht gefunden“.
- **UX-27:** Beim Start vergleicht die App den Stand im Browser mit Drupal
  und lädt einen neueren (ohne eigene Änderungen still, sonst mit
  Rückfrage); das geöffnete Theme erneut wählen lädt neu.
- **UX-28:** Abgelaufenes Sicherheits-Token wird einmal neu geholt; sonst
  „Anmeldung abgelaufen“ mit Weg zur Neuanmeldung in einem neuen Tab.
- **UX-47:** Erfolgsmeldung beim Veröffentlichen im Klartext („Besucher
  sehen noch nichts“), Technik aufklappbar.

App 1.2.10 (Usability-Audit, Block 5b Barrierefreiheit der App, 16.10.2026):

- **UX-17:** Fokus geht nicht mehr an `<body>` verloren: Speichern bleibt
  während des Speicherns fokussierbar (`aria-disabled`), Dialoge ohne
  Auslöser geben den Fokus an das zuletzt fokussierte Element zurück
  (`useFokusFalle`), Farbkategorien fokussieren Titel bzw. Karte,
  Hinzufügen-Formulare ihr erstes Feld (`v-fokus`).
- **UX-18:** letzter weißer Gefahr-Knopf (lokaler Lösch-Dialog) mit on-danger.
- **UX-19:** Kleine Texte ≥ 4,5:1 (Bühnen-Beschriftungen, Token-Pills,
  L2-Badges, inaktive Fokus-Zeilen, violette Überschriften); axe
  color-contrast auf neun Bereichen ohne Befund.
- **UX-30/UX-51:** Farbebenen als Tabs (`role="tab"`), Vorschaumodus als
  Radiogruppe (`aria-checked`), Farb-Token mit `aria-expanded`, benannte
  Swatches mit `aria-pressed`, Palettenstufen fokussierbar mit Tooltip,
  eindeutige Schrift-Auswahl je Rolle.
- **UX-46:** Sprunglinks „Zur Navigation / Bühne / Inspector“; die
  scrollbare Bühne ist per Tastatur erreichbar.

App 1.2.11 (Usability-Audit, Block 5c Farben und Tokens, 18.10.2026):

- **UX-21:** HEX-Felder normalisieren Kurzformen („f00“ → #ff0000), melden
  Ungültiges am Feld und holen den letzten gültigen Wert zurück
  (`normalisiereHex`, `meldeUngueltig` mit Feld-Element).
- **UX-29:** Die Sidebar markiert geänderte Foundation-Bereiche (Vergleich
  mit dem DS-Standard); aktiv = Ring, geändert = gefüllter Punkt.
- **UX-32:** Warnsymbol an Farbkategorien nur bei freien Werten, die vom
  NEO-Standard abweichen; am Token „Freier Farbwert“ mit „An … binden“
  (nächste Palettenstufe).
- **UX-33:** „Erhebung“ (Schattenwerte, keine Farben) aus den semantischen
  Farben genommen; Hinweis auf Foundation › Shadow & Elevation.
- **UX-48:** Kategorie und offenes Token der Semantic-Ansicht bleiben beim
  Wechsel zu „Primitive“ und zurück erhalten.
- **UX-57:** Eigene Spacing-Stufen und semantische Abstände gehen ins CSS
  (`abstandZeilen`); Verweise auf fehlende Stufen sind markiert; fluide
  Stufen zeigen „min–max px“ (`spacingFluid` aus den Design-Tokens).

App 1.2.12 (Usability-Audit, Block 5d Arena und Inspector, 19.10.2026):

- **UX-37:** Die Icon-Seite hat einen deutschen Inspector: Er nennt, was auf
  der Website wirkt (Touch-Ziel → `--nc-icon-touch-target`, neu im Export)
  und was nur Vorschau ist (Strichstärke, Strichfarbe, Standardgröße, eigene
  Bibliotheken — die Komponenten setzen diese Werte selbst). Die Bühne
  kennzeichnet diese Abschnitte mit „Nur Vorschau“. Der allgemeine
  Leerhinweis des Inspectors ist deutsch.
- **UX-39:** Die Geometry-Werteauswahl bietet wieder Tokens an (die
  Kategorie hieß im Code „sizes“, im Generator „size“), zeigt nur die
  passende Skala (Padding → Abstand, Rahmenbreite → Rahmen), bleibt im
  Fenster und ist per Tastatur bedienbar (Escape schließt und gibt den
  Fokus zurück). Logik in `utils/geometrie-auswahl.js`.
- **UX-40:** Filter-Chips zeigen Namen statt „0 1 2“: Achsen als Liste
  (tabs, timeline, video …) werden wie in der Arena in Objektform gebracht
  (`achsenAlsObjekt`); Bezeichnungen kommen aus dem Recipe.
- **UX-31:** Farb-Specimens ohne Klick-Optik (Zeiger, Hover- und
  Auswahlrahmen), weil der Klick kein Token öffnet; das Labor vergibt eine
  Komponenten-ID nur auf Komponenten-Seiten. Das Öffnen des Tokens steht auf
  der Roadmap.
- **UX-54:** „Ausprobieren“ beschriftet die einzelne Instanz passend
  („… · Ausprobieren“, Name der Zelle) statt der Matrix-Überschrift; die
  Achsen-Angaben der Matrix entfallen dort.

App 1.2.13 (Roadmap V01 Geräteansicht und Vollbild, 19.10.2026):

- Im Labor-Kopf wählt „Voll · Desktop · Tablet · Handy“ die Fenstergröße
  der Vorschau (1280 × 800, 768 × 1024, 390 × 844 px), dazu ein Knopf
  „Vollbild“ (Escape beendet, der Fokus bleibt am Knopf).
- Feste Größen rendert `BreitenRahmen.vue` per Teleport in einen eigenen
  Frame: Das Design System reagiert auf die Fensterbreite (@media), ein
  schmaler Container zeigt keine Handy-Darstellung. Store, Inject und
  Theme-Variablen bleiben dieselben; die Stile der App werden gespiegelt,
  auch nachgeladene. Der Frame hat eine feste Gerätehöhe und scrollt
  selbst (vh-Einheiten wie auf dem Gerät). Ist die Bühne schmaler als das
  Gerät, wird verkleinert und der Maßstab genannt.
- In der Geräteansicht stehen Beschriftungen über den Zellen, die Arena
  verzichtet auf Rahmen und Innenabstände, seitenbreite Blöcke verlassen
  die feste 1280-px-Hülle (`ra-desktop`).
- Die toten Zustände der alten Breakpoint-Leiste (XS–XXL ohne Bedienung)
  sind entfernt.

App 1.2.14 (Roadmap V02 Hilfe im Komponenten-Inspector, 19.10.2026):

- „Wirkt auf der Website“: oben im Komponenten-Inspector die Blöcke und
  Bereiche der Website, deren Templates das Bauteil verwenden (71 von 138
  Bauteilen). Daten aus `src/data/website-einsatz.generated.js`, erzeugt
  mit `npm run website-einsatz` aus den Twig-Templates von neo_fe und den
  Blocktypen in DRUPAL11 (nur lesend, nur lokal — GitHub-CI kennt DRUPAL11
  nicht; die Datei wird committet).
- Jede aufgeklappte Token-Gruppe nennt, was sie steuert („Steuert Höhe,
  Innenabstand, Eckenradius und Rahmenbreite“), abgeleitet aus den
  Token-Namen (`utils/token-wirkung.js`, über 90 % der 675 Gruppen).
- „Begriffe erklärt“: Gesperrt/Bearbeitbar, Version, Geometrie für Hell
  und Dunkel gleich (vorher „Sync Geometry“), Ebene 1 bis 3, technische
  Namen. Sperr-Dialog deutsch (Korrektur, Erweiterung, Grundlegend).
- „Technische Namen zeigen“ blendet CSS-Variablen und Template-Dateien
  aus (Wahl je Browser).

App 1.2.15 (Roadmap V03 Vorschau öffnet ihre Einstellungen, 19.10.2026):

- In der Ansicht „Zustände“ führt ein Klick auf eine Zelle oder auf ihre
  Beschriftung (ein Knopf, also auch Enter) zu den Token-Gruppen dieser
  Zelle: Der Inspector filtert auf sie, klappt sie auf, scrollt zur
  spezifischsten Gruppe (z. B. „Primary“ statt „Geometry“) und setzt den
  Fokus auf ihren Kopf. „Alle zeigen“ hebt den Filter auf.
- Funktioniert auch im Geräte-Frame (V01); Links in den Vorschauen ändern
  die Route der App dabei nicht.

App 1.2.16 (Roadmap V04 feste Rollen für Bühne und Inspector, 19.10.2026):

- Bühne = Wirkung, Inspector = Eingabe. Radius, Abstände, Größen,
  Fokusring, Seitenverhältnisse, Deckkraft/Ebenen/Bewegung und Icons
  zeigen auf der Bühne `FoundationWirkung.vue` (große Vorschau der
  aktuellen Werte, keine Eingabefelder); die vollständigen Editoren, die
  vorher auf der Bühne lagen, stehen im Inspector. Die doppelten
  generischen Eingaben dort entfallen.
- Flächen: `SurfaceEditor` mit `ansicht="wirkung"` auf der Bühne und
  `ansicht="eingabe"` im Inspector.
- Rahmen, Schatten, Elemente und Themes haben keine Eingaben: Der Inspector
  sagt „Nur Ansicht“ (mit Verweisen, wo sich etwas einstellen lässt), statt
  den Bühneninhalt zu wiederholen.
- Der Fokus-Editor hat die Modus-Wahl Offset/Inset (lag vorher nur im
  generischen Inspector).

App 1.2.17 (Roadmap V05 Templates und Utilities neu geordnet, 19.10.2026):

- Utilities stehen nicht mehr in der Navigation: Hilfsklassen haben keine
  Theme-Werte (so halten es auch die SCSS-Dateien fest). Vorher zeigten
  fünf Einträge dieselbe Magazin-Seite mit leerem Inspector. Alte Links
  führen zur Startseite.
- „Seitenvorlagen“ (vorher „Content Templates“) zeigt alle sechs Skizzen
  in einer Übersicht (`TemplateUebersicht.vue`), der Inspector sagt
  „Nur Ansicht“. Skizzen und Namen deutsch.
- Der Inspector-Kopf nennt bei Seiten ohne eigenen Titel den Namen aus der
  Sektions-Registry statt „Inspector“.

App 1.2.18 (Roadmap V06 Accordion ohne Bedienelemente im Auslöser, 19.10.2026):

- Design System: Checkbox/Radio und Knöpfe stehen nicht mehr im
  `<summary>`, sondern in `.nc-accordion__auswahl` bzw.
  `.nc-accordion__aktionen` neben dem `<details>` (Hülle
  `.nc-accordion__eintrag`). Sie liegen nur optisch in der Zeile des
  Auslösers; neues Token `--nc-accordion-actions-space`. Prefix/Suffix
  bleiben für nicht bedienbare Inhalte (so nutzt die Website das Suffix).
  Recipe accordion 3.5.0, Doku und Spezifikation angepasst.
- Arena: die Varianten „Auswahl“ und „Aktionen“ nutzen das neue Muster;
  Checkboxen und Knöpfe haben eindeutige Namen. axe meldet in der
  Accordion-Arena keine verschachtelten Bedienelemente mehr (vorher 11).

App 1.2.19 (Roadmap V07 Icon-Strichstärken auf der Website, 19.10.2026):

- Design System: 49 feste Strichstärken lesen jetzt
  `var(--fnd-icon-stroke-<stufe>, <bisheriger Wert>)`, Stufe nach
  gerenderter Icon-Größe (xs ≤ 16 px … 2xl ab 36 px). Die Variablen sind im
  DS nicht definiert — ohne Theme bleibt die Website unverändert.
- Konfigurator: Strichstärke je Größe der Bibliothek Tabler (mit ihr zeichnet
  die Website) geht als `--fnd-icon-stroke-*` ins CSS, auch in die
  Arena-Vorschau. Vorgabe ist „Standard (Design System)“ (leer); die
  früheren festen Vorgaben (xs 1, sm/md 1,5 …) bewirkten nichts und werden
  beim Laden auf „Standard“ gesetzt, wenn sie unverändert sind
  (`utils/icon-strich.js`). Strichfarbe, Standardgröße und andere
  Bibliotheken bleiben „Nur Vorschau“.
- Speicher-Vertrag: Werkseinstellung der Striche „Standard“ auch in den
  Prüfvektoren und im PHP-Modul (`Vertrag.php`).

App 1.2.20 (Usability-Audit, Block 5e Sprache und Begriffe, 19.10.2026):

- Begriffsliste und Schreibregeln in `BEGRIFFE.md` (freigegeben): Anrede
  „Sie“, Umlaute, NEO-Standard, Einstellungen (rechte Spalte), Bühne,
  Grundfarben/Farbrollen, Variante NEO · Kunde, Ebenen Objekte · Atome ·
  Moleküle · Organismen, Komponentennamen englisch und ausgeschrieben.
- Eine Quelle für Namen (`navigation/namen.js`): Seitenleiste, Breadcrumb,
  Kopf der Einstellungen und Seitentitel („Eckenradien –
  Theme-Konfigurator“, UX-56) tragen denselben Namen (UX-52). Dubletten in
  der Seitenleiste entfernt, Kürzel ausgeschrieben („Table Cell“, UX-53).
- Eingeklappte Seitenleiste: Symbolleiste der Ebenen mit Namen, aktive
  Ebene markiert, Klick öffnet sie (UX-56).
- Kopfleiste, Dialoge, Status und Meldungen deutsch und in Sie-Form;
  Status „Nur Ansicht“ ohne Recht zum Bearbeiten, Schalter
  „Website-Vorschau“ nennt das Theme, ein Export-Einstieg (UX-20, UX-25).
- Wächter-Test `tests/sprache/`: keine Ersatzschreibung, keine Du-Form,
  keine ersetzten Begriffe in sichtbaren Texten und Meldungen; Namen aus
  einer Quelle.

App 1.2.21 (UX-58 und UX-59: Überlauf auf 390 px, 19.10.2026):

- UX-58 Tabs: Die Contained-Variante hatte keine Überlaufregel und lief auf
  390 px über; ihre Reiter brechen jetzt um (DS `_tabs.scss`, Vorgabe
  „Wrap“ laut Recipe). Die Line-Variante scrollt ihre Leiste wie bisher.
  Recipe tabs 1.0.1: die Vorschauen „Vertical“ und „Size Scale“ nennen die
  Vorgabe-Variante „line“ (vorher ohne Variantenklasse und ohne
  Überlaufregel). Die Website nutzt `nc-tabs` nicht.
- UX-59 Navigationsmenü: In der Geräteansicht entfallen die festen
  1080-px-Rahmen der Arena (`ra-kopf`, `ra-anker--desktop`). Das Design
  System blendet das Menü unter 1200 px aus; statt einer leeren Zelle steht
  dann ein Hinweis (allgemein für jedes ausgeblendete Bauteil).

App 1.2.22 (UX-52 gemeinsames Hinzufügen-Formular, UX-20 Rest, 19.10.2026):

- UX-52: `components/ui/HinzufuegenFormular.vue` für alle sieben Formulare
  „… hinzufügen“ (Eckenradien, Seitenverhältnisse, Deckkraft, Stapelebenen,
  Bewegung, Bewegungseffekte, Abstandsstufen, semantische Abstände):
  sichtbare Beschriftungen, Fokus im ersten Feld, Enter fügt hinzu, Escape
  bricht ab und gibt den Fokus zurück, Fehler am Feld mit `aria-invalid`,
  Ansage nach dem Hinzufügen. Prüfung mit `pruefeNeuenNamen` und
  `pruefeNeuenWert` (Format, Dubletten, Wertart und Bereich) — vorher
  wurden ungültige Namen still umgeschrieben und Werte nicht geprüft.
- UX-20: „Technische Namen zeigen“ sitzt im Kopf der Einstellungen und gilt
  für die ganze App (`composables/useTechnischeNamen.js`, Klasse
  `cfg-ohne-technik`): CSS-Variablen in allen Editoren, Arena-Kennungen und
  Template-Dateien. Verbliebene englische Bezeichnungen und Erklärtexte in
  Editoren, Dialogen und Platzhaltern deutsch; Wächter-Test erweitert.

App 1.2.23 (UX-25 Website-Vorschau mit dem Server abgleichen, 19.10.2026):

- „Website-Vorschau an/aus“ kam nur aus dem Browser. Jetzt fragt die App
  beim Start und bei jeder Rückkehr in den Tab `GET /vorschau` ab
  (`vorschauAbgleichen`): Hat der Server eine Vorschau, zeigt der Knopf
  „an“ mit dem Theme vom Server; wurde sie auf der Website beendet, zeigt er
  „aus“ — auch nach Neuladen (die ID der gesetzten Vorschau liegt im
  Browser).
- Zeigt die Vorschau ein anderes Theme als das geöffnete, nennt der Knopf
  es („· zeigt „Kunde B““) und erklärt, dass sie beim nächsten Speichern
  wechselt.

App 1.2.24 (UX-52 Rest: Formulare für Icons, Paletten und Schriften, 19.10.2026):

- Die drei letzten eigenen Hinzufügen-Formulare nutzen jetzt
  `HinzufuegenFormular`: „SVG-Icon-Bibliothek hinzufügen“ (Icons),
  „Markenpalette hinzufügen“ und „Ergänzende Palette hinzufügen“ (Farben),
  „Google-Schrift hinzufügen“ (Typografie). Überall gleich: Enter fügt hinzu,
  Escape bricht ab und gibt den Fokus an den Knopf zurück, „Hinzufügen“ ist
  nie still gesperrt, Fehler stehen am Feld (`aria-invalid`, Meldung).
- Vorher stillschweigend verworfen, jetzt gemeldet: doppelte Palette (die
  Kennung `--fnd-primitive-<id>` ist über alle Paletten eindeutig), doppelte
  Icon-Bibliothek, ungültiger npm-Paketname, keine HEX-Farbe als Grundton
  (Kurzform `#e06` wird zu `#ee0066`).
- `HinzufuegenFormular` kann jetzt `typ: 'farbe'` (Farbwähler und HEX-Feld
  zeigen denselben Wert), `pflicht` (Sternchen „Pflichtfeld“), `breit` und
  feste Feld-IDs über `id-basis` (`gf-neu-name` usw. bleiben für Tests).
- Paletten zeigen die Stufenvorschau, Schriften die Schriftprobe im Slot
  `vorschau`. Der Sperrgrund-Hinweis der Schrift entfällt.
- Sprache (BEGRIFFE.md): Kompakt-Umschalter und Sprunglink „Einstellungen“
  statt „Inspector“, Fehlermeldungen der Bereiche deutsch, Abschnittsnamen
  im Token-Klassifizierer deutsch. Der Wächter-Test liest jetzt auch
  `panelLabel`, `knopf-text` und `label: '…'` in Skripten.

App 1.2.25 (UX-34 Wirkung einer Paletten-Änderung nachvollziehbar, 19.10.2026):

- Die Bühne im Reiter „Grundfarben“ war leer. Jetzt zeigt sie
  (`GrundfarbenBuehne.vue`) Primär und Akzent mit den 11 Stufen der Website,
  bei geänderter Palette die Stufen des NEO-Standards darunter, und einen
  Website-Ausschnitt in Hell und Dunkel aus den Farbrollen, die beim Ändern
  mitziehen (Überschrift mit Akzentunterstreichung, Link, Auswahl, Knöpfe,
  Karte). Auch im Reiter „Farbrollen“ ohne gewählte Kategorie.
- Konstante Stufenzahl: Angezeigt werden immer die 11 Stufen 50–950
  (`websiteStufen`), wie NEO-Leiter und Website. Die erzeugte Skala hat
  intern weiter 19 Stufen; Mitziehen und „Färbt auf der Website …“ rechnen
  mit ihr. Ergänzende und Systempaletten zeigen ebenfalls 11 Stufen.
- Name folgt dem Wert: Karten heißen nach der Rolle (Primär, Sekundär,
  Akzent); „Neo Lime (NEO-Standard)“ bzw. „Eigene Farbe – NEO-Standard: Neo
  Lime (#…)“ darunter, Kennzeichen „geändert“ und „Akzent auf NEO-Standard
  zurücksetzen“. Auch der Farbwähler der Farbrollen nennt „Akzent · eigene
  Farbe“ (`palettenName`). Feldnamen: „Akzent: HEX-Wert“.
- Technische Namen der Paletten (`--fnd-primitive-…`) folgen dem Schalter
  „Technische Namen zeigen“. Rest-Englisch: „custom“ → „eigen“ (Abstände),
  „Delete palette“ → „Palette entfernen“.

App 1.2.26 (Bühne = Ausschnitt der echten Website, Schritte a–d, 19.10.2026):

Grundsatz (Frank, 19.10.2026): Die Bühne zeigt einen Ausschnitt der echten
Website; Token-Namen nur bei „Technische Namen zeigen“. Vorher geprüft: alle
157 Bühnen per Bild und Messung.

- a) Fehler: Seitenverhältnisse liefen aus ihren Karten — jetzt die echte
  Komponente `nc-aspect-ratio` mit dem Platzhalterbild der Website,
  Hochformate über die Höhe begrenzt. Der Hinweis „Bei dieser Fensterbreite
  blendet das Design System dieses Bauteil aus“ schlug fälschlich an
  (prüfte nur das erste `nc-*`-Element; Navigation und Header nutzen
  Altklassen) — jetzt zählt jeder sichtbare Inhalt der Zelle.
- b) Geräterahmen „Desktop“ als Vorgabe für Objekte, Organismen,
  Seitenvorlagen sowie Text Only, Tab Nav und Card Grid CTA (die Website
  bricht nach der Fensterbreite um, die Bühne ist schmaler als das
  Fenster). Eigene Wahl gilt bis zum Bereichswechsel
  (`ebeneDerSektion` in navigation-builder.js).
- c) HTML-Elemente: echte Überschriften, Fließtext mit Auszeichnungen,
  Listen, Zitat, Tabelle (Compare Table), Code, Bild, Knöpfe und Feld im
  geöffneten Theme; Hell · Dunkel · Nebeneinander · Alle vier.
- d) Themes: derselbe Website-Ausschnitt (Kopf, Badge, Überschrift, Text
  mit Link, Knöpfe, Karte mit Website-Markup, Feld) in NEO · Hell,
  NEO · Dunkel, Kunde · Hell, Kunde · Dunkel.
- Gemeinsamer Baustein `WebsiteAusschnitt.vue`: Theme-Klasse der Website und
  alle Werte des Themes als CSS-Variablen (`vorschauVariablen`).
  `ElementsOverview.vue` und `ThemesOverview.vue` entfallen.
- Dauerhafte Prüfung: `e2e/sektionen.spec.js` prüft je Bereich, dass nichts
  sichtbar aus seinem Behälter ragt und die Seite im Geräterahmen nicht
  breiter als der Rahmen ist. Bekannte Befunde mit Grund in
  `BEKANNTE_UEBERSTAENDE` (Sperrklinke): Footer und Form Actions im Rahmen
  „Desktop“ (Website rechnet mit 100vw).
- Offene Befunde im Design System (Freigabe-Ablauf): Text Only, Variante
  „Scroll“, färbt die Wörter am Ende weiß (`change-color` → `always-light`)
  und ist auf hellem Grund unsichtbar.

App 1.2.27 (Bühne zeigt nur das geöffnete Theme; Bühne = Website geprüft, 19.10.2026):

- Nur das geöffnete Theme (Frank): Ein Kunden-Theme liegt in der Variante
  „neo“; die Variante „Kunde“ gibt es nur lokal (E3). Vorher zeigten Themes-
  Bühne und „Alle vier“ das Kunden-Theme unter „NEO“ und unveränderte
  Standardwerte unter „Customer“. Jetzt (`useVorschauKombinationen`): in
  Drupal Hell und Dunkel des geöffneten Themes, beschriftet mit seinem
  Namen, kein „Alle vier“ (auch nicht per `?modus=matrix`); lokal beide
  Varianten, beschriftet „‹Theme› · NEO/Kunde · Hell/Dunkel“. Flächen:
  Beschriftung und Namen deutsch („Fläche 01“).
- Von unten nach oben: Vergleich Bühne gegen Website (styles.css +
  exportiertes Theme-CSS, Klasse auf `<html>` und `<body>` wie auf der
  Website) nach Änderungen an Grundfarbe, Farbrolle, Grundlage,
  Komponenten-Token und Schrift. Fund: Die Zellen erbten Schrift und 14 px
  der App — jetzt Grundstile des body der Website je Zelle. Dauerhafter
  Browser-Test „Bühne = Website“ (Button, Card, Badge, Input, Alert, Tag).
- Gefunden im Design System (Website, Freigabe-Ablauf): 727 von 784
  farbabhängigen Komponenten-Tokens sind nur auf `:root` aus Farbrollen
  abgeleitet. In einem Bereich mit eigener Theme-Klasse (z. B. dunkler
  Block `.neo-dark-theme.neo-surface` auf heller Seite) behalten sie die
  Werte der Seite — gemessen auf der Startseite in DDEV: Primärknopf,
  Karte, Kartentitel, Eingabefeld mit hellen Werten im dunklen Block.

App 1.2.28 (Export passend zur Vererbung im Design System, 19.10.2026):

- Das Design System deklariert seine Tokens jetzt auf `:root` und per
  `:where()` auf den Theme-Klassen (Vererbung in Theme-Bereichen,
  `fix(tokens)` vom 19.10.2026). Grundlagen- und Komponenten-Werte eines
  Themes stehen deshalb im Export auf `:root, .neo-light-theme,
  .neo-dark-theme` (Variante „Kunde“: `.customer-*`) statt nur auf `:root` —
  sonst überdeckte die Vorgabe am `<body class="neo-light-theme">` den Wert
  des Themes (gefunden vom Test „Bühne = Website“: Knopf-Innenabstand 30 px
  kam nicht an). `wirkSelektor()` in `export/foundation-css.js`, beide
  Exportwege. Vertrag 1.1.0 bleibt: keine `customer-`-Klassen in Drupal; der
  Server erlaubt Selektorlisten. Schon veröffentlichte Themes einmal neu
  veröffentlichen.
- `e2e/vererbung.spec.js`: alle 3 385 Tokens — Bereich mit eigener
  Theme-Klasse = ganze Seite dieses Themes.

App 1.2.29 (Schritt e: Objekte mit echtem Website-Inhalt, 19.10.2026):

- Container, Container Intent, Grid und Section zeigten graue Platzhalter mit
  Maßangaben. Jetzt echter Inhalt (`abschnitt()`, `karte()` in
  `arena-templates/_layout.js`): Überschrift, Text, Knopf und
  Navigationskarten wie auf der Website; Breite, Spalten und Polsterung
  sieht man am Inhalt. Content, Prose, Media Frame, Aspect Ratio und Video
  zeigten schon echten Inhalt.
- Schalter „Hilfslinien“ im Bühnenkopf bei Objekten (`useHilfslinien`, je
  Browser gemerkt): gestrichelte Kanten und die Maßangabe (`data-hilfe`,
  z. B. „Standard-Container: max-width 1536px …“, Spaltenspanne) über dem
  Inhalt. Ohne Schalter keine Umrisse mehr.
- Im Geräterahmen keine zweite Verkleinerung: `ra-massstab` (1600 px) und
  `ra-desktop` (1280 px) zoomen nur noch in der Ansicht „Voll“ — Container,
  Text Only, Tab Nav und Card Grid CTA stehen im Rahmen in voller Breite.
- Tests: Karten und Knöpfe als begründeter Beispielinhalt (kein Teil des
  Recipes), Aufbau-Tests auf den neuen Inhalt, Browser-Test „Schritt e“.

App 1.2.30 (Schritt f: Grundlagen „Auf der Seite“, 19.10.2026):

- Umschalter „Muster · Auf der Seite“ im Bühnenkopf bei Eckenradien,
  Abständen, Größen, Rahmen, Schatten, Deckkraft, Icons, Typografie,
  Fokusring und Flächen (`useGrundlagenAnsicht`, je Browser gemerkt).
  „Muster“ = die bisherigen Kacheln.
- „Auf der Seite“ (`AufDerSeite.vue`): Website-Ausschnitt im geöffneten
  Theme (`WebsiteBeispiel.vue`, auch von der Themes-Bühne genutzt; Abstände
  aus den Tokens). Markierungen gemessen aus den berechneten Stilen und den
  im Ausschnitt aufgelösten Tokens (`utils/auf-der-seite.js`): Nummer am
  Element, Legende darunter (gleiche Werte eine Nummer, „3×“), Innenabstände
  getönt. Fokusring mit denselben Tokens wie der Mixin gezeichnet, ohne der
  App den Tastaturfokus zu nehmen. Folgt Theme-Änderungen sofort.
- Website-Ausschnitt mit 1rem Grundgröße wie die Website (vorher 14 px der
  App; betraf auch HTML-Elemente und Themes).
- Befund im Design System: Die Karte überschreibt `--nc-card-shadow` mit
  einem festen Wert (`_card.scss`, Block „aufgenommen“) — „Auf der Seite“
  zeigt „Schatten (eigener Wert)“; vom Theme nicht änderbar, im Dunkeln
  nicht angepasst.
  Behoben in App 1.2.31 (R10, 20.10.2026), zusammen mit Footer-Spalten,
  Text Only, Papier im dunklen Kundenthema und der Sticky-Leiste der Arena
  Form Actions.

App 1.2.32 (R03: App-Darstellung Hell · Dunkel · Wie System, 20.10.2026):

- Schalter „App-Darstellung“ rechts in der Kopfleiste (Optionsgruppe mit
  Pfeiltasten, je Browser gemerkt, Vorgabe „Wie System“;
  `composables/useAppDarstellung.js`). Setzt am Dokument `data-theme` (schaltet
  die halbe Dunkel-Automatik des Design Systems ab) und
  `data-app-darstellung`.
- `src/app-darstellung.scss`: unter `data-app-darstellung="dunkel"` die
  Werte des dunklen NEO-Themes, gebaut aus denselben Bausteinen wie
  `.neo-dark-theme` (`00-settings/_theme-werte.scss`, ohne eigene
  CSS-Ausgabe; `styles.css` dabei bytegleich). Bewusst nicht die Klasse:
  Sie gestaltet auch Elemente (Links, Fokusring, Markierung).
- App-Farben (`--cfg-*`) werden in jedem Theme-Bereich neu abgeleitet
  (`:root, :where(Theme-Klassen)`): Hilfsbeschriftungen auf der Bühne
  richten sich nach dem Vorschaumodus, nicht nach der App. Neue Tokens
  `--cfg-on-accent`, Tönungen `--cfg-info-*`, `--cfg-success-*`,
  `--cfg-warning-*`, `--cfg-processing-*`, `--cfg-border-subtle`,
  `--cfg-shadow-popover`; rund 110 feste Farben in den Komponenten ersetzt.
- Geräterahmen übernimmt die App-Darstellung nicht (Website-Fenster,
  `data-theme="light"`); Magazin-Vorschau mit eigener Theme-Klasse.
- Prüfungen: `e2e/app-darstellung.spec.js` (Schalter, Werte = dunkles
  NEO-Theme, Bühne unverändert, axe ohne Kontrastfehler im Dunkeln, Bild
  der ganzen App dunkel). Erkundung über alle 157 Sektionen: App-Oberfläche
  in beiden Darstellungen ohne Kontrastfehler, auf der Bühne kein
  zusätzlicher Befund durch die dunkle App.

App 1.2.33 (R05: Kopfleiste mit Menü „Mehr …“, 20.10.2026):

- Die Kopfleiste ist in jeder Breite einzeilig (360–1920 px, lokal und in
  Drupal). Läuft sie über, wandert die seltenste Aktion ins Menü „Mehr …“
  rechts; beim Verbreitern kommt sie zurück (`composables/useKopfMehr.js`,
  gemessen statt fester Breiten). Reihenfolge lokal: Theme löschen,
  Zusammenführen, Exportieren, App-Darstellung, Arbeitsstand, Neues Theme;
  Drupal: Website öffnen, Exportieren, App-Darstellung, Website-Vorschau,
  Veröffentlichen. Immer sichtbar: Theme-Auswahl, Speichern mit Status,
  Rückgängig/Wiederholen.
- `KopfPlatz.vue` verschiebt per `<Teleport>` dieselbe Komponente samt
  Zustand. Untermenüs (Exportieren, Arbeitsstand) klappen im Menü in der
  Liste auf; Escape schließt erst das Untermenü, dann „Mehr …“ (Fokus
  zurück). Unter 768 px: Speichern und „Mehr …“ nur als Symbol (Name
  vorgelesen), Theme-Name gekürzt; unter 1024 px: Status nur als Punkt,
  Version im Menü. Ersetzt das Umbrechen aus UX-04.
- Behebt den Überlauf im Drupal-Betrieb bei 1440 px seit App 1.2.32.
- Tests: `e2e/kopfleiste.spec.js`, `e2e/kopfleiste-drupal.spec.js`
  (einzeilig beim Verbreitern, Verkleinern und frischen Laden; Menü
  bedienbar; axe auf Kopfleiste mit offenem Menü).

App 1.2.34 (R06: erlaubte Bereiche dauerhaft am Feld, 20.10.2026):

- Felder mit festen Grenzen nennen ihren Bereich vor der Eingabe, sichtbar
  und als Beschreibung des Felds (`aria-describedby`; `ui/FeldBereich.vue`):
  Deckkraft 0 bis 1 und Ebenen −1 bis 99999 (je ein Hinweis über der Liste),
  Grid-Spalten 1 bis 24, Schriftskala (Basis 10 bis 32 px, Verhältnis 1 bis
  1,618), im Komponenten-Editor Deckkraft und Schriftstärke nach Token-Typ.
  Vorher nur in der Fehlermeldung (UX-03).
- Texte aus `erlaubterBereich()` in `utils/token-pruefung.js`, derselben
  Quelle wie die Prüfung; Hilfetexte der Hinzufügen-Formulare ebenso.
  ids je Instanz eindeutig (`useId`) — der Typografie-Editor steht auf der
  Bühne und in den Einstellungen.
- Tests: `e2e/feld-bereich.spec.js` (sichtbar, vorgelesen, nicht im
  Feldnamen, ids eindeutig), `tests/utils/erlaubter-bereich.test.js`.

App 1.2.35 (R07, Teil 1: Entwicklungswerkzeuge, 20.10.2026):

- TypeScript 7.0.2 (mit den JSDoc-Anpassungen aus `fix/jsdoc-typen-ts7`),
  Pinia 4.1.0, happy-dom 21.0.3, Playwright 1.64.1 (Chromium 156; Docker
  `playwright:v1.64.1-noble`). Typprüfung, Unit-, Ende-zu-Ende- und
  Bildvergleiche unverändert grün; Baselines passten ohne Neuschreiben.
- Teil 2 folgte mit App 1.2.36, nachdem Node lokal auf 24 gehoben war.

App 1.2.36 (R07, Teil 2, 20.10.2026, Node 24):

- Vite 8.3.4 (Rolldown; Bau 1,1 s statt 2,9 s), @vitejs/plugin-vue 6.0.10,
  Vitest 5.0.5 (auch an der Wurzel; dort mit Storybook gemeinsam Vite
  6.4.1), ESLint 10.13 mit @eslint/js 10, @axe-core/playwright 4.14.
- Konfigurationen mit `import.meta.dirname` und `node:`-Importen statt
  `__dirname` (Warnung von Vite 8 zum künftigen nativen Konfigurationslader).
- Vitest 5: `pool: 'threads'` — mit dem Standard „forks“ 58–66 s statt
  52 s (Vitest 4) und unter Last Zeitüberschreitungen; mit Threads 41 s.
- axe 4.14 prüft WCAG 2.5.3 (Beschriftung im Namen): Die Zusatzzeile der
  Einträge in „Themes in Drupal“ steht jetzt neben dem Knopf (gestreckter
  Knopf, als Beschreibung vorgelesen); der Name des Vorschau-Knopfs beginnt
  mit dem sichtbaren Text („Website-Vorschau an — Vorschau von …“).

App 1.2.37 (Schriftrollen und Button-Abstand, 20.10.2026):

- Neue Schriftrolle „Bedienelemente“ (`--font-ui`, Standard
  `var(--font-body)`): Karte unter Typografie, Auswahl Body · Heading · Mono.
  Gilt für Buttons, Formularfelder, Badges, Chips, Tags, Brotkrumen und
  Seitenzahlen.
- Schriftfamilie einer Komponente (Token-Typ `fontFamily`, z. B.
  `--nc-button-font-family`) wählt eine Rolle statt Freitext
  (`editors/SchriftRolleWahl.vue`); ein eigener Font-Stack bleibt als
  „Eigene Angabe“ möglich. Prüfung in `utils/token-pruefung.js`.
- Im Design System lag die Schriftfamilie dieser Komponenten vorher fest
  (`font-family: inherit` nach der Angabe), auch das bisherige
  `var(--font-mono)` bei Chip und Tag war wirkungslos. Standard bleibt
  neutral: 0 von 72 Seiten weichen ab (1280 und 390 px).
- „Icon Gap“ am Button (`--nc-button-gap`) war wirkungslos, weil die Größe
  MD den Abstand immer überschrieb. MD folgt jetzt „Icon Gap“.
- Bühne: `--font-ui` wird am Vorschau-Element neu deklariert
  (`lib/vorschau-variablen.js`), damit eine Schrift aus dem Store dort ankommt.
- Tokens-Studio-Export: Schriftrollen als Verweis (`{foundation.typography.font-ui}`).
- Tests: `e2e/schrift-rolle.spec.js` (gemessen auf der Bühne),
  `tests/components/schrift-rolle-wahl.test.js`.

App 1.2.38 (R12: Wirkungsprüfung als Test, Hinweis am Feld, 20.10.2026):

- `npm run e2e:wirkung`: Je Komponente mit Bühne bekommt jedes Token einen
  Prüfwert; gemessen wird, ob sich der berechnete Stil der Bühne ändert
  (`e2e/wirkung.spec.js`, Projekt `wirkung`). Ob das CSS das Token liest,
  steht im Quelltext der Stylesheets (nicht in `cssText`: Kurzformen wie
  `transition` verlieren dort den Namen).
- `scripts/wirkung.mjs` ordnet jedes Token ein (wirkt, zustand, ohne-wirkung,
  unbenutzt, ohne-pruefwert, ohne-buehne) und hält den Stand in
  `src/data/token-wirkung.json` fest. Ratsche: Kein Token darf schlechter
  werden, neue Tokens dürfen nicht tot sein (`--pruefen`, in der CI);
  Verbesserungen mit `--setzen` festschreiben.
- Stand 20.10.2026: 2661 Tokens — wirkt 1751, Zustand/Bewegung 182, ohne
  Prüfwert 120, ohne Wirkung 236, unbenutzt 130, ohne Bühne 242.
- Komponenten-Editor: Werte „ohne-wirkung“ und „unbenutzt“ tragen das
  Kennzeichen „wirkt derzeit nicht“ mit Erklärung (`wirkungsHinweis()` in
  `utils/token-wirkung.js`).
- Tests: `tests/utils/wirkungs-hinweis.test.js`, `e2e/schrift-rolle.spec.js`.

Ursprünglicher Vorschlag (ADR-004):

1. Release-ZIP in ein Drupal-Modul der Config Tools übernehmen und JS/CSS
   aus `theme-configurator/assets/` als Library registrieren.
2. Admin-Route mit `<div id="app"></div>`; vor dem App-Skript
   `window.NEO_KONFIGURATOR` setzen (aus `drupalSettings`: `speicher:
   'drupal'`, `basisUrl`, `csrfToken`, `rechte`).
3. REST-Endpunkte nach der OpenAPI-Datei umsetzen (ADR-002: Config Entity
   ohne Revisionen, schlanker REST-Controller, Abweichungen vom Standard,
   If-Match/Inhalts-Hash, Kontrast-Tor serverseitig mit 422).
4. Veröffentlichtes CSS über einen Override in der Theme-Library ausliefern.

Offene Umsetzungsanforderungen (ADR-002): `config_ignore` für die
Theme-Konfiguration, Library-Override mit Ablagepfad und Cache-Leerung,
Schema-/Größenprüfung und Kontrastprüfung in PHP, Permissions.

---

App 1.2.39 (I06 Phase 3: Flächenliste der Hauptnavigation, 06.11.2026):

- Komponente Navigation Tab Mega › Farben: „Fläche“ (`nc-nav-flaeche`, neuer
  Steuerelement-Typ `flaeche` in `data/design-tokens.json`,
  `src/components/editors/FlaechenEditor.vue`, Logik in `src/utils/flaeche.js`).
  `nc-nav-bg` bleibt die freie Farbe der alten `.nc-nav`, deren Schrift keiner
  Fläche folgt; die Fläche hat in der Hauptnavigation Vorrang.
- Vier Flächen: Standard (schreibt nichts), Sekundär, Invertiert, Akzent. Jede
  setzt Leiste, Panels und mobiles Menü gemeinsam, mit Text, Nebentext, Linie,
  Hover und Fokus. Tertiär fiel nach der Kontrastmessung weg.
- Gilt für beide Varianten. Die neuen Werte `nc-nav-fg`, `-muted`, `-line`,
  `-surface`, `-hover`, `-focus` stehen nicht an `:root`, ohne Fläche gelten
  die Rückfälle im SCSS.
- Die Komponente Hauptnavigation zeigt jetzt auch die Werte der Gruppe `nav`.
- Prüfung: `e2e/flaechen.spec.js` misst Fläche und Kontrast (axe) je Fläche,
  Thema und Variante; `tests/utils/flaeche.test.js`.
- Arena (I06 Phase 4): Specimens „Zentriert — Desktop“ und „Zentriert — Mobil“
  zeigen die Variante, die übrigen bleiben Standard.
- Variante zentriert (I06 Phase 4b): Button-Typ des Übersichtslinks
  (`nc-nav-uebersicht-knopf`, dasselbe Steuerelement wie die Fläche, Typen folgen
  der Fläche); Specimen „Zentriert — Teaser“ zeigt Medium und bündige Höhe.

Content Feed (I11 Phase 1, 19.11.2026, ohne App-Version — Daten und Arena-Vorlagen, wie I06 Phase 4):

- Neue Gruppe „Content Feed“ (`content-feed`, Aktuelles auf der Website) mit den Untergruppen
  „Abstände“ (`nc-content-feed-gap`, `-filter-gap`) und „Wischleiste (Handy)“
  (`nc-content-feed-track-item`, `-track-gap`). Arena aus
  `data/content-feed-recipe.json` (Specimens Startseite, Übersicht, Wischleiste).
- Card bekommt die Untergruppe „Datums-Abzeichen“ (`nc-card-date-badge-*`:
  Fläche, Text, Radius, Innenabstand, Abstand zum Rand, Schatten, Größe Tag).
- Arena: Vorlage `src/arena-templates/content-feed.js` (Spalten an der Liste,
  nicht an der Wurzel) und Zusatz-Muster „Datums-Abzeichen“ in der Card-Arena
  (`card.js`, nur Bühne), damit die Wirkungsprüfung die neuen Card-Werte sieht.
- Die Umschaltung zur Wischleiste folgt der Breite des Feeds (Container-Schwelle
  `content-feed-track`, 600 px) und ist nicht einstellbar.
- Ausprobieren (I11 Phase 2): „Mehr laden“ lädt über das Behavior
  `content-feed` aus neo-behaviors zwei Karten aus einer eingebetteten
  zweiten Seite nach (data-URL in der Vorlage), mit Fokus und Statuszeile wie
  auf der Website.
- Auf der Website noch ohne Träger; der Drupal-Block `neo_content_feed` folgt.

Bilder einfärben (I12, 20.11.2026, ohne App-Version — Daten, Arena-Vorlage, Prüfung):

- Card bekommt die Untergruppe „Bilder einfärben“: vier Töne
  (`nc-card-medien-ton-gruen`, `-aqua`, `-lime`, `-forest`) und den Schwarzpunkt
  (`nc-card-medien-schwarzpunkt`, Vorgabe 0.26). Auf der Website wirken sie, wo
  ein Card-Grid oder eine Karte `data-medien-ton` trägt (Drupal: Feld „Bilder
  einfärben“ am Card-Grid, je Karte „Bild einfaerben“ im Karten-Editor).
- Arena (Phase 2): Zusatz-Muster „Bilder einfärben“ in der Card-Arena (`card.js`,
  nur Bühne) — je Ton eine Karte, dazu eine Karte „aus“ im grünen Bereich.
- Schwarzpunkt bei der Eingabe nur 0 bis 0,9 (`token-pruefung.js`, Hinweis am
  Feld): Der Filter rechnet mit 1 / (1 − Schwarzpunkt), bei 1 fiele er ganz weg.
  Import, Browser-Speicher und Laden aus Drupal prüfen Komponentenwerte nicht
  auf Bereiche (gilt für alle, siehe BACKLOG).
- Wirkungsprüfung (Phase 3): Die Töne bekommen einen Prüfwert (Standard ist ein
  Primitiv, der Name enthält kein „color“) und wirken auf der Bühne; der
  Schwarzpunkt wird mit 0.5 statt 7 gemessen, damit der Filter gültig bleibt.

Bilder einfärben auch an Card CTA (I14, 21.11.2026, ohne App-Version — Daten, Inspector):

- Card › Bilder einfärben gilt auch für die Karten im Card Grid CTA (Komponente
  card-cta, Bild und Video): Töne und Schwarzpunkt sind geteilt, card-cta hat
  keine eigenen Werte. Die Untergruppe sagt das in einer eigenen Zeile unter der
  Überschrift: „Gilt für Card und Card CTA (Card Grid CTA).“
- Neu dafür: Eine Token-Gruppe im Recipe kann `hinweis` tragen
  (`styling.tokenGroups.<id>.hinweis`, Schema `data/recipe-schema.json`). Der
  Inspector zeigt den Satz unter dem Kurztext der Gruppe; Werte der Gruppe, die
  unter „Weitere Einstellungen“ ohne Gruppenüberschrift stehen (hier der
  Schwarzpunkt), tragen ihn in ihrer Zeile (`ComponentEditor.vue`, Test
  `tests/components/i14-gruppen-hinweis.test.js`). Gruppen ohne Hinweis
  bleiben wie bisher.
- Die Bühne der Card zeigt den Ton weiter an Card-Karten; card-cta hat in der App
  keine eigene Bühne für das Einfärben.

Blog-Artikel (I15 Phase 1, 22.11.2026, ohne App-Version — Daten und Arena-Vorlagen, wie I11 Phase 1):

- Neue Gruppe „Byline“ (`byline`, Autorenzeile) mit den Untergruppen „Foto“
  (`nc-byline-gap`, `-photo-size`, `-photo-size-sm`, `-initials-size`,
  `-initials-size-sm`) und „Name und Angaben“ (`nc-byline-font-size`,
  `-font-size-sm`, `-name-color`, `-name-weight`, `-meta-color`). Das Foto ist
  der Avatar; die Byline setzt nur seine Größe.
- Neue Gruppe „Teilen-Leiste“ (`share-bar`) mit „Leiste“ (`nc-share-bar-gap`,
  `-padding-block`, `-border-width`, `-border-color`, `-label-color`,
  `-icon-color`) und „Blase an der Textstelle“ (`nc-share-bar-popover-bg`,
  `-color`, `-radius`, `-padding`, `-shadow`, `-arrow`). Die Knöpfe sind
  Ghost-Icon-Buttons; ihre übrigen Werte stehen unter Button.
- Neue Gruppe „Blog-Artikel“ (`blog-article`, Template-Variante
  `t-article--blog`) mit „Fließtext und Spalte“ (`nc-blog-article-font-size`,
  `-line-height`, `-measure`, `-gap`), „Kopf“ (`-category-color`,
  `-subtitle-size`, `-subtitle-color`) und „Bild, Zitat und Markierung“
  (`-figure-bleed`, `-caption-color`, `-quote-size`, `-quote-border-width`,
  `-quote-border-color`, `-mark-bg`).
- Arena: Vorlagen `src/arena-templates/byline.js`, `share-bar.js` und
  `blog-article.js`; das gemeinsame Markup steht in `_blog.js` (daraus auch
  `data/markup/*.html` und die Doku-Beispiele). Die Blase hat in Phase 1 nur
  ihr Aussehen; „Ausprobieren“ kam mit dem Behavior `share-bar` (Phase 3).
- Auf der Website noch ohne Träger; die Artikel-Vollansicht folgt in Phase 5.

Magazin im Content Feed (I15 Phase 2, 22.11.2026, ohne App-Version — Daten und Arena-Vorlage, wie Phase 1):

- Gruppe „Content Feed“ (`content-feed`) bekommt die Untergruppe „Magazin“
  (`magazin`) mit `nc-content-feed-magazin-title-size`, `-intro-color`,
  `-intro-width`, `-rule-width`, `-rule-color`, `-feature-width`,
  `-feature-title-size`, `-top-gap`, `-side-gap`, `-side-media-size`,
  `-side-title-size` und `-subhead-size`. Sie wirken nur in der Darstellung
  `nc-content-feed--magazin`; der Standard-Feed ändert sich nicht.
- Recipe content-feed 1.3.0: neue Achse „Darstellung“ (`display`) mit
  Standard (Vorgabe) und Magazin, Specimen „Magazin (Blog-Startseite)“. Neue
  Container-Schwelle `content-feed-magazin` (640px): darüber Aufmacher und
  Nebenbeiträge nebeneinander, darunter gestapelt, keine Wischleiste.
- Arena: `src/arena-templates/content-feed.js` zeigt bei display=magazin das
  Markup aus `magazin()` in `_blog.js` (daraus auch die Fassung „Magazin“ in
  `data/markup/content-feed.html` und das Doku-Beispiel). „Mehr laden“ hängt
  in „Ausprobieren“ wie im Standard die eingebettete zweite Seite an.
- Auf der Website noch ohne Träger; die Blog-Startseite folgt in Phase 6.

Teilen-Leiste mit Verhalten (I15 Phase 3, 22.11.2026, ohne App-Version — Arena-Vorlage und Tests, wie I11 Phase 2):

- Arena share-bar: „Ausprobieren“ zeigt je Specimen die Leiste mit zwei
  Absätzen Artikeltext (`[data-teilen-text]`) in einem `<article>`. Das
  Behavior `share-bar` aus neo-behaviors (0.22.0, `teilen.js`) verdrahtet
  Teilen (ohne Web Share ausgeblendet) und Link kopieren; eine markierte
  Stelle ab drei Wörtern öffnet die Blase mit „Zitat teilen“ und „Link
  kopieren“ (Adresse mit `#:~:text=`). Tab führt hinein, Escape schließt.
- Markup in `_blog.js`: `data-teilen` am Teilen-Knopf, `data-teilen-kopieren`
  an Link kopieren, `data-teilen-text` am Fließtext des Blog-Artikels.
- Tests `tests/behaviors/share-bar.test.js`; neue Oberflächentexte in
  `BEGRIFFE.md` (Zitat teilen, Link kopiert, Textstelle teilen, Adresse mit
  Textstelle).

Story Gallery: eigene Tokens wirken (I16 Phase 1, 23.11.2026, ohne App-Version — nur Daten in `data/design-tokens.json`):

- Bisher wirkte kein Feld der Gruppe „Story Gallery“ (Muster R11):
  `_story-gallery.scss` las Titel, Text, Farben und Abstände aus anderen
  Quellen. Jetzt liest sie nur `--nc-story-gallery-*`; Größe, Gewicht und
  Zeilenhöhe laufen über die Weiche `--_block-*`, weil `_block-roles.scss` sie
  sonst überschreibt (Muster R14).
- Sechs neue Felder: „Kartenabstand (Handy)“ (`nc-story-gallery-gap-mobile`),
  „Abstand Bild zu Titel“ (`-caption-gap`), „Abstand Titel zu Text“
  (`-title-gap`), „Zeilenhöhe Titel“ (`-title-line-height`), „Zeilenhöhe Text“
  (`-desc-line-height`), „Pfeilfarbe“ (`-paddle-color`).
- Neue Vorgaben: Kartenabstand `--fnd-spacing-06` (auf der Website 22 statt
  58 px bei 1280), Titel `--fs-xl` halbfett, Text `--fs-base`, Textfarbe als
  Mischung aus `text-primary` und `text-secondary` (Kontrast 11,17 statt 6,77).
  Auf `/` gemessen: alle geänderten Werte wirken.

Story Gallery: Raster und gemeinsame Grundlinie (I16 Phase 2, 23.11.2026, ohne App-Version — nur Daten in `data/design-tokens.json`):

- Vier neue Felder in „Story Gallery“: „Schmalstes Kartenformat“
  (`nc-story-gallery-ratio-min`, 0,75 = 3:4) und „Breitestes Kartenformat“
  (`-ratio-max`, 1,5 = 3:2) begrenzen das Seitenverhältnis aus dem Inhalt;
  „Spaltenbreite (Zeichen je Zeile)“ (`-caption-max-width`, 38ch) begrenzt
  die Bildunterschrift; „Titelzeilen“ (`-title-lines`, 2) gibt jedem Titel gleich
  viel Raum, damit alle Beschreibungen auf einer Höhe beginnen.
- Auf `/` und `/musterseite-bauteile` gemessen (1280 und 390, mit und ohne
  JavaScript): Beschreibungen auf einer Höhe, Verhältnis 0,75 bis 1,5,
  bis 52 Zeichen je Zeile (38ch ist die Breite von 38 Nullen).

Story Gallery: Medienfläche für alle Bilder (I16 Phase 3, 23.11.2026, ohne App-Version — nur Daten in `data/design-tokens.json`):

- Neue Untergruppe „Medienfläche“ in „Story Gallery“: „Medienfläche – Farbe“
  (`nc-story-gallery-stage-bg`, Mischung aus 12 % `background-accent` und
  `background-tertiary`, folgt dem Thema), „Medienfläche – Innenabstand“
  (`-stage-padding`, `--fnd-spacing-07`), „Bildschirm – Ecken oben“
  (`-stage-radius`) und „Bildschirm – Schatten“ (`-stage-shadow`).
- Jedes Medium (Bild, Browser-Rahmen, Video) steht mit Innenabstand oben und
  seitlich auf der Fläche; eine Ebene darüber deckt gezoomte Bilder ab und
  wirft den Schatten. Begriff „Medienfläche · Bildschirm“ in `BEGRIFFE.md`,
  weil „Bühne“ die Vorschaufläche der App bezeichnet.

Story Gallery: Kopf und gemeinsame Kante (I16 Phase 4, 23.11.2026, ohne App-Version — nur Daten in `data/design-tokens.json`):

- Neue Untergruppe „Kopf“ in „Story Gallery“: „Kopf – Titelgröße“
  (`nc-story-gallery-head-title-size`, `--fs-3xl`) und „Kopf – Abstand zur
  Galerie“ (`-head-gap`, `--fnd-spacing-10`) und „Inhaltsbreite bei voller
  Breite“ (`-content-max-width`, `--container-xwide`). Sie gelten nur für den
  Sektionskopf direkt vor der Galerie; der Kopf steht dort immer linksbündig.
  In einem Container mit voller Breite rücken Kopf und Spur ab 1920 px auf die
  Kante der übrigen Inhalte (sonst klebten sie am Fensterrand).
- Die Spur hat keinen eigenen Einzug mehr; erste Karte und Kopftitel stehen
  auf derselben Kante, mit und ohne Endlos-Modus
  (`npm run pruefen:sg-kante`).

Story Gallery: Fußleiste mit Fortschritt (I16 Phase 5, 23.11.2026, ohne App-Version — Daten und Arena-Vorlage):

- Neue Untergruppe „Fußleiste“ in „Story Gallery“: „Fußleiste – Abstand zur
  Galerie“ (`nc-story-gallery-footer-spacing`), „Fußleiste – Abstand Balken
  zu Pfeilen“ (`-footer-gap`), „Fortschritt – Stärke“ (`-progress-height`),
  „Fortschritt – Spur“ (`-progress-track`) und „Fortschritt – Balken“
  (`-progress-bar`). Begriff „Fußleiste · Fortschritt“ in `BEGRIFFE.md`.
- Bei „Pfeile: unten“ und im Endlos-Modus zeigt die Galerie unten links einen
  dünnen Fortschrittsbalken und rechts die Pfeile, auch auf dem Handy; die
  Overlay-Pfeile ohne Endlos-Modus bleiben. Die Vorschau zeigt die Fußleiste
  entsprechend (Balken statisch bei einem Viertel).
- Prüfung auf der Website: `npm run pruefen:sg-orientierung`.

Story Gallery: alle Felder deutsch (I16 Phase 7, 23.11.2026, ohne App-Version — nur Daten in `data/design-tokens.json`):

- Die 13 älteren Felder heißen jetzt „Kartenhöhe“, „Kartenabstand“, „Ecken
  der Medienfläche“, „Titelgröße“, „Titelgewicht“, „Titelfarbe“,
  „Textgröße“, „Textfarbe“, „Pfeilgröße“, „Pfeilfläche“, „Pfeilschatten“,
  „Pfeile – Deckkraft gesperrt“ und „Mauspfeil – Deckkraft (Endlos-Modus)“
  (vorher „Card Height“, „Gap“, „Radius“, „Title Size“ … „Cursor Paddle Is
  Visible Opacity“). Token-Namen und Werte unverändert.

Story Gallery: Kartenhöhe auf dem Handy (I18 Phase 8, 24.11.2026, ohne App-Version — Daten und Arena-Vorlage):

- Geometrie: drei neue Felder „Kartenhöhe (Handy)“
  (`nc-story-gallery-card-height-mobile`, 280px), „Nächste Karte sichtbar
  (Handy)“ (`nc-story-gallery-peek-mobile`, `var(--fnd-size-xs)` = 24 px) und
  „Schmalstes Kartenformat (Handy)“ (`nc-story-gallery-ratio-min-mobile`, 1).
- Die Höhe gilt für die Medienfläche, nicht für die ganze Karte. Bis 768 px
  ist keine Karte breiter als der Scroller minus „Nächste Karte sichtbar“
  (bei 390 px: 334 px); unter etwa 328 px Fensterbreite hat diese Grenze
  Vorrang vor dem schmalsten Format.
- Bisher wirkte die Handy-Höhe nie: Drupal setzte `--sg-card-height` inline.
  Twig und Arena-Vorlage setzen jetzt `--sg-card-height-block`.
- Wirkung: „Kartenhöhe (Handy)“ und „Nächste Karte sichtbar (Handy)“ wirken;
  „Schmalstes Kartenformat (Handy)“ ohne Wirkung in der Vorschau (keine
  Hochkant-Karte), auf der Website gemessen mit `npm run pruefen:sg-handy`.

Story Gallery: Anordnung auf der Fläche (I18 Phase 9, 24.11.2026, ohne App-Version — Recipe und Arena-Vorlage):

- Neue Achse „Anordnung“ in der Vorschau: unten (bisher), rechts, links,
  ganz. Auf der Website wählt die Redaktion sie je Karte im Karten-Editor
  von Drupal („Anordnung auf der Fläche“, vier Knöpfe mit Bildchen); ohne
  Wahl zeigt ein Hochformat den ganzen Screen.
- Keine neuen Tokens: die Anordnung nutzt die Felder der Untergruppe
  „Medienfläche“ (Innenabstand, Ecken, Schatten). Prüfung auf der Website:
  `npm run pruefen:sg-anordnung`.

Shot: schlichte Rahmen und Telefon (I18 Phase 10, 24.11.2026, ohne App-Version — Daten, Recipe 1.2.0, Arena-Vorlage):

- „Browser-Rahmen“ schlicht und überall (E7 Frank, auch Feature-Liste):
  „Leiste — Fläche/Linie/Punkte“ jetzt aus der Semantik (surface-elevated,
  border-hairline, border-primary), „Rahmen — Schatten“ `var(--fnd-shadow-lg)`,
  „Leiste — Innenabstand“ aus der Abstandsskala. Die Adresse erscheint nur,
  wenn die Karte eine nennt.
- Neue Untergruppe „Telefon-Rahmen“: „Telefon — Randbreite“, „— Ecken“,
  „— Farbe“, „— Seitenverhältnis“ (`nc-shot-phone-*`). Vorschau-Achse
  „Rahmen“ hat den Wert „telefon“. Ohne Rahmenart wird ein Hochformat zum
  Telefon, sonst zum Browser.
- Wirkung: die Telefon-Tokens „ohne Wirkung“ bzw. „ohne Prüfwert“, weil die
  Vorschau im Grundzustand den Browser-Rahmen zeigt; auf der Website gemessen
  mit `npm run pruefen:sg-rahmen`.

Story Gallery: Kartenflächen zur Wahl (I18 Phase 11, 24.11.2026, ohne App-Version — nur Daten):

- Medienfläche: vier neue Felder „Fläche „Akzent““, „„Neutral““, „„Hell““,
  „„Dunkel““ (`nc-story-gallery-stage-bg-{akzent,neutral,hell,dunkel}`);
  „Medienfläche – Farbe (Vorgabe)“ zeigt auf „Akzent“.
- Auf der Website wählt die Redaktion die Fläche im Block („Kartenfläche“,
  Drupal-Feld) und je Karte im Karten-Editor: Vorgaben, ergänzende Paletten
  (alle Stufen, ohne Neo Blue/Neo Darkblue) oder ein eigener Farbwert.
  Prüfung: `npm run pruefen:sg-flaeche`.

Hero: Variante Wortwechsel (I19 Phase 1, 24.11.2026, ohne App-Version — Daten und Arena-Vorlage, wie I16 Phase 5):

- Komponente Hero: neue Variante „wortwechsel“ (Recipe 2.6.0) mit der
  Token-Gruppe „wortwechsel“ — 52 Tokens `--nc-hero-ww-*` (Claim, Kicker,
  Untertitel, Bühne, Web- und App-Screen, Laufleiste, Leuchten). Eigene
  Untergruppe und Feldtexte in der App folgen in Phase 4.
- Arena: `src/arena-templates/hero.js` zeichnet die Variante mit
  Platzhalterbildern, drittem Claim aktiv und zwei erledigten Segmenten;
  Test in `tests/arena/layout-block.test.js`.
- Wirkungsstand festgeschrieben (`src/data/token-wirkung.json`): wirkt 2018
  (vorher 1970); von den 52 neuen Tokens wirken 48, vier ohne Prüfwert
  (`-accent-alt`, `-columns`, `-web-ratio`, `-phone-ratio`; BACKLOG).
- Prüfung auf der Website: `npm run pruefen:hero-ww`.

Hero: Wortwechsel bewegt sich (I19 Phase 2, 24.11.2026, ohne App-Version — nur Daten):

- 17 weitere Tokens der Gruppe „wortwechsel“ für die Bewegung, darunter
  „Wortwechsel — Dauer je Claim“ (`--nc-hero-ww-duration`, 5 s; das Verhalten
  `hero-wortwechsel` liest sie), Buchstaben-Aufbau, Überblenden, Einfahren der
  App, Umlauf des Leuchtens. Die Arena zeigt den ruhenden Zustand; die
  Wirkungsprüfung führt die Dauern als „Zustand“.
- Verhalten `hero-wortwechsel` (neo-behaviors 0.23.0, Recipe hero 2.7.0):
  Takt, Start/Pause, reduzierte Bewegung, Rahmen-Ausgleich, Füllen; Tests in
  `tests/behaviors/hero-wortwechsel.test.js`.

Laufband und Logo-Leiste: Pause-Knopf wie die Story-Gallery-Pfeile (I19 Phase 3, 24.11.2026, ohne App-Version — nur Daten):

- Komponente Laufband, Untergruppe „Pause-Knopf“: neu „Pause-Knopf — Fläche“
  (`nc-marquee-pause-bg`), „— Schatten“ (`-shadow`) und „— Schatten (Hover)“
  (`-shadow-hover`). Größe und Farbe zeigen jetzt auf die Pfeil-Tokens der
  Story Gallery.
- Entfernt: `nc-marquee-pause-padding-inline`, `-gap`, `-font-size`,
  `-border` (der Knopf hat keinen Rand und keine sichtbare Beschriftung
  mehr). Gespeicherte Werte dieser Tokens verwirft die App beim Laden mit
  Hinweis (wie seit R14 Paket 5).
- Wirkungsstand festgeschrieben (`src/data/token-wirkung.json`).

Hero: Untergruppen Wortwechsel (I19 Phase 4, 24.11.2026, ohne App-Version — Daten und Arena-Vorlage):

- „Hero“ hat zwei neue Untergruppen: „Wortwechsel“ (52 Felder: Claim,
  Kicker, Untertitel, Screens, Web- und App-Screen, Laufleiste, Leuchten)
  und „Wortwechsel · Bewegung“ (17 Dauern und Kurven, darunter „Dauer je
  Claim“). Drei Feldnamen sagen „Screens“ statt „Bühne“ (BEGRIFFE.md).
- Neue Begriffe in `BEGRIFFE.md`: Wortwechsel, Claim, Screens · Web-Screen ·
  App-Screen, Laufleiste · Segment, Leuchten.
- „Abspielen“ in der Hero-Arena bindet in der Zelle „wortwechsel“ das
  Verhalten `hero-wortwechsel`; die eingestellte Dauer je Claim gilt dort
  (gemessen in Chromium: 1,2 s am Theme-Bereich → Wechsel nach 1242 und
  2444 ms).

Hero: Wortwechsel ohne Lichtschein (15.12.2026, ohne App-Version — Daten und Arena-Vorlage):

- Entfernt: das Leuchten hinter den Screens samt `nc-hero-ww-glow-opacity`,
  `-glow-blur`, `-glow-duration` und `nc-hero-ww-accent-alt` (Entscheidung
  Frank). Untergruppen jetzt 49 und 16 Felder. Gespeicherte Werte verwirft
  die App beim Laden mit Hinweis (wie seit R14 Paket 5).

Story Gallery: sanfter Rand, keine Titelzeilen-Reserve (I21 Phase 1, 25.11.2026, ohne App-Version — nur Daten):

- Neues Feld „Sanfter Rand – Breite“ (`nc-story-gallery-fade-width`,
  `clamp(24px, 4vw, 64px)`): die Spur reicht bis an den Fensterrand, der
  Verlauf zur Transparenz liegt nur im Seitenrand und ist höchstens so breit
  wie dieser. Prüfung: `npm run pruefen:sg-rand`.
- Feld „Titelzeilen“ (`nc-story-gallery-title-lines`) entfernt — Titel
  halten keine Zeilen mehr frei.

Story Gallery: fluide Höhe (I21 Phase 2, 25.11.2026, ohne App-Version — nur Daten):

- Ab 769 px richtet sich die Medienhöhe nach der sichtbaren Fensterhöhe:
  höchstens der Blockwert und die Stufe des Breakpoints („Kartenhöhe –
  höchstens ab 769/960/1200/1600 px“, 340/400/460/520 px), sonst Fensterhöhe
  minus Navigation minus „Platz für Text und Leiste“ (400 px), mindestens
  „Kartenhöhe – Mindestwert“ (300 px). „Kartenbreite – Mindestwert“ (20rem)
  hält schmale Karten lesbar.
- Titelgröße, Textgröße und die Abstände Bild zu Titel, Titel zu Text und
  zur Fußleiste sind jetzt Obergrenzen: in niedrigen Fenstern werden sie bis
  zu ihrem neuen „… – Mindestwert“ kleiner, in hohen gilt der eingestellte
  Wert. Das Handy bleibt unverändert.
- Die Stufen, der Mindestwert der Höhe, „Platz für Text und Leiste“ und
  „Abstand Titel zu Text – Mindestwert“ wirken nur bei bestimmten
  Fenstergrößen und zeigen in der festen Vorschaufläche keine Wirkung
  (Wirkungsstand „ohne Wirkung“). Prüfung: `npm run pruefen:sg-fluide`.

Story Gallery: volle Breite ab 1920 px und Text über die ganze Karte (I22, 26.11.2026, ohne App-Version — nur Daten):

- „Spaltenbreite (Zeichen je Zeile)“ (`nc-story-gallery-caption-max-width`)
  steht jetzt auf 100 %: die Bildunterschrift läuft über die ganze
  Kartenbreite, auf breiten 16:9-Karten bis rund 90 Zeichen je Zeile. Eine
  Angabe in ch (z. B. 38ch) begrenzt sie wieder.
- Ohne neues Feld: In einem Container ohne Seitenrand (Breite „voll“, ab
  1920 px) behält der Kopf seine volle Breite, und der Verlauf am Rand der
  Spur liegt im Einzug bis zur Inhaltskante, höchstens „Sanfter Rand – Breite“
  breit. Prüfung: `npm run pruefen:sg-rand -- --voll` und
  `npm run pruefen:sg-kante -- --voll`.

Lightbox (I29 Phase 1, 02.12.2026, ohne App-Version — Daten und Arena-Vorlage, wie I11 Phase 1):

- Neue Gruppe „Lightbox“ (`lightbox`, Bildansicht der Story Gallery) mit den
  Untergruppen „Fläche“ (`nc-lightbox-bg`, `-color`, `-color-muted`,
  `-accent`, `-on-accent`, `-divider`, `-bar-padding`,
  `-caption-title-size`, `-caption-text-size`), „Knöpfe“ (`-button-size`,
  `-button-bg`, `-button-bg-hover`, `-button-gap`), „Bild und Bewegung“
  (`-image-radius`, `-motion-duration`, `-motion-ease`), „Detailpunkte“
  (`-punkt-size`, `-punkt-ring`, `-hint-bg`), „Minikarte“ (`-minimap-width`,
  `-minimap-border`) und „Theatermodus“ (`-aside-width`, `-aside-title-size`,
  `-thumb-height`, `-progress-height`). Die Fläche ist in jedem Farbmodus dunkel.
- Arena aus `data/lightbox-recipe.json` (Specimens eingepasst, Detailpunkt
  gezoomt, Theatermodus) über `src/arena-templates/lightbox.js`; das Markup
  kommt aus `_lightbox.js`, derselben Quelle wie `data/markup/lightbox.html`
  und die Doku-Seite. Die Vorschau ist eingebettet (`--inline`), ohne Verhalten.
- „Übergang — Dauer“ und „Übergang — Kurve“ wirken erst mit dem Verhalten
  (Phase 2 bis 4); in der statischen Vorschau zeigen sie keine Wirkung.
- Auf der Website noch ohne Träger; die Story Gallery bindet die Lightbox in
  Phase 5 an.

Lightbox (I29 Phase 2, 02.12.2026, ohne App-Version — Verhalten aus
neo-behaviors 0.26.0):

- „Ausprobieren“ in der Arena zeigt sechs Knöpfe „Bild 1 öffnen“ … und den
  echten Dialog; Blättern, Zoom, Gesten und Schließen kommen aus dem Behavior
  `lightbox`. „Übergang — Dauer“ und „— Kurve“ wirken hier beim Zoom über die
  Knöpfe.
- Ohne Direktlink (`data-lightbox-anker=""`): die Navigation der App hängt
  selbst am Anker der Adresse.

Lightbox (I29 Phase 3, 02.12.2026, ohne App-Version — Verhalten aus
neo-behaviors 0.26.0): In „Ausprobieren“ fliegt das Bild vom Knopf in die
Mitte und zurück, beim Zoomen erscheint die Minikarte. Detailpunkte zeigt die
Arena erst mit der Story Gallery (Phase 5), weil die Knöpfe keine Punkte tragen.

Lightbox (I29 Phase 4, 02.12.2026, ohne App-Version — Verhalten aus
neo-behaviors 0.26.0): „Ausprobieren“ hat zusätzlich den Knopf „Ganze Galerie
im Vollbild“; er öffnet das Theater mit Filmstreifen und Autoplay. Der Dialog
startet dort immer eingepasst, die Ansicht wählt der Auslöser.

Story Gallery (I29 Phase 5, 02.12.2026, ohne App-Version — Daten, Arena-
Vorlage und Verhalten aus neo-behaviors 0.26.0): zwei neue Schalter
„Vergrößern“ und „Vollbild“ (Vorgabe an) und die Untergruppe „Lupe“ mit fünf
Tokens `--nc-story-gallery-zoom-*`. Jede Karte trägt oben rechts im Medium die
Lupe „Bild vergrößern: Titel“; ohne Endlos-Modus öffnet auch ein Klick auf die
ganze Karte. „Galerie im Vollbild“ steht in der Fußleiste vor den Pfeilen (bei
Pfeilen über den Karten in einer eigenen Fußleiste) und öffnet den
Theatermodus. Neues Beispiel „Bildansicht“ (Vergrößern an gegen aus).

Lightbox und Story Gallery (I29 Nachbesserung, 04.12.2026, Befund Frank, ohne
App-Version — CSS und neo-behaviors 0.26.1): Die Lupe ist schwarz mit weißem
Symbol (Tokens „Lupe Fläche“ und „Lupe Symbolfarbe“ stehen jetzt auf immer
dunkel und immer hell). Lupe, „Galerie im Vollbild“ und die Knöpfe der
Lightbox zeigen ihren Namen als Tooltip; zwei neue Tokens in „Lightbox ›
Knöpfe“: „Tooltip Fläche“ (immer hell) und „Tooltip Schriftfarbe“ (immer
dunkel). Im Theatermodus trennt eine Linie Bild und Filmstreifen.

Story Gallery und Feature List (08.12.2026, Wunsch Frank, ohne App-Version —
Daten und Arena-Vorlagen): neues Token „Randfläche zum Blättern – Breite
(Endlos-Modus)“ (`nc-story-gallery-edge-width`); im Endlos-Modus blättert die
Maus nur noch in diesen Streifen, dazwischen öffnet ein Klick auf das Bild die
Lightbox. Die Lupe hat kein Symbol mehr, Tastaturfokus zeigt einen Rahmen um das
Bild; die Untergruppe „Story Gallery › Lupe“ mit ihren fünf Tokens entfällt. Die Breite wirkt auf der Website (Theme-Skript), auf der Bühne nicht
sichtbar. Feature List: neuer Schalter „Vergrößern“ (Vorgabe aus) und Beispiel
„Bild vergrößern“. Lightbox (neo-behaviors 0.31.0): ein Mausklick vergrößert und passt
wieder ein, der Zeiger zeigt Lupe mit Plus oder Minus.

App 1.2.40 (I28 Phase 6: Hauptnavigation, Variante „Auswahl“, 03.12.2026 — Daten, Arena-Vorlage und Build-Plugin `fassungen-plugin.js`):

- Komponente Navigation Tab Mega: 31 Werte „Auswahl …“ (`nc-nav-auswahl-*`,
  Gruppe `nav` in `data/design-tokens.json`) — Kopfhöhe, Knopfhöhe, Radien,
  Deckkraft Hover/offen, je Ton hell und dunkel Schrift, Grund, Panel,
  Karte, Linie, Nebentext und Zustand, Aktionsknopf, Abdunkeln, Schatten,
  Such-Palette. Beschriftungen nach BEGRIFFE.md: „Aktionsknopf“ statt „CTA“,
  „Nebentext“ statt „Schrift leise“.
- Recipe 1.6.0: Achse `variante` mit dem Wert `auswahl`
  (`data-nav-variante="auswahl"`, tokenGroups `auswahl`), Tasten „Mod+K“
  und „/“ öffnen die Such-Palette, Drawer-Ereignis mit `reason: 'resize'`.
- Bühne: neue Vorschau „auswahl-desktop“ (geschlossen, Mega-Panel offen,
  Karte offen). Die Arena-Vorlage baut für `auswahl` kein eigenes Markup,
  sondern nimmt die Fassung aus `data/markup/navigation-tab-mega.html`
  (Import mit `?fassungen=Name|Name`, `fassungen-plugin.js` für Vite und
  Vitest: nur die drei benutzten Fassungen, ohne Einrückung — mit `?raw`
  käme die ganze Datei, 622 kB, ins Bundle und risse das Bundle-Budget von
  7 MB; jetzt 6,94 MB)
  und setzt vor jede id einen Vorsatz je Zelle, damit
  ids und aria-Verweise auf der Bühne eindeutig bleiben. Die Such-Palette
  (fest über der Seite) ist nicht Teil der Vorschau.
- Wirkung auf der Bühne (Desktop, Vorschau auswahl-desktop): 25 von 31
  Werten ändern sie; Kopfhöhe niedrig, Deckkraft Hover, Grund hell/dunkel,
  gewählter Treffer und Markierung wirken nur in Zuständen
  (`.pruefen/arena-p6/messung.log`).
- Prüfung: `tests/arena/navigation-tab-mega.test.js` (Fassungen, ids,
  aria-controls, `fassungenAus`), Tasten in
  `tests/behaviors/navigation-tab-mega.test.js`.

App 1.2.41 (K01: Kontrastbefunde, „Farbe ändern“, 11.12.2026):

- „Farbe ändern“ in den Kontrastbefunden öffnet bei einem Dunkel-Befund den
  dunklen Wert der Farbrolle; vorher öffnete sich der helle. Im Browser kam
  der Sprung bei heller Vorschau gar nicht an, weil der Hash-Router die alte
  Sektion vor `hashchange` zurück in die Adresse schrieb.
- Die gemerkte Vorschau der Ausgangssektion bleibt unverändert.
- Der Sprung setzt erst die Sektion, dann den Modus und schreibt die
  vollständige Route in die Adresse (`#/foundation/colors?modus=dark`); es
  entsteht ein Verlaufseintrag, „Zurück“ führt direkt zur Ausgangssektion.
- Prüfung: `tests/navigation/klickpfad-kontrast-modus.test.js` (4 Fälle, mit
  browsergetreuem Fenster-Double); UX-23 in
  `tests/components/drupal-betrieb.test.js` erwartet die vollständige Route.

## Bekannte Grenzen

- **Speichern in Drupal:** Vertrag, App und Server stehen — Drupal-Modul
  `neo_theme_konfigurator` (DRUPAL11, 14.10.2026; README des Moduls). Lokal
  ohne Drupal übernimmt weiter die Attrappe. Ohne Konfiguration speichert die
  App nur im Browser bzw. über den lokalen Docs-Server.
- **Vite-`base`:** Vorgabe `/config/theme-configurator/`; ein anderer Pfad über
  `KONFIGURATOR_BASE`, ein anderer Zielordner über `KONFIGURATOR_AUSGABE`
  (so baut `scripts/app-uebernehmen.sh` des Moduls, ohne den lokalen Build zu
  überschreiben).
- **Externe Schriften:** Der Einstieg (`config/theme-config.vorlage.html`) lädt
  Google Fonts; Datenschutz/CSP klären.
- **Nur mit Docs-Server:** Styleguide-Abgleich, Drupal-Cache-Clear (auf
  `/opt/homebrew/bin/ddev` und `../DRUPAL11` verdrahtet).
- **Branches/Releases** der App sind lokal; im Drupal-Betrieb werden sie
  ausgeblendet (Beschluss E, `faehigkeiten.branchesUndReleases`).
- **Ein Konfigurator je Seite:** Der Store-Zustand liegt auf Modul-Ebene
  (ADR-003).
- **Export ist nicht verlustfrei:** Theme-JSON ohne eigene Tokens, Schriften,
  Icons; DTCG listet nicht Abbildbares; es gibt keinen DTCG-Import.
- **Handgeschriebene Arenen:** 46 Komponenten laufen noch nicht über die
  RecipeArena.

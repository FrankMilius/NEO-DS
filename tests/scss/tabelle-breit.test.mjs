/**
 * Breite Tabellen ab 5 Spalten (Restpunkte 09.10.2026, tabelle-breit)
 *
 * Befund: Der Tabellenkopf (white-space: nowrap) lief bei 6 Spalten auch auf
 * dem Desktop ueber die Nachbarzellen (1280 px: bis 149 px, 1440 px: 130 px).
 *
 * Loesung: ab 5 Spalten (:has(thead th:nth-child(5))) bricht der Kopf an
 * Wortgrenzen um; im Tabellen-Block nimmt der Zeilenkopf 30 % statt 40 % und
 * jede Wertspalte hat eine Mindestbreite (--nc-table-block-col-min-width) —
 * schmaler scrollt der Block. 2-4 Spalten: keine Regel, pixelgleich.
 * Ausnahme seit 13.12.2026: unter 768 px im Scroll-Modus passen Tabellen bis
 * 3 Spalten ganz ins Bild (Preisvergleich zeigte am Handy nur „Standard“).
 *
 * Gemessen (Chromium, Fixture mit 6 Spalten), Ueberlauf der Kopfzellen:
 *   1280 px 149 -> 0 px | 1024 px 145 -> 0 px (Block scrollt) | 800 px 170 -> 0
 *   2/3/4 Spalten: Breiten, Kopfhoehe und Ueberlauf unveraendert
 */
import { describe, it, expect, beforeAll } from 'vitest';
import { resolve } from 'path';
import { vollCss } from '../_hilfen/voll-css.mjs';

const ROOT = resolve(import.meta.dirname, '../..');
let css = '';

beforeAll(() => {
  css = vollCss()
    .replace(/(--[\w-]+): +/g, '$1:');
});

describe('Vergleichstabelle: breite Tabellen', () => {
  it('Kopf bricht erst ab der fuenften Spalte um', () => {
    expect(css).toContain('.nc-compare-table:has(thead th:nth-child(5)) thead th{white-space:normal;overflow-wrap:break-word;hyphens:auto}');
    // keine Regel fuer 2-4 Spalten — ausser am Handy im Scroll-Modus
    const handy = '.nc-table-block[data-scroll-active=true]:not(:has(thead th:nth-child(4)))';
    expect(css).toMatch(/@media ?\(max-width: ?767px\)\{\.nc-table-block\[data-scroll-active=true\]:not\(:has\(thead th:nth-child\(4\)\)\)/);
    const ohneHandy = css.replace(/@media ?\(max-width: ?767px\)\{(?:[^{}]|\{[^{}]*\})*\}/g, (block) => block.replaceAll(handy, ''));
    expect(ohneHandy).not.toMatch(/:has\(thead th:nth-child\([234]\)\)/);
  });

  it('Tabellen-Block: Zeilenkopf 30 % und Mindestbreite je Wertspalte, nicht im Scroll-Modus', () => {
    expect(css).toContain('.nc-table-block:not([data-scroll-active=true]) .nc-compare-table--full-width:has(thead th:nth-child(5)) :is(th,td):first-child{width:30%}');
    for (let n = 5; n <= 10; n++) {
      expect(css).toContain(`.nc-table-block:not([data-scroll-active=true])>.nc-compare-table--full-width:has(thead th:nth-child(${n})) table{min-width:calc(${n - 1}*var(--nc-table-block-col-min-width)/0.7)}`);
    }
    expect(css).toMatch(/--nc-table-block-col-min-width:9rem/);
  });
});

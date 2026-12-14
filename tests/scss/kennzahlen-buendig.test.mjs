/**
 * Kennzahlen-Leiste: Wert und Beschriftung stehen buendig (14.12.2026)
 *
 * Befund: Auf den Success Stories stand der Wert 16px weiter rechts als seine
 * Beschriftung. Ursache: Die Grundregel fuer <dd> (_typography.scss) setzt
 * padding-inline-start; .nc-metric-row__value nahm nur den Aussenabstand weg.
 * Auf dem Handy stand ausserdem nur die erste Kennzahl am Rand, alle weiteren
 * hinter einer senkrechten Linie eingerueckt.
 */
import { describe, it, expect } from 'vitest';
import { vollCss } from '../_hilfen/voll-css.mjs';

describe('Kennzahlen-Leiste: Wert buendig zur Beschriftung', () => {
  it('.nc-metric-row__value hebt den Einzug von <dd> auf', () => {
    const regel = vollCss().match(/\.nc-metric-row__value\{([^}]*)\}/)?.[1] ?? '';
    expect(regel).toMatch(/(^|;)padding:0(;|$)/);
  });

  it('auf dem Handy stehen alle Kennzahlen am selben Rand, ohne Trennlinie', () => {
    const regel = vollCss().match(/@media[^{]*max-width[^{]*\{\.nc-metric-row__item\{([^}]*)\}/)?.[1] ?? '';
    expect(regel).toContain('padding-inline-start:0');
    expect(regel).toContain('border-inline-start:0');
  });
});

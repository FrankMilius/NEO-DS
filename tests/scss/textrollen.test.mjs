/**
 * Textrollen der Website (16.12.2026)
 *
 * Sichert, was man dem CSS beim Lesen nicht ansieht: Jede Rolle folgt der
 * Schriftgroesse des Browsers, nichts liegt unter 14 px, und die laengenabhaengigen
 * Stufen wirken nur ueber ihre Klasse.
 */
import { describe, it, expect, beforeAll } from 'vitest';
import { vollCss } from '../_hilfen/voll-css.mjs';

const ROLLEN = ['page', 'page-long', 'chapter', 'section', 'subsection', 'block', 'small', 'lead', 'text', 'meta', 'kicker'];
let css = '';

beforeAll(() => {
  css = vollCss();
});

const wert = (name) => css.match(new RegExp(`--nc-role-${name}:\\s*([^;}]+)`))?.[1] ?? '';

describe('Textrollen', () => {
  it.each(ROLLEN)('%s: fliessend, mit rem-Anteil, mindestens 14 px', (name) => {
    const t = wert(name).match(/^clamp\(([\d.]+)rem, ?([\d.]+)rem \+ ([\d.]+)vw, ?([\d.]+)rem\)$/);
    expect(t, wert(name)).not.toBeNull();
    const [min, sockel, vw, max] = t.slice(1).map(Number);
    expect(min).toBeGreaterThanOrEqual(0.875);
    // WCAG 1.4.4: Auch bei 1920 px traegt rem mehr als ein Drittel der Groesse.
    expect(sockel / max).toBeGreaterThan(1 / 3);
    // Endpunkte: 320 px -> min, 1920 px -> max
    expect(sockel * 16 + vw * 3.2).toBeCloseTo(min * 16, 1);
    expect(sockel * 16 + vw * 19.2).toBeCloseTo(max * 16, 1);
  });

  it('die Stufen der Skala beginnen bei 14 px', () => {
    for (const stufe of ['2xs', 'xs', 'sm']) {
      const v = css.match(new RegExp(`--fs-${stufe}:\\s*([^;}]+)`))?.[1] ?? '';
      const kleinste = Math.min(...[...v.matchAll(/([\d.]+)rem/g)].map((m) => Number(m[1])).filter((n) => n > 0.1));
      expect(kleinste, `--fs-${stufe}: ${v}`).toBeGreaterThanOrEqual(0.875);
    }
  });

  it('lange Titel und Einleitungen werden nur ueber ihre Klasse kleiner', () => {
    expect(css).toMatch(/\.nc-hero__title--long\{[^}]*--nc-hero-title-size:\s*var\(--nc-role-page-long\)/);
    expect(css).toMatch(/\.nc-section-header__subtitle--long\{[^}]*--nc-section-header-subtitle-font-size:\s*var\(--nc-role-text\)/);
  });

  it('Kartentitel in Vorschau-Karten werden nicht gekuerzt', () => {
    expect(css).not.toMatch(/\.nc-card--preview \.nc-card__title\{[^}]*line-clamp/);
  });

  it('die Wechselzeile der Startseite behaelt ihr eigenes Mass', () => {
    expect(css).toMatch(/\.nc-hero--wortwechsel\{[^}]*--mod-hero-title-size:\s*var\(--nc-hero-ww-claim-size\)/);
    // Textspalte so breit wie das laengste Wort, sonst stoesst es ans Bild (gemessen 16.12.2026)
    expect(css).toMatch(/\.nc-hero--wortwechsel \.nc-hero__content\{min-width:auto;grid-template-columns:auto\}/);
  });

  it('Erfolgsgeschichten folgen denselben Rollen, Dachzeilen ohne Versalien', () => {
    for (const [token, rolle] of [['page-title-size', 'page-long'], ['page-chapter-title-size', 'section'], ['overview-title-size', 'page']]) {
      expect(css).toMatch(new RegExp(`--nc-story-${token}:\\s*var\\(--nc-role-${rolle}\\)`));
    }
    for (const k of ['t-story__kicker', 't-story-overview__kicker', 'nc-story-feature__kicker', 'nc-story-raster__label']) {
      expect(css).not.toMatch(new RegExp(`\\.${k}[^{}]*\\{[^}]*text-transform:\\s*uppercase`));
    }
  });
});

// Stand des letzten ganz grünen Gates (I33 Phase 3, 04.12.2026): Das leichte
// Gate prüft nur, was sich seither geändert hat. Gefahr: falsch leicht, wenn
// eine Änderung übersehen wird oder ein fremder Stand als Vergleich dient —
// darum prüfen diese Tests vor allem, wann es auf die volle Auswahl zurückfällt.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { merkeGruen, liesGruen, geaendertSeit, ciEingaben } from '../../scripts/pruefen/lib/stand.mjs'
import { schluessel } from '../../scripts/pruefen/lib/cache.mjs'

let ordner
beforeEach(() => { ordner = mkdtempSync(path.join(tmpdir(), 'stand-')) })
afterEach(() => rmSync(ordner, { recursive: true, force: true }))

const JETZT = Date.UTC(2026, 11, 4, 10)
const liste = { 'a.txt': 'x:1', 'scss/b.scss': 'x:2', 'c.txt': 'x:3' }
const eintrag = { zweig: 'punkt/x', zeit: JETZT - 3600_000, liste }

describe('geaendertSeit', () => {
  it('geänderte, neue und gelöschte Pfade, sortiert', () => {
    const jetzt = { 'a.txt': 'x:1', 'scss/b.scss': 'x:9', 'neu.txt': 'x:4' }
    expect(geaendertSeit(eintrag, jetzt, { zweig: 'punkt/x', jetzt: JETZT })).toEqual({ pfade: ['c.txt', 'neu.txt', 'scss/b.scss'], grund: null })
  })

  it('nichts geändert: leere Liste', () => {
    expect(geaendertSeit(eintrag, { ...liste }, { zweig: 'punkt/x', jetzt: JETZT }).pfade).toEqual([])
  })

  it('kein grünes Gate, älter als 24 h oder anderer Zweig: null mit Grund', () => {
    expect(geaendertSeit(null, liste, { zweig: 'punkt/x', jetzt: JETZT })).toEqual({ pfade: null, grund: expect.stringMatching(/kein grünes Gate/) })
    expect(geaendertSeit({ ...eintrag, zeit: JETZT - 25 * 3600_000 }, liste, { zweig: 'punkt/x', jetzt: JETZT }).grund).toMatch(/24 h/)
    expect(geaendertSeit(eintrag, liste, { zweig: 'main', jetzt: JETZT }).grund).toMatch(/Zweig punkt\/x/)
  })

  // Widersacher Phase 3: Randfälle, die sonst abstürzen oder nie zurückfallen
  it('Stand-Zeit in der Zukunft (Uhr verstellt): Rückfall', () => {
    expect(geaendertSeit({ ...eintrag, zeit: JETZT + 3600_000 }, liste, { zweig: 'punkt/x', jetzt: JETZT }).pfade).toBeNull()
  })
  it('kein Zweig (losgelöster Kopf): Rückfall, auch wenn der Stand ebenfalls ohne Zweig ist', () => {
    expect(geaendertSeit({ ...eintrag, zweig: '' }, liste, { zweig: '', jetzt: JETZT })).toEqual({ pfade: null, grund: expect.stringMatching(/kein Zweig/) })
  })
})

describe('liesGruen bei unbrauchbarem stand.json', () => {
  it('liste null, liste als Array, zeit NaN oder fehlender Zweig: null (Rückfall statt Absturz)', () => {
    const ziel = path.join(ordner, 'u'); merkeGruen(ziel, { zweig: 'z', liste, bericht: 'b', stufe: 'voll', jetzt: JETZT })
    for (const s of [{ zweig: 'z', zeit: JETZT, liste: null }, { zweig: 'z', zeit: JETZT, liste: [] }, { zweig: 'z', zeit: null, liste }, { zeit: JETZT, liste }]) {
      writeFileSync(path.join(ziel, 'stand.json'), JSON.stringify(s))
      expect(liesGruen(ziel)).toBeNull()
    }
  })
})

describe('merkeGruen / liesGruen', () => {
  it('merkt Liste, Zweig, Bericht und Kopien von styles.css und design-tokens.json', () => {
    const css = path.join(ordner, 'nachher.css'); writeFileSync(css, '.a{color:red}')
    const tok = path.join(ordner, 'tokens.json'); writeFileSync(tok, '{"x":1}')
    const ziel = path.join(ordner, 'letztes-gruen')
    merkeGruen(ziel, { zweig: 'punkt/x', liste, bericht: '.pruefen/f/bericht.md', stufe: 'voll', css, tokens: tok, jetzt: JETZT })
    const g = liesGruen(ziel)
    expect(g).toMatchObject({ zweig: 'punkt/x', liste, bericht: '.pruefen/f/bericht.md', stufe: 'voll', zeit: JETZT })
    expect(readFileSync(g.cssDatei, 'utf8')).toBe('.a{color:red}')
    expect(readFileSync(g.tokensDatei, 'utf8')).toBe('{"x":1}')
  })

  it('fehlend oder kaputt: null', () => {
    expect(liesGruen(path.join(ordner, 'gibt-es-nicht'))).toBeNull()
    const ziel = path.join(ordner, 'kaputt'); merkeGruen(ziel, { zweig: 'z', liste, bericht: 'b', stufe: 'voll', jetzt: JETZT })
    writeFileSync(path.join(ziel, 'stand.json'), '{kaputt')
    expect(liesGruen(ziel)).toBeNull()
  })

  it('ohne CSS-Kopie gibt es keine cssDatei (die Wirkungs-Auswahl misst dann alle)', () => {
    const ziel = path.join(ordner, 'ohne'); merkeGruen(ziel, { zweig: 'z', liste, bericht: 'b', stufe: 'voll', jetzt: JETZT })
    expect(liesGruen(ziel).cssDatei).toBeNull()
    expect(existsSync(path.join(ziel, 'styles.css'))).toBe(false)
  })
})

describe('ciEingaben (Cache-Schlüssel, R2)', () => {
  const basis = { baum: 'b', node: 'v', pakete: ['p'] }
  it('voll: derselbe Schlüssel wie bisher — vorhandene Einträge bleiben gültig', () => {
    expect(schluessel(ciEingaben(basis, { stufe: 'voll' }))).toBe(schluessel({ pruefung: 'ci', ...basis }))
  })
  it('leicht ≠ voll bei gleichem Baum, und die Wirkungsliste zählt', () => {
    const voll = schluessel(ciEingaben(basis, { stufe: 'voll' }))
    const leicht = schluessel(ciEingaben(basis, { stufe: 'leicht', wirkung: ['card'] }))
    expect(leicht).not.toBe(voll)
    expect(schluessel(ciEingaben(basis, { stufe: 'leicht', wirkung: ['hero'] }))).not.toBe(leicht)
  })
})

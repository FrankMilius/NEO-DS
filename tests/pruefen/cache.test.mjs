// Ergebnis-Cache je Prüfung (I32 Phase 4, 03.12.2026). Hat eine Prüfung mit
// genau denselben Eingaben schon grün gemeldet, muss sie nicht neu laufen.
// Gefahr: falsch grün, wenn der Schlüssel eine Eingabe vergisst — darum
// prüfen diese Tests vor allem, wann sich der Schlüssel ändern MUSS.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mkdtempSync, rmSync, writeFileSync, mkdirSync, readFileSync, existsSync, unlinkSync, chmodSync, symlinkSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { baumHash, baumListe, htmlFingerabdruck, schluessel, lies, merke, treffer, HOECHSTALTER } from '../../scripts/pruefen/lib/cache.mjs'

let ordner
const git = (...a) => execFileSync('git', a, { cwd: ordner, encoding: 'utf8' })
beforeEach(() => {
  ordner = mkdtempSync(path.join(tmpdir(), 'cache-'))
  git('init', '-q')
  writeFileSync(path.join(ordner, '.gitignore'), 'ignoriert.txt\n.pruefen/\n')
  writeFileSync(path.join(ordner, 'a.txt'), 'eins\n')
  mkdirSync(path.join(ordner, 'scss'))
  writeFileSync(path.join(ordner, 'scss', 'b.scss'), '.x { color: red; }\n')
  git('add', '-A')
  git('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'start')
})
afterEach(() => rmSync(ordner, { recursive: true, force: true }))

describe('baumListe (I33 Phase 3)', () => {
  it('nennt jeden Pfad mit Inhalt; eine Änderung ändert genau diesen Eintrag', () => {
    const vor = baumListe(ordner)
    expect(Object.keys(vor).sort()).toEqual(['.gitignore', 'a.txt', 'scss/b.scss'])
    writeFileSync(path.join(ordner, 'scss', 'b.scss'), '.x { color: rem; }\n')
    const nach = baumListe(ordner)
    expect(nach['scss/b.scss']).not.toBe(vor['scss/b.scss'])
    expect(nach['a.txt']).toBe(vor['a.txt'])
  })
  it('normalisiere wirkt wie bei baumHash', () => {
    writeFileSync(path.join(ordner, 'a.txt'), '// Generated: 1\nx')
    const n = { 'a.txt': (t) => t.replace(/^\/\/ Generated: .*$/m, '') }
    const vor = baumListe(ordner, { normalisiere: n })
    writeFileSync(path.join(ordner, 'a.txt'), '// Generated: 2\nx')
    expect(baumListe(ordner, { normalisiere: n })['a.txt']).toBe(vor['a.txt'])
  })
})

describe('baumHash', () => {
  it('ist für denselben Stand gleich', () => {
    expect(baumHash(ordner)).toBe(baumHash(ordner))
  })

  it('ein geändertes Byte in einer nicht committeten Datei ändert den Schlüssel', () => {
    const vor = baumHash(ordner)
    writeFileSync(path.join(ordner, 'scss', 'b.scss'), '.x { color: rem; }\n')
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('eine neue unversionierte Datei ändert ihn', () => {
    const vor = baumHash(ordner)
    writeFileSync(path.join(ordner, 'neu.txt'), 'x')
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('eine gelöschte versionierte Datei ändert ihn', () => {
    const vor = baumHash(ordner)
    unlinkSync(path.join(ordner, 'a.txt'))
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('eine umbenannte Datei mit gleichem Inhalt ändert ihn', () => {
    const vor = baumHash(ordner)
    git('mv', 'a.txt', 'c.txt')
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('eine von .gitignore erfasste Datei ändert ihn nicht', () => {
    const vor = baumHash(ordner)
    writeFileSync(path.join(ordner, 'ignoriert.txt'), 'egal')
    mkdirSync(path.join(ordner, '.pruefen'))
    writeFileSync(path.join(ordner, '.pruefen', 'cache.json'), '{}')
    expect(baumHash(ordner)).toBe(vor)
  })

  it('ein Commit ohne Inhaltsänderung ändert ihn nicht (es zählt der Inhalt, nicht der Commit)', () => {
    writeFileSync(path.join(ordner, 'neu.txt'), 'x')
    const vor = baumHash(ordner)
    git('add', '-A'); git('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'zwei')
    expect(baumHash(ordner)).toBe(vor)
  })

  it('normalisiert nur die genannte Datei: die Datumszeile des Generats zählt nicht, jede andere Änderung schon', () => {
    mkdirSync(path.join(ordner, 'gen'))
    const gen = path.join(ordner, 'gen', 'tokens.generated.js')
    writeFileSync(gen, '// a\n// Generated: 2026-12-02\nexport const x = 1\n')
    const norm = { 'gen/tokens.generated.js': (t) => t.replace(/^\/\/ Generated: .*$/m, '') }
    const vor = baumHash(ordner, { normalisiere: norm })
    writeFileSync(gen, '// a\n// Generated: 2026-12-03\nexport const x = 1\n')
    expect(baumHash(ordner, { normalisiere: norm })).toBe(vor)
    writeFileSync(gen, '// a\n// Generated: 2026-12-03\nexport const x = 2\n')
    expect(baumHash(ordner, { normalisiere: norm })).not.toBe(vor)
  })

  it('zählt mit nur ausschließlich die genannten Pfade', () => {
    const vor = baumHash(ordner, { nur: ['scss/'] })
    writeFileSync(path.join(ordner, 'a.txt'), 'anders\n')
    expect(baumHash(ordner, { nur: ['scss/'] })).toBe(vor)
    writeFileSync(path.join(ordner, 'scss', 'b.scss'), '.x {}\n')
    expect(baumHash(ordner, { nur: ['scss/'] })).not.toBe(vor)
  })

  // Befunde Widersacher 03.12.2026
  it('ein geändertes Ausführungsrecht ändert ihn', () => {
    const vor = baumHash(ordner)
    chmodSync(path.join(ordner, 'a.txt'), 0o755)
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('ein umgebogener Verzeichnis-Link ändert ihn', () => {
    mkdirSync(path.join(ordner, 'z1')); mkdirSync(path.join(ordner, 'z2'))
    symlinkSync('z1', path.join(ordner, 'link'))
    const vor = baumHash(ordner)
    unlinkSync(path.join(ordner, 'link')); symlinkSync('z2', path.join(ordner, 'link'))
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('ein Commit oder eine Änderung in einem eingebetteten Repository ändert ihn', () => {
    const sub = path.join(ordner, 'sub')
    mkdirSync(sub)
    const g = (...x) => execFileSync('git', x, { cwd: sub, encoding: 'utf8' })
    g('init', '-q'); writeFileSync(path.join(sub, 'x'), '1'); g('add', '-A'); g('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'a')
    const vor = baumHash(ordner)
    writeFileSync(path.join(sub, 'x'), '2')
    const geaendert = baumHash(ordner)
    expect(geaendert).not.toBe(vor)
    g('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qam', 'b')
    expect(baumHash(ordner)).not.toBe(vor)
  })

  it('lässt ausgenommene Pfade weg', () => {
    mkdirSync(path.join(ordner, 'app'))
    writeFileSync(path.join(ordner, 'app', 'kopie.js'), '1')
    const vor = baumHash(ordner, { ohne: ['app/'] })
    writeFileSync(path.join(ordner, 'app', 'kopie.js'), '2')
    expect(baumHash(ordner, { ohne: ['app/'] })).toBe(vor)
    expect(baumHash(ordner)).not.toBe(vor)
  })
})

describe('htmlFingerabdruck', () => {
  const seite = (id, token = 'T1', dom = 'abc123') => `<form><input type="hidden" name="form_build_id" value="form-${id}" /><input type="hidden" name="form_token" value="${token}" /></form><div class="view js-view-dom-id-${dom}"></div><script nonce="n${id}">{"view_dom_id":"${dom}"}</script><p>Inhalt</p>`

  it('ignoriert form_build_id, form_token, view-dom-id und nonce', () => {
    expect(htmlFingerabdruck(seite('aaa', 'T1', 'd1'))).toBe(htmlFingerabdruck(seite('bbb', 'T2', 'd2')))
  })

  // Befund Lauf 3, 03.12.2026: `drush cr` (Modul-Schritt nach dem
  // Pixelvergleich) setzt eine neue Kennung hinter jede CSS- und JS-Adresse;
  // sonst ist das HTML byte-gleich. Der Inhalt der Dateien zählt über CSS-Hash und neo_fe-Baum.
  it('ignoriert die Kennung hinter CSS- und JS-Adressen, nicht aber eine andere Datei', () => {
    const s = (k, datei = 'styles.css') => `<link rel="stylesheet" href="/themes/custom/neo_fe/css/${datei}?${k}" /><script src="/core/misc/drupal.js?${k}"></script>`
    expect(htmlFingerabdruck(s('tpgzey'))).toBe(htmlFingerabdruck(s('t5k2qa')))
    expect(htmlFingerabdruck(s('tpgzey'))).not.toBe(htmlFingerabdruck(s('tpgzey', 'neo-overrides.css')))
    expect(htmlFingerabdruck('<a href="/suche?q=abcdef">x</a>')).not.toBe(htmlFingerabdruck('<a href="/suche?q=abcdeg">x</a>'))
  })

  it('ignoriert die Formularkennung auch in data-drupal-selector (I32, /form/contact)', () => {
    const f = (id) => `<input data-drupal-selector="form-${id.toLowerCase()}" type="hidden" name="form_build_id" value="form-${id}" />`
    expect(htmlFingerabdruck(f('y2MAjIaAX-6k'))).toBe(htmlFingerabdruck(f('q8iSpzSy0Q')))
    expect(htmlFingerabdruck('<input data-drupal-selector="edit-name" />')).not.toBe(htmlFingerabdruck('<input data-drupal-selector="edit-mail" />'))
  })

  it('erkennt jede Inhaltsänderung', () => {
    expect(htmlFingerabdruck(seite('aaa'))).not.toBe(htmlFingerabdruck(seite('aaa').replace('Inhalt', 'Inhalt.')))
  })
})

describe('Speicher', () => {
  const datei = () => path.join(ordner, '.pruefen', 'cache.json')
  const gruen = { ausgang: 0, kennzahl: 'Tests 10 passed (10)', dauer: 12 }

  it('merkt ein grünes Ergebnis und findet es mit demselben Schlüssel wieder', () => {
    merke(datei(), 'test', schluessel({ a: 1 }), gruen, '.pruefen/fertig-1/bericht.md')
    const t = treffer(lies(datei()), 'test', schluessel({ a: 1 }))
    expect(t).toMatchObject({ kennzahl: 'Tests 10 passed (10)', bericht: '.pruefen/fertig-1/bericht.md' })
  })

  it('ein rotes Ergebnis wird nicht gemerkt — und ein altes Grün bleibt nicht als Treffer für den neuen Stand', () => {
    merke(datei(), 'ci', schluessel({ a: 1 }), gruen, 'b1')
    merke(datei(), 'ci', schluessel({ a: 2 }), { ausgang: 1, kennzahl: 'rot' }, 'b2')
    expect(treffer(lies(datei()), 'ci', schluessel({ a: 2 }))).toBeNull()
    expect(treffer(lies(datei()), 'ci', schluessel({ a: 1 }))).not.toBeNull()
  })

  it('ein anderer Schlüssel trifft nicht', () => {
    merke(datei(), 'test', schluessel({ a: 1 }), gruen, 'b1')
    expect(treffer(lies(datei()), 'test', schluessel({ a: 3 }))).toBeNull()
  })

  it('der Schlüssel gilt nur für dieselbe Prüfung', () => {
    merke(datei(), 'test', schluessel({ a: 1 }), gruen, 'b1')
    expect(treffer(lies(datei()), 'ci', schluessel({ a: 1 }))).toBeNull()
  })

  it('älter als das Höchstalter (24 h) → läuft neu', () => {
    merke(datei(), 'test', schluessel({ a: 1 }), gruen, 'b1')
    const c = lies(datei())
    expect(HOECHSTALTER).toBe(24 * 3600_000)
    expect(treffer(c, 'test', schluessel({ a: 1 }), Date.now() + HOECHSTALTER - 60_000)).not.toBeNull()
    expect(treffer(c, 'test', schluessel({ a: 1 }), Date.now() + HOECHSTALTER + 1000)).toBeNull()
  })

  it('ein grünes Ergebnis nach Wiederholung wird mit seiner Kennzahl gemerkt', () => {
    merke(datei(), 'ci', 'k', { ausgang: 0, kennzahl: 'grün nach Wiederholung (Port belegt) — 25 Schritte' }, 'b1')
    expect(treffer(lies(datei()), 'ci', 'k').kennzahl).toMatch(/nach Wiederholung/)
  })

  it('eine kaputte oder fehlende Datei gilt als leerer Speicher', () => {
    expect(lies(datei())).toEqual({})
    mkdirSync(path.dirname(datei()), { recursive: true })
    writeFileSync(datei(), '{kaputt')
    expect(lies(datei())).toEqual({})
    merke(datei(), 'test', 'k', gruen, 'b1')
    expect(existsSync(datei())).toBe(true)
    expect(JSON.parse(readFileSync(datei(), 'utf8')).test.schluessel).toBe('k')
  })

  it('der Schlüssel hängt nicht an der Reihenfolge der Felder', () => {
    expect(schluessel({ a: 1, b: { c: 2, d: 3 } })).toBe(schluessel({ b: { d: 3, c: 2 }, a: 1 }))
    expect(schluessel({ a: 1 })).not.toBe(schluessel({ a: '1' }))
  })
})

// Einmal wiederholen bei Umgebungsfehlern (I32 Phase 3, 03.12.2026): Ablauf
// mit nachgestellten Läufen — kein echtes CI, kein DDEV, keine Wartezeit.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mkdtempSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { wiederholeCi, wiederholePixel } from '../../scripts/pruefen/lib/wiederholung.mjs'
import { urteil } from '../../scripts/pruefen/lib/auswahl.mjs'

const vorlage = (n) => readFileSync(path.join(import.meta.dirname, 'fixtures/umgebung', n), 'utf8')
const still = () => {}
const sofort = async (b) => !!(await b())

describe('wiederholeCi', () => {
  const erst = (datei, last = 3) => ({ ausgang: 1, protokoll: datei, kennzahl: 'rot in [e2e]', dauer: 600, last })
  const lies = (inhalt) => () => inhalt
  const zweitGruen = { ausgang: 0, protokoll: '/x/ci-2.log', kennzahl: '25 Schritte gruen', dauer: 700 }

  it('wiederholt bei belegtem Port einmal mit neuen Ports und sagt „grün nach Wiederholung“', async () => {
    const aufrufe = []
    const r = await wiederholeCi(erst('/x/ci.log'), {
      env: { E2E_PORT: '3100', E2E_DRUPAL_PORT: '3101' }, lies: lies(vorlage('ci-port-belegt.txt')), melde: still,
      last: () => 2, warteBis: sofort, freiePorts: async () => [3104, 3105],
      lauf: async (env) => { aufrufe.push(env); return zweitGruen },
    })
    expect(aufrufe).toEqual([{ E2E_PORT: '3104', E2E_DRUPAL_PORT: '3105' }])
    expect(r.ergebnis.ausgang).toBe(0)
    expect(r.ergebnis.kennzahl).toBe('grün nach Wiederholung (Port belegt) — 25 Schritte gruen')
    expect(r.wiederholung).toEqual({ pruefung: 'ci', ursache: 'Port belegt', protokolle: ['/x/ci.log', '/x/ci-2.log'], ergebnis: 'grün' })
    expect(r.ergebnis.wiederholung.erstesProtokoll).toBe('/x/ci.log')
  })

  it('ein zweites Rot bleibt rot und heißt so', async () => {
    const r = await wiederholeCi(erst('/x/ci.log', 67), {
      env: {}, lies: lies(vorlage('ci-last-zeitueberschreitung.txt')), melde: still,
      last: () => 5, warteBis: sofort, freiePorts: async () => [1, 2],
      lauf: async () => ({ ausgang: 1, protokoll: '/x/ci-2.log', kennzahl: 'rot in [app]', dauer: 300 }),
    })
    expect(r.ergebnis.ausgang).toBe(1)
    expect(r.ergebnis.kennzahl).toMatch(/^rot auch nach Wiederholung \(Rechnerlast 67 und nur Zeitüberschreitungen \(2\)\) — rot in \[app\]$/)
    expect(r.wiederholung.ergebnis).toBe('rot')
  })

  it('wartet bei Rechnerlast, bis sie unter der Schwelle liegt, bevor es wiederholt', async () => {
    const lasten = [80, 50, 12]
    const folge = []
    await wiederholeCi(erst('/x/ci.log', 67), {
      env: {}, lies: lies(vorlage('ci-last-zeitueberschreitung.txt')), melde: still, freiePorts: async () => [1, 2],
      last: () => { const l = lasten.shift(); folge.push(`last ${l}`); return l },
      warteBis: async (b) => { while (!(await b())); return true },
      lauf: async () => { folge.push('lauf'); return zweitGruen },
    })
    expect(folge).toEqual(['last 80', 'last 50', 'last 12', 'lauf'])
  })

  it('wiederholt einen Code-Fehler nicht und lässt das Ergebnis unverändert', async () => {
    let gelaufen = false
    const e = erst('/x/ci.log', 120)
    const r = await wiederholeCi(e, {
      env: {}, lies: lies(vorlage('ci-generat.txt')), melde: still, last: () => 1, warteBis: sofort, freiePorts: async () => [1, 2],
      lauf: async () => { gelaufen = true; return zweitGruen },
    })
    expect(gelaufen).toBe(false)
    expect(r.ergebnis).toBe(e)
    expect(r.wiederholung).toBeNull()
  })

  it('wiederholt höchstens einmal: auch ein zweiter Portfehler startet keinen dritten Lauf', async () => {
    let laeufe = 0
    const r = await wiederholeCi(erst('/x/ci.log'), {
      env: {}, lies: lies(vorlage('ci-port-belegt.txt')), melde: still, last: () => 1, warteBis: sofort, freiePorts: async () => [3104, 3105],
      lauf: async () => { laeufe++; return { ausgang: 1, protokoll: '/x/ci-2.log', kennzahl: 'rot in [e2e]', dauer: 1 } },
    })
    expect(laeufe).toBe(1)
    expect(r.ergebnis.ausgang).toBe(1)
  })
})

describe('wiederholePixel', () => {
  let aus, ordner
  beforeEach(() => { aus = mkdtempSync(path.join(tmpdir(), 'wiederholung-')); ordner = path.join(aus, 'pixel'); mkdirSync(ordner) })
  afterEach(() => rmSync(aus, { recursive: true, force: true }))

  const erstBericht = {
    breiten: {
      1280: [{ seite: '/', ab: 0, ac: 0 }, { seite: '/a', fehler: 'page.goto: net::ERR_CONNECTION_REFUSED at https://x/a' }],
      390: [{ seite: '/', ab: 0, ac: 0 }, { seite: '/b', fehler: 'page.goto: net::ERR_CONNECTION_CLOSED at https://x/b' }],
    },
  }
  const erst = { ausgang: 2, protokoll: '/x/pixel.log', kennzahl: 'Seiten mit Unterschied 1280: 0 von 1 · 390: 0 von 1', dauer: 400 }
  const zweitLauf = (bericht, laeufe = []) => async (seitenDatei, breiten, zweitOrdner) => {
    laeufe.push({ seiten: readFileSync(seitenDatei, 'utf8').trim().split('\n'), breiten })
    mkdirSync(zweitOrdner, { recursive: true })
    writeFileSync(path.join(zweitOrdner, 'bericht.json'), JSON.stringify(bericht))
    return { ausgang: 0, protokoll: '/x/pixel-2.log', kennzahl: null, dauer: 20 }
  }

  it('nimmt nur die Fehlerseiten der betroffenen Breiten neu auf und führt zusammen: grün', async () => {
    writeFileSync(path.join(ordner, 'bericht.json'), JSON.stringify(erstBericht))
    const laeufe = []
    const r = await wiederholePixel(erst, {
      ordner, aus, ddevAntwortet: () => true, warteBis: sofort, melde: still,
      lauf: zweitLauf({ breiten: { 1280: [{ seite: '/a', ab: 0, ac: 0 }, { seite: '/b', ab: 0, ac: 0 }], 390: [{ seite: '/a', ab: 0, ac: 0 }, { seite: '/b', ab: 0, ac: 0 }] } }, laeufe),
    })
    expect(laeufe).toEqual([{ seiten: ['/b', '/a'], breiten: ['390', '1280'] }])
    expect(r.ergebnis.ausgang).toBe(0)
    expect(r.ergebnis.kennzahl).toBe('nach Wiederholung von 2 Seite(n) (DDEV nicht erreichbar): Seiten mit Unterschied 1280: 0 von 2 · 390: 0 von 2')
    expect(r.wiederholung).toMatchObject({ pruefung: 'pixel', protokolle: ['/x/pixel.log', '/x/pixel-2.log'], seiten: 2, ergebnis: 'grün' })
    expect(existsSync(path.join(ordner, 'bericht-gesamt.txt'))).toBe(true)
    expect(urteil({ pixel: r.ergebnis }).haltepunkt).toBe(false)
  })

  it('ein Unterschied auf einer wiederholten Seite bleibt ein Haltepunkt', async () => {
    writeFileSync(path.join(ordner, 'bericht.json'), JSON.stringify(erstBericht))
    const r = await wiederholePixel(erst, {
      ordner, aus, ddevAntwortet: () => true, warteBis: sofort, melde: still,
      lauf: zweitLauf({ breiten: { 1280: [{ seite: '/a', ab: 5000, ac: 10 }], 390: [{ seite: '/b', ab: 0, ac: 0 }] } }),
    })
    expect(r.ergebnis.ausgang).toBe(1)
    expect(r.wiederholung.ergebnis).toBe('Unterschiede')
    expect(urteil({ pixel: r.ergebnis }).haltepunkt).toBe(true)
  })

  it('scheitert eine Seite wieder, bleibt der Pixelvergleich rot (Ausgang 2)', async () => {
    writeFileSync(path.join(ordner, 'bericht.json'), JSON.stringify(erstBericht))
    const r = await wiederholePixel(erst, {
      ordner, aus, ddevAntwortet: () => false, warteBis: async () => false, melde: still,
      lauf: zweitLauf({ breiten: { 1280: [{ seite: '/a', fehler: 'page.goto: net::ERR_CONNECTION_REFUSED' }], 390: [{ seite: '/b', ab: 0, ac: 0 }] } }),
    })
    expect(r.ergebnis.ausgang).toBe(2)
    expect(r.ergebnis.kennzahl).toMatch(/weiter Fehlerseiten$/)
    expect(urteil({ pixel: r.ergebnis }).gruen).toBe(false)
  })

  it('wiederholt nicht, wenn eine Fehlerseite keinen DDEV-Grund hat', async () => {
    writeFileSync(path.join(ordner, 'bericht.json'), JSON.stringify({ breiten: { 1280: [{ seite: '/a', fehler: 'HTTP 404' }] } }))
    let gelaufen = false
    const r = await wiederholePixel(erst, { ordner, aus, ddevAntwortet: () => true, warteBis: sofort, melde: still, lauf: async () => { gelaufen = true } })
    expect(gelaufen).toBe(false)
    expect(r.ergebnis).toBe(erst)
  })

  it('wiederholt nicht ohne Bericht des ersten Laufs (z. B. Aufruffehler)', async () => {
    const r = await wiederholePixel(erst, { ordner, aus, ddevAntwortet: () => true, warteBis: sofort, melde: still, lauf: async () => { throw new Error('darf nicht laufen') } })
    expect(r.wiederholung).toBeNull()
  })
})

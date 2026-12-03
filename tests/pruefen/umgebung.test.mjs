// Umgebungsfehler erkennen (I32 Phase 3, 03.12.2026). In I29 waren 9 von 15
// Gates nur wegen der Umgebung rot (belegter Port, Rechnerlast, DDEV-Neustart)
// und wurden ganz wiederholt. Erkannt wird nur, was eindeutig ist; alles
// andere bleibt ein roter Befund. Vorlagen: echte Ausschnitte aus den
// I29-Protokollen (tests/pruefen/fixtures/umgebung/).
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { erkenneCi, erkennePixel, fuehrePixelZusammen, LAST_SCHWELLE } from '../../scripts/pruefen/lib/umgebung.mjs'

const vorlage = (n) => readFileSync(path.join(import.meta.dirname, 'fixtures/umgebung', n), 'utf8')
const json = (n) => JSON.parse(vorlage(n))

describe('erkenneCi', () => {
  it('Schwelle der Rechnerlast ist 30 (Entscheidung Frank 03.12.2026)', () => {
    expect(LAST_SCHWELLE).toBe(30)
  })

  it('erkennt einen belegten Port (I29 155622)', () => {
    expect(erkenneCi(vorlage('ci-port-belegt.txt'), { last: 3 })).toMatchObject({ art: 'port', ursache: expect.stringMatching(/Port belegt/) })
  })

  it('erkennt EADDRINUSE als belegten Port', () => {
    const t = '▶ [e2e] E2E\nError: listen EADDRINUSE: address already in use 127.0.0.1:3102\n\n✗ [e2e] „E2E“ fehlgeschlagen (Exit 1). So scheitert auch GitHub.\n'
    expect(erkenneCi(t, { last: 3 })?.art).toBe('port')
  })

  it('erkennt Rechnerlast, wenn die Last über der Schwelle liegt und nur Zeitüberschreitungen scheitern (I29 083218)', () => {
    const e = erkenneCi(vorlage('ci-last-zeitueberschreitung.txt'), { last: 67 })
    expect(e).toMatchObject({ art: 'last' })
    expect(e.ursache).toMatch(/Rechnerlast 67/)
  })

  it('wiederholt dieselben Zeitüberschreitungen bei niedriger Last nicht', () => {
    expect(erkenneCi(vorlage('ci-last-zeitueberschreitung.txt'), { last: LAST_SCHWELLE })).toBeNull()
    expect(erkenneCi(vorlage('ci-last-zeitueberschreitung.txt'), { last: '?' })).toBeNull()
  })

  it('wiederholt nicht, wenn neben Zeitüberschreitungen eine echte Zusicherung scheitert, auch bei hoher Last', () => {
    expect(erkenneCi(vorlage('ci-last-mit-zusicherung.txt'), { last: 141 })).toBeNull()
  })

  it('wiederholt einen Code-Fehler nicht (veraltetes Generat, I29 153412)', () => {
    expect(erkenneCi(vorlage('ci-generat.txt'), { last: 120 })).toBeNull()
  })

  it('wiederholt nicht, wenn Playwright an einer Erwartung mit Zeitgrenze scheitert', () => {
    const t = '▶ [e2e] E2E\n  1) [chromium] › tests/e2e/smoke.spec.js:12:3 › Startseite\n    Error: expect(locator).toBeVisible() failed\n    Timeout: 5000ms\n    Test timeout of 30000ms exceeded.\n\n  1 failed\n\n✗ [e2e] „E2E“ fehlgeschlagen (Exit 1). So scheitert auch GitHub.\n'
    expect(erkenneCi(t, { last: 80 })).toBeNull()
  })

  it('erkennt eine reine Playwright-Zeitüberschreitung unter Last', () => {
    const t = '▶ [e2e] E2E\n  1) [chromium] › tests/e2e/smoke.spec.js:12:3 › Startseite\n    Test timeout of 30000ms exceeded.\n\n  1 failed\n\n✗ [e2e] „E2E“ fehlgeschlagen (Exit 1). So scheitert auch GitHub.\n'
    expect(erkenneCi(t, { last: 80 })?.art).toBe('last')
  })

  it('schaut nur auf den gescheiterten Schritt: ein belegter Port in einem früheren, grünen Schritt zählt nicht', () => {
    const t = '▶ [app] Bau\nWarnung: is already used, make sure that nothing is running\n▶ [tokens] Generat aktuell\ndiff --git a/x b/x\n\n✗ [tokens] „Generat aktuell“ fehlgeschlagen (Exit 1). So scheitert auch GitHub.\n'
    expect(erkenneCi(t, { last: 3 })).toBeNull()
  })

  // Gegenbeispiele Widersacher 03.12.2026: neben Zeitüberschreitungen steht ein
  // Fehler, den eine Liste „bekannter Fehlerzeilen“ nicht kennt. Erlaubt ist
  // im Fehlerteil deshalb nur, was ausdrücklich harmlos ist.
  const lastMit = (zeile) => vorlage('ci-last-zeitueberschreitung.txt').replace(' Test Files  2 failed', `${zeile}\n Test Files  2 failed`)
  for (const zeile of [
    '✖ 3 problems (3 errors, 0 warnings)',
    '::error::tokens.generated.js ist veraltet',
    'npm ERR! code ELIFECYCLE',
    'Command failed: node scripts/x.js',
    'foo: command not found',
    'FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory',
    'Segmentation fault: 11',
    'Error: Worker exited unexpectedly',
    'DOMException [NotSupportedError]: nicht unterstützt',
    ' Snapshot `x` mismatched',
    '⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯',
  ]) {
    it(`wiederholt nicht bei hoher Last, wenn im Fehlerteil steht: ${zeile}`, () => {
      expect(erkenneCi(lastMit(zeile), { last: 100 })).toBeNull()
    })
  }

  it('wiederholt nicht, wenn eine Playwright-Aktion an der Zeitgrenze scheitert (Element fehlt)', () => {
    const t = "▶ [e2e] E2E\n  1) [chromium] › tests/e2e/smoke.spec.js:12:3 › Startseite\n    Error: locator.click: Test timeout of 30000ms exceeded.\n    Call log:\n      - waiting for locator('#gibt-es-nicht')\n\n  1 failed\n\n✗ [e2e] „E2E“ fehlgeschlagen (Exit 1). So scheitert auch GitHub.\n"
    expect(erkenneCi(t, { last: 80 })).toBeNull()
  })

  it('wiederholt nicht bei Last, wenn der gescheiterte Schritt weder Vitest- noch Playwright-Fehlerteil hat', () => {
    const t = '▶ [tokens] Lint\nTest timed out in 15000ms\n\n✗ [tokens] „Lint“ fehlgeschlagen (Exit 1). So scheitert auch GitHub.\n'
    expect(erkenneCi(t, { last: 80 })).toBeNull()
  })

  it('erkennt nichts, wenn CI nicht rot ist', () => {
    expect(erkenneCi('▶ [app] Bau\nTest timed out in 15000ms\n\n✓ 25 Schritte aus x gruen (app, 10 s).\n', { last: 99 })).toBeNull()
  })
})

describe('erkennePixel', () => {
  it('erkennt einen DDEV-Ausfall und nennt nur die Fehlerseiten je Breite (I29 160448)', () => {
    const e = erkennePixel(json('pixel-ddev.json'))
    expect(e.art).toBe('ddev')
    expect(e.seiten).toEqual({ 1280: ['/events/neo-meetup-saarbruecken', '/events/neo-partner-day-2026', '/events/neo-workplace-roadshow-2027-hamburg'] })
  })

  it('wiederholt nicht, wenn eine Fehlerseite einen anderen Grund hat (HTTP 404)', () => {
    expect(erkennePixel(json('pixel-ddev-und-404.json'))).toBeNull()
  })

  it('erkennt HTTP 502/503 als DDEV-Ausfall', () => {
    expect(erkennePixel({ breiten: { 390: [{ seite: '/', fehler: 'HTTP 502' }, { seite: '/a', fehler: 'HTTP 503' }] } })?.seiten).toEqual({ 390: ['/', '/a'] })
  })

  it('wiederholt nicht, wenn der Verbindungsfehler eine andere Adresse als DDEV betrifft', () => {
    const b = { breiten: { 1280: [{ seite: '/', fehler: 'page.goto: net::ERR_CONNECTION_REFUSED at https://cdn.example.com/x.js' }] } }
    expect(erkennePixel(b, { ddevUrl: 'https://piipe-workplace.ddev.site' })).toBeNull()
    expect(erkennePixel(json('pixel-ddev.json'), { ddevUrl: 'https://piipe-workplace.ddev.site' })?.art).toBe('ddev')
  })

  it('erkennt nichts ohne Fehlerseiten', () => {
    expect(erkennePixel({ breiten: { 1280: [{ seite: '/', ab: 0, ac: 0 }] } })).toBeNull()
  })
})

describe('fuehrePixelZusammen', () => {
  it('ersetzt nur die Fehlerzeilen durch die Wiederholung und behält alle anderen Ergebnisse', () => {
    const erst = { breiten: { 1280: [{ seite: '/', ab: 0, ac: 0 }, { seite: '/a', fehler: 'net::ERR_CONNECTION_REFUSED' }], 390: [{ seite: '/', ab: 5, ac: 1 }] } }
    const zweit = { breiten: { 1280: [{ seite: '/a', ab: 900, ac: 10 }, { seite: '/', ab: 777, ac: 0 }] } }
    expect(fuehrePixelZusammen(erst, zweit).breiten).toEqual({
      1280: [{ seite: '/', ab: 0, ac: 0 }, { seite: '/a', ab: 900, ac: 10, wiederholtWegen: 'DDEV nicht erreichbar' }],
      390: [{ seite: '/', ab: 5, ac: 1 }],
    })
  })

  it('lässt eine Fehlerzeile stehen, die auch in der Wiederholung fehlt oder wieder scheitert', () => {
    const erst = { breiten: { 1280: [{ seite: '/a', fehler: 'net::ERR_CONNECTION_REFUSED' }, { seite: '/b', fehler: 'net::ERR_CONNECTION_CLOSED' }] } }
    const zweit = { breiten: { 1280: [{ seite: '/a', fehler: 'net::ERR_CONNECTION_REFUSED' }] } }
    const z = fuehrePixelZusammen(erst, zweit).breiten[1280]
    expect(z[0].fehler).toMatch(/REFUSED/)
    expect(z[1].fehler).toMatch(/CLOSED/)
  })
})

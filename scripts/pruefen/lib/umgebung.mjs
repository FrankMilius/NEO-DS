// Umgebungsfehler erkennen (I32 Phase 3, 03.12.2026).
// In I29 waren 9 von 15 Fertig-Gates nur wegen der Umgebung rot und wurden
// ganz wiederholt. pruefen:alles wiederholt eine Stufe einmal, wenn hier eine
// dieser Ursachen eindeutig erkannt wird; alles andere bleibt ein roter
// Befund, und ein zweites Rot bleibt rot.
//
//   ci     Port belegt          „is already used“ / EADDRINUSE im gescheiterten Schritt
//   ci     Rechnerlast          Last > 30 und der Fehlerteil von Vitest oder
//                               Playwright enthält nur Zeitüberschreitungen und
//                               ausdrücklich harmlose Zeilen (Erlaubtliste)
//   pixel  DDEV nicht erreichbar alle Fehlerseiten mit Verbindungsfehler oder
//                               HTTP 502/503/504 → nur diese Seiten neu aufnehmen
//
// Reine Funktionen, getestet in tests/pruefen/umgebung.test.mjs mit
// Ausschnitten aus den I29-Protokollen.

/** Rechnerlast (1-min-Mittel), ab der eine reine Zeitüberschreitung als Last gilt (Entscheidung Frank 03.12.2026). */
export const LAST_SCHWELLE = 30

const ohneFarben = (t) => String(t).replace(/\x1b\[[0-9;]*m/g, '')

/** Ausgabe des Schritts, an dem ci:lokal gescheitert ist (ab dem letzten „▶ [“), oder null, wenn CI nicht rot ist. */
function gescheiterterSchritt (text) {
  const t = ohneFarben(text)
  if (!/^✗ \[[\w-]+\] „/m.test(t)) return null
  const i = t.lastIndexOf('▶ [')
  return i < 0 ? t : t.slice(i)
}

// Zeitüberschreitung des Tests selbst, als ganze Meldung. „locator.click: Test
// timeout of … exceeded“ zählt nicht: dort fehlte ein Element, nicht Zeit.
const ZEIT = /^\s*(?:Error: )?(?:Test timed out in \d+ms|Hook timed out in \d+ms|Test timeout of \d+ms exceeded)\.?\s*$/
// Im Fehlerteil ausdrücklich harmlose Zeilen (Kopf- und Summenzeilen)
const ERLAUBT = [
  ZEIT,
  /^\s*FAIL\s+\S/, // Vitest: Kopf eines gescheiterten Tests
  /^⎯+ Failed Tests \d+ ⎯+$/,
  /^\s*(?:Test Files|Tests)\s+\d+ failed(?: \| \d+ (?:passed|skipped|todo))*(?: \(\d+\))?\s*$/,
  /^\s*\d+\) \[[\w-]+\] › /, // Playwright: Kopf eines gescheiterten Tests
  /^\s*\d+ (?:failed|passed|skipped|flaky)(?: \(.*\))?\s*$/,
  /^✗ \[[\w-]+\] „[^“]+“ fehlgeschlagen \(Exit \d+\)\. So scheitert auch GitHub\.$/,
]
// Jede andere Zeile mit einem dieser Wörter ist ein möglicher echter Fehler:
// dann keine Wiederholung (Befund Widersacher 03.12.2026: eine Liste bekannter
// Fehlerzeilen übersah Lint, Speicherüberlauf, Absturz, Snapshot, npm, bash).
const VERDACHT = /error|fail|fatal|exception|segmentation|not found|mismatch|✖|::|exit|abort|kill|denied|ERR!|panic|crash|unhandled|expected|received|snapshot|assert|throw|cannot|undefined|locator|waiting for/i

/** Fehlerteil des gescheiterten Schritts: ab „Failed Tests“ (Vitest) oder ab dem ersten „1) [projekt] ›“ (Playwright), sonst null. */
function fehlerTeil (schritt) {
  const v = schritt.search(/^⎯+ Failed Tests \d+ ⎯+$/m)
  if (v >= 0) return schritt.slice(v)
  const p = schritt.search(/^\s*1\) \[[\w-]+\] › /m)
  return p >= 0 ? schritt.slice(p) : null
}

/**
 * Umgebungsursache eines roten ci:lokal oder null.
 * Rechnerlast nur, wenn der Fehlerteil von Vitest oder Playwright allein aus
 * Zeitüberschreitungen und harmlosen Zeilen besteht.
 * @param {string} text Protokoll von ci:lokal
 * @param {{ last: number|string }} o höchste gemessene Rechnerlast der Stufe
 * @returns {{ art: 'port'|'last', ursache: string }|null}
 */
export function erkenneCi (text, { last }) {
  const s = gescheiterterSchritt(text)
  if (!s) return null
  if (/is already used, make sure|EADDRINUSE/.test(s)) return { art: 'port', ursache: 'Port belegt' }
  const l = Number(last)
  if (!(Number.isFinite(l) && l > LAST_SCHWELLE)) return null
  const teil = fehlerTeil(s)
  if (!teil) return null
  const zeilen = teil.split('\n')
  const zeit = zeilen.filter((z) => ZEIT.test(z)).length
  const verdacht = zeilen.filter((z) => VERDACHT.test(z) && !ERLAUBT.some((r) => r.test(z)))
  if (zeit && !verdacht.length) return { art: 'last', ursache: `Rechnerlast ${last} und nur Zeitüberschreitungen (${zeit})` }
  return null
}

const DDEV = /net::ERR_CONNECTION_(?:REFUSED|CLOSED|RESET)|net::ERR_EMPTY_RESPONSE|^HTTP 50[234]$/

/**
 * Umgebungsursache eines Pixelvergleichs mit Fehlerseiten oder null.
 * @param {{ breiten: Record<string, Array<{ seite: string, fehler?: string }>> }} b bericht.json von pruefen:pixel
 * @param {{ ddevUrl?: string }} [o] Adresse der Website; Fehler zu anderen Adressen zählen nicht
 * @returns {{ art: 'ddev', ursache: string, seiten: Record<string, string[]> }|null}
 */
export function erkennePixel (b, { ddevUrl } = {}) {
  // Verbindungsfehler zu einer anderen Adresse als DDEV sind kein DDEV-Ausfall
  const herkunft = ddevUrl ? new URL(ddevUrl).origin : null
  const fremd = (f) => { const m = f.match(/ at (https?:\/\/\S+)/); return !!(herkunft && m && new URL(m[1]).origin !== herkunft) }
  const seiten = {}
  let n = 0
  for (const [breite, zeilen] of Object.entries(b?.breiten ?? {})) {
    for (const z of zeilen) {
      if (!z.fehler) continue
      if (!DDEV.test(z.fehler) || fremd(z.fehler)) return null
      ;(seiten[breite] ??= []).push(z.seite)
      n++
    }
  }
  return n ? { art: 'ddev', ursache: 'DDEV nicht erreichbar', seiten } : null
}

/**
 * Ergebnis nach der Wiederholung: Fehlerzeilen des ersten Laufs werden durch
 * die gemessenen Zeilen der Wiederholung ersetzt (markiert), alles andere
 * bleibt aus dem ersten Lauf. Scheitert eine Seite wieder, bleibt der Fehler.
 */
export function fuehrePixelZusammen (erst, zweit, ursache = 'DDEV nicht erreichbar') {
  const breiten = {}
  for (const [breite, zeilen] of Object.entries(erst.breiten)) {
    const neu = new Map((zweit.breiten?.[breite] ?? []).map((z) => [z.seite, z]))
    breiten[breite] = zeilen.map((z) => {
      const w = z.fehler && neu.get(z.seite)
      return w && !w.fehler ? { ...w, wiederholtWegen: ursache } : z
    })
  }
  return { ...erst, breiten }
}

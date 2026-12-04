// Einmal wiederholen bei Umgebungsfehlern (I32 Phase 3, 03.12.2026).
// Ablauf für pruefen:alles; was ein Umgebungsfehler ist, entscheidet
// lib/umgebung.mjs. Läufe, Rechnerlast, Ports, Warten und Dateien kommen von
// außen, damit tests/pruefen/wiederholung.test.mjs den Ablauf ohne echtes
// CI, DDEV oder Wartezeit prüft.
//
// Regeln (Plan I32, Punkt 2): nur bei erkannter Ursache, höchstens einmal,
// beide Protokolle bleiben, die Kennzahl sagt „grün nach Wiederholung“ statt
// „grün“, und ein zweites Rot bleibt rot.
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { erkenneCi, erkennePixel, fuehrePixelZusammen, LAST_SCHWELLE } from './umgebung.mjs'
import { bericht as pixelBericht, urteil as seitenUrteil } from './pixel-bericht.mjs'
import { kennzahl } from './auswahl.mjs'

const leseJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null } }

/**
 * ci einmal wiederholen, wenn es an einem belegten Port oder an Rechnerlast scheiterte.
 * @param {object} erst Ergebnis des ersten Laufs (ausgang, protokoll, kennzahl, dauer, last)
 * @param {{ env: object, lauf: (env: object) => Promise<object>, last: () => number|string,
 *   freiePorts: (n: number, ab: number) => Promise<number[]>,
 *   warteBis: (bedingung: () => boolean|Promise<boolean>, o: object) => Promise<boolean>,
 *   lastStart?: number|string, lies?: (p: string) => string, melde?: (t: string) => void }} o
 * @returns {Promise<{ ergebnis: object, env: object, wiederholung: object|null }>}
 */
export async function wiederholeCi (erst, o) {
  const { env, lauf, last, freiePorts, warteBis, lastStart, lies = (p) => readFileSync(p, 'utf8'), melde = console.log } = o
  const u = erkenneCi(lies(erst.protokoll), { last: erst.last ?? lastStart })
  if (!u) return { ergebnis: erst, env, wiederholung: null }
  melde(`↻ ci: ${u.ursache} — wird einmal wiederholt`)
  let neu = env
  if (u.art === 'port') {
    try {
      const [e2e, drupal] = await freiePorts(2, 3100)
      neu = { ...env, E2E_PORT: String(e2e), E2E_DRUPAL_PORT: String(drupal) }
      melde(`  neue e2e-Ports ${e2e}/${drupal}`)
    } catch (f) {
      melde(`  keine freien Ports: ${f.message} — keine Wiederholung`)
      return { ergebnis: erst, env, wiederholung: null }
    }
  } else {
    melde(`  warte, bis die Rechnerlast unter ${LAST_SCHWELLE} liegt (höchstens 15 min)`)
    await warteBis(() => Number(last()) < LAST_SCHWELLE, { hoechstens: 15 * 60_000, abstand: 30_000, was: 'Rechnerlast' })
  }
  const zweit = await lauf(neu)
  const gruen = zweit.ausgang === 0
  const ergebnis = {
    ...zweit,
    kennzahl: `${gruen ? 'grün nach Wiederholung' : 'rot auch nach Wiederholung'} (${u.ursache}) — ${zweit.kennzahl ?? '–'}`,
    wiederholung: { ursache: u.ursache, erstesProtokoll: erst.protokoll, ersteKennzahl: erst.kennzahl, ersteDauer: erst.dauer },
  }
  melde(`  ci nach Wiederholung: ${ergebnis.kennzahl}`)
  return { ergebnis, env: neu, wiederholung: { pruefung: 'ci', ursache: u.ursache, protokolle: [erst.protokoll, zweit.protokoll], ergebnis: gruen ? 'grün' : 'rot' } }
}

/**
 * Pixelvergleich: Seiten, die an DDEV scheiterten, einmal neu aufnehmen und
 * mit dem ersten Lauf zusammenführen. Alle anderen Seiten bleiben gemessen.
 * @param {object} erst Ergebnis des ersten Laufs
 * @param {{ ordner: string, aus: string, ddevAntwortet: () => boolean|Promise<boolean>, ddevUrl?: string,
 *   lauf: (seitenDatei: string, breiten: string[], zweitOrdner: string) => Promise<object>,
 *   warteBis: (bedingung: () => boolean|Promise<boolean>, o: object) => Promise<boolean>, melde?: (t: string) => void }} o
 * @returns {Promise<{ ergebnis: object, wiederholung: object|null }>}
 */
export async function wiederholePixel (erst, o) {
  const { ordner, aus, ddevAntwortet, ddevUrl = 'DDEV', lauf, warteBis, melde = console.log } = o
  const b = leseJson(path.join(ordner, 'bericht.json'))
  const u = b && erkennePixel(b, { ddevUrl: o.ddevUrl })
  if (!u) return { ergebnis: erst, wiederholung: null }
  const liste = [...new Set(Object.values(u.seiten).flat())]
  const breiten = Object.keys(u.seiten)
  melde(`↻ pixel: ${u.ursache} bei ${liste.length} Seite(n) — nur diese werden einmal neu aufgenommen`)
  if (!(await warteBis(ddevAntwortet, { hoechstens: 5 * 60_000, abstand: 10_000, was: `DDEV (${ddevUrl})` }))) melde('  DDEV antwortet weiter nicht')
  const seitenDatei = path.join(aus, 'pixel-2-seiten.txt')
  writeFileSync(seitenDatei, liste.join('\n') + '\n')
  const zweitOrdner = path.join(aus, 'pixel-2')
  const zweit = await lauf(seitenDatei, breiten, zweitOrdner)
  const gesamt = fuehrePixelZusammen(b, leseJson(path.join(zweitOrdner, 'bericht.json')) ?? { breiten: {} }, u.ursache)
  // breit vor schmal wie im Pixelvergleich selbst (bericht.json verliert die Reihenfolge der Zahlenschlüssel)
  const text = Object.keys(gesamt.breiten).sort((x, y) => y - x).map((x) => pixelBericht(x, gesamt.breiten[x])).join('\n\n')
  writeFileSync(path.join(ordner, 'bericht-gesamt.txt'), `Pixelvergleich nach Wiederholung (${u.ursache}): ${liste.length} Seite(n) aus pixel-2/ übernommen\n\n${text}\n`)
  writeFileSync(path.join(ordner, 'bericht-gesamt.json'), JSON.stringify(gesamt, null, 2))
  const alle = Object.values(gesamt.breiten).flat()
  const fehler = alle.some((e) => e.fehler)
  // gleiche Regel wie pixel.mjs: Fehlerseite 2, Unterschied oder unklar 1, sonst 0
  const ausgang = fehler ? 2 : alle.some((e) => seitenUrteil(e) !== 'unverändert') ? 1 : 0
  const ergebnis = {
    ...zweit,
    ausgang,
    kennzahl: `nach Wiederholung von ${liste.length} Seite(n) (${u.ursache}): ${kennzahl('pixel', text) ?? '–'}${fehler ? ' · weiter Fehlerseiten' : ''}`,
    wiederholung: { ursache: u.ursache, erstesProtokoll: erst.protokoll, ersteKennzahl: erst.kennzahl, ersteDauer: erst.dauer, seiten: u.seiten },
  }
  melde(`  pixel nach Wiederholung: ${ergebnis.kennzahl}`)
  return { ergebnis, wiederholung: { pruefung: 'pixel', ursache: u.ursache, protokolle: [erst.protokoll, zweit.protokoll], seiten: liste.length, ergebnis: ausgang === 0 ? 'grün' : ausgang === 1 ? 'Unterschiede' : 'rot' } }
}

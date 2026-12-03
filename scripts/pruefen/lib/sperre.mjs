// Warteschlange über alle Worktrees (I32 Phase 2, 03.12.2026).
// Höchstens ein Fertig-Gate führt gleichzeitig seine schweren Stufen aus
// (ci mit e2e, Bildvergleich, Pixelvergleich, Modul-e2e; Entscheidung Frank
// 03.12.2026). Gründe aus I29: Rechnerlast bis 141 mit Zeitüberschreitungen,
// und pruefen:modul (gemeinsames DRUPAL11-Modul) und pruefen:bilder (gemeinsame
// Docker-Volumes) konnten bei Gleichzeitigkeit die App eines anderen
// Worktrees testen.
//
// Sperrdatei (Vorgabe ~/Sites/_worktrees/.gate-lock, sonst GATE_SPERRE) mit
// JSON: worktree, zweig, pruefung, pid, host, start, herzschlag, token.
// Angelegt atomar mit open(…, 'wx'). Herzschlag alle 30 s. Verwaist ist eine
// Sperre, wenn ihr Prozess auf diesem Rechner nicht mehr lebt oder der
// Herzschlag älter als 10 min ist (nur bei Sperren anderer Rechner; auf diesem
// Rechner hält ein lebender Prozess seine Sperre, auch angehalten oder im
// Ruhezustand); dann wird sie übernommen und das gemeldet.
// Wegräumen darf nur, wer die Räumdatei <sperre>.ueb exklusiv angelegt hat, und
// nur, wenn die Sperre seit dem Urteil dieselbe Datei geblieben ist (Inode und
// Änderungszeit); angelegt wird immer nur mit 'wx'. So hält auch bei vielen
// Wartenden nie mehr als einer die Sperre (Befund Widersacher 03.12.2026).
// Freigabe bei Ende, SIGINT/SIGTERM und unbehandelter Ausnahme.
// Getestet in tests/pruefen/sperre.test.mjs.
import { execFileSync } from 'node:child_process'
import { closeSync, ftruncateSync, mkdirSync, openSync, readFileSync, statSync, unlinkSync, writeSync } from 'node:fs'
import { hostname, homedir } from 'node:os'
import { randomBytes } from 'node:crypto'
import path from 'node:path'

export const SPERRDATEI = process.env.GATE_SPERRE || path.join(homedir(), 'Sites/_worktrees/.gate-lock')
const FRIST = 10 * 60_000
const HERZSCHLAG = 30_000

/** Inhalt der Sperrdatei oder null, wenn keine (lesbare) Sperre besteht. */
export function inhaber (datei = SPERRDATEI) {
  try { return JSON.parse(readFileSync(datei, 'utf8')) } catch { return null }
}

/** Lebt pid, und ist es noch der Prozess, der die Sperre um start nahm (nicht eine wiederverwendete Nummer)? */
function lebt (pid, start) {
  try { process.kill(pid, 0) } catch (f) { if (f.code !== 'EPERM') return false }
  if (!start) return true
  try {
    const seit = Date.parse(execFileSync('ps', ['-o', 'lstart=', '-p', String(pid)], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } }).trim())
    return !(seit > start + 2000)
  } catch { return true }
}

/** Grund, warum die Sperre verwaist ist, oder null. */
export function verwaist (s, jetzt = Date.now(), frist = FRIST) {
  if (!s) return null
  // Auf diesem Rechner entscheidet allein, ob der Prozess lebt: ein angehaltenes
  // oder schlafendes Gate verliert seine Sperre nicht (Befund Widersacher 03.12.2026).
  // Der Herzschlag zählt nur für Sperren anderer Rechner.
  if (s.host === hostname() && Number.isInteger(s.pid)) return lebt(s.pid, s.start) ? null : 'Prozess lebt nicht mehr'
  if (!(jetzt - (s.herzschlag ?? 0) < frist)) return `Herzschlag älter als ${Math.round(frist / 60_000)} min`
  return null
}

const LEER_FRIST = 30_000

/** Kennung einer Datei (Inode und Änderungszeit) oder null, wenn es sie nicht gibt. */
function kennung (datei) {
  try { const st = statSync(datei); return `${st.ino}:${st.mtimeMs}` } catch { return null }
}

/** Grund für eine verwaiste Datei mit bekanntem Inhalt oder leerem Inhalt (Schreiber starb vor dem Schreiben). */
function urteile (datei, inhalt, frist) {
  if (inhalt) return verwaist(inhalt, Date.now(), frist)
  try { return Date.now() - statSync(datei).mtimeMs > LEER_FRIST ? 'Sperrdatei leer' : null } catch { return null }
}

/**
 * Räumt ziel weg, wenn es noch die als verwaist beurteilte Datei (kennung id) ist.
 * Nur einer zugleich: wer <ziel>.ueb exklusiv anlegt. Eine Räumdatei, deren
 * Prozess starb, wird auf dieselbe Weise weggeräumt.
 */
function wegraeumen (ziel, id) {
  const ueb = `${ziel}.ueb`
  try {
    const fd = openSync(ueb, 'wx')
    writeSync(fd, JSON.stringify({ pid: process.pid, host: hostname(), herzschlag: Date.now() }))
    closeSync(fd)
  } catch (f) {
    if (f.code !== 'EEXIST') throw f
    const uid = kennung(ueb)
    if (uid && urteile(ueb, inhaber(ueb), LEER_FRIST)) wegraeumen(ueb, uid)
    return false
  }
  try {
    if (kennung(ziel) !== id) return false
    unlinkSync(ziel)
    return true
  } finally { try { unlinkSync(ueb) } catch {} }
}

const dauer = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s` }

/**
 * Wartet, bis die Sperre frei ist, und nimmt sie.
 * @param {{ datei?: string, wer: { worktree: string, zweig?: string, pruefung: string },
 *   abfrage?: number, meldeAlle?: number, frist?: number, melde?: (text: string) => void }} o
 * @returns {Promise<{ wartezeit: number, uebernommen: object|null, gib: () => void, setzePruefung: (p: string) => void }>}
 */
export async function nimm ({ datei = SPERRDATEI, wer, abfrage = 2000, meldeAlle = 60_000, frist = FRIST, melde = (t) => console.log(t) }) {
  const token = randomBytes(8).toString('hex')
  const start = Date.now()
  let uebernommen = null
  let gemeldet = 0
  const eintrag = () => ({ ...wer, pid: process.pid, host: hostname(), start, herzschlag: Date.now(), token })

  mkdirSync(path.dirname(datei), { recursive: true })
  for (;;) {
    try {
      const fd = openSync(datei, 'wx')
      writeSync(fd, JSON.stringify(eintrag()))
      closeSync(fd)
      break
    } catch (f) {
      if (f.code !== 'EEXIST') throw f
    }
    // Kennung vor dem Inhalt lesen: ändert sich die Datei danach, räumt niemand sie weg
    const id = kennung(datei)
    const alt = inhaber(datei)
    const grund = id && urteile(datei, alt, frist)
    if (grund) {
      if (wegraeumen(datei, id)) {
        uebernommen = { ...(alt ?? { worktree: '?', pruefung: '?' }), grund }
        melde(`Sperre übernommen von ${uebernommen.worktree} · ${uebernommen.pruefung} (${grund})`)
      }
      continue
    }
    if (alt && Date.now() - gemeldet >= meldeAlle) {
      gemeldet = Date.now()
      melde(`wartet auf ${alt.worktree} · ${alt.pruefung} seit ${dauer(Date.now() - (alt.start ?? Date.now()))} (Warteschlange ${datei})`)
    }
    await new Promise((r) => setTimeout(r, abfrage))
  }

  const wartezeit = Date.now() - start
  let aktuell = eintrag()
  const meins = () => inhaber(datei)?.token === token
  // Nur in die bestehende eigene Datei schreiben ('r+'), nie eine weggenommene neu anlegen
  const schreibe = () => {
    if (!meins()) return
    try {
      const fd = openSync(datei, 'r+')
      try { ftruncateSync(fd); writeSync(fd, JSON.stringify(aktuell = { ...aktuell, herzschlag: Date.now() }), 0) } finally { closeSync(fd) }
    } catch {}
  }
  const takt = setInterval(schreibe, HERZSCHLAG)
  takt.unref()

  let frei = false
  const gib = () => {
    if (frei) return
    frei = true
    clearInterval(takt)
    process.off('exit', gib)
    process.off('SIGINT', abbruch)
    process.off('SIGTERM', abbruch)
    process.off('uncaughtException', ausnahme)
    try { if (meins()) unlinkSync(datei) } catch {}
  }
  function abbruch (signal) { gib(); process.exit(signal === 'SIGINT' ? 130 : 143) }
  function ausnahme (f) { gib(); console.error(f); process.exit(1) }
  process.on('exit', gib)
  process.on('SIGINT', abbruch)
  process.on('SIGTERM', abbruch)
  process.on('uncaughtException', ausnahme)

  return {
    wartezeit,
    uebernommen,
    gib,
    /** Welche Stufe gerade läuft (für die Anzeige der Wartenden). */
    setzePruefung (p) { aktuell = { ...aktuell, pruefung: p }; schreibe() },
  }
}

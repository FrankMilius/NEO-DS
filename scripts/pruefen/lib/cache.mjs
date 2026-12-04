// Ergebnis-Cache je Prüfung (I32 Phase 4, 03.12.2026).
// Hat eine Prüfung mit genau denselben Eingaben schon grün gemeldet, gilt sie
// als grün mit Verweis auf den alten Bericht (Entscheidung Frank 03.12.2026:
// eigener Schlüssel je Prüfung, Höchstalter 24 h, vor dem Merge immer ohne
// Cache: `pruefen:alles -- --ohne-cache`).
//
// Der Schlüssel ist ein sha256 über alle Eingaben einer Prüfung; welche das
// sind, legt pruefen:alles fest (README, Abschnitt „Ergebnis-Cache“). Der
// Baum zählt Inhalte, nicht Commits: versionierte und neue, nicht ignorierte
// Dateien samt Pfad, so wie sie gerade auf der Platte liegen.
//
// Speicher .pruefen/cache.json im Worktree, je Prüfung der letzte grüne
// Eintrag. Rote Ergebnisse werden nie gemerkt.
// Getestet in tests/pruefen/cache.test.mjs.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, lstatSync, mkdirSync, readFileSync, readlinkSync, renameSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import https from 'node:https'
import http from 'node:http'

export const HOECHSTALTER = 24 * 3600_000

const sha = (x) => createHash('sha256').update(x).digest('hex')

/**
 * Inhalt eines Git-Arbeitsbaums je Pfad: versionierte und neue, nicht
 * ignorierte Dateien mit Inhalt und Ausführungsrecht; gelöschte zählen als
 * gelöscht, Verweise mit Ziel, eingebettete Repositorys mit ihrem Inhalt.
 * Grenze: Was hinter einem Verweis auf ein Verzeichnis liegt, zählt nicht.
 * Grundlage für baumHash und für „geändert seit dem letzten grünen Gate“
 * (lib/stand.mjs, I33 Phase 3).
 * @param {string} wurzel
 * @param {{ nur?: string[], ohne?: string[], normalisiere?: Record<string, (text: string) => string> }} [o]
 *   nur: nur Pfade mit diesen Anfängen zählen; ohne: Pfadanfänge, die nicht zählen (z. B. von der Prüfung selbst geschriebene Kopien);
 *   normalisiere: je Pfad eine Funktion, die vor dem Hashen Veränderliches entfernt
 * @returns {Record<string, string>}  Pfad → Inhaltskennung, nach Pfad sortiert
 */
export function baumListe (wurzel, { nur = null, ohne = [], normalisiere = {} } = {}) {
  const liste = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: wurzel, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  const pfade = [...new Set(liste.split('\0').filter(Boolean))].filter((p) => (!nur || nur.some((n) => p.startsWith(n))) && !ohne.some((o) => p.startsWith(o))).sort()
  const aus = {}
  for (const p of pfade) {
    const voll = path.join(wurzel, p)
    let inhalt
    try {
      const st = lstatSync(voll)
      // Ausführungsrecht zählt (Git versioniert es), Verweise mit ihrem Ziel,
      // eingebettete Repositorys mit ihrem eigenen Inhalt (Befund Widersacher 03.12.2026)
      const recht = st.mode & 0o111 ? 'x' : '-'
      if (st.isSymbolicLink()) {
        let ziel = '<kaputt>'
        try { ziel = statSync(voll).isDirectory() ? '<verzeichnis>' : sha(readFileSync(voll)) } catch {}
        inhalt = `link:${readlinkSync(voll)}:${ziel}`
      } else if (st.isDirectory()) {
        inhalt = existsSync(path.join(voll, '.git')) ? `repo:${baumHash(voll)}` : '<verzeichnis>'
      } else {
        const roh = readFileSync(voll)
        inhalt = `${recht}:${normalisiere[p] ? sha(normalisiere[p](roh.toString('utf8'))) : sha(roh)}`
      }
    } catch (f) { inhalt = f.code === 'ENOENT' ? '<gelöscht>' : `<${f.code}>` }
    aus[p] = inhalt
  }
  return aus
}

/**
 * Hash über den Inhalt eines Git-Arbeitsbaums (siehe baumListe).
 * @param {string} wurzel
 * @param {{ nur?: string[], ohne?: string[], normalisiere?: Record<string, (text: string) => string> }} [o]
 */
export function baumHash (wurzel, o = {}) {
  return hashListe(baumListe(wurzel, o))
}

/** Hash über eine baumListe (gleich wie baumHash über denselben Stand). */
export function hashListe (liste) {
  const h = createHash('sha256')
  for (const p of Object.keys(liste).sort()) h.update(`${p}\0${liste[p]}\n`)
  return h.digest('hex')
}

/** Hash einer Datei oder „fehlt“. */
export function dateiHash (datei) {
  try { return sha(readFileSync(datei)) } catch { return 'fehlt' }
}

/**
 * Fingerabdruck einer HTML-Seite ohne Werte, die sich je Abruf ändern
 * (form_build_id, form_token, View-Kennungen, nonce) und ohne die Kennung
 * hinter CSS- und JS-Adressen, die `drush cr` neu setzt (der Inhalt dieser
 * Dateien zählt im Schlüssel über CSS-Hash und neo_fe-Baum).
 */
export function htmlFingerabdruck (html) {
  const t = String(html)
    .replace(/(name="form_build_id"\s+value=")[^"]*"/g, '$1"')
    .replace(/(name="form_token"\s+value=")[^"]*"/g, '$1"')
    .replace(/(data-drupal-selector="form-)[\w-]{10,}"/g, '$1"')
    .replace(/js-view-dom-id-[\w-]+/g, 'js-view-dom-id-')
    .replace(/("view_dom_id":")[^"]*"/g, '$1"')
    .replace(/(nonce=")[^"]*"/g, '$1"')
    .replace(/(\.(?:css|js))\?[a-z0-9]{6}"/g, '$1?"')
  return sha(t)
}

/** Seite abrufen (DDEV mit eigenem Zertifikat), Fehler als Text. */
function hole (url) {
  return new Promise((fertig) => {
    const mod = url.startsWith('https:') ? https : http
    const anfrage = mod.get(url, { rejectUnauthorized: false, timeout: 30_000 }, (r) => {
      let text = ''
      r.setEncoding('utf8')
      r.on('data', (d) => { text += d })
      r.on('end', () => fertig(`${r.statusCode}\n${text}`))
    })
    anfrage.on('timeout', () => anfrage.destroy(new Error('Zeitüberschreitung')))
    anfrage.on('error', (f) => fertig(`fehler ${f.message}`))
  })
}

/** Fingerabdruck aller Seiten (Reihenfolge der Liste), parallel abgerufen. */
export async function seitenFingerabdruck (basis, seiten, { parallel = 8 } = {}) {
  const ergebnis = new Array(seiten.length)
  let i = 0
  await Promise.all(Array.from({ length: parallel }, async () => {
    while (i < seiten.length) {
      const n = i++
      ergebnis[n] = `${seiten[n]} ${htmlFingerabdruck(await hole(new URL(seiten[n], basis).href))}`
    }
  }))
  return sha(ergebnis.join('\n'))
}

/** Schlüssel aus beliebigen Eingaben, unabhängig von der Reihenfolge der Felder. */
export function schluessel (eingaben) {
  const sortiert = (x) => Array.isArray(x) ? x.map(sortiert)
    : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sortiert(x[k])])) : x
  return sha(JSON.stringify(sortiert(eingaben)))
}

/** Speicher lesen; fehlend oder kaputt gilt als leer. */
export function lies (datei) {
  try { const c = JSON.parse(readFileSync(datei, 'utf8')); return c && typeof c === 'object' ? c : {} } catch { return {} }
}

/** Grünes Ergebnis merken (rote nie). Schreibt atomar über eine Zwischendatei. */
export function merke (datei, pruefung, schl, e, bericht, jetzt = Date.now()) {
  if (e.ausgang !== 0) return false
  const c = lies(datei)
  c[pruefung] = { schluessel: schl, kennzahl: e.kennzahl ?? null, dauer: e.dauer ?? null, bericht, zeit: jetzt }
  mkdirSync(path.dirname(datei), { recursive: true })
  const tmp = `${datei}.${process.pid}`
  writeFileSync(tmp, JSON.stringify(c, null, 2) + '\n')
  renameSync(tmp, datei)
  return true
}

/** Eintrag, wenn Prüfung und Schlüssel passen und er jünger als das Höchstalter ist, sonst null. */
export function treffer (cache, pruefung, schl, jetzt = Date.now(), hoechstalter = HOECHSTALTER) {
  const e = cache?.[pruefung]
  if (!e || e.schluessel !== schl) return null
  if (!(jetzt - e.zeit <= hoechstalter)) return null
  return e
}

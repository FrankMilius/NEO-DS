// Stand des letzten ganz grünen Gates (I33 Phase 3, 04.12.2026).
// Das leichte Gate (`pruefen:alles -- --leicht`) prüft nur, was sich seit dem
// letzten ganz grünen Lauf dieses Worktrees geändert hat. Dafür merkt sich
// jeder ganz grüne Lauf (leicht oder voll) in .pruefen/letztes-gruen/:
//   stand.json         Zweig, Zeit, Stufe, Bericht, baumListe (Pfad → Inhalt)
//   styles.css         die geprüfte gebaute styles.css (alter Stand für die
//                      Wirkungs-Auswahl, lib/wirkung-auswahl.mjs; styles.css ist
//                      nicht versioniert)
//   design-tokens.json alter Stand für die Gruppen-Zuordnung der JSON
// Kein Eintrag, älter als 24 h oder anderer Zweig: Rückfall auf die volle
// Auswahl gegen die Basis, mit Grund im Bericht (Risiko R5 im Plan).
// Getestet in tests/pruefen/stand.test.mjs.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, renameSync } from 'node:fs'
import path from 'node:path'
import { HOECHSTALTER } from './cache.mjs'

/**
 * Ganz grünen Stand merken. stand.json wird zuletzt geschrieben: fehlt es, gilt
 * der Ordner als leer (ein abgebrochenes Merken hinterlässt keinen halben Stand).
 * @param {string} ordner
 * @param {{ zweig: string, liste: Record<string, string>, bericht: string, stufe: string, css?: string, tokens?: string, jetzt?: number }} s
 */
export function merkeGruen (ordner, { zweig, liste, bericht, stufe, css = null, tokens = null, jetzt = Date.now() }) {
  mkdirSync(ordner, { recursive: true })
  rmSync(path.join(ordner, 'stand.json'), { force: true })
  for (const [quelle, name] of [[css, 'styles.css'], [tokens, 'design-tokens.json']]) {
    const ziel = path.join(ordner, name)
    if (quelle && existsSync(quelle)) copyFileSync(quelle, ziel)
    else rmSync(ziel, { force: true })
  }
  const tmp = path.join(ordner, `stand.json.${process.pid}`)
  writeFileSync(tmp, JSON.stringify({ zweig, zeit: jetzt, stufe, bericht, liste }) + '\n')
  renameSync(tmp, path.join(ordner, 'stand.json'))
}

/**
 * Gemerkten Stand lesen; fehlend oder kaputt: null.
 * @param {string} ordner
 * @returns {null | { zweig: string, zeit: number, stufe: string, bericht: string, liste: Record<string, string>, cssDatei: string|null, tokensDatei: string|null }}
 */
export function liesGruen (ordner) {
  try {
    const s = JSON.parse(readFileSync(path.join(ordner, 'stand.json'), 'utf8'))
    if (!s || !s.liste || typeof s.liste !== 'object' || Array.isArray(s.liste) || !Number.isFinite(s.zeit) || typeof s.zweig !== 'string') return null
    const datei = (n) => existsSync(path.join(ordner, n)) ? path.join(ordner, n) : null
    return { ...s, cssDatei: datei('styles.css'), tokensDatei: datei('design-tokens.json') }
  } catch { return null }
}

/**
 * Pfade, die sich seit dem gemerkten Stand geändert haben (geändert, neu, gelöscht).
 * @param {ReturnType<typeof liesGruen>} eintrag
 * @param {Record<string, string>} liste  baumListe jetzt (gleiche Normalisierung wie beim Merken)
 * @param {{ zweig: string, jetzt?: number, hoechstalter?: number }} o
 * @returns {{ pfade: string[], grund: null } | { pfade: null, grund: string }}
 */
export function geaendertSeit (eintrag, liste, { zweig, jetzt = Date.now(), hoechstalter = HOECHSTALTER }) {
  if (!eintrag) return { pfade: null, grund: 'kein grünes Gate in diesem Worktree gemerkt' }
  if (!zweig) return { pfade: null, grund: 'kein Zweig (losgelöster Kopf) — Stände lassen sich nicht zuordnen' }
  if (eintrag.zweig !== zweig) return { pfade: null, grund: `letztes grünes Gate auf Zweig ${eintrag.zweig}, jetzt ${zweig}` }
  if (eintrag.zeit > jetzt) return { pfade: null, grund: `letztes grünes Gate liegt in der Zukunft (${new Date(eintrag.zeit).toISOString()}) — Uhr verstellt?` }
  if (!(jetzt - eintrag.zeit <= hoechstalter)) return { pfade: null, grund: `letztes grünes Gate älter als 24 h (${new Date(eintrag.zeit).toISOString()})` }
  const pfade = new Set()
  for (const p of Object.keys(liste)) if (eintrag.liste[p] !== liste[p]) pfade.add(p)
  for (const p of Object.keys(eintrag.liste)) if (!(p in liste)) pfade.add(p)
  return { pfade: [...pfade].sort(), grund: null }
}

/**
 * Eingaben des Cache-Schlüssels von ci. Voll: wie bisher (vorhandene Einträge
 * bleiben gültig). Leicht: mit Stufe und Wirkungsliste — ein leichtes Grün gilt
 * nie als volles (Risiko R2 im Plan).
 * @param {object} basis  gemeinsame Eingaben (Baum, Node, Pakete)
 * @param {{ stufe: 'voll'|'leicht', wirkung?: string[]|'alle' }} o
 */
export function ciEingaben (basis, { stufe, wirkung = 'alle' }) {
  return stufe === 'leicht' ? { pruefung: 'ci', ...basis, stufe, wirkung } : { pruefung: 'ci', ...basis }
}

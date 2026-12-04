#!/usr/bin/env node
// ==========================================================================
// Wirkungsprüfung auswerten (Roadmap R12, 20.10.2026)
// ==========================================================================
// Liest wirkung-ergebnis/*.json (e2e/wirkung.spec.js) und ordnet jedes
// Komponenten-Token einer Art zu:
//   wirkt           Prüfwert ändert die Bühne
//   zustand         keine Änderung, Name deutet auf Zustand/Bewegung
//                   (Hover, Fokus, Dauer …) — auf der ruhenden Bühne nicht messbar
//   ohne-wirkung    im CSS gelesen, aber keine Änderung auf der Bühne
//   unbenutzt       im CSS der Bühne nirgends gelesen
//   ohne-pruefwert  kein passender Prüfwert (z. B. Schlüsselwörter)
//   ohne-buehne     Komponente hat keine Bühne
//   bewusst         ohne Wirkung, aber so entschieden (feste Liste BEWUSST) —
//                   zählt nicht als Mangel (Frank, 23.10.2026)
// Festgeschrieben in src/data/token-wirkung.json (die App zeigt daraus den
// Hinweis „wirkt derzeit nicht“).
//
//   node scripts/wirkung.mjs --leeren    Ergebnisordner leeren (vor dem Lauf)
//   node scripts/wirkung.mjs --pruefen   Ratsche: nichts darf schlechter werden
//   node scripts/wirkung.mjs --setzen    Stand festschreiben
//
// Teillauf (I33 Phase 2, 04.12.2026): WIRKUNG_KOMPONENTEN=a,b misst nur diese
// Bühnen (e2e/wirkung.spec.js) und vergleicht hier nur deren Tokens — sonst
// gälten alle ungemessenen als „ohne-buehne“. --setzen verweigert einen
// Teilstand. Leer oder nicht gesetzt = alle, „keine“ = nichts (I33 Phase 3).
// Das Fertig-Gate wählt die Liste (scripts/pruefen/lib/wirkung-auswahl.mjs).
// ==========================================================================
import fs from 'node:fs'
import process from 'node:process'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { componentTokenGroups } from '../src/data/tokens.generated.js'

const APP = resolve(import.meta.dirname, '..')
const ERGEBNIS = resolve(APP, 'wirkung-ergebnis')
const DATEI = resolve(APP, 'src/data/token-wirkung.json')
// „motion“ (I08, Frank 05.11.2026): Die Weite des Einflugs beim zweiten
// Hero-Medium wirkt nur vor dem Einflug (:not(.is-revealed)), die Bühne zeigt
// den Endzustand. Trifft heute nur nc-hero-secondary-motion-*; ein künftiges
// motion-Token, das in Ruhe wirken müsste, ginge hier ebenso als Zustand durch.
// „-touch$“ (I25, 28.11.2026): Werte nur für Touch-Geräte (@media (pointer:
// coarse)), etwa nc-form-control-font-size-touch — die Bühne läuft mit Maus.
// Nur am Namensende, damit die Touch-Ziel-Tokens (…-touch-target-min) nicht
// mitgemeint sind.
const ZUSTAND = /hover|active|focus|pressed|visited|disabled|selected|checked|open|expanded|current|loading|skeleton|transition|duration|delay|anim|motion|ease|drag|placeholder|scrolled|sticky|print|-touch$/
/** Rang: höher = schlechter. Ratsche verbietet Anstieg. */
export const RANG = { wirkt: 0, zustand: 1, bewusst: 1, 'ohne-pruefwert': 1, 'ohne-buehne': 1, 'ohne-wirkung': 2, unbenutzt: 2 }
export const TOT = new Set(['ohne-wirkung', 'unbenutzt'])
/**
 * Bewusst ohne Wirkung (Entscheidung Frank, 23.10.2026, R14 Paket 3a):
 * nc-textarea-resize (E3) und nc-hero-cards-rule-color (V09, Umbau später).
 * Misst die Bühne für sie keine Wirkung, gilt das nicht als Mangel. Wirkt
 * einer doch, bleibt es bei „wirkt“. Nur feste Liste, keine Muster.
 * Nachbesserung 3a (Frank, 23.10.2026): nc-shell-sidebar-right-width,
 * -narrow und -wide — die Website hat keine rechte Seitenleiste.
 * R14 Paket 5 (Frank, 26.10.2026): fünf Tokens ohne CSS-Leser bleiben, weil
 * JavaScript sie liest (neo-behaviors) — Toast und Galerie.
 */
export const BEWUSST = new Set([
  'nc-textarea-resize',
  'nc-hero-cards-rule-color',
  'nc-shell-sidebar-right-width',
  'nc-shell-sidebar-right-width-narrow',
  'nc-shell-sidebar-right-width-wide',
  // von JavaScript gelesen, neo-behaviors (Frank, 26.10.2026)
  'nc-toast-auto-dismiss-duration',
  'nc-toast-max-visible',
  'nc-toast-swipe-threshold',
  'nc-gallery-autoplay-interval',
  'nc-logo-wall-fadein-delay-step'
])

/** Art je Token über alle Komponenten (beste Messung zählt) */
export function auswerten (ergebnisse, gruppen = componentTokenGroups) {
  const art = {}
  const setze = (id, a) => {
    if (BEWUSST.has(id) && TOT.has(a)) a = 'bewusst'
    if (!(id in art) || RANG[a] < RANG[art[id]]) art[id] = a
  }
  for (const g of gruppen) {
    const e = ergebnisse[g.id]
    for (const t of [...(g.tokens || []), ...((g.subGroups || g.subgroups || []).flatMap((s) => s.tokens || []))]) {
      if (!e) { setze(t.id, 'ohne-buehne'); continue }
      const v = e.ergebnis[t.id]
      if (v === undefined) setze(t.id, 'ohne-buehne')
      else if (typeof v === 'number') setze(t.id, v > 0 ? 'wirkt' : (ZUSTAND.test(t.id) ? 'zustand' : 'ohne-wirkung'))
      else setze(t.id, v)
    }
  }
  return Object.fromEntries(Object.entries(art).sort(([a], [b]) => a.localeCompare(b)))
}

/**
 * Komponenten aus WIRKUNG_KOMPONENTEN; null = alle, „keine“ = leere Menge.
 * Unbekannte IDs sind ein Fehler: ein Tippfehler mäße sonst still nichts.
 * @param {string|undefined} wert
 * @param {{ id: string }[]} gruppen
 * @returns {Set<string>|null}
 */
export function teilAusUmgebung (wert, gruppen = componentTokenGroups) {
  // „keine“ (I33 Phase 3): das leichte Gate fand keine betroffene Komponente;
  // leer hieße alle
  if (String(wert ?? '').trim() === 'keine') return new Set()
  const ids = String(wert ?? '').split(',').map((x) => x.trim()).filter(Boolean)
  if (!ids.length) return null
  const bekannt = new Set(gruppen.map((g) => g.id))
  const fremd = ids.filter((id) => !bekannt.has(id))
  if (fremd.length) throw new Error(`WIRKUNG_KOMPONENTEN: unbekannte Komponente ${fremd.join(', ')}`)
  return new Set(ids)
}

/**
 * Ratsche: jetzt gegen den festgeschriebenen Stand, nur die Tokens von jetzt.
 * @param {Record<string, string>} stand
 * @param {Record<string, string>} jetzt
 */
export function vergleiche (stand, jetzt) {
  const schlechter = []; const besser = []
  for (const [id, a] of Object.entries(jetzt)) {
    const alt = stand[id]
    if (alt === undefined) { if (TOT.has(a)) schlechter.push(`${id}: neu und ${a}`); continue }
    if (RANG[a] > RANG[alt]) schlechter.push(`${id}: ${alt} → ${a}`)
    else if (RANG[a] < RANG[alt]) besser.push(`${id}: ${alt} → ${a}`)
  }
  return { schlechter, besser }
}

// Ab hier nur beim Aufruf als Skript (der Test importiert auswerten)
const alsSkript = () => { try { return import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href } catch { return false } }
if (process.argv[1] && alsSkript()) hauptprogramm()

function hauptprogramm () {
  const modus = process.argv[2]
  if (modus === '--leeren') { fs.rmSync(ERGEBNIS, { recursive: true, force: true }); process.exit(0) }
  let teil
  try { teil = teilAusUmgebung(process.env.WIRKUNG_KOMPONENTEN) } catch (f) { console.error(`✗ ${f.message}`); process.exit(1) }
  if (teil && !teil.size) {
    if (modus === '--setzen') { console.error('✗ --setzen nur nach einem vollen Lauf (WIRKUNG_KOMPONENTEN=keine)'); process.exit(1) }
    console.log('Wirkungsprüfung: keine Komponente betroffen (WIRKUNG_KOMPONENTEN=keine) — nichts gemessen, nichts verglichen')
    process.exit(0)
  }

  function zaehle (art) {
    const z = {}
    for (const a of Object.values(art)) z[a] = (z[a] || 0) + 1
    return z
  }

  const dateien = fs.existsSync(ERGEBNIS) ? fs.readdirSync(ERGEBNIS).filter((f) => f.endsWith('.json')) : []
  if (!dateien.length) { console.error('✗ Keine Messung in wirkung-ergebnis/ — erst: npx playwright test --project=wirkung'); process.exit(1) }
  const ergebnisse = {}
  for (const f of dateien) {
    const d = JSON.parse(fs.readFileSync(resolve(ERGEBNIS, f), 'utf8'))
    if (!d.elemente) { console.error(`✗ ${f}: Bühne ohne Elemente — Messung ungültig`); process.exit(1) }
    ergebnisse[f.slice(0, -5)] = d
  }
  const jetzt = auswerten(ergebnisse, teil ? componentTokenGroups.filter((g) => teil.has(g.id)) : componentTokenGroups)
  const z = zaehle(jetzt)
  const zeile = Object.entries(z).map(([a, n]) => `${a} ${n}`).join(', ')

  if (modus === '--setzen') {
    if (teil) { console.error('✗ --setzen nur nach einem vollen Lauf (WIRKUNG_KOMPONENTEN ist gesetzt) — ein Teilstand würde die übrigen Tokens löschen'); process.exit(1) }
    fs.writeFileSync(DATEI, JSON.stringify({ zaehlung: z, tokens: jetzt }, null, 1) + '\n')
    console.log(`✓ Festgeschrieben: ${Object.keys(jetzt).length} Tokens — ${zeile}`)
    process.exit(0)
  }

  const stand = fs.existsSync(DATEI) ? JSON.parse(fs.readFileSync(DATEI, 'utf8')).tokens : {}
  const { schlechter, besser } = vergleiche(stand, jetzt)
  console.log(`Wirkungsprüfung${teil ? ` (Teil: ${teil.size} von ${componentTokenGroups.length} Komponenten — ${[...teil].join(', ')})` : ''}: ${Object.keys(jetzt).length} Tokens — ${zeile}`)
  if (besser.length) console.log(`  Besser geworden (${besser.length}), mit \`node scripts/wirkung.mjs --setzen\` festschreiben:\n    ${besser.slice(0, 20).join('\n    ')}`)
  if (schlechter.length) {
    console.error(`✗ ${schlechter.length} Token(s) schlechter als der festgeschriebene Stand:\n    ${schlechter.join('\n    ')}`)
    process.exit(1)
  }
  console.log('  ✓ nichts schlechter als der festgeschriebene Stand')
}

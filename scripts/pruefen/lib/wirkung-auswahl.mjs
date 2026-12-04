// Wirkungsprüfung nur für betroffene Komponenten (I33 Phase 2, 04.12.2026).
// Reine Funktionen ohne Seiteneffekte, getestet in tests/pruefen/wirkung-auswahl.test.mjs.
//
// Grundsatz wie in auswahl.mjs: lieber zu viel als zu wenig. Was die Zuordnung
// nicht sicher kennt, misst alle Komponenten („alle“); das volle Gate vor dem
// Push misst ohnehin immer alle.
//
// SCSS zählt über das GEBAUTE CSS, nicht über die Quelldatei (Widersacher
// 04.12.2026: `_button.scss` liest --mod-button-ghost-color, die Share-Bar
// setzt sie aus ihrem Token — eine Zuordnung nach Datei übersah die Share-Bar).
// Alte und neue styles.css werden Deklaration für Deklaration verglichen; von
// jeder geänderten Deklaration aus zählen:
//   aufwärts  alle Tokens, deren Wert über Variablen-Ketten in sie einfließt
//   abwärts   definiert sie eine Variable: alle Leser dieser Variable (weiter
//             abwärts, solange die Leser selbst Variablen definieren) samt den
//             Tokens, die in diese Leser einfließen
//   Selektor  Komponenten, deren Klasse (.nc-<name>…) im Selektor steht
// Ändert sich die Reihenfolge gleicher Regeln oder Deklarationen oder eine
// Anweisung wie `@layer a,b;` (Kaskade): alle. Liest eine Regel ohne
// Komponenten-Klasse im Ziel eine geänderte Variable: alle. Hat das Ziel
// einer geänderten Regel (letztes Selektor-Glied) keine .nc-Klasse — input,
// *, .u-…, @keyframes, @font-face —, kann sie jede Bühne treffen: alle.
// Konkurrenten: zu jeder geänderten Deklaration zählen auch die Tokens aller
// Deklarationen derselben Eigenschaftsfamilie auf derselben Komponenten-Klasse
// im Ziel (eine feste Farbe schlägt eine --mod-*-Umlenkung einer anderen Komponente).
// Klassen → Komponenten (Frank 04.12.2026, nach Widersacher Runde 5): jede
// .nc-Klasse eines geänderten Selektors wählt die gleichnamige Komponente und
// jede Komponente, deren Bühnen-Quelle (Vorlage samt Imports, Recipe) sie
// enthält. Eine Klasse ohne beides → alle.
// Rest-Risiko: eine Klasse, die erst ein Behavior zur Laufzeit setzt und die
// zugleich als Text in einer anderen Bühne steht — das fängt das volle Gate.
//
// Übrige Dateien:
//   data/design-tokens.json  Änderung in components.groups[i] → diese Gruppe (Vorgaben
//                            der App), außerhalb (Semantik, Foundation …) → alle
//   tokens.generated.*       nur Datumszeile → keine; mit der JSON zusammen von ihr
//                            abgedeckt; sonst alle
//   Text, Tests, Prüfwerkzeuge, Exporte → keine · alles andere → alle

import fs from 'node:fs'
import { dirname, join } from 'node:path'

const TEXT = /\.md$|^(\.claude|docs|specs|tests|\.github)\//
const NEUTRAL = [
  /^scripts\/pruefen\//,
  /^scripts\/ci-lokal\.mjs$/,
  /^data\/design-tokens\.(dtcg|tokens-studio|golden)\.json$/,
  /^apps\/theme-configurator\/tests\//,
  // e2e-Specs außer der Wirkungsprüfung und ihren Hilfen
  /^apps\/theme-configurator\/e2e\/(?!wirkung|hilfen)[^/]+\.spec\.js$/,
]
// Wirkt nur über das gebaute CSS (styles.css)
const NUR_CSS = /^(scss\/|scripts\/generate-tokens[^/]*$|styles\.css$)/
const GENERAT = /^apps\/theme-configurator\/src\/data\/tokens\.generated\.(js|d\.ts)$/
const JSON_QUELLE = 'data/design-tokens.json'

// --- CSS zerlegen -------------------------------------------------------------

/**
 * Zerlegt CSS in Regeln und Deklarationen. Rahmen = Kette aus @-Regeln und
 * Selektoren (verschachtelt möglich). Zeichenketten, Kommentare und Klammern
 * werden beachtet.
 * @param {string} css
 * Anweisungen ohne Block (`@layer a,b;`, `@import …;`) landen in `anweisungen`.
 * @returns {{ regeln: string[], anweisungen: string[], dekl: { rahmen: string, selektor: string, eigenschaft: string, wert: string }[] }}
 */
export function zerlege (css) {
  const t = String(css ?? '').replace(/^﻿/, '')
  const regeln = []; const dekl = []; const anweisungen = []
  let i = 0
  // liest bis zu einem der Zeichen auf Tiefe 0 (Klammern, Zeichenketten übersprungen)
  const bis = (zeichen) => {
    const start = i; let tiefe = 0
    while (i < t.length) {
      const c = t[i]
      if (c === '"' || c === "'") { const q = c; i++; while (i < t.length && t[i] !== q) { if (t[i] === '\\') i++; i++ } i++; continue }
      if (c === '/' && t[i + 1] === '*') { const e = t.indexOf('*/', i + 2); i = e < 0 ? t.length : e + 2; continue }
      if (c === '(' || c === '[') tiefe++
      else if (c === ')' || c === ']') tiefe--
      else if (tiefe <= 0 && zeichen.includes(c)) break
      i++
    }
    return t.slice(start, i)
  }
  const block = (rahmen, selektor) => {
    // innerhalb { … }: Deklarationen und verschachtelte Blöcke
    while (i < t.length) {
      const stueck = bis(';{}')
      const c = t[i]
      if (c === '{') {
        i++
        const kopf = stueck.replace(/\/\*[\s\S]*?\*\//g, '').trim()
        const r = `${rahmen}\u0001${kopf}`
        regeln.push(r)
        block(r, kopf.startsWith('@') ? selektor : kopf)
      } else {
        const d = stueck.replace(/\/\*[\s\S]*?\*\//g, '').trim()
        const p = d.indexOf(':')
        if (d.startsWith('@')) anweisungen.push(`${rahmen}\u0001${d}`)
        else if (d && p > 0) dekl.push({ rahmen, selektor, eigenschaft: d.slice(0, p).trim(), wert: d.slice(p + 1).trim() })
        i++
        if (c === '}' || c === undefined) return
      }
    }
  }
  while (i < t.length) {
    const kopf = bis('{;').replace(/\/\*[\s\S]*?\*\//g, '').trim()
    if (t[i] === ';' || i >= t.length) { if (kopf) anweisungen.push(kopf); i++; continue } // @charset, @import, @layer a,b; …
    i++
    const r = `\u0001${kopf}`
    regeln.push(r)
    block(r, kopf.startsWith('@') ? '' : kopf)
  }
  return { regeln, anweisungen, dekl }
}

/** an Kommas bzw. Kombinatoren auf Klammertiefe 0 teilen */
function teile (text, trenner) {
  const aus = []; let tiefe = 0; let start = 0
  for (let k = 0; k < text.length; k++) {
    const c = text[k]
    if (c === '(' || c === '[') tiefe++
    else if (c === ')' || c === ']') tiefe--
    else if (tiefe === 0 && trenner.test(c)) { aus.push(text.slice(start, k)); start = k + 1 }
  }
  aus.push(text.slice(start))
  return aus.map((x) => x.trim()).filter(Boolean)
}

/**
 * Erstes Selektor-Glied, dessen Ziel (letztes Glied, ohne :not(…)) keine
 * Komponenten-Klasse trägt — oder null. Solche Regeln treffen Elemente
 * beliebiger Komponenten ohne Variable (Widersacher 04.12.2026: `input{padding:0}`).
 */
export function zielOhneKomponente (selektor) {
  const teile1 = teile(selektor, /,/)
  if (!teile1.length) return '' // @font-face, @property, @page …: kein Selektor, wirkt global
  for (const teil of teile1) {
    let ohneNot = teil
    while (/:not\([^()]*\)/.test(ohneNot)) ohneNot = ohneNot.replace(/:not\([^()]*\)/g, '')
    const ziel = teile(ohneNot, /[\s>+~]/).pop() ?? ''
    if (!/\.nc-[a-z0-9]/.test(ziel)) return teil
  }
  return null
}

/** Komponenten-Klassen im Ziel jedes Selektor-Glieds; voll = mit __/--, sonst Basis */
export function zielKlassen (selektor, voll = false) {
  const aus = new Set()
  for (const teil of teile(selektor, /,/)) {
    let ohneNot = teil
    while (/:not\([^()]*\)/.test(ohneNot)) ohneNot = ohneNot.replace(/:not\([^()]*\)/g, '')
    const ziel = teile(ohneNot, /[\s>+~]/).pop() ?? ''
    for (const [, k] of ziel.matchAll(/\.(nc-[a-z0-9_-]+)/g)) aus.add(voll ? k : k.replace(/(__|--).*$/, ''))
  }
  return aus
}

/** Eigenschaftsfamilie: background-color → background, -webkit-mask → mask,
 *  column-gap/row-gap → gap, top/left/… → inset (Widersacher Runde 4) */
function familie (eigenschaft) {
  const e = eigenschaft.replace(/^-[a-z]+-/, '')
  if (/^(column-|row-)?gap$/.test(e)) return 'gap'
  if (/^(inset|top|right|bottom|left)(-|$)/.test(e)) return 'inset'
  return e.split('-')[0]
}

const VAR = /var\(\s*(--[\w-]+)/g
const liest = (wert) => [...String(wert).matchAll(VAR)].map((m) => m[1])
const schluessel = (d) => `${d.rahmen}\u0002${d.eigenschaft}\u0002${d.wert}`

/** Vorkommen zählen (Regeln können doppelt vorkommen) */
function zaehle (liste) { const m = new Map(); for (const x of liste) m.set(x, (m.get(x) ?? 0) + 1); return m }

/**
 * Tokens und Komponenten-Klassen, die eine CSS-Änderung berührt, oder alle.
 * @param {string} alt
 * @param {string} neu
 * @returns {{ alle: string } | { tokens: Set<string>, klassen: Set<string>, geaendert: number }}
 */
export function cssBetroffen (alt, neu) {
  const a = zerlege(alt); const n = zerlege(neu)
  // Kaskade: gemeinsame Regeln in gleicher Reihenfolge?
  const nummeriert = (regeln) => { const z = new Map(); return regeln.map((r) => { const k = (z.get(r) ?? 0) + 1; z.set(r, k); return `${r}#${k}` }) }
  const ra = nummeriert(a.regeln); const rn = nummeriert(n.regeln)
  const inN = new Set(rn); const inA = new Set(ra)
  const ga = ra.filter((r) => inN.has(r)); const gn = rn.filter((r) => inA.has(r))
  for (let k = 0; k < ga.length; k++) if (ga[k] !== gn[k]) return { alle: `Reihenfolge der Regeln geändert (${ga[k].split('\u0001').pop().slice(0, 60)})` }
  // Anweisungen (@layer a,b; …) bestimmen die Kaskade: jede Änderung zählt
  if (a.anweisungen.join('\n') !== n.anweisungen.join('\n')) return { alle: 'Anweisung ohne Block geändert (@layer, @import …)' }
  // Kaskade innerhalb gleichnamiger Regeln (Widersacher Runde 2): gemeinsame
  // Deklarationen in gleicher Reihenfolge?
  const da = nummeriert(a.dekl.map(schluessel)); const dn = nummeriert(n.dekl.map(schluessel))
  const dInN = new Set(dn); const dInA = new Set(da)
  const gda = da.filter((x) => dInN.has(x)); const gdn = dn.filter((x) => dInA.has(x))
  for (let k = 0; k < gda.length; k++) if (gda[k] !== gdn[k]) return { alle: `Reihenfolge der Deklarationen geändert (${gda[k].split('\u0001').pop().replace(/\u0002/g, ' ').slice(0, 80)})` }

  // geänderte Deklarationen (Mehrfachmenge, beide Richtungen)
  const za = zaehle(a.dekl.map(schluessel)); const zn = zaehle(n.dekl.map(schluessel))
  const geaendert = [...a.dekl.filter((d) => (zn.get(schluessel(d)) ?? 0) < za.get(schluessel(d))), ...n.dekl.filter((d) => (za.get(schluessel(d)) ?? 0) < zn.get(schluessel(d)))]

  // Graph über beide Stände: wer definiert, wer liest eine Variable
  const alle = [...a.dekl, ...n.dekl]
  const definierer = new Map(); const leser = new Map()
  for (const d of alle) {
    if (d.eigenschaft.startsWith('--')) { if (!definierer.has(d.eigenschaft)) definierer.set(d.eigenschaft, []); definierer.get(d.eigenschaft).push(d) }
    for (const v of liest(d.wert)) { if (!leser.has(v)) leser.set(v, []); leser.get(v).push(d) }
  }
  const variablen = new Set()
  // aufwärts: alle Variablen, die in eine Deklaration einfließen
  const aufwaerts = (d) => {
    const stapel = liest(d.wert)
    while (stapel.length) {
      const v = stapel.pop()
      if (variablen.has(v)) continue
      variablen.add(v)
      for (const def of definierer.get(v) ?? []) stapel.push(...liest(def.wert))
    }
  }
  // Konkurrenten: Deklarationen derselben Eigenschaftsfamilie auf derselben
  // Komponenten-Klasse im Ziel. Eine geänderte feste Deklaration kann sie in der
  // Kaskade schlagen — und mit ihnen die Umlenkung, die eine andere Komponente
  // über --mod-* setzt (Widersacher Runde 3: .nc-button--ghost{color:…} gegen
  // die Share-Bar).
  const konkurrenz = new Map()
  for (const d of alle) {
    if (d.eigenschaft.startsWith('--')) continue
    for (const k of zielKlassen(d.selektor)) {
      const s = `${familie(d.eigenschaft)}|${k}`
      if (!konkurrenz.has(s)) konkurrenz.set(s, [])
      konkurrenz.get(s).push(d)
    }
  }
  const besucht = new Set()
  const klassen = new Set()
  for (const d of geaendert) {
    // eigene Variablen wirken nur über ihre Leser (unten); sonst muss das Ziel eine Komponente sein
    if (!d.eigenschaft.startsWith('--')) {
      const fremd = zielOhneKomponente(d.selektor)
      if (fremd !== null) return { alle: `geänderte Regel ohne Komponenten-Klasse im Ziel: ${(fremd || d.rahmen.split('\u0001').filter(Boolean).join(' ')).slice(0, 80)} { ${d.eigenschaft} }` }
    }
    aufwaerts(d)
    if (!d.eigenschaft.startsWith('--')) {
      for (const k of zielKlassen(d.selektor)) for (const r of konkurrenz.get(`${familie(d.eigenschaft)}|${k}`) ?? []) aufwaerts(r)
    }
    // volle Klassen des Selektors (mit __/--): Zuordnung über Gruppenname und Bühnen
    for (const [, k] of d.selektor.matchAll(/\.(nc-[a-z0-9_-]+)/g)) klassen.add(k)
    // abwärts: definierte Variable → Leser (→ deren Tokens, weiter abwärts)
    const stapel = d.eigenschaft.startsWith('--') ? [d.eigenschaft] : []
    while (stapel.length) {
      const v = stapel.pop()
      if (besucht.has(v)) continue
      besucht.add(v); variablen.add(v)
      for (const l of leser.get(v) ?? []) {
        if (l.eigenschaft.startsWith('--')) stapel.push(l.eigenschaft)
        else {
          const fremd = zielOhneKomponente(l.selektor)
          if (fremd !== null) return { alle: `geänderte Variable ${v} wird von einer Regel ohne Komponenten-Klasse im Ziel gelesen: ${(fremd || '@-Regel').slice(0, 80)} { ${l.eigenschaft} }` }
        }
        aufwaerts(l)
      }
    }
  }
  const tokens = new Set([...variablen].filter((v) => v.startsWith('--nc-')).map((v) => v.slice(2)))
  return { tokens, klassen, geaendert: geaendert.length }
}

// --- Zuordnung ------------------------------------------------------------------

/** Token-ID → Gruppen-IDs aus componentTokenGroups (ein Token kann in mehreren Gruppen stehen) */
function tokenGruppen (gruppen) {
  const m = new Map()
  const setze = (id, g) => { if (!m.has(id)) m.set(id, new Set()); m.get(id).add(g) }
  for (const g of gruppen) {
    for (const t of g.tokens || []) setze(t.id, g.id)
    for (const s of [...(g.subgroups || []), ...(g.subGroups || [])]) {
      for (const id of s.tokenIds || []) setze(id, g.id)
      for (const t of s.tokens || []) setze(t.id, g.id)
    }
  }
  return m
}

const zeilen = (t) => new Set(String(t ?? '').split('\n').map((z) => z.trim()))
/** Zeilen, die nur in einem der beiden Stände vorkommen */
function geaenderteZeilen (alt, neu) {
  const a = zeilen(alt); const n = zeilen(neu)
  return [...[...a].filter((z) => !n.has(z)), ...[...n].filter((z) => !a.has(z))]
}

/** Pfade (als „/“-Kette) aller Blätter mit Wert */
function blaetter (o, p = '', aus = new Map()) {
  if (o && typeof o === 'object') { for (const k of Object.keys(o)) blaetter(o[k], `${p}/${k}`, aus); if (!Object.keys(o).length) aus.set(p, Array.isArray(o) ? '[]' : '{}') }
  else aus.set(p, JSON.stringify(o))
  return aus
}

/** Gruppen, deren Vorgaben sich in der JSON ändern, oder alle */
function jsonGruppen (alt, neu) {
  let a, n
  try { a = JSON.parse(alt); n = JSON.parse(neu) } catch { return { alle: 'alter oder neuer Stand nicht lesbar' } }
  const ba = blaetter(a); const bn = blaetter(n)
  const ids = new Set()
  for (const p of new Set([...ba.keys(), ...bn.keys()])) {
    if (ba.get(p) === bn.get(p)) continue
    if (p.startsWith('/$meta/') || p === '/$meta') continue
    const m = p.match(/^\/components\/groups\/(\d+)\//)
    if (!m) return { alle: `geändert außerhalb der Komponenten: ${p}` }
    for (const st of [a, n]) { const id = st?.components?.groups?.[Number(m[1])]?.id; if (id) ids.add(id) }
  }
  return { ids: [...ids] }
}

/**
 * Komponenten, deren Wirkungsprüfung eine Änderung braucht.
 * @param {{ pfad: string, alt: string|null, neu: string|null }[]} aenderungen  alter und neuer Inhalt je Pfad (null = fehlt)
 * @param {{ gruppen: object[], css?: { alt: string, neu: string }, buehnen?: Map<string, { voll: Set<string>, praefixe: string[] }> }} o
 *   gruppen: componentTokenGroups (neuer Stand); css: gebaute styles.css vor und nach der Änderung —
 *   ohne sie zählt jede SCSS-Änderung als „alle“; buehnen: ladeBuehnen(wurzel, gruppen) —
 *   ohne sie zählt eine Klasse ohne gleichnamige Gruppe als „alle“
 * @returns {{ komponenten: string[] | 'alle', gruende: string[] }}
 */
export function waehleKomponenten (aenderungen, { gruppen, css = null, buehnen = null }) {
  const zuGruppe = tokenGruppen(gruppen)
  const bekannt = new Set(gruppen.map((g) => g.id))
  const ids = new Set()
  const gruende = []
  const alle = (pfad, warum) => ({ komponenten: 'alle', gruende: [`${pfad}: ${warum}`] })
  const dazu = (id, grund) => { if (!ids.has(id)) { ids.add(id); gruende.push(`${id} ← ${grund}`) } }
  const mitJson = aenderungen.some((x) => x.pfad === JSON_QUELLE)
  let cssNoetig = null

  for (const { pfad, alt, neu } of aenderungen) {
    if (TEXT.test(pfad) || NEUTRAL.some((r) => r.test(pfad))) continue
    if (NUR_CSS.test(pfad)) { cssNoetig ??= pfad; continue }
    if (pfad === JSON_QUELLE) {
      cssNoetig ??= pfad // die JSON erzeugt auch SCSS
      if (alt == null || neu == null) return alle(pfad, 'alter oder neuer Stand fehlt')
      const r = jsonGruppen(alt, neu)
      if (r.alle) return alle(pfad, r.alle)
      for (const g of r.ids) dazu(g, pfad)
      continue
    }
    if (GENERAT.test(pfad)) {
      const rest = geaenderteZeilen(alt, neu).filter((z) => !/^\/\/ Generated: /.test(z))
      if (!rest.length || mitJson) continue
      return alle(pfad, 'Generat geändert ohne design-tokens.json')
    }
    return alle(pfad, 'keine sichere Zuordnung')
  }

  if (cssNoetig) {
    if (!css || css.alt == null || css.neu == null) return alle(cssNoetig, 'wirkt über styles.css, aber kein Vergleich des gebauten CSS vorhanden')
    const r = cssBetroffen(css.alt, css.neu)
    if (r.alle) return alle('styles.css', r.alle)
    for (const t of [...r.tokens].sort()) for (const g of zuGruppe.get(t) ?? []) dazu(g, `styles.css (${t})`)
    for (const k of [...r.klassen].sort()) {
      const treffer = new Set()
      const basis = k.replace(/(__|--).*$/, '').slice(3)
      if (bekannt.has(basis)) treffer.add(basis)
      for (const [g, b] of buehnen ?? []) if (b.voll.has(k) || b.praefixe.some((p) => k.startsWith(p))) treffer.add(g)
      if (!treffer.size) return alle('styles.css', `Klasse .${k} hat keine gleichnamige Komponente und steht auf keiner Bühne${buehnen ? '' : ' (keine Bühnen-Quellen übergeben)'} — Behaviors können sie zur Laufzeit setzen`)
      for (const g of [...treffer].sort()) dazu(g, `styles.css (.${k})`)
    }
  }
  return { komponenten: [...ids].sort(), gruende }
}

/**
 * Komponenten-Klassen je Bühne aus ihrem Quelltext. Jede Zeichenkette `nc-…`
 * zählt, gleich wie das Markup sie zusammensetzt (Literal, Variable, Array mit
 * join); endet sie auf - oder _ (`nc-tag--${v}`), gilt sie als Präfix, ein
 * bloßes `nc-${…}` als Präfix für jede Klasse.
 * @param {Map<string, string>} quellen  Gruppen-ID → Quelltext der Bühne
 * @returns {Map<string, { voll: Set<string>, praefixe: string[] }>}
 */
export function klassenJeBuehne (quellen) {
  const aus = new Map()
  for (const [g, text] of quellen) {
    const voll = new Set(); const praefixe = new Set()
    for (const m of String(text).matchAll(/(?<![a-z0-9_-])nc-[a-z0-9_-]*/g)) {
      const t = m[0]
      // nc-${typ}: ganz offen (fieldset.js) — die Bühne gilt für jede Klasse
      // (Widersacher Runde 6); ein anderes bloßes nc- ist kein Klassenname
      if (t === 'nc-') { if (text.startsWith('${', m.index + 3)) praefixe.add('nc-'); continue }
      if (/[-_]$/.test(t)) praefixe.add(t); else voll.add(t)
    }
    aus.set(g, { voll, praefixe: [...praefixe] })
  }
  return aus
}

/**
 * Bühnen-Quellen der Konfig-App (liest Dateien): je Gruppe die Vorlage
 * src/arena-templates/<id>.js samt lokaler Imports und data/<id>-recipe.json;
 * <id> nach ALIASE in useArenaResolver.js (table → compare-table).
 * @param {string} wurzel  Repository-Wurzel
 * @param {{ id: string }[]} gruppen
 */
export function ladeBuehnen (wurzel, gruppen) {
  const app = join(wurzel, 'apps/theme-configurator/src')
  const lies = (f) => { try { return fs.readFileSync(f, 'utf8') } catch { return '' } }
  const aliase = {}
  const resolver = lies(join(app, 'composables/useArenaResolver.js'))
  const block = resolver.match(/const ALIASE = \{([\s\S]*?)\n\}/)?.[1] ?? ''
  for (const [, von, nach] of block.matchAll(/^\s*'?([\w-]+)'?\s*:\s*'([\w-]+)'/gm)) aliase[von] = nach
  const vorlage = (datei, gesehen = new Set()) => {
    if (gesehen.has(datei)) return ''
    gesehen.add(datei)
    // Kommentare am Zeilenanfang zählen nicht (_helfer.js nennt Klassen nur in
    // der Doku und wird von fast jeder Vorlage importiert); mitten in der Zeile
    // bleibt alles stehen — `image/*` oder `https://` in Zeichenketten
    const text = lies(datei).replace(/^\s*\/\*[\s\S]*?\*\//gm, '').replace(/^\s*\/\/.*$/gm, '')
    let aus = text
    for (const [, rel] of text.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) aus += '\n' + vorlage(join(dirname(datei), rel), gesehen)
    return aus
  }
  const quellen = new Map()
  for (const { id } of gruppen) {
    const r = aliase[id] || id
    quellen.set(id, vorlage(join(app, 'arena-templates', `${r}.js`)) + '\n' + lies(join(wurzel, 'data', `${r}-recipe.json`)))
  }
  return klassenJeBuehne(quellen)
}

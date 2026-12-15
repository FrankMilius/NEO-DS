#!/usr/bin/env node
// ==========================================================================
// pruefen:link-signale — antworten Links und Karten beim Ueberfahren so, wie
// Variante B „Flaeche antwortet“ es verlangt? (I27, 29.11.2026)
//
//   npm run pruefen:link-signale -- [--css <styles.css>] [--nur link,karte,bento,events]
//
// Der Pixelvergleich nimmt Seiten in Ruhe auf; Hover-Zustaende sieht er nicht.
// Diese Pruefung faehrt mit der Maus ueber je ein Element und liest den
// berechneten Stil in Ruhe und beim Hover:
//
//   link    Fliesstext-Link (a:not([class])) auf /datenschutz
//           Strich 1.5px in Ruhe UND beim Hover, Abstand 0.25em, Luecken an
//           Unterlaengen (skip-ink auto), Gewicht 550; Hover-Flaeche Lime 20 %.
//   karte   navigierende Karte in drei Formen: mit Dachzeile, ohne Dachzeile,
//           mit Titel-Link (Success Story) —
//           „Tintenkante“: Rahmen border-strong 2px (Rahmen + Outline-Ring,
//           Abstand -2x Rahmen), Flaeche NICHT getoent. Der Textmarker aus
//           Variante 12 (02.12.2026) ist seit 15.12.2026 entfernt: Dachzeile
//           UND Titel sehen beim Hover aus wie in Ruhe und wandern nicht.
//   bento   Bento-Zelle (.nc-bento-grid__cell) auf einer Branchenseite
//   events  Events-Karte (.nc-events__card) — kommt auf der Website nicht vor,
//           deshalb als Probe in dieselbe Seite eingesetzt
//           Bento/Events: kein Anheben (transform none), Schatten wie in Ruhe, kein
//           Leuchten (::after opacity 0), Rahmen = --fnd-color-border-control,
//           sichtbare Flaeche = sichtbare Flaeche in Ruhe mit 4 % Textfarbe
//           (alle Hintergrundschichten bis zum ersten deckenden Vorfahren).
//
// Befund 29.11.2026: In Rastern mit Einblenden (.nc-card-grid / .nc-bento-grid
// mit data-neo-behavior~="einblenden") gewinnt `.is-revealed > .nc-card
// { transform: translateY(0) }` gegen das Anheben — dort hob sich auf der
// Website schon vorher nichts. Das Anheben belegt deshalb die Events-Probe.
//
// Uebergaenge werden abgeschaltet, damit der Endzustand sofort gilt.
// Bewegung bleibt erlaubt (reducedMotion no-preference): Unter „reduce“
// setzt die Karte transform ohnehin auf none, die Pruefung waere blind.
//
// Ohne --css gilt, was DDEV ausliefert. Ausgang 0 alles wie verlangt,
// 1 mindestens eine Abweichung, 2 Aufruf- oder Seitenfehler.
// ==========================================================================
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { lade } from './lib/einstellungen.mjs'
import { chromium } from './lib/browser.mjs'

const { values: a } = parseArgs({
  options: {
    css: { type: 'string' },
    nur: { type: 'string', default: 'link,karte,bento,events' },
  },
})

const einst = lade()
const css = a.css ? readFileSync(a.css, 'utf8') : null
const nur = new Set(a.nur.split(',').map((s) => s.trim()).filter(Boolean))

const OHNE_UEBERGANG = '*,*::before,*::after{transition:none!important;animation:none!important}'

// Probe fuer die Events-Karte: dasselbe Markup wie der Drupal-Block
// neo-events-listing, auf das Noetigste gekuerzt.
const EVENTS_PROBE = `<div class="nc-events" style="padding:24px;max-width:420px">
  <a class="nc-events__card" href="#probe" data-probe="events">
    <div class="nc-events__card-header"><span class="nc-events__card-type">Webinar</span>
      <h3 class="nc-events__card-title">Probe I27</h3></div>
    <div class="nc-events__card-meta">1. Dezember 2026</div>
  </a></div>`

const FAELLE = [
  { id: 'link', seite: '/datenschutz', art: 'link', sel: 'main a:not([class])' },
  { id: 'karte-dachzeile', seite: '/community/support-portal', art: 'navkarte', sel: '.nc-card--navigational:has(.nc-card__kicker)' },
  { id: 'karte-titel', seite: '/im_einsatz', art: 'navkarte', sel: '.nc-card--navigational:not(:has(.nc-card__kicker))' },
  { id: 'karte-titellink', seite: '/community/success-stories/success-story-festo', art: 'navkarte', sel: '.nc-card:not(.nc-card--navigational):has(.nc-card__title-link)' },
  { id: 'bento', seite: '/im_einsatz/branchen/energie-und-erneuerbare', art: 'karte', sel: '.nc-bento-grid__cell' },
  { id: 'events', seite: '/im_einsatz/branchen/energie-und-erneuerbare', art: 'karte', sel: '[data-probe="events"]', probe: EVENTS_PROBE },
].filter((f) => nur.has(f.id) || nur.has(f.id.split('-')[0]))

// Im Browser: berechnete Werte eines Elements, dazu die Sollfarben, die das
// Theme auf genau dieser Seite liefert (ueber eine Probe aufgeloest).
function markiere (sel) {
  const el = [...document.querySelectorAll(sel)].find((e) => e.offsetParent && !e.closest('nav, header, footer'))
  if (!el) return false
  el.setAttribute('data-i27-ziel', '')
  return true
}

function lies ({ art }) {
  const el = document.querySelector('[data-i27-ziel]')
  const farbe = (wert) => {
    const p = document.createElement('span')
    p.style.cssText = `position:absolute;visibility:hidden;color:${wert}`
    el.append(p) // im Element aufloesen: dunkle Zellen tragen eigene Themewerte
    const c = getComputedStyle(p).color
    p.remove()
    return c
  }
  const cs = getComputedStyle(el)
  if (art === 'link') {
    return {
      dicke: cs.textDecorationThickness,
      abstand: cs.textUnderlineOffset,
      schrift: cs.fontSize,
      skipInk: cs.textDecorationSkipInk,
      gewicht: cs.fontWeight,
      flaeche: cs.backgroundColor,
      sollFlaeche: farbe('color-mix(in srgb, var(--fnd-color-background-accent) 20%, transparent)'),
    }
  }
  // Sichtbare Flaeche: alle Hintergrundfarben vom Inhaltsbereich (falls
  // vorhanden) ueber die Karte bis zum ersten deckenden Vorfahren
  // uebereinandergelegt — so zaehlen auch durchscheinende Toenungsschichten.
  const zerlege = (c) => {
    const z = (c.match(/[\d.]+/g) || []).map(Number)
    return c.startsWith('color(') ? [z[0] * 255, z[1] * 255, z[2] * 255, z[3] ?? 1] : [z[0], z[1], z[2], z[3] ?? 1]
  }
  const schichten = []
  const innen = el.querySelector(':scope > .nc-card__content')
  if (innen) schichten.push(zerlege(getComputedStyle(innen).backgroundColor))
  for (let e = el; e; e = e.parentElement) {
    const c = zerlege(getComputedStyle(e).backgroundColor)
    schichten.push(c)
    if (c[3] >= 0.999) break
  }
  let sichtbar = [255, 255, 255]
  for (const [r, g, b, al] of schichten.reverse()) sichtbar = [r, g, b].map((v, i) => v * al + sichtbar[i] * (1 - al))
  return {
    transform: cs.transform,
    schatten: cs.boxShadow,
    rahmen: cs.borderTopColor,
    rahmenBreite: cs.borderTopWidth,
    // Das Anheben selbst: In Einblend-Rastern ueberdeckt `.is-revealed`
    // das transform, der Hub steckt dann nur noch im Token.
    hub: cs.getPropertyValue('--nc-card-hover-lift').trim(),
    imEinblenden: !!el.closest('[data-neo-behavior~="einblenden"]'),
    flaeche: `rgb(${sichtbar.map((v) => Math.round(v)).join(', ')})`,
    // Leuchten nur, wo es ein ::after gibt — sonst meldet opacity stets 1
    leuchten: getComputedStyle(el, '::after').content === 'none' ? '0' : getComputedStyle(el, '::after').opacity,
    sollRahmen: farbe(art === 'navkarte' ? 'var(--fnd-color-border-strong)' : 'var(--fnd-color-border-control)'),
    text: cs.color, // Textfarbe des Elements selbst, nicht der Seite
    // Nur Tintenkante: Outline-Ring und unveraenderte Texte
    ...(art === 'navkarte' ? (() => {
      const texte = ['.nc-card__kicker', '.nc-card__title'].map((s) => el.querySelector(s)).filter(Boolean).map((m) => {
        const ms = getComputedStyle(m)
        const box = m.getBoundingClientRect()
        const strich = ms.textDecorationLine === 'none' ? 'ohne Strich' : `${ms.textDecorationLine} ${ms.textDecorationColor}`
        return {
          name: m.className,
          bild: `${ms.color} · ${strich} · ${ms.backgroundColor} · ${ms.backgroundImage}`,
          ort: `${Math.round(box.left * 10) / 10},${Math.round(box.top * 10) / 10}`,
        }
      })
      return {
        ring: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`,
        ringStil: cs.outlineStyle,
        ringBreite: cs.outlineWidth,
        ringAbstand: cs.outlineOffset,
        ringFarbe: cs.outlineColor,
        texte,
      }
    })() : {}),
  }
}

// Farben vergleichen: Kanaele 0–255 bzw. 0–1, Alpha getrennt.
function kanaele (c) {
  const z = (c.match(/[\d.]+/g) || []).map(Number)
  if (c.startsWith('color(')) return { rgb: z.slice(0, 3).map((v) => v * 255), a: z[3] ?? 1 }
  return { rgb: z.slice(0, 3), a: z[3] ?? 1 }
}
function gleicheFarbe (x, y) {
  const p = kanaele(x), q = kanaele(y)
  return p.rgb.every((v, i) => Math.abs(v - q.rgb[i]) <= 2) && Math.abs(p.a - q.a) <= 0.02
}
const px = (v) => parseFloat(v)

function bewerte (f, ruhe, hover) {
  const abw = []
  const soll = (name, ok, ist, erwartet) => { if (!ok) abw.push(`${name}: ${ist} statt ${erwartet}`) }
  if (f.art === 'link') {
    soll('Strich in Ruhe', Math.abs(px(ruhe.dicke) - 1.5) < 0.01, ruhe.dicke, '1.5px')
    soll('Strich beim Hover', Math.abs(px(hover.dicke) - 1.5) < 0.01, hover.dicke, '1.5px')
    const sollAbstand = 0.25 * px(ruhe.schrift)
    for (const [zustand, w] of [['in Ruhe', ruhe], ['beim Hover', hover]]) {
      soll(`Abstand ${zustand}`, Math.abs(px(w.abstand) - sollAbstand) < 0.05, w.abstand, `${sollAbstand}px (0.25em bei ${ruhe.schrift})`)
      soll(`Unterlaengen ${zustand}`, w.skipInk === 'auto', w.skipInk, 'auto')
      soll(`Gewicht ${zustand}`, w.gewicht === '550', w.gewicht, '550')
    }
    soll('Flaeche in Ruhe', kanaele(ruhe.flaeche).a === 0, ruhe.flaeche, 'transparent')
    soll('Flaeche beim Hover', gleicheFarbe(hover.flaeche, hover.sollFlaeche), hover.flaeche, `${hover.sollFlaeche} (Lime 20 %)`)
  } else {
    const ohne = (t) => (t === 'matrix(1, 0, 0, 1, 0, 0)' ? 'none' : t)
    soll('Anheben', ohne(hover.transform) === ohne(ruhe.transform), hover.transform, `${ruhe.transform} (wie in Ruhe)`)
    // Im Einblend-Raster ist das transform blind (siehe Kopf) — dort muss
    // zusaetzlich der Hub-Token 0 sein, sonst gilt das Anheben als nicht belegt.
    if (hover.imEinblenden) soll('Hub-Token im Einblend-Raster', px(hover.hub || '0') === 0, `--nc-card-hover-lift ${hover.hub || '(leer)'}`, '0')
    soll('Rahmen sichtbar', px(hover.rahmenBreite) > 0, hover.rahmenBreite, '> 0px')
    soll('Schatten', hover.schatten === ruhe.schatten, hover.schatten, `${ruhe.schatten} (wie in Ruhe)`)
    soll('Leuchten', Number(hover.leuchten) === 0, hover.leuchten, '0')
    if (f.art === 'navkarte') {
      soll('Rahmen', gleicheFarbe(hover.rahmen, hover.sollRahmen), hover.rahmen, `${hover.sollRahmen} (border-strong)`)
      soll('Ring in Ruhe', ruhe.ringStil === 'none' || kanaele(ruhe.ringFarbe).a === 0, ruhe.ring, 'none')
      soll('Ring', hover.ringStil === 'solid' && gleicheFarbe(hover.ringFarbe, hover.sollRahmen), hover.ring, `solid ${hover.sollRahmen}`)
      soll('Ring-Breite', px(hover.ringBreite) === px(hover.rahmenBreite), hover.ringBreite, hover.rahmenBreite)
      soll('Ring-Abstand', px(hover.ringAbstand) === -2 * px(hover.rahmenBreite), hover.ringAbstand, `${-2 * px(hover.rahmenBreite)}px`)
      soll('Flaeche', gleicheFarbe(hover.flaeche, ruhe.flaeche), hover.flaeche, `${ruhe.flaeche} (wie in Ruhe)`)
      soll('Dachzeile oder Titel vorhanden', ruhe.texte.length > 0, ruhe.texte.length, '> 0')
      ruhe.texte.forEach((r, i) => {
        soll(`${r.name} ohne Marker`, hover.texte[i].bild === r.bild, hover.texte[i].bild, `${r.bild} (wie in Ruhe)`)
        soll(`${r.name} ortsfest`, hover.texte[i].ort === r.ort, hover.texte[i].ort, r.ort)
      })
      return abw
    }
    soll('Rahmen', gleicheFarbe(hover.rahmen, hover.sollRahmen), hover.rahmen, `${hover.sollRahmen} (border-control)`)
    const basis = ruhe.flaeche
    const b = kanaele(basis).rgb, t = kanaele(ruhe.text).rgb
    const sollFlaeche = `rgb(${b.map((v, i) => Math.round(v * 0.96 + t[i] * 0.04)).join(', ')})`
    soll('Flaeche', gleicheFarbe(hover.flaeche, sollFlaeche), hover.flaeche, `${sollFlaeche} (${basis} + 4 % Text)`)
  }
  return abw
}

const browser = await chromium().launch()
const kontext = await browser.newContext({
  baseURL: einst.ddevUrl,
  viewport: { width: 1280, height: 900 },
  ignoreHTTPSErrors: true,
  reducedMotion: 'no-preference',
})
if (css !== null) await kontext.route(new RegExp(einst.cssRoute), (r) => r.fulfill({ body: css, contentType: 'text/css' }))
const seite = await kontext.newPage()

let aufrufFehler = false
let abweichungen = 0
for (const f of FAELLE) {
  try {
    const antwort = await seite.goto(f.seite, { waitUntil: 'networkidle', timeout: 45000 })
    if (!antwort || antwort.status() >= 400) throw new Error(`HTTP ${antwort?.status() ?? 'ohne Antwort'}`)
    await seite.addStyleTag({ content: OHNE_UEBERGANG })
    if (f.probe) await seite.evaluate((html) => (document.querySelector('main') || document.body).insertAdjacentHTML('afterbegin', html), f.probe)
    // Maus sicher abseits, dann Ruhe lesen
    await seite.mouse.move(1, 1)
    if (!(await seite.evaluate(markiere, f.sel))) throw new Error(`kein sichtbares ${f.sel}`)
    const ziel = seite.locator('[data-i27-ziel]')
    await ziel.scrollIntoViewIfNeeded()
    // Ruhe erst lesen, wenn das Einblenden fertig ist (sonst Zwischenzustand)
    await seite.waitForFunction(() => {
      const r = document.querySelector('[data-i27-ziel]').closest('[data-neo-behavior~="einblenden"]')
      return !r || r.classList.contains('is-revealed')
    }, null, { timeout: 8000 })
    const ruhe = await seite.evaluate(lies, { art: f.art })
    await ziel.hover()
    await seite.waitForTimeout(50)
    const hover = await seite.evaluate(lies, { art: f.art })
    if (process.env.I27_ROH) console.log(JSON.stringify({ ruhe, hover }))
    const abw = bewerte(f, ruhe, hover)
    abweichungen += abw.length
    console.log(`${abw.length ? '✗' : '✓'} ${f.id.padEnd(15)} ${f.seite}${f.probe ? ' (Probe)' : ''}`)
    for (const z of abw) console.log(`    - ${z}`)
  } catch (e) {
    aufrufFehler = true
    console.log(`✗ ${f.id.padEnd(15)} ${f.seite}: ${e.message}`)
  }
}
await browser.close()
console.log(`\n${FAELLE.length} Faelle · ${abweichungen} Abweichung(en)${aufrufFehler ? ' · Seitenfehler' : ''}`)
process.exit(aufrufFehler ? 2 : abweichungen ? 1 : 0)

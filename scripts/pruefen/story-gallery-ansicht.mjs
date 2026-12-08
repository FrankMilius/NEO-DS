#!/usr/bin/env node
// ==========================================================================
// pruefen:sg-ansicht — Bildansicht der Story Gallery (I29 Phase 5, 02.12.2026)
//
//   npm run pruefen:sg-ansicht -- [--css styles.css]
//        [--js packages/neo-behaviors/dist/neo-behaviors.js] [--breiten 1280,390]
//   npm run pruefen:sg-ansicht -- --seiten /,/musterseite-bauteile
//        [--basis https://piipe-workplace.ddev.site] [--breiten 1280,390]
//
// Mit --seiten (I29 Phase 6, 03.12.2026) laufen die Fälle gegen die echte
// Website (Vorgabe DDEV) ohne Ersatz-CSS/JS, an jeder Story Gallery der
// Seite: markup (je Karte mit Bild/Video eine Lupe, ein Dialog, Lupen der
// Kopien tabindex=-1), lupe, bild (größte Stufe geladen), flug (Bild fliegt
// vom Kartenbild, nicht vom Knopf), zoom, blaettern, falle, axe,
// schliessen-esc, endlos bzw. karte, punkte (wenn eine Karte welche hat),
// theater, filmstreifen, autoplay, theater-esc, keine Skriptfehler.
//
// Läuft gegen lokale Dateien: eine Testseite aus der Arena-Vorlage der Story
// Gallery (apps/theme-configurator/src/arena-templates/story-gallery.js),
// dazu styles.css und das Verhaltens-Bündel. Gebunden wird nur lightbox
// (NeoBehaviors.anbinden(document, ['lightbox'])). Die Website (Twig) folgt
// in Phase 6; dann prüft Phase 8 dieselben Fälle auf DDEV.
//
// Fälle je Breite (390 px als Handy: Touch, kein Überfahren):
//   karte       Klick auf die Medienfläche öffnet das Bild der Karte
//   bedienbar   Klick auf Bedienbares in der Karte (Video-Pause) öffnet nicht
//   lupe        ohne Symbol, Rahmen nur bei Tastaturfokus, Enter öffnet; Touch:
//               Tipp auf das Bild
//   nach-zeiger  mit Maus oder Touch geöffnet, mit Esc oder Knopf geschlossen:
//               auf dem Bild bleibt weder Symbol noch Rahmen
//   lupen-zeiger  ab 601 px: Klick vergrößert und passt ein, Zeiger
//               zoom-in, zoom-out, beim Ziehen grabbing
//   zoom        Doppelklick, Plus, Minus, Mausrad ändern die Stufe; Einpassen
//   touch       390 px: Doppeltipp und zwei Finger zoomen (Touch-Ereignisse)
//   blaettern   Pfeil „Nächstes Bild“, Pfeiltaste, Wischen nach links
//   schliessen  Esc und nach unten ziehen schließen; Fokus kehrt zur Lupe
//               der Karte zurück, die geöffnet hat (auch nach dem Blättern)
//   falle       Tab bleibt im Dialog und trifft nur sichtbare Knöpfe —
//               eingepasst, auf einen Detailpunkt gezoomt (Minikarte und
//               Hinweis sichtbar) und im Theater
//   axe         axe-core im offenen Dialog nach allen Übergängen: 0 Befunde
//               (Lightbox und Theater)
//   theater     Vollbild-Knopf: Theater, Filmstreifen je Bild, Vorschaubild
//               blättert, Autoplay blättert nach 6 s weiter, Esc schließt,
//               Fokus zurück zum Vollbild-Knopf
//   endlos      Endlos-Modus: Klick auf die Karte (außerhalb der Randflächen,
//               seit 08.12.2026) und die Lupe öffnen; die Lupe einer Kopie
//               (Karte 2) öffnet das Original. Randflächen: pruefen:sg-klick
//   varianten   Pfeile über den Karten, Anordnung rechts/links/ganz: Lupe
//               trifft (elementFromPoint) und öffnet; overlay: Vollbild-Knopf
//               öffnet das Theater; Schalter aus: keine Lupe, kein Dialog,
//               kein Vollbild-Knopf
//
// Jede Lupe bekommt eine eigene Quelle (#karte-n), damit „Kopie öffnet das
// Original“ wirklich die Zuordnung über die Quelle prüft.
//
// Ausgang 0 alle Fälle grün, 1 mindestens eine Abweichung, 2 Aufruffehler.
// ==========================================================================
import { readFileSync } from 'node:fs'
import { createRequire, register } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from './lib/browser.mjs'

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const { values: a } = parseArgs({
  options: {
    css: { type: 'string', default: path.join(WURZEL, 'styles.css') },
    js: { type: 'string', default: path.join(WURZEL, 'packages/neo-behaviors/dist/neo-behaviors.js') },
    breiten: { type: 'string', default: '1280,390' },
    seiten: { type: 'string' },
    basis: { type: 'string', default: 'https://piipe-workplace.ddev.site' },
  },
})

let css, js, axe
try {
  css = readFileSync(a.css, 'utf8')
  js = readFileSync(a.js, 'utf8')
  axe = readFileSync(createRequire(path.join(WURZEL, 'package.json')).resolve('axe-core/axe.min.js'), 'utf8')
} catch (e) {
  console.error(`✗ ${e.message}`)
  process.exit(2)
}
// Die Vorlage zieht über _helfer.js den Vite-Alias recipe-sdk nach
const SDK = pathToFileURL(path.join(WURZEL, 'packages/recipe-sdk/index.js')).href
register('data:text/javascript,' + encodeURIComponent(`export async function resolve (s, k, n) { return s === 'recipe-sdk' ? { url: ${JSON.stringify(SDK)}, shortCircuit: true } : n(s, k) }`))
const vorlage = (await import(pathToFileURL(path.join(WURZEL, 'apps/theme-configurator/src/arena-templates/story-gallery.js')).href)).default

// Markup wie die Arena (Vorgabe: navigation below, anordnung unten, alles an)
function galerie (schleife, mehr = {}) {
  const werte = { variant: 'default', navigation: 'below', anordnung: 'unten', loop: schleife ? 'on' : 'off', vergroessern: 'on', vollbild: 'on', ...mehr }
  const m = {
    wert: (k) => werte[k],
    uid: schleife ? 'sg-endlos' : 'sg',
    attrs: '',
    root: 'nc-story-gallery',
    klassen: ['nc-story-gallery', ...(schleife ? ['nc-story-gallery--loop'] : [])],
  }
  let n = 0
  let html = vorlage({}, m).replace(/data-lightbox-src="([^"]*)"/g, (_, q) => `data-lightbox-src="${q}#karte-${++n}"`)
  // Bedienbares in der dritten Karte wie der Video-Pause-Knopf der Website
  let k = 0
  html = html.replace(/<div class="nc-story-gallery__media">/g, (t) => ++k === 3 ? t + '<button type="button" class="nc-video-pause" aria-label="Video anhalten" style="position: absolute; inset-inline-start: 24px; inset-block-end: 24px; z-index: 2;">II</button>' : t)
  // Kopie wie das Theme-Skript im Endlos-Modus: zweite Karte hinten, aria-hidden
  if (schleife) {
    const zweite = [...html.matchAll(/<li class="nc-story-gallery__card[\s\S]*?<\/li>/g)][1][0]
    html = html.replace('</ul>', zweite.replace('nc-story-gallery__card', 'nc-story-gallery__card nc-story-gallery__card--clone').replace('<li ', '<li aria-hidden="true" ') + '\n</ul>')
  }
  return html
}

const seite = (schleife, mehr) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Story Gallery Bildansicht</title><style>${css}</style></head>
<body><main class="nc-container" style="padding-block: 40px;">${galerie(schleife, mehr)}</main>
<script>${js}</script><script>NeoBehaviors.anbinden(document, ['lightbox'])</script></body></html>`

const fehler = []
const zeilen = []
/** @param {string} fall @param {boolean} ok @param {string} [info] */
// --- Aussehen und Tooltips (I29 Nachbesserung, 04.12.2026, Befund Frank) ---
// Fokus per Tastatur, damit :focus-visible greift (Skript-Fokus nach Klick
// zählt im Browser nicht als Tastaturfokus)
async function tastaturFokus (p, loc) {
  await loc.focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab')
  await warte(p, 700)
}
// Tooltip aus aria-label: Text und Sichtbarkeit des ::after
const tipp = (loc) => loc.evaluate((e) => {
  const s = getComputedStyle(e, '::after')
  return { text: s.content, label: e.getAttribute('aria-label') || '', sichtbar: s.visibility === 'visible' && s.opacity === '1' }
})
const tippOk = (t) => t.sichtbar && t.text === JSON.stringify(t.label)
// Lupe ohne Symbol (08.12.2026): leer heißt kein Inhalt, keine Fläche
const aussehen = (loc) => loc.evaluate((e) => {
  const s = getComputedStyle(e)
  const leer = e.childElementCount === 0 && s.backgroundColor === 'rgba(0, 0, 0, 0)' && ['none', 'normal'].includes(getComputedStyle(e, '::after').content)
  const rahmen = s.outlineStyle !== 'none' || s.boxShadow !== 'none'
  return { leer, rahmen, text: `${leer ? 'kein Symbol' : 'Symbol oder Fläche sichtbar'}, ${rahmen ? 'Rahmen' : 'kein Rahmen'}` }
})
// Mit Maus oder Touch geöffnet und geschlossen: auf dem Bild bleibt nichts stehen
async function pruefeNachZeiger (p, wo, lupeLoc, dSel, handy) {
  for (const weg of ['Esc', 'Knopf']) {
    await p.evaluate(() => document.activeElement?.blur())
    const b = lupeLoc.locator('xpath=..').locator('img, video').first()
    await b.scrollIntoViewIfNeeded(); await warte(p, 400)
    if (handy) await b.tap(); else await b.click()
    await warte(p, RUHE)
    const auf = await p.locator(`${dSel}[open]`).count() === 1
    if (weg === 'Esc') await p.keyboard.press('Escape'); else await p.locator(`${dSel} [data-lightbox-action="close"]`).click()
    await warte(p, RUHE + 300)
    const t = await aussehen(lupeLoc)
    const zu = await p.locator(`${dSel}[open]`).count() === 0
    melde(wo, `nach-zeiger-${weg.toLowerCase()}`, auf && zu && t.leer && !t.rahmen, `geöffnet ${auf}, geschlossen ${zu}, ${t.text}`)
  }
}
async function pruefeLupeUndTipp (p, wo, lupeLoc, vollLoc) {
  await lupeLoc.scrollIntoViewIfNeeded()
  const ruhe = await aussehen(lupeLoc)
  melde(wo, 'lupe-unsichtbar', ruhe.leer && !ruhe.rahmen, ruhe.text)
  await tastaturFokus(p, lupeLoc)
  const fokus = await aussehen(lupeLoc)
  melde(wo, 'lupe-fokusrahmen', fokus.leer && fokus.rahmen, fokus.text)
  if (vollLoc && await vollLoc.count()) {
    await vollLoc.scrollIntoViewIfNeeded()
    await tastaturFokus(p, vollLoc)
    const v = await tipp(vollLoc)
    melde(wo, 'tooltip-vollbild', tippOk(v), `${v.sichtbar ? 'sichtbar' : 'unsichtbar'} ${v.text}`)
  }
  await p.evaluate(() => document.activeElement?.blur())
}
// Im offenen Theater: Linie über dem Filmstreifen, Tooltips der Knöpfe
async function pruefeTheaterAussehen (p, wo, dSel) {
  const linie = await p.locator(`${dSel} .nc-lightbox__filmstrip`).evaluate((e) => { const s = getComputedStyle(e); return `${s.borderTopWidth} ${s.borderTopStyle}` })
  melde(wo, 'linie-filmstreifen', linie === '1px solid', `Filmstreifen oben: ${linie}`)
  // Fokus vom Öffnen (Skript) zeigt keinen Tooltip
  await warte(p, 700)
  const start = await p.evaluate(() => { const e = document.activeElement; const st = getComputedStyle(e, '::after'); return { name: e.getAttribute('aria-label') || '', sichtbar: st.visibility === 'visible' && st.opacity === '1' } })
  melde(wo, 'tooltip-oeffnen', !start.sichtbar, `Fokus nach dem Öffnen „${start.name}“, Tooltip ${start.sichtbar ? 'sichtbar' : 'aus'}`)
  const knoepfe = ['punkte', 'play', 'theater', 'close', 'previous', 'next']
  const ergebnis = []
  for (const a of knoepfe) {
    const k = p.locator(`${dSel} [data-lightbox-action="${a}"]`)
    // Gesperrte Knöpfe (Bild ohne Detailpunkte) bekommen keinen Fokus
    if (!(await k.isVisible()) || await k.isDisabled()) continue
    await tastaturFokus(p, k)
    const t = await tipp(k)
    // Tooltip im Fenster (nicht abgeschnitten): Knopf-Rechteck plus Lage des ::after
    const drin = await k.evaluate((e) => {
      const r = e.getBoundingClientRect(); const s = getComputedStyle(e, '::after')
      const w = parseFloat(s.width); const h = parseFloat(s.height)
      const l = s.left === 'auto' ? r.width - parseFloat(s.right) - w : parseFloat(s.left)
      const tt = s.top === 'auto' ? r.height - parseFloat(s.bottom) - h : parseFloat(s.top)
      const tr = (s.translate || '').split(' ').map((x) => x.endsWith('%') ? parseFloat(x) / 100 : 0)
      const x = r.left + l + (tr[0] || 0) * w; const y = r.top + tt + (tr[1] || 0) * h
      return x >= 0 && y >= 0 && x + w <= innerWidth && y + h <= innerHeight
    })
    ergebnis.push({ a, ok: tippOk(t) && drin, info: `${a} ${t.sichtbar ? '' : 'unsichtbar '}${drin ? '' : 'abgeschnitten '}${t.text}` })
  }
  melde(wo, 'tooltip-theater', ergebnis.length > 0 && ergebnis.every((x) => x.ok), ergebnis.map((x) => x.info).join(', '))
}

function melde (breite, fall, ok, info = '') {
  zeilen.push(`${ok ? '✓' : '✗'} ${breite} ${fall}${info ? ': ' + info : ''}`)
  if (!ok) fehler.push(`${breite} ${fall}: ${info}`)
  if (process.env.SG_FORTSCHRITT) process.stderr.write(zeilen.at(-1) + '\n')
}

const browser = await chromium().launch()
const warte = (p, ms) => p.waitForTimeout(ms)
// Morph 0,52 s, Zoom gleitet: etwas Luft
const RUHE = 750

if (a.seiten) {
  await pruefeSeiten()
  await browser.close()
  for (const z of zeilen) console.log(z)
  console.log(`\n${zeilen.length} Fälle · ${fehler.length} Abweichung(en)`)
  for (const f of fehler) console.log('  - ' + f)
  process.exit(fehler.length ? 1 : 0)
}

for (const breite of a.breiten.split(',').map(Number).filter(Boolean)) {
  const handy = breite < 768
  const kontext = await browser.newContext({ viewport: { width: breite, height: handy ? 844 : 900 }, hasTouch: handy, isMobile: handy, deviceScaleFactor: 1 })
  const p = await kontext.newPage()
  const zustand = () => p.evaluate(() => {
    const d = document.querySelector('dialog.nc-lightbox')
    return {
      offen: d.open,
      zaehler: d.querySelector('.nc-lightbox__count')?.textContent.trim(),
      stufe: d.querySelector('.nc-lightbox__zoom-level')?.textContent.trim(),
      theater: d.classList.contains('nc-lightbox--theater'),
      fokus: document.activeElement?.className || document.activeElement?.tagName,
      fokusLabel: document.activeElement?.getAttribute('aria-label') || '',
    }
  })
  const lupe = (i) => p.locator('.nc-story-gallery__card:not([aria-hidden]) .nc-story-gallery__zoom').nth(i)
  const stufeZahl = (s) => parseFloat(String(s).replace(/[^\d,.]/g, '').replace(',', '.'))
  const zu = async () => { const s = await zustand(); if (s.offen) { await p.keyboard.press('Escape'); await warte(p, RUHE) } }
  const axePruefung = async (fall) => {
    if (!(await p.evaluate(() => 'axe' in window))) await p.addScriptTag({ content: axe })
    // erst nach Flug und Überblendung des Hintergrunds messen
    await p.evaluate(async () => {
      const d = document.querySelector('dialog.nc-lightbox')
      // Endlose Animationen (Puls der Detailpunkte) enden nie: nicht abwarten
      await Promise.all(d.getAnimations({ subtree: true }).filter((x) => x.effect?.getTiming().iterations !== Infinity).map((x) => x.finished.catch(() => {})))
    })
    const v = await p.evaluate(async () => (await window.axe.run(document.querySelector('dialog.nc-lightbox'))).violations.map((x) => `${x.id} (${x.nodes.length}: ${x.nodes.map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message || '')).join(' | ')})`))
    melde(breite, fall, v.length === 0, v.length ? v.join(', ') : '0 Befunde')
  }
  const falle = async (fall) => {
    const tabs = []
    for (let i = 0; i < 24; i++) {
      await p.keyboard.press('Tab')
      tabs.push(await p.evaluate(() => {
        const e = document.activeElement
        const d = document.querySelector('dialog.nc-lightbox')
        const r = e.getBoundingClientRect()
        return { drin: d.contains(e), sichtbar: !!(r.width && r.height) && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'), name: e.getAttribute('aria-label') || e.className }
      }))
    }
    const raus = tabs.filter((t) => !t.drin || !t.sichtbar)
    melde(breite, fall, raus.length === 0, raus.length ? raus.map((t) => `${t.name}${t.drin ? ' unsichtbar' : ' außerhalb'}`).join(', ') : `${new Set(tabs.map((t) => t.name)).size} Ziele, alle sichtbar im Dialog`)
  }
  const mitte = async () => {
    const b = await p.locator('dialog.nc-lightbox .nc-lightbox__stage').boundingBox()
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 }
  }
  const ziehe = async (dx, dy) => {
    const m = await mitte()
    await p.mouse.move(m.x, m.y); await p.mouse.down()
    for (let i = 1; i <= 8; i++) await p.mouse.move(m.x + dx * i / 8, m.y + dy * i / 8)
    await p.mouse.up(); await warte(p, RUHE)
  }

  try {
    await p.setContent(seite(false), { waitUntil: 'load' })
    await warte(p, 300)

    // --- Lupe (schwarz/weiß) und Tooltips an Lupe und Vollbild-Knopf ------
    await pruefeLupeUndTipp(p, breite, lupe(0), p.locator('.nc-story-gallery__fullscreen').first())

    // --- karte: Klick auf die Medienfläche der zweiten Karte -------------
    const medium = p.locator('.nc-story-gallery__card').nth(1).locator('.nc-story-gallery__media')
    await medium.scrollIntoViewIfNeeded()
    const mb = await medium.boundingBox()
    await p.mouse.click(mb.x + mb.width * 0.3, mb.y + mb.height * 0.7)
    await warte(p, RUHE)
    let s = await zustand()
    melde(breite, 'karte', s.offen && s.zaehler === 'Bild 2 von 4', `offen ${s.offen}, „${s.zaehler}“`)

    // --- falle und axe in der Lightbox ------------------------------------
    await falle('falle')
    await axePruefung('axe-lightbox')

    // --- zoom --------------------------------------------------------------
    const m0 = await mitte()
    if (breite > 600) {
      const lage = async () => ({ st: stufeZahl((await zustand()).stufe), c: await p.evaluate(() => getComputedStyle(document.querySelector('dialog.nc-lightbox[open] .nc-lightbox__image')).cursor) })
      const a = await lage()
      await p.mouse.click(m0.x, m0.y); await warte(p, RUHE); const b = await lage()
      await p.mouse.down(); await p.mouse.move(m0.x - 60, m0.y, { steps: 4 }); const z = await lage()
      await p.mouse.up(); await warte(p, RUHE); const n = await lage()
      await p.mouse.click(m0.x, m0.y); await warte(p, RUHE); const c = await lage()
      melde(breite, 'lupen-zeiger', a.c === 'zoom-in' && b.st > 100 && b.c === 'zoom-out' && z.c === 'grabbing' && n.st === b.st && n.c === 'zoom-out' && c.st === 100 && c.c === 'zoom-in',
        `eingepasst ${a.c}, Klick ${b.st} % ${b.c}, Ziehen ${z.c}, danach ${n.st} % ${n.c}, Klick ${c.st} % ${c.c}`)
      await warte(p, 600)
    }
    await p.mouse.dblclick(m0.x, m0.y); await warte(p, RUHE)
    const nachDoppel = stufeZahl((await zustand()).stufe)
    await p.locator('dialog.nc-lightbox [data-lightbox-action="fit"]').click(); await warte(p, RUHE)
    const eingepasst = stufeZahl((await zustand()).stufe)
    await p.locator('dialog.nc-lightbox [data-lightbox-action="zoom-in"]').click(); await warte(p, RUHE)
    const plus = stufeZahl((await zustand()).stufe)
    await p.locator('dialog.nc-lightbox [data-lightbox-action="zoom-out"]').click(); await warte(p, RUHE)
    const minus = stufeZahl((await zustand()).stufe)
    await p.mouse.move(m0.x, m0.y)
    try { await p.mouse.wheel(0, -300) } catch {
      await p.evaluate(({ x, y }) => document.querySelector('dialog.nc-lightbox .nc-lightbox__stage').dispatchEvent(new WheelEvent('wheel', { deltaY: -300, clientX: x, clientY: y, bubbles: true, cancelable: true })), m0)
    }
    await warte(p, RUHE)
    const rad = stufeZahl((await zustand()).stufe)
    melde(breite, 'zoom', nachDoppel > 100 && eingepasst === 100 && plus > 100 && minus < plus && rad > minus,
      `Doppelklick ${nachDoppel} %, Einpassen ${eingepasst} %, Plus ${plus} %, Minus ${minus} %, Mausrad ${rad} %`)
    await p.locator('dialog.nc-lightbox [data-lightbox-action="fit"]').click(); await warte(p, RUHE)

    // --- touch: Doppeltipp und zwei Finger -------------------------------------
    if (handy) {
      const mt = await mitte()
      await p.touchscreen.tap(mt.x, mt.y); await warte(p, 120); await p.touchscreen.tap(mt.x, mt.y); await warte(p, RUHE)
      const nachTipp = stufeZahl((await zustand()).stufe)
      await p.locator('dialog.nc-lightbox [data-lightbox-action="fit"]').click(); await warte(p, RUHE)
      const cdp = await kontext.newCDPSession(p)
      const finger = (d) => [{ x: mt.x - d, y: mt.y, id: 1 }, { x: mt.x + d, y: mt.y, id: 2 }]
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: finger(30) })
      for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: finger(30 + i * 12) })
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      await warte(p, RUHE)
      const nachFingern = stufeZahl((await zustand()).stufe)
      melde(breite, 'touch', nachTipp > 100 && nachFingern > 100, `Doppeltipp ${nachTipp} %, zwei Finger ${nachFingern} %`)
      await p.locator('dialog.nc-lightbox [data-lightbox-action="fit"]').click(); await warte(p, RUHE)
    }

    // --- blaettern -----------------------------------------------------------
    await p.locator('dialog.nc-lightbox [data-lightbox-action="next"]').click(); await warte(p, RUHE)
    const nachPfeil = (await zustand()).zaehler
    await p.keyboard.press('ArrowLeft'); await warte(p, RUHE)
    const nachTaste = (await zustand()).zaehler
    await ziehe(-160, 0)
    const nachWischen = (await zustand()).zaehler
    melde(breite, 'blaettern', nachPfeil === 'Bild 3 von 4' && nachTaste === 'Bild 2 von 4' && nachWischen === 'Bild 3 von 4',
      `Pfeil „${nachPfeil}“, Taste „${nachTaste}“, Wischen „${nachWischen}“`)

    // --- schliessen: nach unten ziehen, Fokus zurück zum Auslöser (Karte 2,
    // auch nach dem Blättern; Dialog-Verhalten aus Phase 2) ------------------
    await ziehe(0, 220)
    s = await zustand()
    melde(breite, 'schliessen-ziehen', !s.offen && s.fokusLabel === 'Bild vergrößern: Device-Frame', `offen ${s.offen}, Fokus „${s.fokusLabel}“`)

    // --- bedienbar: Video-Pause in Karte 3 öffnet nicht ------------------------
    const pause = p.locator('.nc-story-gallery__card').nth(2).locator('.nc-video-pause')
    await pause.scrollIntoViewIfNeeded()
    await pause.click(); await warte(p, RUHE)
    s = await zustand()
    melde(breite, 'bedienbar', !s.offen, `offen ${s.offen}`)
    await zu()

    await pruefeNachZeiger(p, breite, lupe(0), 'dialog.nc-lightbox', handy)
    // --- lupe: Tipp auf das Bild bzw. Enter ---------------------------------
    if (handy) {
      await lupe(0).locator('xpath=..').locator('img').tap(); await warte(p, RUHE)
    } else {
      await tastaturFokus(p, lupe(0))
      await p.keyboard.press('Enter'); await warte(p, RUHE)
    }
    s = await zustand()
    melde(breite, 'lupe', s.offen && s.zaehler === 'Bild 1 von 4', `offen ${s.offen}, „${s.zaehler}“`)
    await p.keyboard.press('Escape'); await warte(p, RUHE)
    s = await zustand()
    melde(breite, 'schliessen-esc', !s.offen && s.fokusLabel === 'Bild vergrößern: Fokus-Crop', `offen ${s.offen}, Fokus „${s.fokusLabel}“`)

    // --- falle gezoomt: Detailpunkt der ersten Karte --------------------------
    await lupe(0).focus(); await p.keyboard.press('Enter'); await warte(p, RUHE)
    await p.locator('dialog.nc-lightbox [data-lightbox-action="punkte"]').click(); await warte(p, 300)
    await p.locator('dialog.nc-lightbox .nc-lightbox__punkt').first().click(); await warte(p, RUHE)
    const sichtbar = await p.evaluate(() => ['.nc-lightbox__minimap', '.nc-lightbox__hint'].map((x) => !document.querySelector('dialog.nc-lightbox ' + x).hidden))
    if (!sichtbar.every(Boolean)) melde(breite, 'falle-gezoomt', false, `Minikarte/Hinweis sichtbar: ${sichtbar}`)
    else await falle('falle-gezoomt')
    await zu()

    // --- theater ---------------------------------------------------------------
    await p.locator('.nc-story-gallery__fullscreen').click(); await warte(p, RUHE)
    s = await zustand()
    const film = await p.locator('dialog.nc-lightbox .nc-lightbox__thumb').count()
    melde(breite, 'theater', s.offen && s.theater && film === 4, `Theater ${s.theater}, Filmstreifen ${film}, „${s.zaehler}“`)
    await axePruefung('axe-theater')
    await pruefeTheaterAussehen(p, breite, 'dialog.nc-lightbox')
    await p.locator('dialog.nc-lightbox .nc-lightbox__thumb').nth(2).click(); await warte(p, RUHE)
    const nachBildchen = (await zustand()).zaehler
    const aktuell = await p.locator('dialog.nc-lightbox .nc-lightbox__thumb[aria-current="true"]').count()
    melde(breite, 'filmstreifen', nachBildchen === 'Bild 3 von 4' && aktuell === 1, `„${nachBildchen}“, aria-current ${aktuell}`)
    await p.locator('dialog.nc-lightbox [data-lightbox-action="play"]').click()
    await warte(p, 6600)
    const nachAutoplay = (await zustand()).zaehler
    const laeuft = await p.locator('dialog.nc-lightbox [data-lightbox-action="play"]').getAttribute('aria-pressed')
    melde(breite, 'autoplay', nachAutoplay === 'Bild 4 von 4' && laeuft === 'true', `nach 6,6 s „${nachAutoplay}“, aria-pressed ${laeuft}`)
    await falle('falle-theater')
    await p.keyboard.press('Escape'); await warte(p, RUHE)
    s = await zustand()
    melde(breite, 'theater-esc', !s.offen && s.fokusLabel === 'Galerie im Vollbild', `offen ${s.offen}, Fokus „${s.fokusLabel}“`)

    // --- endlos ---------------------------------------------------------------
    await p.setContent(seite(true), { waitUntil: 'load' })
    await warte(p, 300)
    const m2 = p.locator('.nc-story-gallery__card').nth(1).locator('.nc-story-gallery__media')
    await m2.scrollIntoViewIfNeeded()
    const b2 = await m2.boundingBox()
    await p.mouse.click(b2.x + b2.width * 0.3, b2.y + b2.height * 0.7); await warte(p, RUHE)
    const nachKarte = (await zustand()).offen
    await zu()
    const kopie = p.locator('.nc-story-gallery__card--clone .nc-story-gallery__zoom')
    await kopie.scrollIntoViewIfNeeded()
    await kopie.evaluate((x) => x.click()); await warte(p, RUHE)
    s = await zustand()
    melde(breite, 'endlos', nachKarte && s.offen && s.zaehler === 'Bild 2 von 4', `Karte öffnet ${nachKarte}, Kopie von Karte 2 öffnet „${s.zaehler}“`)
    await zu()

    // --- varianten ---------------------------------------------------------------
    for (const mehr of [{ navigation: 'overlay' }, { anordnung: 'rechts' }, { anordnung: 'links' }, { anordnung: 'ganz' }]) {
      const name = Object.values(mehr).join(' ')
      await p.setContent(seite(false, mehr), { waitUntil: 'load' })
      await warte(p, 300)
      await lupe(0).scrollIntoViewIfNeeded()
      await warte(p, 300)
      const bild0 = lupe(0).locator('xpath=..').locator('img')
      const trifft = await bild0.evaluate((e) => { const r = e.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === e && getComputedStyle(e).cursor === 'zoom-in' })
      await bild0.click(); await warte(p, RUHE)
      s = await zustand()
      let info = `Bild trifft ${trifft}, „${s.zaehler}“`
      let ok = trifft && s.offen && s.zaehler === 'Bild 1 von 4'
      await zu()
      if (mehr.navigation === 'overlay') {
        await p.locator('.nc-story-gallery__fullscreen').click(); await warte(p, RUHE)
        s = await zustand()
        ok = ok && s.offen && s.theater
        info += `, Vollbild öffnet Theater ${s.theater}`
        await zu()
      }
      melde(breite, `variante ${name}`, ok, info)
    }
    const zaehle = (mehr) => p.setContent(seite(false, mehr), { waitUntil: 'load' }).then(() => p.evaluate(() => ['.nc-story-gallery__zoom', 'dialog.nc-lightbox', '.nc-story-gallery__fullscreen', '[data-lightbox-flaeche]'].map((x) => document.querySelectorAll(x).length)))
    const aus = await zaehle({ vergroessern: 'off' })
    const ohneVoll = await zaehle({ vollbild: 'off' })
    melde(breite, 'schalter-aus', aus.every((x) => x === 0) && ohneVoll[0] === 4 && ohneVoll[1] === 1 && ohneVoll[2] === 0,
      `Vergrößern aus: Lupe/Dialog/Vollbild/Fläche ${aus.join('/')}; Vollbild aus: ${ohneVoll.join('/')}`)
  } catch (e) {
    fehler.push(`${breite}: ${e.message.split('\n')[0]}`)
    zeilen.push(`✗ ${breite}: ${e.message.split('\n')[0]}`)
  }
  await kontext.close()
}
await browser.close()
for (const z of zeilen) console.log(z)
console.log(`\n${zeilen.length} Fälle · ${fehler.length} Abweichung(en)`)
for (const f of fehler) console.log('  - ' + f)
process.exit(fehler.length ? 1 : 0)

// ==========================================================================
// Modus --seiten: echte Website (DDEV), jede Story Gallery der Seite
// ==========================================================================
async function pruefeSeiten () {
  for (const breite of a.breiten.split(',').map(Number).filter(Boolean)) {
    const handy = breite < 768
    for (const pfad of a.seiten.split(',').map((x) => x.trim()).filter(Boolean)) {
      const kontext = await browser.newContext({ viewport: { width: breite, height: handy ? 844 : 900 }, hasTouch: handy, isMobile: handy, deviceScaleFactor: 1, ignoreHTTPSErrors: true })
      const p = await kontext.newPage()
      const skriptFehler = []
      p.on('pageerror', (e) => skriptFehler.push(e.message.split('\n')[0]))
      const wo = `${breite} ${pfad}`
      try {
        await p.goto(new URL(pfad, a.basis).href, { waitUntil: 'networkidle' })
        await warte(p, 500)
        const anzahl = await p.locator('[data-neo-story-gallery]').count()
        if (!anzahl) { melde(wo, 'galerie', false, 'keine Story Gallery auf der Seite'); await kontext.close(); continue }
        for (let g = 0; g < anzahl; g++) await pruefeGalerie(p, kontext, `${wo} #${g + 1}`, g, handy)
        melde(wo, 'skriptfehler', skriptFehler.length === 0, skriptFehler.length ? skriptFehler.join(' | ') : '0')
      } catch (e) {
        melde(wo, 'ablauf', false, e.message.split('\n')[0])
      }
      await kontext.close()
    }
  }
}

async function pruefeGalerie (p, kontext, wo, g, handy) {
  const gal = p.locator('[data-neo-story-gallery]').nth(g)
  const sektion = gal.locator('xpath=ancestor::section[1]')
  // Endlos-Modus: Kopien entstehen erst nahe dem Ende der Spur — hinblättern,
  // bis welche da sind, dort prüfen (zurück am Anfang räumt das Theme-Skript
  // entfernte Kopien wieder ab), dann an den Anfang
  let kopie = { anzahl: 0, ausTab: 0, zaehler: '', erwartet: 0 }
  if (await gal.evaluate((el) => el.dataset.loop === 'on')) {
    const weiter = sektion.locator('[data-sg-next]').first()
    await weiter.scrollIntoViewIfNeeded()
    for (let i = 0; i < 14 && !(await gal.locator('.nc-story-gallery__card--clone').count()); i++) {
      if (i < 4) await weiter.click()
      else await gal.evaluate((el) => { const sc = el.querySelector('.nc-story-gallery__scroll'); sc.scrollTo({ left: sc.scrollWidth, behavior: 'instant' }) })
      await warte(p, 450)
    }
    kopie = await gal.evaluate((el) => {
      const ls = [...el.querySelectorAll('.nc-story-gallery__card--clone .nc-story-gallery__zoom')]
      return { anzahl: ls.length, ausTab: ls.filter((k) => k.tabIndex === -1).length, zaehler: '', erwartet: 0 }
    })
    if (kopie.anzahl) {
      const k = gal.locator('.nc-story-gallery__card--clone .nc-story-gallery__zoom').last()
      const quelle = await k.getAttribute('data-lightbox-src')
      kopie.erwartet = (await gal.locator('.nc-story-gallery__card:not(.nc-story-gallery__card--clone) .nc-story-gallery__zoom').evaluateAll((ls, q) => ls.findIndex((l) => l.dataset.lightboxSrc === q), quelle)) + 1
      kopie.zaehler = await k.evaluate((x) => {
        x.click()
        const d = document.getElementById(x.getAttribute('aria-controls'))
        return d.open ? d.querySelector('.nc-lightbox__count').textContent.trim() : 'nicht offen'
      })
      await warte(p, RUHE); await p.keyboard.press('Escape'); await warte(p, RUHE)
    }
    await gal.evaluate((el) => { el.querySelector('.nc-story-gallery__scroll').scrollTo({ left: 0, behavior: 'instant' }) })
    await warte(p, 500)
  }
  const daten = await gal.evaluate((el) => {
    const sek = el.closest('section') || el.parentElement
    const orig = [...el.querySelectorAll('.nc-story-gallery__card:not(.nc-story-gallery__card--clone)')]
    const mitMedium = orig.filter((k) => k.querySelector('.nc-story-gallery__media img, .nc-story-gallery__media video, .nc-story-gallery__media .nc-shot'))
    const lupen = orig.map((k) => k.querySelector('.nc-story-gallery__zoom')).filter(Boolean)
    const id = lupen[0]?.getAttribute('aria-controls') || ''
    return {
      karten: orig.length, mitMedium: mitMedium.length, lupen: lupen.length, id,
      dialog: id ? sek.querySelectorAll(`dialog.nc-lightbox#${CSS.escape(id)}`).length : 0,
      vollbild: sek.querySelectorAll('.nc-story-gallery__fullscreen').length,
      loop: el.dataset.loop === 'on',
      flaeche: orig.filter((k) => k.matches('[data-lightbox-flaeche]')).length,
      punkte: lupen.findIndex((l) => l.dataset.lightboxPunkte),
      titel: lupen.map((l) => l.getAttribute('aria-label')),
    }
  })
  const n = daten.lupen
  melde(wo, 'markup', n > 0 && n === daten.mitMedium && daten.dialog === 1 && (!daten.loop || (kopie.anzahl > 0 && kopie.anzahl === kopie.ausTab)) && daten.flaeche === n,
    `Karten ${daten.karten}, mit Bild/Video ${daten.mitMedium}, Lupen ${n}, Dialog ${daten.dialog}, Vollbild ${daten.vollbild}, Endlos ${daten.loop}, Fläche ${daten.flaeche}, Kopien ${kopie.ausTab}/${kopie.anzahl} aus der Tab-Folge`)
  if (!n || daten.dialog !== 1) return
  const dSel = `dialog.nc-lightbox#${daten.id}`
  const zustand = () => p.evaluate((sel) => {
    const d = document.querySelector(sel)
    const bild = d.querySelector('.nc-lightbox__image')
    return {
      offen: d.open, zaehler: d.querySelector('.nc-lightbox__count')?.textContent.trim(),
      stufe: d.querySelector('.nc-lightbox__zoom-level')?.textContent.trim(), theater: d.classList.contains('nc-lightbox--theater'),
      fokusLabel: document.activeElement?.getAttribute('aria-label') || '',
      bildSrc: bild?.currentSrc || bild?.getAttribute('src') || '', bildBreite: bild?.naturalWidth || 0,
    }
  }, dSel)
  const stufeZahl = (x) => parseFloat(String(x).replace(/[^\d,.]/g, '').replace(',', '.'))
  const lupe = (i) => gal.locator('.nc-story-gallery__card:not(.nc-story-gallery__card--clone) .nc-story-gallery__zoom').nth(i)
  const zu = async () => { if ((await zustand()).offen) { await p.keyboard.press('Escape'); await warte(p, RUHE) } }
  await pruefeLupeUndTipp(p, wo, lupe(0), daten.vollbild ? sektion.locator('.nc-story-gallery__fullscreen').first() : null)
  const falle = async (fall) => {
    const tabs = []
    for (let i = 0; i < 24; i++) {
      await p.keyboard.press('Tab')
      tabs.push(await p.evaluate((sel) => {
        const e = document.activeElement
        const d = document.querySelector(sel)
        const r = e.getBoundingClientRect()
        return { drin: d.contains(e), sichtbar: !!(r.width && r.height) && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'), name: e.getAttribute('aria-label') || e.className }
      }, dSel))
    }
    const raus = tabs.filter((t) => !t.drin || !t.sichtbar)
    melde(wo, fall, raus.length === 0, raus.length ? raus.map((t) => `${t.name}${t.drin ? ' unsichtbar' : ' außerhalb'}`).join(', ') : `${new Set(tabs.map((t) => t.name)).size} Ziele, alle sichtbar im Dialog`)
  }
  const axePruefung = async (fall) => {
    if (!(await p.evaluate(() => 'axe' in window))) await p.addScriptTag({ content: axe })
    await p.evaluate(async (sel) => {
      const d = document.querySelector(sel)
      await Promise.all(d.getAnimations({ subtree: true }).filter((x) => x.effect?.getTiming().iterations !== Infinity).map((x) => x.finished.catch(() => {})))
    }, dSel)
    const v = await p.evaluate(async (sel) => (await window.axe.run(document.querySelector(sel))).violations.map((x) => `${x.id} (${x.nodes.length}: ${x.nodes.map((nn) => nn.target.join(' ') + ' ' + (nn.any[0]?.message || '')).join(' | ')})`), dSel)
    melde(wo, fall, v.length === 0, v.length ? v.join(', ') : '0 Befunde')
  }
  const mitte = async () => { const b = await p.locator(`${dSel} .nc-lightbox__stage`).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 } }

  // --- lupe, flug, bild --------------------------------------------------
  await lupe(0).scrollIntoViewIfNeeded()
  await warte(p, 400)
  const flug = await lupe(0).evaluate((l, sel) => {
    const d = document.querySelector(sel)
    const kb = l.parentElement.querySelector('img')
    l.click()
    return { fliegt: d.classList.contains('is-opening'), kartenbildVersteckt: kb ? kb.style.visibility === 'hidden' : null }
  }, dSel)
  await warte(p, RUHE + 400)
  let s = await zustand()
  const soll = await lupe(0).getAttribute('data-lightbox-src') || await lupe(0).getAttribute('data-lightbox-video')
  melde(wo, 'lupe', s.offen && s.zaehler === `Bild 1 von ${n}`, `offen ${s.offen}, „${s.zaehler}“`)
  melde(wo, 'flug', flug.fliegt && flug.kartenbildVersteckt === true, `is-opening ${flug.fliegt}, Kartenbild versteckt ${flug.kartenbildVersteckt}`)
  if (await lupe(0).getAttribute('data-lightbox-src')) {
    const breiteSoll = Number(await lupe(0).getAttribute('data-lightbox-breite')) || 0
    melde(wo, 'bild', s.bildSrc.endsWith(soll.replace(/^https?:\/\/[^/]+/, '')) && s.bildBreite > 0 && (!breiteSoll || s.bildBreite === breiteSoll),
      `geladen ${s.bildBreite} px${breiteSoll ? ` (Original ${breiteSoll})` : ''}, Quelle ${s.bildSrc === soll || s.bildSrc.endsWith(soll.replace(/^https?:\/\/[^/]+/, '')) ? '= größte Stufe' : s.bildSrc}`)
  }
  await falle('falle')
  await axePruefung('axe-lightbox')

  // --- zoom und blaettern ------------------------------------------------
  const m0 = await mitte()
  if (handy) { await p.touchscreen.tap(m0.x, m0.y); await warte(p, 120); await p.touchscreen.tap(m0.x, m0.y) } else await p.mouse.dblclick(m0.x, m0.y)
  await warte(p, RUHE)
  const nachDoppel = stufeZahl((await zustand()).stufe)
  await p.locator(`${dSel} [data-lightbox-action="fit"]`).click(); await warte(p, RUHE)
  await p.locator(`${dSel} [data-lightbox-action="zoom-in"]`).click(); await warte(p, RUHE)
  const plus = stufeZahl((await zustand()).stufe)
  await p.locator(`${dSel} [data-lightbox-action="fit"]`).click(); await warte(p, RUHE)
  melde(wo, 'zoom', nachDoppel > 100 && plus > 100, `${handy ? 'Doppeltipp' : 'Doppelklick'} ${nachDoppel} %, Plus ${plus} %`)
  if (n > 1) {
    await p.locator(`${dSel} [data-lightbox-action="next"]`).click(); await warte(p, RUHE)
    const nachPfeil = (await zustand()).zaehler
    await p.keyboard.press('ArrowLeft'); await warte(p, RUHE)
    const nachTaste = (await zustand()).zaehler
    melde(wo, 'blaettern', nachPfeil === `Bild 2 von ${n}` && nachTaste === `Bild 1 von ${n}`, `Pfeil „${nachPfeil}“, Taste „${nachTaste}“`)
  }
  await p.keyboard.press('Escape'); await warte(p, RUHE)
  s = await zustand()
  melde(wo, 'schliessen-esc', !s.offen && s.fokusLabel === daten.titel[0], `offen ${s.offen}, Fokus „${s.fokusLabel}“`)

  await pruefeNachZeiger(p, wo, lupe(0), dSel, handy)

  // --- endlos bzw. ganze Karte -------------------------------------------
  if (n > 1) {
    const medium = gal.locator('.nc-story-gallery__card:not(.nc-story-gallery__card--clone)').nth(1).locator('.nc-story-gallery__media')
    await medium.scrollIntoViewIfNeeded(); await warte(p, 400)
    const mb = await medium.boundingBox()
    if (handy) await p.touchscreen.tap(mb.x + mb.width * 0.3, mb.y + mb.height * 0.7)
    else await p.mouse.click(mb.x + mb.width * 0.3, mb.y + mb.height * 0.7)
    await warte(p, RUHE)
    s = await zustand()
    const karteOeffnet = s.offen
    const karteZaehler = s.zaehler
    await zu()
    if (daten.loop) {
      const ok = karteOeffnet && karteZaehler === `Bild 2 von ${n}` && kopie.anzahl > 0 && kopie.zaehler === `Bild ${kopie.erwartet} von ${n}`
      const kopieOk = `letzte Kopie öffnet „${kopie.zaehler}“ (Original mit derselben Quelle: ${kopie.erwartet})`
      melde(wo, 'endlos', ok, `Klick auf Karte öffnet ${karteOeffnet}, ${kopieOk}`)
    } else {
      melde(wo, 'karte', karteOeffnet && karteZaehler === `Bild 2 von ${n}`, `offen ${karteOeffnet}, „${karteZaehler}“`)
    }
  }

  // --- punkte (nur wenn eine Karte welche hat) -----------------------------
  if (daten.punkte >= 0) {
    const l = lupe(daten.punkte)
    const soll = JSON.parse(await l.getAttribute('data-lightbox-punkte'))
    await l.scrollIntoViewIfNeeded(); await l.evaluate((x) => x.click()); await warte(p, RUHE)
    await p.locator(`${dSel} [data-lightbox-action="punkte"]`).click(); await warte(p, 300)
    const ist = await p.evaluate((sel) => [...document.querySelectorAll(`${sel} .nc-lightbox__punkt`)].map((x) => ({ x: parseFloat(x.style.left), y: parseFloat(x.style.top), label: x.getAttribute('aria-label') })), dSel)
    const gleich = ist.length === soll.length && ist.every((q, i) => Math.abs(q.x - soll[i].x) < 0.01 && Math.abs(q.y - soll[i].y) < 0.01)
    await p.locator(`${dSel} .nc-lightbox__punkt`).first().click(); await warte(p, RUHE)
    const st = stufeZahl((await zustand()).stufe)
    melde(wo, 'punkte', gleich && st > 100, `${ist.map((q) => `${q.x}/${q.y}`).join(', ')} (Soll ${soll.map((q) => `${q.x}/${q.y}`).join(', ')}), Zoom auf Punkt 1: ${st} %`)
    await zu()
  }

  // --- theater ---------------------------------------------------------------
  if (daten.vollbild) {
    const knopf = sektion.locator('.nc-story-gallery__fullscreen').first()
    await knopf.scrollIntoViewIfNeeded()
    await knopf.click(); await warte(p, RUHE)
    s = await zustand()
    const film = await p.locator(`${dSel} .nc-lightbox__thumb`).count()
    melde(wo, 'theater', s.offen && s.theater && film === n, `Theater ${s.theater}, Filmstreifen ${film}, „${s.zaehler}“`)
    await axePruefung('axe-theater')
    await pruefeTheaterAussehen(p, wo, dSel)
    if (n > 2) {
      await p.locator(`${dSel} .nc-lightbox__thumb`).nth(2).click(); await warte(p, RUHE)
      const nach = (await zustand()).zaehler
      melde(wo, 'filmstreifen', nach === `Bild 3 von ${n}`, `„${nach}“`)
    }
    const vorher = (await zustand()).zaehler
    await p.locator(`${dSel} [data-lightbox-action="play"]`).click()
    await warte(p, 6600)
    const nachher = (await zustand()).zaehler
    melde(wo, 'autoplay', nachher !== vorher, `„${vorher}“ → nach 6,6 s „${nachher}“`)
    await falle('falle-theater')
    await p.keyboard.press('Escape'); await warte(p, RUHE)
    s = await zustand()
    melde(wo, 'theater-esc', !s.offen && s.fokusLabel === 'Galerie im Vollbild', `offen ${s.offen}, Fokus „${s.fokusLabel}“`)
  }
}

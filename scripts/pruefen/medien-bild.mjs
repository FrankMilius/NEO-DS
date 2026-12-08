#!/usr/bin/env node
// ==========================================================================
// pruefen:medien-bild — Feature-Liste „Vergrößern“ und Vorschaubild der
// Video-Fassade auf der Website (08.12.2026)
//
//   npm run pruefen:medien-bild -- [--listen /plattform/workplace,…]
//        [--videos /plattform/magazin] [--breiten 1280,390]
//
// listen — je Medienbereich mit Lupe (.nc-feature-list__zoom):
//   zeiger   Mauszeiger über dem Bild zoom-in
//   klick    Klick bzw. Tipp auf das Bild öffnet seine Lightbox, Bild geladen,
//            keine Blätter-Knöpfe (nur ein Bild), Adresse ohne Anker
//   danach   mit Maus oder Touch geöffnet, mit Esc und mit dem Knopf
//            geschlossen: weder Symbol noch Rahmen auf dem Bild
//   taste    Fokus zeigt einen Rahmen, Enter öffnet, Esc schließt, Fokus zurück
//   axe      axe-core im offenen Dialog: 0 Befunde
// und: Bereiche ohne Lupe haben weder zoom-in noch data-lightbox-flaeche.
//
// videos — je Fassade:
//   bild     Hintergrund ist ein Bild vom eigenen Server und lädt (HTTP 200)
//   still    vor dem Klick keine Anfrage an einen fremden Server
//   klick    danach steht das iframe von youtube-nocookie.com/vimeo
//            (die Anfrage selbst wird abgefangen, nichts geht hinaus)
//
// Die Stil-Blöcke im Inhalt (<style> im Textkörper) sind bei „bild“ aus, damit
// keine Behelfsregel das Ergebnis trägt.
// Ausgang 0 alles grün, 1 mindestens eine Abweichung, 2 Aufruffehler.
// ==========================================================================
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { lade } from './lib/einstellungen.mjs'
import { chromium } from './lib/browser.mjs'

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const { values: a } = parseArgs({
  options: {
    listen: { type: 'string', default: '/plattform/workplace' },
    videos: { type: 'string', default: '/plattform/magazin' },
    breiten: { type: 'string', default: '1280,390' },
  },
})
const teile = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)
const axe = readFileSync(createRequire(path.join(WURZEL, 'package.json')).resolve('axe-core/axe.min.js'), 'utf8')
const einst = lade()
const eigen = new URL(einst.ddevUrl).hostname
let faelle = 0
const fehler = []
const melde = (wo, fall, ok, text) => {
  faelle++
  if (!ok) fehler.push(`${wo} ${fall}: ${text}`)
  console.log(`${ok ? '✓' : '✗'} ${wo} ${fall}: ${text}`)
}
const RUHE = 750

async function pruefeListen (p, wo, handy) {
  const ohne = await p.evaluate(() => [...document.querySelectorAll('.nc-feature-list__media')]
    .filter((m) => !m.querySelector('.nc-feature-list__zoom'))
    .filter((m) => m.hasAttribute('data-lightbox-flaeche') || [m, ...m.querySelectorAll('img')].some((e) => getComputedStyle(e).cursor === 'zoom-in')).length)
  melde(wo, 'ohne', ohne === 0, `${ohne} Bereiche ohne Lupe, aber mit Lupen-Zeiger`)
  const bereiche = p.locator('.nc-feature-list__media:has(> .nc-feature-list__zoom)')
  const n = await bereiche.count()
  melde(wo, 'markup', n > 0, `${n} Medienbereiche mit Lupe`)
  for (let i = 0; i < n; i++) {
    const hier = `${wo} [${i + 1}]`
    const m = bereiche.nth(i)
    const lupe = m.locator('> .nc-feature-list__zoom')
    const id = await lupe.getAttribute('aria-controls')
    const aussehen = () => lupe.evaluate((l) => {
      const s = getComputedStyle(l)
      if (l.childElementCount || s.backgroundColor !== 'rgba(0, 0, 0, 0)') return 'Symbol'
      return s.outlineStyle !== 'none' || s.boxShadow !== 'none' ? 'Rahmen' : 'nichts'
    })
    const stand = () => p.evaluate((x) => {
      const d = document.getElementById(x)
      const b = d.querySelector('.nc-lightbox__image')
      return { offen: d.open, breite: b.naturalWidth, nav: d.querySelectorAll('.nc-lightbox__nav, [data-lightbox-action="theater"]').length, fokus: document.activeElement?.className || '', hash: location.hash }
    }, id)
    await m.scrollIntoViewIfNeeded(); await p.waitForTimeout(600)
    // Sichtbarer Teil: ein Ausschnitt mit Zoom ragt rechnerisch aus dem Rahmen
    const mitte = () => m.evaluate((e) => {
      const a2 = e.getBoundingClientRect(); const b = e.querySelector('img').getBoundingClientRect()
      const l = Math.max(a2.left, b.left), o = Math.max(a2.top, b.top)
      return { x: (l + Math.min(a2.right, b.right)) / 2, y: o + Math.min((Math.min(a2.bottom, b.bottom) - o) / 2, 300) }
    })
    const { x, y } = await mitte()
    if (handy) {
      await p.touchscreen.tap(x, y)
    } else {
      await p.mouse.move(x, y); await p.waitForTimeout(350)
      const c = await p.evaluate(([px, py]) => getComputedStyle(document.elementFromPoint(px, py)).cursor, [x, y])
      melde(hier, 'zeiger', c === 'zoom-in', `Mauszeiger ${c}`)
      await p.mouse.click(x, y)
    }
    await p.waitForTimeout(RUHE + 500)
    // Die größte Bildstufe entsteht beim ersten Abruf (4800 px AVIF: Sekunden)
    await p.waitForFunction((x2) => document.getElementById(x2).querySelector('.nc-lightbox__image').naturalWidth > 0, id, { timeout: 30000 }).catch(() => {})
    let s = await stand()
    melde(hier, 'klick', s.offen && s.breite > 0 && s.nav === 0 && s.hash === '', `offen ${s.offen}, Bild ${s.breite} px, Blätter-Knöpfe ${s.nav}, Anker „${s.hash}“`)
    if (!(await p.evaluate(() => 'axe' in window))) await p.addScriptTag({ content: axe })
    const v = await p.evaluate(async (x2) => (await window.axe.run(document.getElementById(x2))).violations.map((q) => `${q.id}: ${q.nodes[0].target}`), id)
    melde(hier, 'axe', v.length === 0, v.join(', ') || '0 Befunde')
    await p.keyboard.press('Escape'); await p.waitForTimeout(RUHE + 300)
    const nachEsc = await aussehen()
    const z = await mitte()
    if (handy) await p.touchscreen.tap(z.x, z.y); else await p.mouse.click(z.x, z.y)
    await p.waitForTimeout(RUHE + 300)
    const wieder = (await stand()).offen
    if (wieder) await p.locator(`[id="${id}"] [data-lightbox-action="close"]`).click()
    await p.waitForTimeout(RUHE + 300)
    const nachKnopf = await aussehen()
    melde(hier, 'danach', wieder && !(await stand()).offen && nachEsc === 'nichts' && nachKnopf === 'nichts', `auf dem Bild nach Esc: ${nachEsc}, nach dem Knopf: ${nachKnopf}`)
    // Tastatur
    await p.mouse.move(0, 0)
    await lupe.focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(400)
    const sichtbar = await aussehen() === 'Rahmen'
    await p.keyboard.press('Enter'); await p.waitForTimeout(RUHE)
    const auf = (await stand()).offen
    await p.keyboard.press('Escape'); await p.waitForTimeout(RUHE)
    s = await stand()
    melde(hier, 'taste', sichtbar && auf && !s.offen && s.fokus === 'nc-feature-list__zoom', `Rahmen ${sichtbar}, Enter öffnet ${auf}, Esc schließt ${!s.offen}, Fokus „${s.fokus}“`)
  }
}

async function pruefeVideos (p, wo, fremd) {
  await p.evaluate(() => document.querySelectorAll('main style, article style, .block style').forEach((s) => s.remove()))
  const fassaden = p.locator('.nc-video-facade')
  const n = await fassaden.count()
  melde(wo, 'markup', n > 0, `${n} Fassaden`)
  for (let i = 0; i < n; i++) {
    const f = fassaden.nth(0) // nach dem Klick ersetzt das iframe die Fassade
    await f.scrollIntoViewIfNeeded(); await p.waitForTimeout(500)
    const bg = await f.evaluate((e) => getComputedStyle(e).backgroundImage)
    const url = bg.match(/url\("(.*?)"\)/)?.[1] || ''
    const antwort = url ? await p.request.get(url) : null
    melde(`${wo} [${i + 1}]`, 'bild', !!url && new URL(url).hostname === eigen && antwort.ok() && /^image\//.test(antwort.headers()['content-type'] || ''), `${url.replace(/\?.*/, '') || 'kein Bild'} ${antwort?.status() ?? ''}`)
    melde(`${wo} [${i + 1}]`, 'still', fremd.length === 0, `${fremd.length} Anfragen an fremde Server vor dem Klick ${fremd.slice(0, 2).join(' ')}`)
    await f.press('Enter'); await p.waitForTimeout(800)
    const rahmen = await p.evaluate(() => [...document.querySelectorAll('.nc-video iframe')].map((x) => x.src))
    melde(`${wo} [${i + 1}]`, 'klick', rahmen.some((x) => /youtube-nocookie\.com|player\.vimeo\.com/.test(x)), rahmen.join(' ').replace(/\?\S*/g, '') || 'kein iframe')
    fremd.length = 0
  }
}

const browser = await chromium().launch()
try {
  for (const breite of teile(a.breiten).map(Number)) {
    const handy = breite < 600
    const k = await browser.newContext({ baseURL: einst.ddevUrl, viewport: { width: breite, height: 900 }, ignoreHTTPSErrors: true, hasTouch: handy, isMobile: handy })
    const fremd = []
    // Fremde Anfragen zählen und nicht hinauslassen
    await k.route((u) => /^https?:$/.test(u.protocol) && u.hostname !== eigen, (r) => { fremd.push(r.request().url()); return r.fulfill({ body: '' }) })
    const p = await k.newPage()
    for (const [art, pfade] of [['listen', teile(a.listen)], ['videos', teile(a.videos)]]) {
      for (const pfad of pfade) {
        fremd.length = 0
        const antwort = await p.goto(pfad, { waitUntil: 'networkidle', timeout: 45000 })
        if (!antwort || antwort.status() >= 400) throw new Error(`${pfad}: HTTP ${antwort?.status() ?? 'ohne Antwort'}`)
        if (art === 'listen') await pruefeListen(p, `${breite} ${pfad}`, handy)
        else await pruefeVideos(p, `${breite} ${pfad}`, fremd)
      }
    }
    await k.close()
  }
} catch (e) {
  console.error(`✗ ${e.message}`)
  await browser.close()
  process.exit(2)
}
await browser.close()
console.log(`\n${faelle} Fälle · ${fehler.length} Abweichung(en)`)
for (const f of fehler) console.log('  - ' + f)
process.exit(fehler.length ? 1 : 0)

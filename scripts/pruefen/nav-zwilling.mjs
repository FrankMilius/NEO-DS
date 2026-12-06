#!/usr/bin/env node
// ==========================================================================
// pruefen:nav-zwilling — liegt die Hauptnavigation der Website so wie im
// digitalen Zwilling (Entwurf R7 „Deine Auswahl“)? (I28 Phase 0, 02.12.2026)
//
//   npm run pruefen:nav-zwilling -- [--seite index,ai] [--groesse 1920x1080]
//        [--zustand geschlossen,plattform] [--css <styles.css>] [--js <neo-behaviors.js>]
//        [--selbsttest] [--parallel 3] [--ausgabe <ordner>] [--website <basis>]
//
// Der Zwilling liegt git-ignoriert in DRUPAL11 unter
// web/sites/default/files/navi-zwilling/ und läuft nur über DDEV (nicht
// file://). Jede Zwillingsseite ist eine echte Website-Seite; ihr Pfad steht im
// <link rel="canonical"> der Datei. Je Seite × Größe × Zustand öffnet das
// Skript Zwilling und Website in frischen Kontexten, stellt den Zustand her
// und vergleicht:
//   - Lage von Logo, Menüpunkten, Symbolen und CTA (±1 px, Fühler unten)
//   - Kopfhöhe (±1 px) und Ton (hell/dunkel aus der Schriftfarbe der Leiste)
//   - aktuelle Rubrik (Beschriftung) und ihr Kontrast gegen die Leiste
//   - Bilddifferenz je Bereich: Kopfzone (Leiste, offene Panels und Karten)
//     und offener Dialog (Such-Palette); der Seiteninhalt dahinter zählt nicht
// axe-Verstöße im Kopf und im offenen Dialog stehen als Befund im Bericht,
// zählen aber nicht als Abweichung (Abnahme dafür in Phase 2–4).
//
// Die Fühler finden Elemente über Bedeutung (Landmarke, Beschriftung, Rolle),
// nicht über Klassen — so gelten sie für den Zwilling und für die Variante
// „auswahl“ der Website. Ändert Phase 1 das Markup, hier nachziehen.
//
// --selbsttest misst den Zwilling gegen sich selbst: belegt, dass das
// Skript ohne echte Abweichung 0 meldet (Bildrauschen unter der Schwelle).
// --css/--js ersetzen auf der Website-Seite styles.css bzw. neo-behaviors.js
// per Route (wie pruefen:sg-klick) — der Zwilling bleibt, wie er ist.
// --website misst eine andere Website-Kopie, z. B. das DDEV-Projekt eines
// Worktrees (https://piipe-workplace-i28.ddev.site); der Zwilling kommt
// weiter aus dem Hauptprojekt.
//
// Ausgang 0 keine Abweichung · 1 Abweichung · 2 Aufruf- oder Seitenfehler.
// Bericht: .pruefen/nav-zwilling-<zeit>/bericht.json und bericht.md, Bilder
// nur von Zuständen mit Bildabweichung.
// ==========================================================================
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { chromium } from './lib/browser.mjs'
import { Vergleicher } from './lib/vergleich.mjs'

const BASIS = 'http://piipe-workplace.ddev.site:33000'
const ZWILLING_URL = `${BASIS}/sites/default/files/navi-zwilling/`
const ZWILLING_ORDNER = path.join(os.homedir(), 'Sites/DRUPAL11/web/sites/default/files/navi-zwilling')

// Abnahme laut STAND.md: sechs Größen
const GROESSEN = ['2560x1400', '1920x1080', '1477x1000', '1336x728', '1240x900', '1000x900']
const ZUSTAENDE = ['geschlossen', 'gescrollt', 'hover', 'fokus', 'plattform', 'imeinsatz', 'community', 'palette-leer', 'palette-treffer', 'palette-ohne']

const TOLERANZ_PX = 1
// Graudifferenz > 8 zählt als abweichendes Pixel (wie pruefen:pixel); ein
// Zustand weicht ab, wenn mehr als SCHWELLE_ANTEIL der Fläche abweicht.
// Belegt im Selbsttest 02.12.2026 (Rauschen siehe Bericht).
const GRAU = 8
const SCHWELLE_ANTEIL = 0.002

// Ruhe auf beiden Seiten gleich: keine Übergänge, kein Video, keine
// Hintergrund-Animation im Hero (Canvas von data-neo-bg läuft trotz
// reducedMotion weiter und scheint durch den durchsichtigen Kopf — im
// Selbsttest bis 23 % Bildabweichung, 02.12.2026). Dialog und Messebene des
// Zwillings aus.
const RUHE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} video,[data-neo-bg] canvas{visibility:hidden!important} #nzDlg,#ovl{display:none!important}'

const { values: a } = parseArgs({
  options: {
    seite: { type: 'string' },
    groesse: { type: 'string' },
    zustand: { type: 'string' },
    css: { type: 'string' },
    js: { type: 'string' },
    selbsttest: { type: 'boolean', default: false },
    parallel: { type: 'string', default: '3' },
    ausgabe: { type: 'string' },
    website: { type: 'string' },
  },
})
const WEBSITE = (a.website || BASIS).replace(/\/+$/, '')

const liste = (s, alle) => (s ? s.split(',').map((x) => x.trim()).filter(Boolean) : alle)

// Zwillingsseiten und ihre Website-Pfade aus dem canonical-Link
let seiten
try {
  seiten = readdirSync(ZWILLING_ORDNER).filter((f) => f.endsWith('.html')).sort().map((f) => {
    const html = readFileSync(path.join(ZWILLING_ORDNER, f), 'utf8')
    const m = html.match(/<link rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/)
    return { name: f.replace(/\.html$/, ''), datei: f, pfad: m ? m[1] || '/' : null }
  })
} catch {
  console.error(`Zwilling nicht gefunden: ${ZWILLING_ORDNER}`)
  process.exit(2)
}
const ohnePfad = seiten.filter((s) => !s.pfad)
if (ohnePfad.length) { console.error('Ohne canonical:', ohnePfad.map((s) => s.datei).join(', ')); process.exit(2) }
const nur = liste(a.seite, null)
if (nur) seiten = seiten.filter((s) => nur.includes(s.name))
const groessen = liste(a.groesse, GROESSEN).map((g) => { const [w, h] = g.split('x').map(Number); return { name: g, w, h } })
const zustaende = liste(a.zustand, ZUSTAENDE)
const fremd = zustaende.filter((z) => !ZUSTAENDE.includes(z))
if (!seiten.length || groessen.some((g) => !g.w || !g.h) || fremd.length) {
  console.error('Aufruf: npm run pruefen:nav-zwilling -- [--seite index,ai] [--groesse 1920x1080] [--zustand ' + ZUSTAENDE.join(',') + '] [--selbsttest]')
  process.exit(2)
}

const ersatz = { css: a.css ? readFileSync(a.css, 'utf8') : null, js: a.js ? readFileSync(a.js, 'utf8') : null }
const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

// ---------- Fühler (laufen im Browser) ----------
// Liefert alle Messpunkte einer Seite in Fensterkoordinaten.
function fuehlen () {
  const sichtbar = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); const c = getComputedStyle(el); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none' }
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left * 10) / 10, y: Math.round(r.top * 10) / 10, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 } }
  const glyphe = (el) => [...el.querySelectorAll('svg, img')].find(sichtbar) || el
  const name = (el) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim()
  const rgb = (s) => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number)
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]) }

  const kopf = document.querySelector('header.site-header')
  if (!kopf) return { fehler: 'kein header.site-header' }
  // Leiste: das Kind des Headers mit dem Logo (Zwilling #hdin, heute .header-inner)
  const logo = kopf.querySelector('a[rel="home"], a[aria-label*="Startseite"]')
  let leiste = logo
  while (leiste && leiste.parentElement !== kopf) leiste = leiste.parentElement
  leiste = leiste || kopf

  const nav = kopf.querySelector('nav[aria-label="Hauptnavigation"]')
  const punkte = nav ? [...nav.querySelectorAll(':scope > ul > li > :is(a, button)')].filter(sichtbar) : []
  const menue = {}
  for (const p of punkte) {
    // Beschriftung = sichtbarer Span mit Text ohne sichtbare Kinder. Der
    // Zwilling hängt eine 0×0-Messmarke (.bl) in die erste Beschriftung;
    // sie zählt nicht als Kind (I28 Phase 2).
    const lab = [...p.querySelectorAll('span')].find((s) => sichtbar(s) && ![...s.children].some(sichtbar) && s.textContent.trim()) || p
    menue[lab.textContent.trim()] = box(lab)
  }
  const symbole = {}
  const art = (n) => (/sprach|language/i.test(n) ? 'sprache' : /erscheinung|theme|darstellung/i.test(n) ? 'erscheinungsbild' : /such|search/i.test(n) ? 'suche' : /men[üu]/i.test(n) ? 'menue' : null)
  for (const b of kopf.querySelectorAll('button')) {
    if (nav && nav.contains(b)) continue
    const k = art(name(b))
    if (k && sichtbar(b) && !symbole[k]) symbole[k] = box(glyphe(b))
  }
  const cta = [...kopf.querySelectorAll('a')].find((x) => x !== logo && !(nav && nav.contains(x)) && sichtbar(x) && getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)')

  // Ton aus der Schriftfarbe des ersten sichtbaren Menüpunkts (oder des ersten Symbols)
  const tonQuelle = punkte[0] || kopf.querySelector('button')
  const ton = tonQuelle ? (lum(rgb(getComputedStyle(tonQuelle).color)) > 0.5 ? 'dunkel' : 'hell') : null

  const aktuell = nav ? [...nav.querySelectorAll(':scope > ul > li > :is([aria-current], .is-current, .is-active)')].find(sichtbar) : null

  // Bildbereiche der Navigation: Kopfzone (Leiste plus offene Panels und
  // Menükarten im Header, ohne fensterfüllende Abdunkelung) und ein offener
  // Dialog (Such-Palette). Der Seiteninhalt dahinter zählt nicht — die
  // Zwillingsseiten sind ein Abzug vom 25.11.2026.
  let unten = leiste.getBoundingClientRect().bottom
  for (const el of kopf.querySelectorAll('*')) {
    if (!sichtbar(el)) continue
    const r = el.getBoundingClientRect()
    if (r.height >= innerHeight * 0.9) continue
    unten = Math.max(unten, Math.min(innerHeight, r.bottom))
  }
  const bereiche = [{ name: 'kopf', x: 0, y: 0, w: innerWidth, h: Math.ceil(unten) + 8 }]
  const dialog = [...document.querySelectorAll('[role="dialog"]')].find(sichtbar)
  if (dialog) { const r = dialog.getBoundingClientRect(); bereiche.push({ name: 'dialog', x: Math.floor(r.left), y: Math.floor(r.top), w: Math.ceil(r.width), h: Math.ceil(r.height) }) }

  return {
    bereiche,
    kopfhoehe: Math.round(leiste.getBoundingClientRect().height * 10) / 10,
    kopfunten: Math.round(leiste.getBoundingClientRect().bottom),
    ton,
    logo: logo && sichtbar(logo) ? box(glyphe(logo)) : null,
    menue,
    symbole,
    cta: cta ? { text: name(cta), ...box(cta) } : null,
    aktuell: aktuell ? { text: name(aktuell), ...box(aktuell) } : null,
  }
}

// ---------- Zustände herstellen ----------
async function menuepunkt (seite, label) {
  const p = seite.locator('header.site-header nav[aria-label="Hauptnavigation"] > ul > li > :is(a, button)', { hasText: label }).first()
  return (await p.count()) && (await p.isVisible()) ? p : null
}
async function sucheOeffnen (seite) {
  const k = seite.locator('header.site-header button[aria-label*="Suche" i]:visible').first()
  if (!(await k.count())) return false
  await k.click()
  await seite.waitForTimeout(150)
  return true
}
async function stelleHer (seite, zustand) {
  switch (zustand) {
    case 'geschlossen': return true
    case 'gescrollt': await seite.evaluate(() => window.scrollTo(0, 600)); await seite.waitForTimeout(150); return true
    case 'hover': { const p = await menuepunkt(seite, 'Editionen'); if (!p) return false; await p.hover(); await seite.waitForTimeout(150); return true }
    case 'fokus': {
      for (let i = 0; i < 30; i++) {
        await seite.keyboard.press('Tab')
        const drin = await seite.evaluate(() => !!document.activeElement?.closest('header.site-header nav[aria-label="Hauptnavigation"]'))
        if (drin) return true
      }
      return false
    }
    case 'plattform': case 'imeinsatz': case 'community': {
      const p = await menuepunkt(seite, { plattform: 'Plattform', imeinsatz: 'Im Einsatz', community: 'Community' }[zustand])
      if (!p) return false
      await p.click(); await seite.waitForTimeout(200); return true
    }
    case 'palette-leer': return sucheOeffnen(seite)
    case 'palette-treffer': case 'palette-ohne':
      if (!(await sucheOeffnen(seite))) return false
      await seite.keyboard.type(zustand === 'palette-treffer' ? 'Verwaltung' : 'xqzvw', { delay: 10 })
      await seite.waitForTimeout(200)
      return true
  }
  return false
}

async function axe (seite) {
  await seite.addScriptTag({ content: AXE })
  return seite.evaluate(async () => {
    const ziele = ['header.site-header', '[role="dialog"]:not([hidden])'].filter((s) => document.querySelector(s))
    const r = await window.axe.run({ include: ziele.map((s) => [s]) }, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] })
    return r.violations.map((v) => `${v.id} (${v.nodes.length})`)
  })
}

// Kontrast der aktuellen Rubrik (WCAG 1.4.11): Aufnahme des Punkts mit 6 px
// Rand. Umgebung = häufigste Farbe im Rand; Markierung = die Farbe mit
// mindestens 3 % Anteil im Punkt, die am stärksten von der Umgebung absticht
// (Fläche oder Strich; Schriftpixel sind dünner und fallen meist darunter).
async function kontrastAktuell (seite, aktuell, g) {
  if (!aktuell) return null
  const R = 6
  const x = Math.max(0, aktuell.x - R); const y = Math.max(0, aktuell.y - R)
  const clip = { x, y, width: Math.min(g.w - x, aktuell.w + 2 * R), height: Math.min(g.h - y, aktuell.h + 2 * R) }
  const png = await seite.screenshot({ clip, animations: 'disabled' })
  return vergleicher.seite.evaluate(async ({ b64, R }) => {
    const bild = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob())
    const c = new OffscreenCanvas(bild.width, bild.height).getContext('2d')
    c.drawImage(bild, 0, 0)
    const d = c.getImageData(0, 0, bild.width, bild.height).data
    const lum = (p) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(p[0]) + 0.7152 * f(p[1]) + 0.0722 * f(p[2]) }
    const ratio = (p, q) => { const a = lum(p); const b = lum(q); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) }
    const rand = new Map(); const innen = new Map(); let nInnen = 0
    for (let yy = 0; yy < bild.height; yy++) {
      for (let xx = 0; xx < bild.width; xx++) {
        const i = (yy * bild.width + xx) * 4
        const k = `${d[i]},${d[i + 1]},${d[i + 2]}`
        const imRand = xx < R / 2 || yy < R / 2 || xx >= bild.width - R / 2 || yy >= bild.height - R / 2
        const m = imRand ? rand : innen
        m.set(k, (m.get(k) || 0) + 1)
        if (!imRand) nInnen++
      }
    }
    const zahl = (k) => k.split(',').map(Number)
    const umgebung = zahl([...rand.entries()].sort((p, q) => q[1] - p[1])[0][0])
    let best = 1
    for (const [k, n] of innen) if (n / nInnen >= 0.03) best = Math.max(best, ratio(zahl(k), umgebung))
    return Math.round(best * 10) / 10
  }, { b64: png.toString('base64'), R })
}

// ---------- Vergleich ----------
function vergleicheFuehler (z, w) {
  const ab = []
  if (z.fehler || w.fehler) { ab.push(`Fühler: ${z.fehler || ''} ${w.fehler || ''}`.trim()); return ab }
  if (Math.abs(z.kopfhoehe - w.kopfhoehe) > TOLERANZ_PX) ab.push(`Kopfhöhe ${w.kopfhoehe} statt ${z.kopfhoehe}`)
  if (z.ton !== w.ton) ab.push(`Ton ${w.ton} statt ${z.ton}`)
  const lage = (was, bz, bw) => {
    if (!bz && !bw) return
    if (!bz || !bw) { ab.push(`${was}: ${bw ? 'nur auf der Website' : 'fehlt auf der Website'}`); return }
    const d = ['x', 'y', 'w', 'h'].map((k) => [k, Math.round((bw[k] - bz[k]) * 10) / 10]).filter(([, v]) => Math.abs(v) > TOLERANZ_PX)
    if (d.length) ab.push(`${was}: ${d.map(([k, v]) => `${k} ${v > 0 ? '+' : ''}${v}`).join(', ')}`)
  }
  lage('Logo', z.logo, w.logo)
  for (const k of new Set([...Object.keys(z.menue), ...Object.keys(w.menue)])) lage(`Menüpunkt „${k}“`, z.menue[k], w.menue[k])
  for (const k of new Set([...Object.keys(z.symbole), ...Object.keys(w.symbole)])) lage(`Symbol ${k}`, z.symbole[k], w.symbole[k])
  lage('CTA', z.cta, w.cta)
  if (z.cta && w.cta && z.cta.text !== w.cta.text) ab.push(`CTA-Text „${w.cta.text}“ statt „${z.cta.text}“`)
  if ((z.aktuell?.text || null) !== (w.aktuell?.text || null)) ab.push(`aktuelle Rubrik „${w.aktuell?.text ?? '—'}“ statt „${z.aktuell?.text ?? '—'}“`)
  // Markierung der aktuellen Rubrik braucht 3:1 gegen die Leiste (WCAG 1.4.11)
  if (w.kontrastAktuell != null && w.kontrastAktuell < 3) ab.push(`Kontrast aktuelle Rubrik ${w.kontrastAktuell}:1 (< 3:1; Zwilling ${z.kontrastAktuell ?? '—'}:1)`)
  return ab
}

// ---------- Lauf ----------
const zeit = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15)
const aus = path.resolve(a.ausgabe ?? `.pruefen/nav-zwilling-${zeit}${a.selbsttest ? '-selbsttest' : ''}`)
mkdirSync(aus, { recursive: true })

const browser = await chromium().launch()
const vergleicher = await Vergleicher.starte(browser)

async function oeffne (url, g, website) {
  const kontext = await browser.newContext({ viewport: { width: g.w, height: g.h }, reducedMotion: 'reduce', ignoreHTTPSErrors: true })
  if (website && ersatz.css) await kontext.route(/neo_fe\/css\/styles\.css/, (r) => r.fulfill({ body: ersatz.css, contentType: 'text/css' }))
  if (website && ersatz.js) await kontext.route(/neo_fe\/js\/neo-behaviors\.js/, (r) => r.fulfill({ body: ersatz.js, contentType: 'text/javascript' }))
  const seite = await kontext.newPage()
  const antwort = await seite.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  if (!antwort || antwort.status() >= 400) { await kontext.close(); throw new Error(`HTTP ${antwort?.status() ?? 'ohne Antwort'} ${url}`) }
  await seite.addStyleTag({ content: RUHE })
  await seite.evaluate(() => document.fonts.ready)
  // Der Zwilling richtet die Leiste beim Laden aus, teils vor der Webschrift:
  // bei 1336×728 lag sie in 3 von 6 Läden 1,8 px höher (02.12.2026). Nach
  // dem Laden der Schrift einmal neu ausrichten lassen. Die Website bekommt
  // diesen Schubs NICHT — sie muss nach dem Schriftladen selbst stimmen.
  //
  // Außerdem misst der Zwilling die Inhaltskante am ERSTEN .nc-container der
  // Seite; auf der Startseite ist der vollbreit (Logo bei 1920 px auf 16 statt
  // 192 px). Entscheidung Frank 02.12.2026: Kopf auch dort an der
  // Inhaltskante. Ein unsichtbarer Normcontainer ganz oben im body gibt dem
  // Zwilling die richtige Kante; auf den anderen Seiten ändert er nichts.
  if (!website) {
    await seite.evaluate(() => {
      const n = document.createElement('div')
      n.className = 'nc-container'
      n.style.cssText = 'height:0;visibility:hidden;overflow:hidden'
      document.body.prepend(n)
      window.dispatchEvent(new Event('resize'))
    })
  }
  await seite.waitForTimeout(250)
  return { seite, schliesse: () => kontext.close() }
}

async function miss (url, g, zustand, website) {
  const t = await oeffne(url, g, website)
  try {
    const ok = await stelleHer(t.seite, zustand)
    if (!ok) return { erreichbar: false }
    // Bilder in Kopf und Dialog (Teaser im Panel) fertig laden, sonst fehlt
    // das Teaser-Bild in nur einer Aufnahme (Selbsttest 02.12.2026)
    await t.seite.evaluate(async () => {
      const bilder = [...document.querySelectorAll('header.site-header img, [role="dialog"] img')]
      for (const i of bilder) if (i.loading === 'lazy') i.loading = 'eager'
      const fertig = (i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }) }))
      await Promise.race([Promise.all(bilder.map((i) => fertig(i).then(() => i.decode?.().catch(() => {})))), new Promise((r) => setTimeout(r, 10000))])
    })
    await t.seite.waitForTimeout(100)
    const f = await t.seite.evaluate(fuehlen)
    // Je Bereich eine Aufnahme; gleiche Bereiche auf beiden Seiten werden verglichen
    const bilder = {}
    for (const b of f.bereiche || []) {
      const clip = { x: Math.max(0, b.x), y: Math.max(0, b.y), width: Math.max(1, Math.min(g.w - Math.max(0, b.x), b.w)), height: Math.max(1, Math.min(g.h - Math.max(0, b.y), b.h)) }
      bilder[b.name] = await t.seite.screenshot({ clip, animations: 'disabled', timeout: 60000 })
    }
    if (zustand === 'geschlossen') f.kontrastAktuell = await kontrastAktuell(t.seite, f.aktuell, g)
    const befund = await axe(t.seite)
    return { erreichbar: true, f, bilder, axe: befund }
  } finally { await t.schliesse() }
}

const auftraege = []
for (const s of seiten) for (const g of groessen) for (const z of zustaende) auftraege.push({ s, g, z })
const ergebnisse = []
let naechster = 0
let fertig = 0
const start = Date.now()

async function arbeiter () {
  while (naechster < auftraege.length) {
    const { s, g, z } = auftraege[naechster++]
    const zeile = { seite: s.name, pfad: s.pfad, groesse: g.name, zustand: z, abweichungen: [], befund: {} }
    try {
      // Eine Zeitüberschreitung unter Last (DDEV, parallele Läufe) wird einmal wiederholt
      const nochmal = async (...x) => { try { return await miss(...x) } catch (e) { if (!/Timeout/.test(String(e))) throw e; return miss(...x) } }
      const zw = await nochmal(ZWILLING_URL + s.datei, g, z, false)
      const we = await nochmal(a.selbsttest ? ZWILLING_URL + s.datei : WEBSITE + s.pfad, g, z, !a.selbsttest)
      if (!zw.erreichbar && !we.erreichbar) zeile.uebersprungen = 'auf beiden Seiten nicht herstellbar'
      else if (!zw.erreichbar || !we.erreichbar) zeile.abweichungen.push(`Zustand nur ${zw.erreichbar ? 'im Zwilling' : 'auf der Website'} herstellbar`)
      else {
        zeile.abweichungen.push(...vergleicheFuehler(zw.f, we.f))
        zeile.bild = {}
        for (const name of new Set([...Object.keys(zw.bilder), ...Object.keys(we.bilder)])) {
          if (!zw.bilder[name] || !we.bilder[name]) { zeile.abweichungen.push(`Bereich ${name} nur ${zw.bilder[name] ? 'im Zwilling' : 'auf der Website'}`); continue }
          const v = await vergleicher.vergleiche(zw.bilder[name], we.bilder[name], { schwelle: GRAU })
          // Bei ungleicher Größe zählt die nicht gemeinsame Fläche mit (lib/vergleich.mjs); höchstens 100 %
          const anteil = Math.min(1, v.abweichend / Math.max(v.breite * v.hoehe, 1))
          zeile.bild[name] = { anteil: Math.round(anteil * 100000) / 1000, gleicheGroesse: v.gleicheGroesse }
          if (!v.gleicheGroesse || anteil > SCHWELLE_ANTEIL) {
            zeile.abweichungen.push(`Bild ${name} ${zeile.bild[name].anteil} % abweichend${v.gleicheGroesse ? '' : ' (andere Größe)'}`)
            const basis = path.join(aus, 'bilder', `${s.name}-${g.name}-${z}-${name}`)
            mkdirSync(path.dirname(basis), { recursive: true })
            writeFileSync(`${basis}-zwilling.png`, zw.bilder[name])
            writeFileSync(`${basis}-website.png`, we.bilder[name])
          }
        }
        zeile.befund = { zwilling: zw.f, website: we.f, axeZwilling: zw.axe, axeWebsite: we.axe }
      }
    } catch (e) {
      zeile.fehler = String(e.message || e).split('\n')[0]
    }
    ergebnisse.push(zeile)
    fertig++
    process.stdout.write(`\r${fertig}/${auftraege.length}  ${Math.round((Date.now() - start) / 1000)} s   `)
  }
}

await Promise.all(Array.from({ length: Math.max(1, Number(a.parallel) || 1) }, arbeiter))
process.stdout.write('\n')
await vergleicher.schliesse()
await browser.close()

// ---------- Bericht ----------
const ordnung = (x) => [seiten.findIndex((s) => s.name === x.seite), groessen.findIndex((g) => g.name === x.groesse), zustaende.indexOf(x.zustand)]
ergebnisse.sort((p, q) => { const a1 = ordnung(p); const b1 = ordnung(q); return a1[0] - b1[0] || a1[1] - b1[1] || a1[2] - b1[2] })
const fehler = ergebnisse.filter((e) => e.fehler)
const abweichend = ergebnisse.filter((e) => !e.fehler && e.abweichungen.length)
const bildanteile = ergebnisse.flatMap((e) => Object.values(e.bild || {}).map((b) => b.anteil))
const zusammenfassung = {
  lauf: a.selbsttest ? 'Selbsttest Zwilling gegen Zwilling' : `Zwilling gegen Website ${WEBSITE}`,
  zeit: new Date().toISOString(),
  dauerSekunden: Math.round((Date.now() - start) / 1000),
  ersatz: { css: a.css ?? null, js: a.js ?? null },
  zustaende: ergebnisse.length,
  mitAbweichung: abweichend.length,
  uebersprungen: ergebnisse.filter((e) => e.uebersprungen).length,
  fehler: fehler.length,
  bildAnteilMaxProzent: bildanteile.length ? Math.max(...bildanteile) : null,
  schwelleProzent: SCHWELLE_ANTEIL * 100,
  toleranzPx: TOLERANZ_PX,
}
writeFileSync(path.join(aus, 'bericht.json'), JSON.stringify({ zusammenfassung, ergebnisse }, null, 2))

const md = [`# Navigation Zwilling ↔ Website — ${zusammenfassung.lauf}`, '',
  `${zusammenfassung.zustaende} Zustände · mit Abweichung ${zusammenfassung.mitAbweichung} · übersprungen ${zusammenfassung.uebersprungen} · Fehler ${zusammenfassung.fehler} · größte Bildabweichung ${zusammenfassung.bildAnteilMaxProzent} % (Schwelle ${zusammenfassung.schwelleProzent} %)`, '',
  '| Seite | Größe | Zustand | Ergebnis |', '|---|---|---|---|',
  ...ergebnisse.map((e) => `| ${e.seite} | ${e.groesse} | ${e.zustand} | ${e.fehler ? `Fehler: ${e.fehler}` : e.uebersprungen ? e.uebersprungen : e.abweichungen.length ? e.abweichungen.join('; ') : 'gleich'} |`)]
writeFileSync(path.join(aus, 'bericht.md'), md.join('\n') + '\n')

console.log(`${zusammenfassung.lauf}: ${zusammenfassung.zustaende} Zustände, mit Abweichung ${zusammenfassung.mitAbweichung}, übersprungen ${zusammenfassung.uebersprungen}, Fehler ${zusammenfassung.fehler}`)
console.log(`Größte Bildabweichung ${zusammenfassung.bildAnteilMaxProzent} % (Schwelle ${zusammenfassung.schwelleProzent} %)`)
console.log(`Bericht: ${path.relative(process.cwd(), aus)}/bericht.md`)
process.exit(fehler.length ? 2 : abweichend.length ? 1 : 0)

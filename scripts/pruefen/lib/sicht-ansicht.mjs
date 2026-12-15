// Eine Ansicht (Seite × Breite) laden und messen (pruefen:sicht, 14.12.2026).
// Nur lesend: Eine andere styles.css oder ein eingebauter Testfehler wirken
// allein im Prüfbrowser. Was nicht vollständig geladen war, wird nicht
// gemessen, sondern wirft: Ein Messwert ohne CSS oder Schrift wäre geraten.
import { messen } from './sicht-messen.mjs'
import { pfadVon } from './sicht-seiten.mjs'

const DATEIEN = ['stylesheet', 'script', 'font']

/** Browserkontext der Website; css = Ersatz für die ausgelieferte styles.css oder null. */
export async function oeffneSicht (browser, einst, { css = null, basis = einst.ddevUrl } = {}) {
  const kontext = await browser.newContext({ baseURL: basis, ignoreHTTPSErrors: true, reducedMotion: 'reduce' })
  let ersetzt = 0
  if (css !== null) {
    await kontext.route(new RegExp(einst.cssRoute), (r) => { ersetzt++; return r.fulfill({ body: css, contentType: 'text/css' }) })
  }
  return { seite: await kontext.newPage(), ersetzt: () => ersetzt, schliesse: () => kontext.close() }
}

async function lade (seite, pfad, pause) {
  // DDEV antwortet unter Last gelegentlich nicht: zwei weitere Versuche, dann Fehler
  for (let versuch = 1; ; versuch++) {
    try {
      const antwort = await seite.goto(pfad, { waitUntil: 'load', timeout: 45000 })
      if (!antwort || antwort.status() >= 400) throw new Error(`HTTP ${antwort?.status() ?? 'ohne Antwort'}`)
      if (pfadVon(seite.url()) !== pfad.split('?')[0]) throw new Error(`leitet weiter auf ${seite.url()}`)
      return
    } catch (f) {
      if (versuch === 3 || /HTTP 4|leitet weiter/.test(f.message)) throw f
      await seite.waitForTimeout(pause)
    }
  }
}

/**
 * Misst eine Ansicht → { befunde, kontrast }. stoere: Funktion, die im Browser
 * einen Testfehler einbaut. grenze: Wartezeit auf Bilder in ms.
 */
export async function messeAnsicht (seite, pfad, breite, { stoere, grenze = 15000, pause = 2000 } = {}) {
  await seite.setViewportSize({ width: breite, height: 1000 })
  const skriptfehler = []
  const fehlend = new Set()
  const gescheitert = new Map()
  const name = (u) => new URL(u).pathname.split('/').pop()
  const merke = (f) => skriptfehler.push(f.message)
  const antwort = (r) => {
    const art = r.request().resourceType()
    // Vorschaubilder entstehen beim ersten Aufruf; bis dahin antwortet Drupal mit
    // 503 (15.12.2026). Dauerhaft fehlende Bilder meldet die Regel „Bild fehlt“.
    if (art === 'image' && r.status() !== 404 && r.status() !== 410) {
      if (r.status() >= 400) gescheitert.set(r.url(), r.status())
      else gescheitert.delete(r.url())
    }
    if (!DATEIEN.includes(art)) return
    if (r.status() === 404 || r.status() === 410) fehlend.add(name(r.url()))
    else if (r.status() >= 400) gescheitert.set(r.url(), r.status())
    else gescheitert.delete(r.url())
  }
  // ERR_ABORTED: Der Browser bricht beim Seitenwechsel selbst ab, kein Ladefehler
  const abbruch = (q) => { if (DATEIEN.includes(q.resourceType()) && !/ERR_ABORTED/.test(q.failure()?.errorText ?? '')) gescheitert.set(q.url(), q.failure()?.errorText) }
  seite.on('pageerror', merke); seite.on('response', antwort); seite.on('requestfailed', abbruch)
  try {
    await lade(seite, pfad, pause)
    const haengt = await seite.evaluate(async (ms) => {
      // Nachgeladene Bilder sofort holen, sonst fehlen Höhen und die Prüfung rät
      for (const i of document.images) if (i.loading === 'lazy') i.loading = 'eager'
      const fertig = (i) => (i.complete ? null : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }) }))
      await Promise.race([Promise.all([...document.images].map(fertig)), new Promise((r) => setTimeout(r, ms))])
      await document.fonts.ready
      return [...document.images].filter((i) => !i.complete && i.checkVisibility()).map((i) => (i.currentSrc || i.src).split('/').pop())
    }, grenze)
    if (haengt.length) throw new Error(`Bild nach ${grenze / 1000} s nicht geladen: ${haengt[0]}`)
    if (stoere) await seite.evaluate(stoere)
    await seite.waitForTimeout(250)
    const { befunde, kontrast } = await seite.evaluate(messen)
    if (gescheitert.size) { const [[u, grund]] = gescheitert; throw new Error(`Datei nicht geladen: ${name(u)} (${grund})`) }
    for (const t of skriptfehler) befunde.push({ regel: 'Skriptfehler', stelle: '', text: t.slice(0, 200), wert: '' })
    for (const t of fehlend) befunde.push({ regel: 'Datei fehlt', stelle: '', text: t, wert: 404 })
    return { befunde: befunde.map((b) => ({ seite: pfad, breite, ...b })), kontrast }
  } finally { seite.off('pageerror', merke); seite.off('response', antwort); seite.off('requestfailed', abbruch) }
}

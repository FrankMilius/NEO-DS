// @ts-check
// ==========================================================================
// Such-Palette der Hauptnavigation, Variante „auswahl“ (I28 Phase 4)
// ==========================================================================
// Nach dem digitalen Zwilling R7 (nz.js, „Suche“), Entscheidungen G7–G9:
// Dialog über allem bei Kopfhöhe + 24 px, Abdunkeln ohne Unschärfe,
// Esc-Knopf, Seite gesperrt. Leer zeigt sie die Vorschläge aus der
// Block-Einstellung (Beliebt, Themen, Hilfe); Tippen sucht in den Links der
// Panels (Groß/klein und Akzente egal), markiert den Treffer und nennt den
// Ort „Menüpunkt › Gruppe“; ohne Treffer ein Hinweis mit Ausweg-Links.
//
// Markup: neo_fe neo-nav--auswahl.html.twig, wie im Zwilling eine
// Überlagerung (#suchPalette, Klick darauf schließt) mit der Box
// role="dialog" aria-modal="true". Kein natives <dialog> (darauf baut
// _dialog.js): Fokus-Falle und Ereignis wie dort über kern.js.
//
// Öffnen: Lupe [data-such-palette-oeffnen], ⌘K / Strg+K und / (nicht aus
// Eingabefeldern). Schließen: Esc, Esc-Knopf, Klick auf die Abdunklung —
// der Fokus geht an die Lupe zurück. Pfeiltasten wandern umlaufend durch
// die sichtbaren Treffer, Enter öffnet den gewählten; ohne Wahl schickt das
// Formular den Begriff an /?search= (wie ohne Skript).
// Ereignis am Kopf: navigation-tab-mega-search { open } (Recipe).
// Gebunden aus navigation-tab-mega.js (bindeAuswahl), kein eigenes Behavior:
// die Palette gehört zum Markup der Hauptnavigation.
// Beim Öffnen hängt sie an body (eigene Ebene über dem Kopf wie im Zwilling).
// ==========================================================================
import { sende, fokusFalle } from './kern.js'

const HOECHSTENS = 8
/** @type {Record<string, string>} */
const HAUPTMENUE = { de: 'Hauptmenü', en: 'Main menu' }
const ENTER = '<svg class="nav-auswahl__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 10l-4 4 4 4"/><path d="M19 5v5a4 4 0 0 1-4 4H5"/></svg>'

/** Vergleichsform: klein, ohne Akzente (Ö → o). */
export const normiere = (/** @type {string} */ s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const text = (/** @type {Element|null} */ el) => (el?.textContent || '').replace(/\s+/g, ' ').trim()

/**
 * @param {{ palette: HTMLElement, lupe: HTMLElement, kopf: HTMLElement, dok: Document, signal: AbortSignal }} o
 */
export function bindeSuchPalette ({ palette, lupe, kopf, dok, signal }) {
  const box = /** @type {HTMLElement|null} */ (palette.querySelector('[role="dialog"]'))
  const feld = /** @type {HTMLInputElement|null} */ (palette.querySelector('input[type="search"]'))
  if (!box || !feld) return
  const $ = (/** @type {string} */ s) => /** @type {HTMLElement|null} */ (palette.querySelector(s))
  const vorschlaege = $('.nav-auswahl-palette__vorschlaege')
  const ergebnisse = $('.nav-auswahl-palette__ergebnisse')
  const leer = $('.nav-auswahl-palette__leer')
  const liste = $('[data-such-palette-treffer]')
  const zahl = $('[data-such-palette-zahl]')
  const begriff = $('[data-such-palette-begriff]')
  const loeschen = $('.nav-auswahl-palette__loeschen')
  const offen = () => !palette.hidden

  // Index bei jeder Suche aus dem aktuellen Markup (die Sprache wechselt live)
  const index = () => {
    const sprache = (kopf.getAttribute('lang') || dok.documentElement.lang || 'de').slice(0, 2)
    /** @type {{ label: string, ort: string, href: string }[]} */
    const eintraege = []
    const gesehen = new Set()
    /** @param {string} label @param {string} ort @param {string} href */
    const dazu = (label, ort, href) => {
      if (!label || !href || href === '#' || gesehen.has(href)) return
      gesehen.add(href)
      eintraege.push({ label, ort, href })
    }
    for (const punkt of kopf.querySelectorAll('.nav-auswahl__punkt')) {
      const name = text(punkt.querySelector('.nav-auswahl__label') || punkt)
      if (punkt.tagName === 'A') { dazu(name, HAUPTMENUE[sprache] || HAUPTMENUE.de, punkt.getAttribute('href') || ''); continue }
      const panel = dok.getElementById(punkt.getAttribute('aria-controls') || '')
      if (!panel) continue
      for (const a of panel.querySelectorAll('a.nav-auswahl__eintrag')) {
        const gruppe = a.closest('.nav-auswahl__gruppe')
        const eb = gruppe ? text(gruppe.querySelector('.nav-auswahl__eyebrow')) : ''
        dazu(text(a), eb && eb !== name ? `${name} › ${eb}` : name, a.getAttribute('href') || '')
      }
    }
    // Vorschläge der Palette (Beliebt, Hilfe) tragen ihren Ort selbst
    for (const a of palette.querySelectorAll('.nav-auswahl-palette__vorschlaege a.nav-auswahl-palette__treffer')) {
      dazu(text(a.querySelector('.nav-auswahl-palette__treffer-label')), text(a.querySelector('.nav-auswahl-palette__ort')), a.getAttribute('href') || '')
    }
    return eintraege
  }

  const trefferHtml = (/** @type {{ label: string, ort: string, href: string }} */ t, /** @type {string} */ q) => {
    const a = dok.createElement('a')
    a.className = 'nav-auswahl-palette__treffer'
    a.href = t.href
    const lab = dok.createElement('span')
    lab.className = 'nav-auswahl-palette__treffer-label'
    const i = normiere(t.label).indexOf(normiere(q))
    if (q && i >= 0) {
      const mark = dok.createElement('mark')
      mark.textContent = t.label.slice(i, i + q.length)
      lab.append(t.label.slice(0, i), mark, t.label.slice(i + q.length))
    } else lab.textContent = t.label
    const meta = dok.createElement('span')
    meta.className = 'nav-auswahl-palette__treffer-meta'
    if (t.ort) {
      const ort = dok.createElement('small')
      ort.className = 'nav-auswahl-palette__ort'
      ort.textContent = t.ort
      meta.append(ort)
    }
    const ent = dok.createElement('span')
    ent.className = 'nav-auswahl-palette__enter'
    ent.innerHTML = ENTER
    meta.append(ent)
    a.append(lab, meta)
    const li = dok.createElement('li')
    li.append(a)
    return li
  }

  const sichtbareTreffer = () => /** @type {HTMLElement[]} */ ([...palette.querySelectorAll('.nav-auswahl-palette__treffer')].filter((a) => !a.closest('[hidden]')))
  const waehle = (/** @type {number} */ i) => {
    const t = sichtbareTreffer()
    t.forEach((a, n) => a.classList.toggle('is-aktiv', n === i))
    t[i]?.scrollIntoView?.({ block: 'nearest' })
  }

  const suche = () => {
    const q = feld.value.trim()
    if (loeschen) loeschen.hidden = !feld.value
    waehle(-1)
    if (vorschlaege) vorschlaege.hidden = !!q
    if (!q) { if (ergebnisse) ergebnisse.hidden = true; if (leer) leer.hidden = true; return }
    const n = normiere(q)
    const treffer = index().filter((t) => normiere(t.label).includes(n) || normiere(t.ort).includes(n)).slice(0, HOECHSTENS)
    if (liste) liste.replaceChildren(...treffer.map((t) => trefferHtml(t, q)))
    if (zahl) zahl.textContent = String(treffer.length)
    if (begriff) begriff.textContent = q
    if (ergebnisse) ergebnisse.hidden = !treffer.length
    if (leer) leer.hidden = !!treffer.length
  }

  // Beim ersten Öffnen an body umhängen (wie im Zwilling): Drupal setzt den
  // Block in eine Region mit position: sticky und z-index — eine eigene
  // Ebene, aus der die Palette den Kopf nie überdecken könnte. Beim Abbinden
  // zurück an den alten Platz.
  const heimat = palette.parentNode
  const nachbar = palette.nextSibling
  signal.addEventListener('abort', () => {
    if (heimat && heimat.isConnected && palette.parentNode === dok.body) heimat.insertBefore(palette, nachbar && nachbar.parentNode === heimat ? nachbar : null)
  })
  const oeffne = () => {
    if (offen()) return
    if (dok.body && palette.parentNode !== dok.body) dok.body.append(palette)
    palette.dataset.navTon = kopf.dataset.navTon || 'hell'
    feld.value = ''
    suche()
    palette.hidden = false
    lupe.setAttribute('aria-expanded', 'true')
    dok.documentElement.classList.add('nav-auswahl-gesperrt')
    feld.focus({ preventScroll: true })
    sende(kopf, 'navigation-tab-mega-search', { open: true })
  }
  const schliesse = () => {
    if (!offen()) return
    palette.hidden = true
    lupe.setAttribute('aria-expanded', 'false')
    dok.documentElement.classList.remove('nav-auswahl-gesperrt')
    if (lupe.isConnected) lupe.focus({ preventScroll: true })
    sende(kopf, 'navigation-tab-mega-search', { open: false })
  }

  lupe.addEventListener('click', (e) => { e.preventDefault(); offen() ? schliesse() : oeffne() }, { signal })

  dok.addEventListener('keydown', (e) => {
    // Abgehängte Palette (Markup ersetzt, ohne Abbinden) reagiert nicht mehr
    if (offen() || e.defaultPrevented || !palette.isConnected) return
    const kurz = (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)
    if (!kurz && (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey)) return
    const ziel = /** @type {HTMLElement} */ (e.target)
    // Nicht aus Eingabefeldern und nicht aus der Drupal-Werkzeugleiste
    if (ziel.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"], #toolbar-administration')) return
    e.preventDefault()
    oeffne()
  }, { signal })

  palette.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); schliesse(); return }
    if (e.target === feld && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault()
      const t = sichtbareTreffer()
      if (!t.length) return
      const jetzt = t.findIndex((a) => a.classList.contains('is-aktiv'))
      const schritt = e.key === 'ArrowDown' ? 1 : -1
      waehle(jetzt < 0 ? (schritt > 0 ? 0 : t.length - 1) : (jetzt + schritt + t.length) % t.length)
      return
    }
    if (e.target === feld && e.key === 'Enter') {
      const gewaehlt = sichtbareTreffer().find((a) => a.classList.contains('is-aktiv'))
      if (gewaehlt) { e.preventDefault(); gewaehlt.click() }
      return
    }
    fokusFalle(e, box)
  }, { signal })

  feld.addEventListener('input', suche, { signal })

  palette.addEventListener('click', (e) => {
    const ziel = /** @type {HTMLElement} */ (e.target)
    if (ziel === palette || ziel.closest('[data-such-palette-schliessen]')) { schliesse(); return }
    if (loeschen && ziel.closest('.nav-auswahl-palette__loeschen')) {
      feld.value = ''
      suche()
      feld.focus()
      return
    }
    const thema = ziel.closest('[data-such-palette-thema]')
    if (thema) {
      feld.value = text(thema)
      suche()
      feld.focus()
    }
  }, { signal })
}

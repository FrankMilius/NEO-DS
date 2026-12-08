// @ts-check
// ==========================================================================
// Lightbox — Bild gross ansehen (I29 Phase 2, 02.12.2026)
// ==========================================================================
// Soll: data/lightbox-recipe.json (`keyboard`, `events`). Wurzel ist das
// native <dialog class="nc-lightbox" id="…">; Oeffnen, Schliessen,
// Fokus-Falle und Fokus zurueck kommen aus _dialog.js.
//
// Ausloeser: jedes Element mit aria-controls="<id des Dialogs>" und
// data-lightbox-src — in Dokument-Reihenfolge die Bilder der Ansicht.
//   data-lightbox-src, -srcset   Bild; geladen wird beim Oeffnen die
//                                groesste Stufe der srcset, die Nachbarn
//                                werden vorgeladen (G4)
//   data-lightbox-breite, -hoehe Originalmasse in px (sonst nach dem Laden)
//   data-lightbox-titel, -text   Bildunterschrift; -alt (sonst der Titel)
//   data-lightbox-video          Video statt Bild: controls, mit Ton (G7)
// Am Dialog: data-lightbox-anker (Vorgabe „story“) — Direktlink
//   #<anker>-<n> beim Oeffnen und Blaettern, beim Schliessen entfernt;
//   beim Laden mit passendem Anker oeffnet die Ansicht (G5). Leer
//   (data-lightbox-anker="") = kein Direktlink, z. B. in der Konfig-App,
//   deren Navigation selbst am Anker haengt.
//
// Zoom (Rechnung in _zoom.js): eingepasst mit Rand, bis 4-fach davon
// (mindestens 1,6-fach des Originals). Knoepfe und Tasten × 1,5 zur Mitte,
// Mausklick und Doppeltipp 2,5-fach am Zeiger, noch einmal passt ein
// (Systemzeiger zoom-in/zoom-out, beim Ziehen grabbing), Mausrad exp(−deltaY × 0,0018),
// zwei Finger, Ziehen bei Zoom. Eingepasst: Wischen ab 60 px blaettert,
// nach unten ziehen ab 100 px schliesst (reason swipe).
// Knopf-Zoom gleitet (.is-animated), bei reduzierter Bewegung nie (G3).
//
// Morph (Phase 3): ist die Karte des Bildes sichtbar (Bild im Ausloeser,
// sonst das neben ihm: Lupe der Story Gallery, Phase 6), fliegt das Bild von
// ihr in die Mitte und beim Schliessen zurueck (0,52 s, Kartenbild solange
// versteckt); sonst blendet es ein (.is-pop). Reduzierte Bewegung: beides nicht.
// Minikarte ab 1,05-fach: Rahmen = Ausschnitt, Klick zentriert dorthin.
// Detailpunkte aus data-lightbox-punkte (JSON [{ x, y, text }], x/y 0–100,
// hoechstens drei): Knopf „Detail 1: …“, Klick zoomt 2,6-fach darauf,
// Hinweis mit „Naechster Punkt“; Bild ohne Punkte sperrt den Leistenknopf.
//
// Theater (Phase 4): ein Ausloeser mit data-lightbox-ansicht="theater"
// (ohne -src) oeffnet die ganze Strecke beim ersten Bild, der Knopf
// „theater“ wechselt aus der Lightbox dorthin und schaltet im Theater das
// Browser-Vollbild am Dialog (ohne API ausgeblendet). Text daneben
// (.nc-lightbox__aside), Filmstreifen aus den Ausloesern mit aria-current.
// Autoplay nur auf Knopfdruck oder Leertaste: alle 6 s weiter, Balken ueber
// --_lightbox-progress (bei reduzierter Bewegung steht er); jeder Zeiger-
// druck, jede andere Taste und das Schliessen halten an.
//
// Story Gallery (Phase 5): Ausloeser in [aria-hidden="true"] (Kopien im
// Endlos-Modus) zaehlen nicht, oeffnen aber das Original mit derselben
// Quelle. Ein Klick auf das Bild (oder Video ohne Bedienleiste) in
// [data-lightbox-flaeche] oeffnet ueber den Ausloeser darin.
//
// Ereignisse: lightbox-open { index, view }, lightbox-close { reason },
// lightbox-change { index }, lightbox-zoom { stufe }, lightbox-punkt
// { index }, lightbox-play { laeuft }.
// ==========================================================================
import { sende } from './kern.js'
import { dialogBehavior } from './_dialog.js'
import { einpassen, begrenzen, zoomAm, grenzen, rand } from './_zoom.js'

const SCHRITT = 1.5
const DOPPEL = 2.5
const RAD = 0.0018
const WISCHEN = 60
const ZIEHEN_ZU = 100
const DOPPELTIPP_MS = 300
const TIPP_PX = 10
const MORPH_MS = 520
const PUNKT_ZOOM = 2.6
const TAKT = 100
const AUTOPLAY_MS = 6000

// Tabler Icons player-play und player-pause, Strichstaerke 1.5
const SYMBOL = {
  play: ['M7 4v16l13 -8l-13 -8'],
  pause: ['M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12', 'M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12']
}

const ZAEHLER = {
  de: (/** @type {number} */ i, /** @type {number} */ n) => `Bild ${i} von ${n}`,
  en: (/** @type {number} */ i, /** @type {number} */ n) => `Image ${i} of ${n}`
}

/**
 * Groesste Stufe einer srcset („url 800w, url 2400w“), sonst src.
 * @param {string|undefined} srcset @param {string} src
 */
export function groessteStufe (srcset, src) {
  let beste = src
  let breite = -1
  for (const teil of (srcset || '').split(',')) {
    const [url, angabe] = teil.trim().split(/\s+/)
    if (!url) continue
    const w = parseFloat(angabe || '0')
    if (w > breite) { breite = w; beste = url }
  }
  return beste
}

export const lightbox = {
  id: 'lightbox',
  selektor: 'dialog.nc-lightbox',
  // Website-Bauteil: in Drupal nur ueber drupalSettings.neoBehaviors.nur
  nurAusdruecklich: true,

  /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
  binde (wurzel, signal) {
    const d = /** @type {HTMLDialogElement} */ (wurzel)
    if (typeof d.showModal !== 'function') return
    const dok = d.ownerDocument
    const ansicht = /** @type {Window & typeof globalThis} */ (dok.defaultView || window)
    const buehne = /** @type {HTMLElement|null} */ (d.querySelector('.nc-lightbox__stage'))
    const ebene = /** @type {HTMLElement|null} */ (d.querySelector('.nc-lightbox__layer'))
    const bild = /** @type {HTMLImageElement|null} */ (d.querySelector('.nc-lightbox__image'))
    if (!buehne || !ebene || !bild) return
    /** @param {string} a */
    const knopf = (a) => /** @type {HTMLButtonElement|null} */ (d.querySelector(`[data-lightbox-action="${a}"]`))
    const zaehler = d.querySelector('.nc-lightbox__count')
    const stufeAnzeige = d.querySelector('.nc-lightbox__zoom-level')
    const anker = d.hasAttribute('data-lightbox-anker') ? (d.dataset.lightboxAnker || '') : 'story'
    const sprache = (d.closest('[lang]')?.getAttribute('lang') || dok.documentElement.lang || 'de').slice(0, 2) === 'en' ? 'en' : 'de'

    /** @type {HTMLElement[]} */
    let liste = []
    let index = 0
    let masse = { breite: 1600, hoehe: 1000 }
    let z = { k: 1, x: 0, y: 0 }
    let fit = 1
    /** @type {HTMLVideoElement|null} */
    let film = null
    /** @type {{ oeffne: (a: HTMLElement|null) => void, schliesse: (w: string) => void }|null} */
    let steuer = null
    /** @type {{ x: number, y: number, text: string }[]} */
    let punkte = []
    let aktiv = -1
    let morphUhr = 0
    const minikarte = /** @type {HTMLElement|null} */ (d.querySelector('.nc-lightbox__minimap'))
    const hinweis = /** @type {HTMLElement|null} */ (d.querySelector('.nc-lightbox__hint'))
    const streifen = d.querySelector('.nc-lightbox__filmstrip')
    const nummer = d.querySelector('.nc-lightbox__number')
    let uhr = 0
    let seit = 0

    const ausloeser = () => /** @type {HTMLElement[]} */ ([...dok.querySelectorAll('[data-lightbox-src][aria-controls]')])
      .filter((e) => d.id && e.getAttribute('aria-controls') === d.id && !d.contains(e) && !e.closest('[aria-hidden="true"]'))
    const reduziert = () => ansicht.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true
    const flaeche = () => {
      const r = buehne.getBoundingClientRect()
      return { breite: r.width, hoehe: r.height, links: r.left, oben: r.top }
    }
    const stufe = () => z.k / fit

    // --- Zoom -------------------------------------------------------------
    /** @param {{ k: number, x: number, y: number }} neu @param {{ gleiten?: boolean, still?: boolean }} [o] */
    const setze = (neu, { gleiten = false, still = false } = {}) => {
      const vorher = stufe()
      z = begrenzen(neu, masse, flaeche())
      ebene.classList.toggle('is-animated', gleiten && !reduziert())
      ebene.style.transform = `translate(${z.x}px, ${z.y}px) scale(${z.k})`
      ebene.style.setProperty('--_lightbox-inv', (1 / z.k).toFixed(3))
      const s = stufe()
      if (stufeAnzeige) stufeAnzeige.textContent = `${Math.round(s * 100)} %`
      buehne.classList.toggle('is-zoomed', s > 1.001)
      const minus = knopf('zoom-out')
      const plus = knopf('zoom-in')
      const ganzKlein = s <= 1.001
      const ganzGross = z.k >= grenzen(fit).max - 1e-6
      if (minus && ganzKlein && dok.activeElement === minus) plus?.focus()
      if (plus && ganzGross && dok.activeElement === plus) minus?.focus()
      if (minus) minus.disabled = ganzKlein
      if (plus) plus.disabled = ganzGross
      // Minikarte: sichtbarer Ausschnitt in Prozent des Bildes
      const rahmen = /** @type {HTMLElement|null} */ (minikarte?.querySelector('.nc-lightbox__minimap-frame'))
      minikarte?.classList.toggle('is-visible', s >= 1.05)
      if (minikarte) minikarte.hidden = s < 1.05
      if (rahmen) {
        const f = flaeche()
        const bw = masse.breite * z.k
        const bh = masse.hoehe * z.k
        /** @param {number} v */
        const pz = (v) => `${Math.round(Math.min(100, Math.max(0, v)) * 100) / 100}%`
        rahmen.style.left = pz(-z.x / bw * 100)
        rahmen.style.top = pz(-z.y / bh * 100)
        rahmen.style.width = pz(f.breite / bw * 100)
        rahmen.style.height = pz(f.hoehe / bh * 100)
      }
      if (!still && Math.abs(s - vorher) > 1e-6) sende(d, 'lightbox-zoom', { stufe: s })
    }
    /** @param {{ gleiten?: boolean, still?: boolean }} [o] */
    const einpasse = (o) => {
      verstecke()
      const f = flaeche()
      fit = einpassen(masse, f, rand(f.breite))
      setze({ k: fit, x: 0, y: 0 }, o)
    }
    /** @param {number} k */
    const klemme = (k) => { const g = grenzen(fit); return Math.min(g.max, Math.max(g.min, k)) }
    /** @param {number} k @param {number} [px] @param {number} [py] @param {boolean} [gleiten] */
    const zoomeAuf = (k, px, py, gleiten = false) => {
      const f = flaeche()
      setze(zoomAm(z, klemme(k), px ?? f.breite / 2, py ?? f.hoehe / 2), { gleiten })
    }
    /** @param {number} px @param {number} py */
    const doppel = (px, py) => {
      if (stufe() > 1.001) einpasse({ gleiten: true })
      else zoomeAuf(DOPPEL * fit, px, py, true)
    }

    // --- Bild zeigen ------------------------------------------------------
    const filmPause = () => { if (film && !film.hidden) film.pause() }
    const setzeAnker = () => {
      if (!d.open || !anker) return
      ansicht.history.replaceState(ansicht.history.state, '', `#${anker}-${index + 1}`)
    }
    const loescheAnker = () => {
      if (!anker || !new RegExp(`^#${anker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-\\d+$`).test(ansicht.location.hash)) return
      ansicht.history.replaceState(ansicht.history.state, '', ansicht.location.pathname + ansicht.location.search)
    }

    /** @param {number} i */
    const zeige = (i) => {
      const n = liste.length
      if (!n) return
      filmPause()
      index = ((i % n) + n) % n
      const el = liste[index]
      const daten = el.dataset
      masse = { breite: Number(daten.lightboxBreite) || 1600, hoehe: Number(daten.lightboxHoehe) || 1000 }
      const ohneMasse = !Number(daten.lightboxBreite) || !Number(daten.lightboxHoehe)
      ebene.style.cssText = `inset-inline-start: 0; inset-block-start: 0; inline-size: ${masse.breite}px; block-size: ${masse.hoehe}px;`

      if (daten.lightboxVideo) {
        if (!film) {
          film = dok.createElement('video')
          film.className = 'nc-lightbox__video'
          film.controls = true
          film.playsInline = true
          film.preload = 'metadata'
          bild.after(film)
        }
        film.muted = false
        film.setAttribute('src', daten.lightboxVideo)
        film.hidden = false
        bild.hidden = true
      } else {
        if (film) film.hidden = true
        bild.hidden = false
        bild.removeAttribute('srcset')
        bild.setAttribute('src', groessteStufe(daten.lightboxSrcset, daten.lightboxSrc || ''))
        bild.setAttribute('width', String(masse.breite))
        bild.setAttribute('height', String(masse.hoehe))
        bild.setAttribute('alt', daten.lightboxAlt || daten.lightboxTitel || '')
        if (ohneMasse) {
          bild.addEventListener('load', () => {
            if (!bild.naturalWidth || liste[index] !== el) return
            masse = { breite: bild.naturalWidth, hoehe: bild.naturalHeight }
            ebene.style.inlineSize = `${masse.breite}px`
            ebene.style.blockSize = `${masse.hoehe}px`
            einpasse({ still: true })
          }, { once: true, signal })
        }
      }

      minikarte?.querySelector('img')?.setAttribute('src', bild.getAttribute('src') || '')
      try { punkte = JSON.parse(daten.lightboxPunkte || '[]') } catch { punkte = [] }
      punkte = (Array.isArray(punkte) ? punkte : []).filter((p) => p && typeof p.text === 'string' && p.text.trim() &&
        [p.x, p.y].every((v) => typeof v === 'number' && v >= 0 && v <= 100)).slice(0, 3)
      ebene.querySelectorAll('.nc-lightbox__punkt').forEach((p) => p.remove())
      punkte.forEach((p, i) => {
        const k = dok.createElement('button')
        k.type = 'button'
        k.className = 'nc-lightbox__punkt'
        k.style.left = `${p.x}%`
        k.style.top = `${p.y}%`
        k.dataset.punkt = String(i)
        k.setAttribute('aria-label', `Detail ${i + 1}: ${p.text}`)
        ebene.append(k)
      })
      const pk = knopf('punkte')
      if (pk) pk.disabled = !punkte.length
      verstecke()

      if (zaehler) zaehler.textContent = ZAEHLER[sprache](index + 1, n)
      if (nummer) nummer.textContent = `${index + 1} / ${n}`
      d.querySelectorAll('.nc-lightbox__heading').forEach((t) => { t.textContent = daten.lightboxTitel || '' })
      d.querySelectorAll('.nc-lightbox__text').forEach((t) => { t.textContent = daten.lightboxText || '' })
      markiere()

      // Nachbarn vorladen (G4)
      for (const j of new Set([index - 1, index + 1].map((k) => ((k % n) + n) % n))) {
        const nb = liste[j].dataset
        if (j !== index && !nb.lightboxVideo && typeof ansicht.Image === 'function') {
          new ansicht.Image().src = groessteStufe(nb.lightboxSrcset, nb.lightboxSrc || '')
        }
      }
    }

    function markiere () {
      streifen?.querySelectorAll('.nc-lightbox__thumb').forEach((t, i) => t.setAttribute('aria-current', String(i === index)))
    }

    function verstecke () {
      aktiv = -1
      hinweis?.classList.remove('is-visible')
      if (hinweis) hinweis.hidden = true
      ebene.querySelectorAll('.nc-lightbox__punkt.is-active').forEach((p) => p.classList.remove('is-active'))
    }
    /** @param {number} i */
    const zeigePunkt = (i) => {
      const p = punkte[i]
      if (!p) return
      const f = flaeche()
      const k = klemme(PUNKT_ZOOM * fit)
      setze({ k, x: f.breite / 2 - p.x / 100 * masse.breite * k, y: f.hoehe / 2 - p.y / 100 * masse.hoehe * k }, { gleiten: true })
      verstecke()
      aktiv = i
      ebene.querySelectorAll('.nc-lightbox__punkt')[i]?.classList.add('is-active')
      const t = hinweis?.querySelector('.nc-lightbox__hint-text')
      if (t) t.textContent = `${i + 1}/${punkte.length} · ${p.text}`
      hinweis?.classList.add('is-visible')
      if (hinweis) hinweis.hidden = false
      sende(d, 'lightbox-punkt', { index: i })
    }

    // --- Morph (V2) ---------------------------------------------------------
    // Kartenbild: das Bild im Ausloeser, sonst das neben ihm (Lupe der Story
    // Gallery steht im Medium neben dem Bild, I29 Phase 6)
    const kartenbild = (/** @type {HTMLElement|undefined} */ el) => /** @type {HTMLElement|null} */ (el?.querySelector('img') ?? el?.parentElement?.querySelector('img') ?? null)
    // Rahmen der Karte des gezeigten Bildes, wenn sie im Fenster sichtbar ist
    const kartenRahmen = () => {
      const el = liste[index]
      if (!el || reduziert() || istTheater()) return null
      for (const k of [kartenbild(el), el]) {
        const r = k?.getBoundingClientRect()
        if (r && r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < ansicht.innerHeight && r.left < ansicht.innerWidth) return r
      }
      return null
    }
    /** @param {DOMRect} r */
    const anKarte = (r) => {
      const f = flaeche()
      ebene.style.transform = `translate(${r.left - f.links}px, ${r.top - f.oben}px) scale(${r.width / masse.breite})`
    }
    /** @param {string} klasse */
    const fliege = (klasse) => {
      const kb = kartenbild(liste[index])
      if (kb) kb.style.visibility = 'hidden'
      d.classList.add(klasse)
      ansicht.clearTimeout(morphUhr)
      morphUhr = ansicht.setTimeout(() => {
        d.classList.remove(klasse)
        if (kb) kb.style.visibility = ''
      }, MORPH_MS)
    }

    /** @param {number} schritt */
    const blaettere = (schritt) => {
      if (liste.length < 2) return
      zeige(index + schritt)
      einpasse({ still: true })
      setzeAnker()
      sende(d, 'lightbox-change', { index })
    }

    // --- Theater (V6) und Autoplay (V7) --------------------------------------
    const istTheater = () => d.classList.contains('nc-lightbox--theater')
    /** @param {boolean} an */
    const setzeTheater = (an) => {
      d.classList.toggle('nc-lightbox--theater', an)
      const t = knopf('theater')
      if (t) {
        t.setAttribute('aria-label', an ? 'Browser-Vollbild' : 'Ganze Galerie im Vollbild')
        t.hidden = an && typeof d.requestFullscreen !== 'function'
        if (an) t.setAttribute('aria-pressed', String(dok.fullscreenElement === d))
        else t.removeAttribute('aria-pressed')
      }
      // Ausserhalb des Theaters nichts Unsichtbares in der Fokus-Reihenfolge
      for (const a of ['play', 'zoom-out', 'zoom-in', 'fit']) {
        const k = knopf(a)
        if (k) k.hidden = (a === 'play') !== an
      }
      if (streifen) {
        streifen.replaceChildren(...(an ? liste : []).map((el, i) => {
          const k = dok.createElement('button')
          k.type = 'button'
          k.className = 'nc-lightbox__thumb'
          k.dataset.bild = String(i)
          k.setAttribute('aria-label', `Bild ${i + 1}: ${el.dataset.lightboxTitel || ''}`)
          const b = dok.createElement('img')
          b.src = el.dataset.lightboxSrc || ''
          b.alt = ''
          b.loading = 'lazy'
          k.append(b)
          return k
        }))
        markiere()
      }
      if (!an) halte()
    }
    const vollbild = () => {
      if (dok.fullscreenElement === d) dok.exitFullscreen?.()
      else d.requestFullscreen?.()?.catch?.(() => {})
    }
    /** @param {number} v */
    const balken = (v) => d.style.setProperty('--_lightbox-progress', String(v))
    /** @param {boolean} an */
    const spiele = (an) => {
      const k = knopf('play')
      if (k) {
        k.setAttribute('aria-pressed', String(an))
        k.setAttribute('aria-label', an ? 'Anhalten' : 'Automatisch weiterblättern')
        const svg = k.querySelector('svg')
        if (svg) svg.innerHTML = SYMBOL[an ? 'pause' : 'play'].map((p) => `<path d="${p}"/>`).join('')
      }
      sende(d, 'lightbox-play', { laeuft: an })
    }
    const starte = () => {
      if (uhr) return
      seit = 0
      uhr = ansicht.setInterval(() => {
        seit += TAKT
        if (seit >= AUTOPLAY_MS) { seit = 0; blaettere(1) }
        if (!reduziert()) balken(seit / AUTOPLAY_MS)
      }, TAKT)
      spiele(true)
    }
    // Beim Abbinden still anhalten
    signal.addEventListener('abort', () => { ansicht.clearInterval(uhr); uhr = 0 })
    function halte () {
      if (!uhr) return
      ansicht.clearInterval(uhr)
      uhr = 0
      balken(0)
      spiele(false)
    }

    const punkteUmschalten = () => {
      const an = !buehne.classList.contains('is-punkte')
      buehne.classList.toggle('is-punkte', an)
      knopf('punkte')?.setAttribute('aria-pressed', String(an))
    }

    // --- Dialog (Oeffnen, Schliessen, Fokus) -------------------------------
    dialogBehavior({
      id: 'lightbox',
      selektor: 'dialog.nc-lightbox',
      praefix: 'lightbox',
      schliessen: '[data-lightbox-action="close"]',
      hintergrundSchliesst: () => false,
      // Theater: Fokus auf Autoplay, damit die Leertaste dort startet
      fokusZiel: () => knopf(istTheater() ? 'play' : 'close'),
      vorOeffnen: (_dialog, aus) => {
        liste = ausloeser()
        let i = aus ? liste.indexOf(aus) : -1
        // Kopie im Endlos-Modus: das Original mit derselben Quelle
        if (i < 0 && aus?.dataset.lightboxSrc) i = liste.findIndex((e) => e.dataset.lightboxSrc === aus.dataset.lightboxSrc)
        zeige(i < 0 ? 0 : i)
        setzeTheater(aus?.dataset.lightboxAnsicht === 'theater')
      },
      oeffnenDetail: () => ({ index, view: d.classList.contains('nc-lightbox--theater') ? 'theater' : 'lightbox' }),
      verbinde: (_dialog, s) => { steuer = s },
      vorSchliessen: () => {
        const r = kartenRahmen()
        if (!r) return 0
        filmPause()
        verstecke()
        ebene.classList.add('is-animated')
        anKarte(r)
        fliege('is-closing')
        return MORPH_MS
      }
    }).binde(d, signal)

    // Vor den Zuhoerern aussen: erst einpassen, dann melden (eigenes Element zuerst)
    d.addEventListener('lightbox-open', (e) => {
      if (e.target !== d) return
      const r = kartenRahmen()
      if (r) {
        anKarte(r)
        ebene.classList.remove('is-animated')
        void ebene.offsetWidth
        einpasse({ still: true, gleiten: true })
        fliege('is-opening')
      } else {
        einpasse({ still: true })
        if (!reduziert()) {
          d.classList.add('is-pop')
          ansicht.setTimeout(() => d.classList.remove('is-pop'), MORPH_MS)
        }
      }
      setzeAnker()
    }, { signal })
    d.addEventListener('close', () => {
      halte()
      if (dok.fullscreenElement === d) dok.exitFullscreen?.()
      filmPause()
      ebene.classList.remove('is-animated')
      loescheAnker()
    }, { signal })
    ansicht.addEventListener('resize', () => { if (d.open) einpasse({ still: true }) }, { signal })
    dok.addEventListener('fullscreenchange', () => { if (istTheater()) knopf('theater')?.setAttribute('aria-pressed', String(dok.fullscreenElement === d)) }, { signal })
    // Tooltips aus aria-label (04.12.2026, Mixin tooltip-aus-label):
    // [data-tooltip-aus] blendet den Tooltip eines Knopfs aus, bis Zeiger und
    // Fokus ihn verlassen haben. Gesetzt bei Escape an einem Ausloeser
    // (WCAG 1.4.13; im offenen Dialog schliesst Escape ohnehin) und beim
    // Fokus, den das Skript setzt: beim Oeffnen (Knopf im Dialog) und beim
    // Schliessen (zurueck am Ausloeser) — sonst stuende dort ungefragt ein
    // Tooltip. Mit Tab oder Ueberfahren erscheint er wie sonst.
    const tippAus = (/** @type {Element|null} */ k) => {
      if (!(k instanceof ansicht.HTMLElement) || k.hasAttribute('data-tooltip-aus')) return
      k.setAttribute('data-tooltip-aus', '')
      const frei = () => {
        if (k === dok.activeElement || k.matches(':hover')) return
        k.removeAttribute('data-tooltip-aus')
        k.removeEventListener('pointerleave', frei)
        k.removeEventListener('blur', frei)
      }
      k.addEventListener('pointerleave', frei, { signal })
      k.addEventListener('blur', frei, { signal })
    }
    const istAusloeser = (/** @type {Element} */ k) => k.getAttribute('aria-controls') === d.id && !d.contains(k)
    dok.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || d.open || !d.id) return
      for (const k of [...dok.querySelectorAll('[aria-controls]')]) {
        if (istAusloeser(k) && (k === dok.activeElement || k.matches(':hover'))) tippAus(k)
      }
    }, { signal })
    d.addEventListener('lightbox-open', (e) => { if (e.target === d && d.contains(dok.activeElement)) tippAus(dok.activeElement) }, { signal })
    d.addEventListener('close', () => {
      ansicht.setTimeout(() => { const f = dok.activeElement; if (f && d.id && istAusloeser(f)) tippAus(f) }, 0)
    }, { signal })
    // Jede Beruehrung haelt das Autoplay an, ausser am Knopf selbst
    d.addEventListener('pointerdown', (e) => {
      if (!(/** @type {Element} */ (e.target)).closest?.('[data-lightbox-action="play"]')) halte()
    }, { signal })

    // --- Knoepfe ----------------------------------------------------------
    d.addEventListener('click', (e) => {
      const ziel = /** @type {Element} */ (e.target)
      const punkt = /** @type {HTMLElement|null} */ (ziel.closest?.('.nc-lightbox__punkt'))
      if (punkt) { zeigePunkt(Number(punkt.dataset.punkt)); return }
      const bildchen = /** @type {HTMLElement|null} */ (ziel.closest?.('.nc-lightbox__thumb'))
      if (bildchen) { const i = Number(bildchen.dataset.bild); if (i !== index) blaettere(i - index); return }
      if (ziel.closest?.('.nc-lightbox__hint-next')) { zeigePunkt((aktiv + 1) % punkte.length); return }
      if (minikarte && ziel.closest?.('.nc-lightbox__minimap')) {
        const r = minikarte.getBoundingClientRect()
        const me = /** @type {MouseEvent} */ (e)
        const f = flaeche()
        const fx = (me.clientX - r.left) / (r.width || 1)
        const fy = (me.clientY - r.top) / (r.height || 1)
        setze({ k: z.k, x: f.breite / 2 - fx * masse.breite * z.k, y: f.hoehe / 2 - fy * masse.hoehe * z.k }, { gleiten: true })
        return
      }
      const k = /** @type {HTMLButtonElement|null} */ (ziel.closest?.('[data-lightbox-action]'))
      if (!k || !d.contains(k) || k.disabled) return
      switch (k.dataset.lightboxAction) {
        case 'zoom-in': zoomeAuf(z.k * SCHRITT, undefined, undefined, true); break
        case 'zoom-out': zoomeAuf(z.k / SCHRITT, undefined, undefined, true); break
        case 'fit': einpasse({ gleiten: true }); break
        case 'punkte': punkteUmschalten(); break
        case 'next': blaettere(1); break
        case 'previous': blaettere(-1); break
        case 'theater':
          if (istTheater()) vollbild()
          else { setzeTheater(true); einpasse({ still: true }) }
          break
        case 'play': if (uhr) halte(); else starte(); break
      }
    }, { signal })

    // --- Tastatur (Escape und Tab: _dialog.js) ------------------------------
    d.addEventListener('keydown', (e) => {
      // Die Leertaste schaltet selbst; am Autoplay-Knopf loest Enter dessen Klick aus
      if (e.key !== ' ' && !(/** @type {Element} */ (e.target)).closest?.('[data-lightbox-action="play"]')) halte()
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return
      const handle = () => e.preventDefault()
      switch (e.key) {
        // Auf Knoepfen loest die Leertaste den Knopf aus (Fokus im Theater: Autoplay)
        case ' ':
          if (istTheater() && !(/** @type {Element} */ (e.target)).closest?.('button')) { handle(); if (uhr) halte(); else starte() }
          break
        case 'ArrowRight': handle(); blaettere(1); break
        case 'ArrowLeft': handle(); blaettere(-1); break
        case '+': case '=': handle(); zoomeAuf(z.k * SCHRITT, undefined, undefined, true); break
        case '-': handle(); zoomeAuf(z.k / SCHRITT, undefined, undefined, true); break
        case '0': handle(); einpasse({ gleiten: true }); break
        case 'h': case 'H': handle(); punkteUmschalten(); break
      }
    }, { signal })

    // Ohne Tastatur geoeffnet (Maus, Touch, Direktlink): Der Browser wertet den
    // Fokus, der beim Schliessen zurueckkehrt, als Tastaturfokus.
    // [data-lightbox-still] nimmt dem Ausloeser den Rahmen, bis der Fokus ihn
    // wieder verlaesst (08.12.2026, Befund Frank).
    const oeffneStill = (/** @type {HTMLElement} */ aus) => {
      aus.setAttribute('data-lightbox-still', '')
      steuer?.oeffne(aus)
      d.addEventListener('close', () => {
        const frei = () => aus.removeAttribute('data-lightbox-still')
        if (aus === dok.activeElement) aus.addEventListener('blur', frei, { once: true, signal })
        else frei()
      }, { once: true, signal })
    }

    // --- Bild als Flaeche (Story Gallery, Feature List) -----------------------
    // Klick auf das Bild in [data-lightbox-flaeche] oeffnet ueber den Ausloeser
    // darin (bis 08.12.2026 die ganze Karte), ausser in Bedienbarem (Hotspot,
    // Regler, Video mit Bedienleiste)
    dok.addEventListener('click', (e) => {
      const ziel = /** @type {Element} */ (e.target)
      const f = ziel.closest?.('[data-lightbox-flaeche]')
      // Bedienbares nur innerhalb der Karte: die Spur selbst traegt tabindex
      const bedien = ziel.closest('a, button, input, select, textarea, label, video[controls], [tabindex]')
      if (!f || d.open || !ziel.closest('img, video') || (bedien && f.contains(bedien))) return
      const aus = /** @type {HTMLElement|undefined} */ ([...f.querySelectorAll('[data-lightbox-src][aria-controls]')].find((x) => x.getAttribute('aria-controls') === d.id))
      if (!aus) return
      oeffneStill(aus)
    }, { signal })

    // --- Zeiger und Gesten ------------------------------------------------
    /** @param {MouseEvent} e */
    const punktIn = (e) => { const f = flaeche(); return { x: e.clientX - f.links, y: e.clientY - f.oben } }
    /** @param {EventTarget|null} t */
    const aufKnopf = (t) => !!(/** @type {Element} */ (t)?.closest?.('button, a, video'))

    buehne.addEventListener('wheel', (e) => {
      e.preventDefault()
      const p = punktIn(e)
      zoomeAuf(z.k * Math.exp(-e.deltaY * RAD), p.x, p.y)
    }, { signal, passive: false })

    // Touch zoomt ueber den Doppeltipp (unten); die Klicks, die der Browser
    // danach feuert, zaehlen nicht (sonst wieder eingepasst)
    let zeigerArt = 'mouse'
    // Maus: ein Klick vergroessert bzw. passt ein, wie der Zeiger es zeigt
    // (08.12.2026). Der zweite Klick eines Doppelklicks zaehlt nicht, sonst
    // hoebe er den ersten auf; nach dem Ziehen ebenfalls nicht.
    let gezogen = false
    buehne.addEventListener('click', (e) => {
      if (!ebene.contains(/** @type {Node} */ (e.target)) || aufKnopf(e.target) || zeigerArt !== 'mouse' || gezogen || e.detail > 1 || (film && !film.hidden)) return
      const p = punktIn(e)
      doppel(p.x, p.y)
    }, { signal })

    /** @type {Map<number, { x: number, y: number }>} */
    const zeiger = new Map()
    /** @type {{ x: number, y: number, zx: number, zy: number, gezoomt: boolean, bewegt: boolean, typ: string }|null} */
    let start = null
    /** @type {{ abstand: number, k: number }|null} */
    let kneifen = null
    let warKneifen = false
    let letzterTipp = { zeit: 0, x: 0, y: 0 }
    const abstand = () => { const [a, b] = [...zeiger.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1 }
    const mitte = () => { const [a, b] = [...zeiger.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }

    buehne.addEventListener('pointerdown', (e) => {
      zeigerArt = e.pointerType || 'mouse'
      gezogen = false
      if (aufKnopf(e.target) || (e.pointerType === 'mouse' && e.button !== 0)) return
      zeiger.set(e.pointerId, punktIn(e))
      // Am Bild gefangen, wenn der Druck dort beginnt: Zeiger und Klick gehoeren ihm
      try { (ebene.contains(/** @type {Node} */ (e.target)) ? ebene : buehne).setPointerCapture?.(e.pointerId) } catch { /* nicht jeder Zeiger laesst sich fangen */ }
      if (zeiger.size === 1) {
        const p = punktIn(e)
        start = { x: p.x, y: p.y, zx: z.x, zy: z.y, gezoomt: stufe() > 1.001, bewegt: false, typ: e.pointerType }
        warKneifen = false
      } else if (zeiger.size === 2) {
        kneifen = { abstand: abstand(), k: z.k }
        warKneifen = true
      }
    }, { signal })

    buehne.addEventListener('pointermove', (e) => {
      if (!zeiger.has(e.pointerId)) return
      const p = punktIn(e)
      zeiger.set(e.pointerId, p)
      if (kneifen && zeiger.size >= 2) {
        const m = mitte()
        setze(zoomAm(z, klemme(kneifen.k * abstand() / kneifen.abstand), m.x, m.y))
        return
      }
      if (!start || warKneifen) return
      const dx = p.x - start.x
      const dy = p.y - start.y
      if (Math.hypot(dx, dy) > TIPP_PX) { start.bewegt = true; gezogen = true }
      buehne.classList.toggle('is-dragging', start.gezoomt && start.bewegt)
      if (start.gezoomt) setze({ k: z.k, x: start.zx + dx, y: start.zy + dy })
    }, { signal })

    /** @param {PointerEvent} e */
    const ende = (e) => {
      if (!zeiger.has(e.pointerId)) return
      const p = punktIn(e)
      zeiger.delete(e.pointerId)
      if (zeiger.size < 2) kneifen = null
      if (zeiger.size || !start) return
      buehne.classList.remove('is-dragging')
      const s = start
      start = null
      if (warKneifen || e.type === 'pointercancel') return
      const dx = p.x - s.x
      const dy = p.y - s.y
      if (!s.gezoomt && Math.abs(dx) > WISCHEN && Math.abs(dx) > Math.abs(dy)) { blaettere(dx < 0 ? 1 : -1); return }
      if (!s.gezoomt && dy > ZIEHEN_ZU && dy > Math.abs(dx)) { steuer?.schliesse('swipe'); return }
      if (s.bewegt || s.typ === 'mouse') return
      const jetzt = Date.now()
      if (jetzt - letzterTipp.zeit < DOPPELTIPP_MS && Math.hypot(p.x - letzterTipp.x, p.y - letzterTipp.y) < 3 * TIPP_PX) {
        letzterTipp = { zeit: 0, x: 0, y: 0 }
        doppel(p.x, p.y)
      } else letzterTipp = { zeit: jetzt, x: p.x, y: p.y }
    }
    buehne.addEventListener('pointerup', ende, { signal })
    buehne.addEventListener('pointercancel', ende, { signal })

    // --- Direktlink beim Laden (G5) ------------------------------------------
    const treffer = anker && ansicht.location.hash.match(new RegExp(`^#${anker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(\\d+)$`))
    if (treffer) {
      const ziel = ausloeser()[Number(treffer[1]) - 1]
      if (ziel) oeffneStill(ziel)
    }
  }
}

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
// Doppelklick/-tipp 2,5-fach am Zeiger, Mausrad exp(−deltaY × 0,0018),
// zwei Finger, Ziehen bei Zoom. Eingepasst: Wischen ab 60 px blaettert,
// nach unten ziehen ab 100 px schliesst (reason swipe).
// Knopf-Zoom gleitet (.is-animated), bei reduzierter Bewegung nie (G3).
//
// Morph (Phase 3): ist die Karte des Bildes sichtbar, fliegt das Bild von
// ihr in die Mitte und beim Schliessen zurueck (0,52 s, Kartenbild solange
// versteckt); sonst blendet es ein (.is-pop). Reduzierte Bewegung: beides nicht.
// Minikarte ab 1,05-fach: Rahmen = Ausschnitt, Klick zentriert dorthin.
// Detailpunkte aus data-lightbox-punkte (JSON [{ x, y, text }], x/y 0–100,
// hoechstens drei): Knopf „Detail 1: …“, Klick zoomt 2,6-fach darauf,
// Hinweis mit „Naechster Punkt“; Bild ohne Punkte sperrt den Leistenknopf.
//
// Ereignisse: lightbox-open { index, view }, lightbox-close { reason },
// lightbox-change { index }, lightbox-zoom { stufe }, lightbox-punkt
// { index }. Theater und Autoplay folgen in Phase 4.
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
    const minikarte = d.querySelector('.nc-lightbox__minimap')
    const hinweis = d.querySelector('.nc-lightbox__hint')

    const ausloeser = () => /** @type {HTMLElement[]} */ ([...dok.querySelectorAll('[data-lightbox-src][aria-controls]')])
      .filter((e) => d.id && e.getAttribute('aria-controls') === d.id && !d.contains(e))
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
      const titel = d.querySelector('.nc-lightbox__heading')
      const text = d.querySelector('.nc-lightbox__text')
      if (titel) titel.textContent = daten.lightboxTitel || ''
      if (text) text.textContent = daten.lightboxText || ''

      // Nachbarn vorladen (G4)
      for (const j of new Set([index - 1, index + 1].map((k) => ((k % n) + n) % n))) {
        const nb = liste[j].dataset
        if (j !== index && !nb.lightboxVideo && typeof ansicht.Image === 'function') {
          new ansicht.Image().src = groessteStufe(nb.lightboxSrcset, nb.lightboxSrc || '')
        }
      }
    }

    function verstecke () {
      aktiv = -1
      hinweis?.classList.remove('is-visible')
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
      sende(d, 'lightbox-punkt', { index: i })
    }

    // --- Morph (V2) ---------------------------------------------------------
    // Rahmen der Karte des gezeigten Bildes, wenn sie im Fenster sichtbar ist
    const kartenRahmen = () => {
      const el = liste[index]
      if (!el || reduziert()) return null
      for (const k of [el.querySelector('img'), el]) {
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
      const kb = /** @type {HTMLElement|null} */ (liste[index]?.querySelector('img'))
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
      fokusZiel: () => knopf('close'),
      vorOeffnen: (_dialog, aus) => {
        liste = ausloeser()
        const i = aus ? liste.indexOf(aus) : -1
        zeige(i < 0 ? 0 : i)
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
      filmPause()
      ebene.classList.remove('is-animated')
      loescheAnker()
    }, { signal })
    ansicht.addEventListener('resize', () => { if (d.open) einpasse({ still: true }) }, { signal })

    // --- Knoepfe ----------------------------------------------------------
    d.addEventListener('click', (e) => {
      const ziel = /** @type {Element} */ (e.target)
      const punkt = /** @type {HTMLElement|null} */ (ziel.closest?.('.nc-lightbox__punkt'))
      if (punkt) { zeigePunkt(Number(punkt.dataset.punkt)); return }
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
      }
    }, { signal })

    // --- Tastatur (Escape und Tab: _dialog.js) ------------------------------
    d.addEventListener('keydown', (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return
      const handle = () => e.preventDefault()
      switch (e.key) {
        case 'ArrowRight': handle(); blaettere(1); break
        case 'ArrowLeft': handle(); blaettere(-1); break
        case '+': case '=': handle(); zoomeAuf(z.k * SCHRITT, undefined, undefined, true); break
        case '-': handle(); zoomeAuf(z.k / SCHRITT, undefined, undefined, true); break
        case '0': handle(); einpasse({ gleiten: true }); break
        case 'h': case 'H': handle(); punkteUmschalten(); break
      }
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

    buehne.addEventListener('dblclick', (e) => {
      if (aufKnopf(e.target)) return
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
      if (aufKnopf(e.target) || (e.pointerType === 'mouse' && e.button !== 0)) return
      zeiger.set(e.pointerId, punktIn(e))
      try { buehne.setPointerCapture?.(e.pointerId) } catch { /* nicht jeder Zeiger laesst sich fangen */ }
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
      if (Math.hypot(dx, dy) > TIPP_PX) start.bewegt = true
      if (start.gezoomt) setze({ k: z.k, x: start.zx + dx, y: start.zy + dy })
    }, { signal })

    /** @param {PointerEvent} e */
    const ende = (e) => {
      if (!zeiger.has(e.pointerId)) return
      const p = punktIn(e)
      zeiger.delete(e.pointerId)
      if (zeiger.size < 2) kneifen = null
      if (zeiger.size || !start) return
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
      if (ziel) steuer?.oeffne(ziel)
    }
  }
}

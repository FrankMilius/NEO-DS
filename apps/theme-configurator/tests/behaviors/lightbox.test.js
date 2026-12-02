/**
 * Lightbox (I29 Phase 2, 02.12.2026): Oeffnen, Blaettern, Zoom.
 * Soll: data/lightbox-recipe.json (`keyboard`, `events`), Plan
 * .claude/plans/2026-12-02-i29-story-gallery-vergroessern.md, Phase 2.
 * Die Zoomrechnung (packages/neo-behaviors/_zoom.js) ist ohne DOM geprueft;
 * Gesten hier mit nachgestellten Pointer-Ereignissen — echte Gesten prueft
 * Phase 5 im Browser.
 */
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest'
import { anbinden, abbinden, NUR_AUSDRUECKLICH } from 'neo-behaviors'
import { einpassen, begrenzen, zoomAm, grenzen, rand } from '../../../../packages/neo-behaviors/_zoom.js'
import { lightbox as lightboxMarkup } from '../../src/arena-templates/_lightbox.js'
import { buehne, taste, deckeTastenAb, sammle, passtZumRecipe, lebendigesMarkup } from './_helfer.js'

// --------------------------------------------------------------------------
// Zoomrechnung
// --------------------------------------------------------------------------
describe('Lightbox: Zoomrechnung (_zoom.js)', () => {
  const bild = { breite: 2000, hoehe: 1000 }
  const flaeche = { breite: 1000, hoehe: 800 }

  it('einpassen: Faktor, der das Bild mit Rand in die Flaeche bringt, nie groesser als 1', () => {
    expect(einpassen(bild, flaeche, 48)).toBeCloseTo(0.452, 5)
    expect(einpassen({ breite: 400, hoehe: 300 }, flaeche, 48)).toBe(1)
  })

  it('rand: 48 px, unter 600 px Breite 16 px', () => {
    expect(rand(600)).toBe(48)
    expect(rand(599)).toBe(16)
  })

  it('grenzen: hoechstens 4-fach der eingepassten Groesse, mindestens 1,6-fach der Originalgroesse', () => {
    expect(grenzen(0.452)).toEqual({ min: 0.452, max: 1.808 })
    expect(grenzen(0.2)).toEqual({ min: 0.2, max: 1.6 })
  })

  it('begrenzen zentriert ein kleines Bild und klemmt ein grosses an die Raender', () => {
    expect(begrenzen({ k: 0.452, x: 0, y: 0 }, bild, flaeche)).toEqual({ k: 0.452, x: 48, y: 174 })
    expect(begrenzen({ k: 1, x: 100, y: 50 }, bild, flaeche)).toEqual({ k: 1, x: 0, y: 0 })
    expect(begrenzen({ k: 1, x: -5000, y: -5000 }, bild, flaeche)).toEqual({ k: 1, x: -1000, y: -200 })
  })

  it('zoomAm haelt den Zeigerpunkt fest (±0,5 px)', () => {
    const vor = { k: 0.452, x: 48, y: 174 }
    for (const [px, py, k] of [[300, 400, 1.2], [900, 100, 1.808], [48, 174, 0.9]]) {
      const nach = zoomAm(vor, k, px, py)
      expect(nach.k).toBe(k)
      expect(Math.abs((px - vor.x) / vor.k - (px - nach.x) / nach.k) * nach.k).toBeLessThanOrEqual(0.5)
      expect(Math.abs((py - vor.y) / vor.k - (py - nach.y) / nach.k) * nach.k).toBeLessThanOrEqual(0.5)
    }
  })
})

// --------------------------------------------------------------------------
// Verhalten
// --------------------------------------------------------------------------
const KARTEN = [
  { titel: 'Erste Karte', text: 'Text eins', breite: 2000, hoehe: 1000 },
  { titel: 'Zweite Karte', text: 'Text zwei', breite: 2000, hoehe: 1000 },
  { titel: 'Dritte Karte', text: 'Text drei', breite: 2000, hoehe: 1000 }
]

function ausloeser (k, i, { id = 'lb', video = '' } = {}) {
  const n = i + 1
  return `<button type="button" class="ausloeser" aria-controls="${id}" aria-haspopup="dialog"
    data-lightbox-src="/bild-${n}-800.webp"
    data-lightbox-srcset="/bild-${n}-800.webp 800w, /bild-${n}-2400.webp 2400w, /bild-${n}-1600.webp 1600w"
    data-lightbox-breite="${k.breite}" data-lightbox-hoehe="${k.hoehe}"
    data-lightbox-titel="${k.titel}" data-lightbox-text="${k.text}"${video ? ` data-lightbox-video="${video}"` : ''}>Karte ${n}</button>`
}

function aufbau ({ id = 'lb', lang = '', anker = null, video = -1 } = {}) {
  const dialog = lightboxMarkup({ inline: false, attrs: ` id="${id}"${anker !== null ? ` data-lightbox-anker="${anker}"` : ''}` })
  const b = buehne(`<div${lang ? ` lang="${lang}"` : ''}>${KARTEN.map((k, i) => ausloeser(k, i, { id, video: i === video ? '/film.mp4' : '' })).join('')}${dialog}</div>`)
  const d = /** @type {HTMLDialogElement} */ (b.querySelector('dialog.nc-lightbox'))
  const buehneEl = d.querySelector('.nc-lightbox__stage')
  buehneEl.getBoundingClientRect = () => /** @type {DOMRect} */ ({ left: 0, top: 0, width: 1000, height: 800, right: 1000, bottom: 800, x: 0, y: 0 })
  anbinden(b)
  return { b, d, karten: [...b.querySelectorAll('.ausloeser')], ebene: d.querySelector('.nc-lightbox__layer'), buehneEl }
}

const knopf = (d, aktion) => d.querySelector(`[data-lightbox-action="${aktion}"]`)
const zaehler = (d) => d.querySelector('.nc-lightbox__count').textContent
const stufe = (d) => d.querySelector('.nc-lightbox__zoom-level').textContent
const zeiger = (el, typ, x, y, extra = {}) => el.dispatchEvent(new PointerEvent(typ, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'touch', button: 0, ...extra }))

beforeEach(() => { history.replaceState(null, '', '/seite') })
afterEach(() => {
  abbinden(document.body)
  document.body.innerHTML = ''
  delete window.matchMedia
  vi.restoreAllMocks()
})

describe('Lightbox: Grundlagen', () => {
  it('bindet in Drupal nur ausdruecklich', () => {
    expect(NUR_AUSDRUECKLICH).toContain('lightbox')
  })

  it('laedt erst beim Oeffnen, dann die groesste Stufe der srcset', () => {
    const { d, karten } = aufbau()
    const bild = d.querySelector('.nc-lightbox__image')
    expect(bild.getAttribute('src')).not.toContain('/bild-2-')
    karten[1].click()
    expect(d.open).toBe(true)
    expect(bild.getAttribute('src')).toBe('/bild-2-2400.webp')
    expect(bild.getAttribute('width')).toBe('2000')
    expect(bild.getAttribute('alt')).toBe('Zweite Karte')
  })

  it('zeigt Zaehler, Titel und Text der Karte; lightbox-open wie im Recipe', () => {
    const { b, d, karten } = aufbau()
    const auf = sammle(b, 'lightbox-open')
    karten[1].click()
    expect(zaehler(d)).toBe('Bild 2 von 3')
    expect(d.querySelector('.nc-lightbox__heading').textContent).toBe('Zweite Karte')
    expect(d.querySelector('.nc-lightbox__text').textContent).toBe('Text zwei')
    expect(auf).toHaveLength(1)
    passtZumRecipe('lightbox', auf[0])
    expect(auf[0].detail).toEqual({ index: 1, view: 'lightbox' })
  })

  it('Zaehler englisch nach lang', () => {
    const { d, karten } = aufbau({ lang: 'en' })
    karten[0].click()
    expect(zaehler(d)).toBe('Image 1 of 3')
  })

  it('passt das Bild ein: 100 %, Ebene mittig', () => {
    const { d, karten, ebene } = aufbau()
    karten[0].click()
    expect(stufe(d)).toBe('100 %')
    expect(ebene.style.transform).toBe('translate(48px, 174px) scale(0.452)')
    expect(knopf(d, 'zoom-out').disabled).toBe(true)
  })

  it('Schliessen-Knopf schliesst; lightbox-close mit reason, Fokus zurueck zum Ausloeser', () => {
    const { b, d, karten } = aufbau()
    const zu = sammle(b, 'lightbox-close')
    karten[2].focus()
    karten[2].click()
    knopf(d, 'close').click()
    expect(d.open).toBe(false)
    expect(zu).toHaveLength(1)
    passtZumRecipe('lightbox', zu[0])
    expect(zu[0].detail.reason).toBe('close-button')
    expect(document.activeElement).toBe(karten[2])
  })

  it('Blaetterknoepfe rundum; lightbox-change wie im Recipe', () => {
    const { b, d, karten } = aufbau()
    const wechsel = sammle(b, 'lightbox-change')
    karten[2].click()
    knopf(d, 'next').click()
    expect(zaehler(d)).toBe('Bild 1 von 3')
    knopf(d, 'previous').click()
    expect(zaehler(d)).toBe('Bild 3 von 3')
    expect(wechsel.map((e) => e.detail.index)).toEqual([0, 2])
    passtZumRecipe('lightbox', wechsel[0])
  })

  it('Blaettern setzt den Zoom zurueck', () => {
    const { d, karten } = aufbau()
    karten[0].click()
    knopf(d, 'zoom-in').click()
    knopf(d, 'next').click()
    expect(stufe(d)).toBe('100 %')
  })

  it('Konfig-App „Ausprobieren“: Ausloeser oeffnen den Dialog, der Anker der App bleibt', () => {
    history.replaceState(null, '', '/seite#bausteine')
    const b = buehne(lebendigesMarkup('lightbox', 'eingepasst'))
    anbinden(b)
    const d = b.querySelector('dialog.nc-lightbox')
    const knoepfe = [...b.querySelectorAll('[aria-controls][data-lightbox-src]')]
    expect(knoepfe).toHaveLength(6)
    knoepfe[2].click()
    expect(d.open).toBe(true)
    expect(zaehler(d)).toBe('Bild 3 von 6')
    knopf(d, 'close').click()
    expect(location.hash).toBe('#bausteine')
  })

  it('abbinden loest: der Ausloeser oeffnet nicht mehr', () => {
    const { b, d, karten } = aufbau()
    abbinden(b)
    karten[0].click()
    expect(d.open).toBe(false)
  })
})

describe('Lightbox: Tastatur (keyboard im Recipe)', () => {
  const offen = (i = 0) => {
    const a = aufbau()
    a.karten[i].click()
    return a
  }
  const pruefungen = {
    Escape: () => {
      const { b, d, karten } = offen(1)
      const zu = sammle(b, 'lightbox-close')
      taste(knopf(d, 'close'), 'Escape')
      expect(d.open).toBe(false)
      expect(zu[0].detail.reason).toBe('escape')
      expect(document.activeElement).toBe(karten[1])
    },
    ArrowRight: () => {
      const { d } = offen(2)
      taste(knopf(d, 'close'), 'ArrowRight')
      expect(zaehler(d)).toBe('Bild 1 von 3')
    },
    ArrowLeft: () => {
      const { d } = offen(0)
      taste(knopf(d, 'close'), 'ArrowLeft')
      expect(zaehler(d)).toBe('Bild 3 von 3')
    },
    '+': () => {
      const { b, d } = offen()
      const zoom = sammle(b, 'lightbox-zoom')
      taste(knopf(d, 'close'), '+')
      expect(stufe(d)).toBe('150 %')
      taste(knopf(d, 'close'), '=')
      expect(stufe(d)).toBe('225 %')
      passtZumRecipe('lightbox', zoom[0])
      expect(zoom[0].detail.stufe).toBeCloseTo(1.5, 5)
      expect(d.querySelector('.nc-lightbox__stage').classList.contains('is-zoomed')).toBe(true)
    },
    '-': () => {
      const { d } = offen()
      taste(knopf(d, 'close'), '+')
      taste(knopf(d, 'close'), '+')
      taste(knopf(d, 'close'), '-')
      expect(stufe(d)).toBe('150 %')
      taste(knopf(d, 'close'), '-')
      taste(knopf(d, 'close'), '-')
      expect(stufe(d)).toBe('100 %')
    },
    0: () => {
      const { d } = offen()
      taste(knopf(d, 'close'), '+')
      taste(knopf(d, 'close'), '+')
      taste(knopf(d, 'close'), '0')
      expect(stufe(d)).toBe('100 %')
      expect(d.querySelector('.nc-lightbox__stage').classList.contains('is-zoomed')).toBe(false)
    },
    h: () => {
      const { d } = offen()
      const schalter = knopf(d, 'punkte')
      const buehneEl = d.querySelector('.nc-lightbox__stage')
      const an = buehneEl.classList.contains('is-punkte')
      taste(knopf(d, 'close'), 'h')
      expect(buehneEl.classList.contains('is-punkte')).toBe(!an)
      expect(schalter.getAttribute('aria-pressed')).toBe(String(!an))
      taste(knopf(d, 'close'), 'H')
      expect(buehneEl.classList.contains('is-punkte')).toBe(an)
    },
    ' ': () => {
      // Autoplay gibt es erst im Theater (Phase 4): in der Lightbox blaettert
      // die Leertaste nicht und schliesst nicht
      const { d } = offen(1)
      const e = taste(d.querySelector('.nc-lightbox__stage'), ' ')
      expect(d.open).toBe(true)
      expect(zaehler(d)).toBe('Bild 2 von 3')
      expect(e.defaultPrevented).toBe(false)
    },
    Tab: () => {
      const { d } = offen()
      const close = knopf(d, 'close')
      const alle = [...d.querySelectorAll('button:not([disabled]):not([hidden])')].filter((x) => !x.closest('[hidden]'))
      alle.at(-1).focus()
      const e = taste(alle.at(-1), 'Tab')
      expect(e.defaultPrevented).toBe(true)
      expect(d.contains(document.activeElement)).toBe(true)
      expect(close).toBeTruthy()
    }
  }

  it('jede Taste aus dem Recipe hat eine Pruefung', () => deckeTastenAb('lightbox', pruefungen))
  for (const [name, pruefe] of Object.entries(pruefungen)) {
    it(`Taste ${JSON.stringify(name)}`, () => pruefe())
  }
})

describe('Lightbox: Zeiger und Gesten', () => {
  it('Doppelklick zoomt auf 250 % am Zeiger, ein zweiter zurueck auf 100 %', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    buehneEl.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: 500, clientY: 400 }))
    expect(stufe(d)).toBe('250 %')
    buehneEl.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: 500, clientY: 400 }))
    expect(stufe(d)).toBe('100 %')
  })

  it('Doppeltipp (zweimal tippen innerhalb 300 ms) zoomt wie der Doppelklick', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    zeiger(buehneEl, 'pointerdown', 500, 400); zeiger(buehneEl, 'pointerup', 500, 400)
    zeiger(buehneEl, 'pointerdown', 502, 401); zeiger(buehneEl, 'pointerup', 502, 401)
    expect(stufe(d)).toBe('250 %')
  })

  it('Mausrad zoomt am Zeiger, nie ueber die Obergrenze', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    const e = new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: -200, clientX: 300, clientY: 300 })
    buehneEl.dispatchEvent(e)
    expect(e.defaultPrevented).toBe(true)
    expect(stufe(d)).toBe(`${Math.round(Math.exp(200 * 0.0018) * 100)} %`)
    for (let i = 0; i < 20; i++) buehneEl.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: -400, clientX: 300, clientY: 300 }))
    expect(stufe(d)).toBe('400 %')
  })

  it('zwei Finger zoomen um das Verhaeltnis der Abstaende', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    zeiger(buehneEl, 'pointerdown', 400, 400, { pointerId: 1 })
    zeiger(buehneEl, 'pointerdown', 500, 400, { pointerId: 2 })
    zeiger(buehneEl, 'pointermove', 350, 400, { pointerId: 1 })
    zeiger(buehneEl, 'pointermove', 550, 400, { pointerId: 2 })
    zeiger(buehneEl, 'pointerup', 350, 400, { pointerId: 1 })
    zeiger(buehneEl, 'pointerup', 550, 400, { pointerId: 2 })
    expect(stufe(d)).toBe('200 %')
  })

  it('Ziehen verschiebt das gezoomte Bild', () => {
    const { d, karten, buehneEl, ebene } = aufbau()
    karten[0].click()
    knopf(d, 'zoom-in').click(); knopf(d, 'zoom-in').click()
    const vorher = ebene.style.transform
    zeiger(buehneEl, 'pointerdown', 500, 400, { pointerType: 'mouse' })
    zeiger(buehneEl, 'pointermove', 440, 380, { pointerType: 'mouse' })
    zeiger(buehneEl, 'pointerup', 440, 380, { pointerType: 'mouse' })
    expect(ebene.style.transform).not.toBe(vorher)
    expect(zaehler(d)).toBe('Bild 1 von 3')
  })

  it('Wischen ueber 60 px blaettert, kuerzer nicht', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    zeiger(buehneEl, 'pointerdown', 500, 400); zeiger(buehneEl, 'pointermove', 450, 402); zeiger(buehneEl, 'pointerup', 450, 402)
    expect(zaehler(d)).toBe('Bild 1 von 3')
    zeiger(buehneEl, 'pointerdown', 500, 400); zeiger(buehneEl, 'pointermove', 420, 405); zeiger(buehneEl, 'pointerup', 420, 405)
    expect(zaehler(d)).toBe('Bild 2 von 3')
    zeiger(buehneEl, 'pointerdown', 300, 400); zeiger(buehneEl, 'pointermove', 380, 405); zeiger(buehneEl, 'pointerup', 380, 405)
    expect(zaehler(d)).toBe('Bild 1 von 3')
  })

  it('nach unten ziehen ueber 100 px schliesst (reason swipe), nur eingepasst', () => {
    const { b, d, karten, buehneEl } = aufbau()
    const zu = sammle(b, 'lightbox-close')
    karten[0].click()
    knopf(d, 'zoom-in').click()
    zeiger(buehneEl, 'pointerdown', 500, 300); zeiger(buehneEl, 'pointermove', 500, 450); zeiger(buehneEl, 'pointerup', 500, 450)
    expect(d.open).toBe(true)
    knopf(d, 'fit').click()
    zeiger(buehneEl, 'pointerdown', 500, 300); zeiger(buehneEl, 'pointermove', 505, 420); zeiger(buehneEl, 'pointerup', 505, 420)
    expect(d.open).toBe(false)
    expect(zu[0].detail.reason).toBe('swipe')
    passtZumRecipe('lightbox', zu[0])
  })
})

describe('Lightbox: Direktlink (G5)', () => {
  it('setzt #story-<n> beim Oeffnen und Blaettern, entfernt ihn beim Schliessen', () => {
    const { d, karten } = aufbau()
    karten[1].click()
    expect(location.hash).toBe('#story-2')
    knopf(d, 'next').click()
    expect(location.hash).toBe('#story-3')
    knopf(d, 'close').click()
    expect(location.hash).toBe('')
    expect(location.pathname).toBe('/seite')
  })

  it('eigener Anker je Galerie (data-lightbox-anker)', () => {
    const { karten } = aufbau({ anker: 'story-kunden' })
    karten[0].click()
    expect(location.hash).toBe('#story-kunden-1')
  })

  it('leerer Anker schaltet den Direktlink ab (Konfig-App)', () => {
    history.replaceState(null, '', '/seite#farben')
    const { d, karten } = aufbau({ anker: '' })
    karten[0].click()
    expect(location.hash).toBe('#farben')
    knopf(d, 'close').click()
    expect(location.hash).toBe('#farben')
  })

  it('oeffnet beim Laden mit Anker das passende Bild', () => {
    history.replaceState(null, '', '/seite#story-3')
    const { d } = aufbau()
    expect(d.open).toBe(true)
    expect(zaehler(d)).toBe('Bild 3 von 3')
  })

  it('fremder oder zu grosser Anker oeffnet nichts', () => {
    history.replaceState(null, '', '/seite#story-9')
    expect(aufbau().d.open).toBe(false)
    abbinden(document.body); document.body.innerHTML = ''
    history.replaceState(null, '', '/seite#kontakt')
    expect(aufbau().d.open).toBe(false)
  })
})

describe('Lightbox: Video (G7) und reduzierte Bewegung (G3)', () => {
  it('Karte mit Video zeigt video mit controls und Ton; pausiert beim Blaettern und Schliessen', () => {
    const { d, karten } = aufbau({ video: 1 })
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    karten[1].click()
    const film = d.querySelector('.nc-lightbox__video')
    expect(film).toBeTruthy()
    expect(film.hidden).toBe(false)
    expect(film.controls).toBe(true)
    expect(film.muted).toBe(false)
    expect(film.getAttribute('src')).toBe('/film.mp4')
    expect(d.querySelector('.nc-lightbox__image').hidden).toBe(true)
    knopf(d, 'next').click()
    expect(pause).toHaveBeenCalledTimes(1)
    expect(film.hidden).toBe(true)
    expect(d.querySelector('.nc-lightbox__image').hidden).toBe(false)
    knopf(d, 'previous').click()
    knopf(d, 'close').click()
    expect(pause).toHaveBeenCalledTimes(2)
  })

  it('Knopf-Zoom gleitet (is-animated), bei reduzierter Bewegung nie', () => {
    const { d, karten, ebene } = aufbau()
    karten[0].click()
    knopf(d, 'zoom-in').click()
    expect(ebene.classList.contains('is-animated')).toBe(true)
    knopf(d, 'close').click()
    abbinden(document.body); document.body.innerHTML = ''

    window.matchMedia = vi.fn((q) => ({ matches: q === '(prefers-reduced-motion: reduce)' }))
    const z = aufbau()
    z.karten[0].click()
    knopf(z.d, 'zoom-in').click()
    knopf(z.d, 'next').click()
    expect(z.ebene.classList.contains('is-animated')).toBe(false)
  })
})

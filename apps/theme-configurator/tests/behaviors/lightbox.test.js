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

function ausloeser (k, i, { id = 'lb', video = '', punkte = null } = {}) {
  const n = i + 1
  return `<button type="button" class="ausloeser" aria-controls="${id}" aria-haspopup="dialog"
    data-lightbox-src="/bild-${n}-800.webp"
    data-lightbox-srcset="/bild-${n}-800.webp 800w, /bild-${n}-2400.webp 2400w, /bild-${n}-1600.webp 1600w"
    data-lightbox-breite="${k.breite}" data-lightbox-hoehe="${k.hoehe}"
    data-lightbox-titel="${k.titel}" data-lightbox-text="${k.text}"${video ? ` data-lightbox-video="${video}"` : ''}${punkte ? ` data-lightbox-punkte='${JSON.stringify(punkte)}'` : ''}><img class="kartenbild" src="/bild-${n}-800.webp" alt="">Karte ${n}</button>`
}

function aufbau ({ id = 'lb', lang = '', anker = null, video = -1, punkte = {} } = {}) {
  const dialog = lightboxMarkup({ inline: false, attrs: ` id="${id}"${anker !== null ? ` data-lightbox-anker="${anker}"` : ''}` })
  const galerie = `<button type="button" class="galerie" aria-controls="${id}" aria-haspopup="dialog" data-lightbox-ansicht="theater">Galerie im Vollbild</button>`
  const b = buehne(`<div${lang ? ` lang="${lang}"` : ''}>${KARTEN.map((k, i) => ausloeser(k, i, { id, video: i === video ? '/film.mp4' : '', punkte: punkte[i] || null })).join('')}${galerie}${dialog}</div>`)
  const d = /** @type {HTMLDialogElement} */ (b.querySelector('dialog.nc-lightbox'))
  const buehneEl = d.querySelector('.nc-lightbox__stage')
  buehneEl.getBoundingClientRect = () => /** @type {DOMRect} */ ({ left: 0, top: 0, width: 1000, height: 800, right: 1000, bottom: 800, x: 0, y: 0 })
  anbinden(b)
  return { b, d, karten: [...b.querySelectorAll('.ausloeser')], galerie: b.querySelector('.galerie'), ebene: d.querySelector('.nc-lightbox__layer'), buehneEl }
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
      // Lightbox: die Leertaste tut nichts; Theater: Autoplay an und aus
      const { d, galerie } = offen(1)
      const e = taste(d.querySelector('.nc-lightbox__stage'), ' ')
      expect(d.open).toBe(true)
      expect(zaehler(d)).toBe('Bild 2 von 3')
      expect(e.defaultPrevented).toBe(false)
      knopf(d, 'close').click()
      galerie.click()
      const play = knopf(d, 'play')
      const an = taste(d.querySelector('.nc-lightbox__stage'), ' ')
      expect(an.defaultPrevented).toBe(true)
      expect(play.getAttribute('aria-pressed')).toBe('true')
      taste(d.querySelector('.nc-lightbox__stage'), ' ')
      expect(play.getAttribute('aria-pressed')).toBe('false')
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
  const klick = (el, detail = 1) => (el.querySelector('.nc-lightbox__layer') || el).dispatchEvent(new MouseEvent('click', { bubbles: true, detail, clientX: 500, clientY: 400 }))

  it('Mausklick zoomt auf 250 % am Zeiger, ein zweiter zurueck auf 100 % (08.12.2026)', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    klick(buehneEl)
    expect(stufe(d)).toBe('250 %')
    expect(buehneEl.classList.contains('is-zoomed')).toBe(true)
    klick(buehneEl)
    expect(stufe(d)).toBe('100 %')
  })

  it('Mausklick neben das Bild (Buehne) zoomt nicht', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    buehneEl.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1, clientX: 5, clientY: 5 }))
    expect(stufe(d)).toBe('100 %')
  })

  it('Doppelklick zaehlt als ein Klick', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    klick(buehneEl, 1); klick(buehneEl, 2)
    expect(stufe(d)).toBe('250 %')
    klick(buehneEl, 1); klick(buehneEl, 2)
    expect(stufe(d)).toBe('100 %')
  })

  it('Ziehen im gezoomten Bild traegt is-dragging und passt danach nicht ein', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    klick(buehneEl)
    const maus = (typ, x) => buehneEl.dispatchEvent(new PointerEvent(typ, { bubbles: true, pointerId: 1, pointerType: 'mouse', button: 0, clientX: x, clientY: 400 }))
    maus('pointerdown', 500); maus('pointermove', 440)
    expect(buehneEl.classList.contains('is-dragging')).toBe(true)
    maus('pointerup', 440); klick(buehneEl)
    expect(buehneEl.classList.contains('is-dragging')).toBe(false)
    expect(stufe(d)).toBe('250 %')
  })

  it('Doppeltipp (zweimal tippen innerhalb 300 ms) zoomt wie der Mausklick', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    zeiger(buehneEl, 'pointerdown', 500, 400); zeiger(buehneEl, 'pointerup', 500, 400)
    zeiger(buehneEl, 'pointerdown', 502, 401); zeiger(buehneEl, 'pointerup', 502, 401)
    expect(stufe(d)).toBe('250 %')
  })

  it('Doppeltipp mit nachfolgendem Klick des Browsers zoomt nur einmal (I29 Phase 5)', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    zeiger(buehneEl, 'pointerdown', 500, 400); zeiger(buehneEl, 'pointerup', 500, 400)
    zeiger(buehneEl, 'pointerdown', 502, 401); zeiger(buehneEl, 'pointerup', 502, 401)
    // Der Browser feuert nach dem Tippen zusaetzlich click
    klick(buehneEl)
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

// --------------------------------------------------------------------------
// Phase 3: Morph (V2), Minikarte (V4), Detailpunkte (V3)
// --------------------------------------------------------------------------
const sichtbar = (el, r = { left: 100, top: 100, width: 400, height: 200 }) => {
  el.getBoundingClientRect = () => /** @type {DOMRect} */ ({ ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top })
}

describe('Lightbox: Morph (V2)', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })

  it('sichtbare Karte: Bild fliegt von der Karte in die Mitte, Kartenbild solange versteckt', () => {
    const { d, karten, ebene } = aufbau()
    sichtbar(karten[0])
    const kartenbild = karten[0].querySelector('img')
    karten[0].click()
    expect(d.classList.contains('is-opening')).toBe(true)
    expect(d.classList.contains('is-pop')).toBe(false)
    expect(kartenbild.style.visibility).toBe('hidden')
    expect(ebene.classList.contains('is-animated')).toBe(true)
    expect(ebene.style.transform).toBe('translate(48px, 174px) scale(0.452)')
    vi.advanceTimersByTime(520)
    expect(d.classList.contains('is-opening')).toBe(false)
    expect(kartenbild.style.visibility).toBe('')
  })

  it('Lupe ohne eigenes Bild (Story Gallery): Bild fliegt vom Bild daneben, nicht vom Knopf (I29 Phase 6)', () => {
    const dialog = lightboxMarkup({ inline: false, attrs: ' id="lb"' })
    const b = buehne(`<div><div class="medium"><img src="/karte.jpg" alt=""><button type="button" class="lupe" aria-controls="lb" aria-haspopup="dialog" data-lightbox-src="/gross.jpg" data-lightbox-breite="2000" data-lightbox-hoehe="1000" data-lightbox-titel="Karte">Lupe</button></div>${dialog}</div>`)
    const d = /** @type {HTMLDialogElement} */ (b.querySelector('dialog.nc-lightbox'))
    d.querySelector('.nc-lightbox__stage').getBoundingClientRect = () => /** @type {DOMRect} */ ({ left: 0, top: 0, width: 1000, height: 800, right: 1000, bottom: 800, x: 0, y: 0 })
    anbinden(b)
    const lupe = /** @type {HTMLElement} */ (b.querySelector('.lupe'))
    const kartenbild = /** @type {HTMLImageElement} */ (b.querySelector('.medium img'))
    sichtbar(lupe, { left: 460, top: 110, width: 36, height: 36 })
    sichtbar(kartenbild)
    lupe.click()
    expect(d.classList.contains('is-opening')).toBe(true)
    expect(kartenbild.style.visibility).toBe('hidden')
    expect(/** @type {HTMLElement} */ (d.querySelector('.nc-lightbox__layer')).style.transform).toBe('translate(48px, 174px) scale(0.452)')
    vi.advanceTimersByTime(520)
    expect(kartenbild.style.visibility).toBe('')
  })

  it('Schliessen fliegt zurueck zur Karte und schliesst danach', () => {
    const { b, d, karten, ebene } = aufbau()
    sichtbar(karten[0])
    const zu = sammle(b, 'lightbox-close')
    karten[0].click()
    vi.advanceTimersByTime(520)
    knopf(d, 'close').click()
    expect(d.open).toBe(true)
    expect(d.classList.contains('is-closing')).toBe(true)
    // Karte bei (100, 100) mit 400 px Breite: Faktor 400 / 2000
    expect(ebene.style.transform).toBe('translate(100px, 100px) scale(0.2)')
    vi.advanceTimersByTime(520)
    expect(d.open).toBe(false)
    expect(d.classList.contains('is-closing')).toBe(false)
    expect(zu[0].detail.reason).toBe('close-button')
    expect(karten[0].querySelector('img').style.visibility).toBe('')
  })

  it('ohne sichtbare Karte kein Morph, sondern Einblenden; Schliessen sofort', () => {
    const { d, karten } = aufbau()
    karten[0].click()
    expect(d.classList.contains('is-opening')).toBe(false)
    expect(d.classList.contains('is-pop')).toBe(true)
    knopf(d, 'close').click()
    expect(d.open).toBe(false)
  })

  it('bei reduzierter Bewegung weder Flug noch Einblenden', () => {
    window.matchMedia = vi.fn((q) => ({ matches: q === '(prefers-reduced-motion: reduce)' }))
    const { d, karten } = aufbau()
    sichtbar(karten[0])
    karten[0].click()
    expect(d.classList.contains('is-opening')).toBe(false)
    expect(d.classList.contains('is-pop')).toBe(false)
    expect(karten[0].querySelector('img').style.visibility).toBe('')
    knopf(d, 'close').click()
    expect(d.open).toBe(false)
  })
})

describe('Lightbox: Minikarte (V4)', () => {
  const minikarte = (d) => d.querySelector('.nc-lightbox__minimap')
  const rahmen = (d) => d.querySelector('.nc-lightbox__minimap-frame')

  it('erscheint ab 1,05-fach eingepasst, Rahmen = Ausschnitt in Prozent', () => {
    const { d, karten } = aufbau()
    karten[0].click()
    expect(minikarte(d).classList.contains('is-visible')).toBe(false)
    taste(knopf(d, 'close'), '+')
    taste(knopf(d, 'close'), '+')
    expect(minikarte(d).classList.contains('is-visible')).toBe(true)
    // k = 0,452 × 2,25 = 1,017: Bild 2034 × 1017 px, Flaeche 1000 × 800
    const k = 0.452 * 2.25
    const breite = 1000 / (2000 * k) * 100
    const hoehe = 800 / (1000 * k) * 100
    const r = rahmen(d).style
    expect(parseFloat(r.width)).toBeCloseTo(breite, 1)
    expect(parseFloat(r.height)).toBeCloseTo(hoehe, 1)
    // zur Mitte gezoomt: Ausschnitt mittig
    expect(parseFloat(r.left)).toBeCloseTo((100 - breite) / 2, 1)
    expect(parseFloat(r.top)).toBeCloseTo((100 - hoehe) / 2, 1)
    expect(minikarte(d).querySelector('img').getAttribute('src')).toBe('/bild-1-2400.webp')
  })

  it('Schwelle genau bei 1,05: 1,04-fach verborgen, 1,06-fach sichtbar', () => {
    const { d, karten, buehneEl } = aufbau()
    karten[0].click()
    // Mausrad: Faktor exp(−deltaY × 0,0018)
    const rad = (f) => buehneEl.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: -Math.log(f) / 0.0018, clientX: 300, clientY: 300 }))
    rad(1.04)
    expect(minikarte(d).classList.contains('is-visible')).toBe(false)
    rad(1.06 / 1.04)
    expect(minikarte(d).classList.contains('is-visible')).toBe(true)
  })

  it('Klick zentriert den Ausschnitt auf die Stelle', () => {
    const { d, karten, ebene } = aufbau()
    karten[0].click()
    taste(knopf(d, 'close'), '+')
    taste(knopf(d, 'close'), '+')
    const m = minikarte(d)
    m.getBoundingClientRect = () => /** @type {DOMRect} */ ({ left: 800, top: 600, width: 200, height: 100, right: 1000, bottom: 700, x: 800, y: 600 })
    // linkes oberes Viertel des Bildes (25 % / 25 %)
    m.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 850, clientY: 625 }))
    const k = 0.452 * 2.25
    const x = Math.min(0, Math.max(1000 - 2000 * k, 500 - 0.25 * 2000 * k))
    const y = Math.min(0, Math.max(800 - 1000 * k, 400 - 0.25 * 1000 * k))
    const [, tx, ty] = ebene.style.transform.match(/translate\(([-\d.]+)px, ([-\d.]+)px\)/)
    expect(Number(tx)).toBeCloseTo(x, 1)
    expect(Number(ty)).toBeCloseTo(y, 1)
  })
})

describe('Lightbox: Detailpunkte (V3)', () => {
  const PUNKTE = [{ x: 20, y: 30, text: 'Suche' }, { x: 70, y: 60, text: 'Aufmacher' }]
  const punkte = (d) => [...d.querySelectorAll('.nc-lightbox__punkt')]

  it('aus data-lightbox-punkte: Knopf mit aria-label, Lage in Prozent', () => {
    const { d, karten } = aufbau({ punkte: { 0: PUNKTE } })
    karten[0].click()
    const p = punkte(d)
    expect(p).toHaveLength(2)
    expect(p[0].tagName).toBe('BUTTON')
    expect(p[0].getAttribute('aria-label')).toBe('Detail 1: Suche')
    expect(p[1].style.left).toBe('70%')
    expect(p[1].style.top).toBe('60%')
    expect(knopf(d, 'punkte').disabled).toBe(false)
  })

  it('hoechstens drei; ungueltige verworfen', () => {
    const roh = [{ x: 10, y: 10, text: 'a' }, { x: 120, y: 10, text: 'zu weit' }, { x: 'x', y: 1, text: 'b' }, { x: 5, y: 5, text: '' }, { x: 1, y: 2, text: 'c' }, { x: 3, y: 4, text: 'd' }, { x: 9, y: 9, text: 'e' }]
    const { d, karten } = aufbau({ punkte: { 0: roh } })
    karten[0].click()
    expect(punkte(d).map((p) => p.getAttribute('aria-label'))).toEqual(['Detail 1: a', 'Detail 2: c', 'Detail 3: d'])
  })

  it('Bild ohne Punkte: Knopf in der Leiste deaktiviert, keine Punkte', () => {
    const { d, karten } = aufbau({ punkte: { 0: PUNKTE } })
    karten[1].click()
    expect(punkte(d)).toHaveLength(0)
    expect(knopf(d, 'punkte').disabled).toBe(true)
    knopf(d, 'previous').click()
    expect(punkte(d)).toHaveLength(2)
    expect(knopf(d, 'punkte').disabled).toBe(false)
  })

  it('Klick zoomt auf den Punkt (2,6-fach), Hinweis zeigt Text; lightbox-punkt wie im Recipe', () => {
    const { b, d, karten } = aufbau({ punkte: { 0: PUNKTE } })
    const ev = sammle(b, 'lightbox-punkt')
    karten[0].click()
    taste(knopf(d, 'close'), 'h')
    punkte(d)[1].click()
    expect(stufe(d)).toBe('260 %')
    expect(punkte(d)[1].classList.contains('is-active')).toBe(true)
    const hinweis = d.querySelector('.nc-lightbox__hint')
    expect(hinweis.classList.contains('is-visible')).toBe(true)
    expect(d.querySelector('.nc-lightbox__hint-text').textContent).toBe('2/2 · Aufmacher')
    expect(ev).toHaveLength(1)
    passtZumRecipe('lightbox', ev[0])
    expect(ev[0].detail).toEqual({ index: 1 })
  })

  it('„Nächster Punkt“ fuehrt rundum weiter; Einpassen blendet den Hinweis aus', () => {
    const { d, karten } = aufbau({ punkte: { 0: PUNKTE } })
    karten[0].click()
    punkte(d)[1].click()
    d.querySelector('.nc-lightbox__hint-next').click()
    expect(punkte(d)[0].classList.contains('is-active')).toBe(true)
    expect(punkte(d)[1].classList.contains('is-active')).toBe(false)
    expect(d.querySelector('.nc-lightbox__hint-text').textContent).toBe('1/2 · Suche')
    knopf(d, 'fit').click()
    expect(d.querySelector('.nc-lightbox__hint').classList.contains('is-visible')).toBe(false)
    expect(punkte(d).some((p) => p.classList.contains('is-active'))).toBe(false)
  })
})

// --------------------------------------------------------------------------
// Phase 4: Theatermodus mit Filmstreifen (V6), Autoplay (V7)
// --------------------------------------------------------------------------
describe('Lightbox: Theatermodus (V6)', () => {
  const daumen = (d) => [...d.querySelectorAll('.nc-lightbox__thumb')]
  const aktuell = (d) => daumen(d).findIndex((t) => t.getAttribute('aria-current') === 'true')

  it('„Galerie im Vollbild“ oeffnet das Theater beim ersten Bild; lightbox-open mit view theater', () => {
    const { b, d, galerie } = aufbau()
    const auf = sammle(b, 'lightbox-open')
    galerie.click()
    expect(d.open).toBe(true)
    expect(d.classList.contains('nc-lightbox--theater')).toBe(true)
    expect(zaehler(d)).toBe('Bild 1 von 3')
    expect(auf[0].detail).toEqual({ index: 0, view: 'theater' })
    expect(d.querySelector('.nc-lightbox__number').textContent).toBe('1 / 3')
    expect(d.querySelector('.nc-lightbox__aside .nc-lightbox__heading').textContent).toBe('Erste Karte')
    expect(d.querySelector('.nc-lightbox__aside .nc-lightbox__text').textContent).toBe('Text eins')
    // Fokus auf Autoplay: die Leertaste loest dort den Knopf aus
    expect(document.activeElement).toBe(knopf(d, 'play'))
  })

  it('Filmstreifen: ein Knopf je Bild mit aria-label, das gezeigte mit aria-current', () => {
    const { d, galerie } = aufbau()
    galerie.click()
    const t = daumen(d)
    expect(t).toHaveLength(3)
    expect(t[1].tagName).toBe('BUTTON')
    expect(t[1].getAttribute('aria-label')).toBe('Bild 2: Zweite Karte')
    expect(t[1].querySelector('img').getAttribute('src')).toBe('/bild-2-800.webp')
    expect(t[1].querySelector('img').getAttribute('alt')).toBe('')
    expect(aktuell(d)).toBe(0)
    knopf(d, 'next').click()
    expect(aktuell(d)).toBe(1)
    expect(t.filter((x) => x.getAttribute('aria-current') === 'true')).toHaveLength(1)
  })

  it('Klick auf ein Vorschaubild zeigt es; lightbox-change', () => {
    const { b, d, galerie } = aufbau()
    const wechsel = sammle(b, 'lightbox-change')
    galerie.click()
    daumen(d)[2].click()
    expect(zaehler(d)).toBe('Bild 3 von 3')
    expect(d.querySelector('.nc-lightbox__number').textContent).toBe('3 / 3')
    expect(aktuell(d)).toBe(2)
    expect(wechsel.at(-1).detail).toEqual({ index: 2 })
  })

  it('Knopf in der Lightbox wechselt ins Theater beim selben Bild', () => {
    const { d, karten } = aufbau()
    karten[1].click()
    const t = knopf(d, 'theater')
    expect(t.getAttribute('aria-label')).toBe('Ganze Galerie im Vollbild')
    t.click()
    expect(d.classList.contains('nc-lightbox--theater')).toBe(true)
    expect(aktuell(d)).toBe(1)
    expect(t.getAttribute('aria-label')).toBe('Browser-Vollbild')
  })

  it('eine Karte oeffnet danach wieder die Lightbox', () => {
    const { d, karten, galerie } = aufbau()
    galerie.click()
    knopf(d, 'close').click()
    karten[2].click()
    expect(d.classList.contains('nc-lightbox--theater')).toBe(false)
    expect(knopf(d, 'theater').getAttribute('aria-label')).toBe('Ganze Galerie im Vollbild')
  })

  it('Browser-Vollbild am Dialog auf Wunsch; ohne API ist der Knopf im Theater ausgeblendet', () => {
    const { d, galerie } = aufbau()
    const voll = vi.fn(() => Promise.resolve())
    d.requestFullscreen = voll
    galerie.click()
    expect(knopf(d, 'theater').hidden).toBe(false)
    knopf(d, 'theater').click()
    expect(voll).toHaveBeenCalledTimes(1)
    knopf(d, 'close').click()

    const ohne = aufbau({ id: 'lb2' })
    ohne.d.requestFullscreen = undefined
    ohne.galerie.click()
    expect(knopf(ohne.d, 'theater').hidden).toBe(true)
  })
})

describe('Lightbox: Autoplay (V7)', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })
  const balken = (d) => Number(d.style.getPropertyValue('--_lightbox-progress') || 0)

  it('Autoplay startet nie von selbst', () => {
    const { d, galerie } = aufbau()
    galerie.click()
    vi.advanceTimersByTime(30000)
    expect(zaehler(d)).toBe('Bild 1 von 3')
    expect(knopf(d, 'play').getAttribute('aria-pressed')).toBe('false')
  })

  it('Knopf startet: alle 6 s weiter, Balken laeuft, Beschriftung wechselt; lightbox-play wie im Recipe', () => {
    const { b, d, galerie } = aufbau()
    const ev = sammle(b, 'lightbox-play')
    galerie.click()
    const play = knopf(d, 'play')
    expect(play.getAttribute('aria-label')).toBe('Automatisch weiterblättern')
    play.click()
    expect(play.getAttribute('aria-pressed')).toBe('true')
    expect(play.getAttribute('aria-label')).toBe('Anhalten')
    passtZumRecipe('lightbox', ev[0])
    expect(ev[0].detail).toEqual({ laeuft: true })
    vi.advanceTimersByTime(3000)
    expect(balken(d)).toBeGreaterThan(0.4)
    expect(balken(d)).toBeLessThan(0.6)
    vi.advanceTimersByTime(3000)
    expect(zaehler(d)).toBe('Bild 2 von 3')
    expect(balken(d)).toBeLessThan(0.1)
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 1 von 3')
    play.click()
    expect(play.getAttribute('aria-label')).toBe('Automatisch weiterblättern')
    expect(ev.at(-1).detail).toEqual({ laeuft: false })
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 1 von 3')
  })

  it('Zeigerdruck haelt an', () => {
    const { b, d, galerie, buehneEl } = aufbau()
    const ev = sammle(b, 'lightbox-play')
    galerie.click()
    knopf(d, 'play').click()
    zeiger(buehneEl, 'pointerdown', 500, 400)
    expect(knopf(d, 'play').getAttribute('aria-pressed')).toBe('false')
    expect(ev.at(-1).detail).toEqual({ laeuft: false })
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 1 von 3')
  })

  it('eine Taste haelt an; Escape schliesst und haelt an', () => {
    const { d, galerie } = aufbau()
    galerie.click()
    knopf(d, 'play').click()
    taste(knopf(d, 'close'), 'ArrowRight')
    expect(zaehler(d)).toBe('Bild 2 von 3')
    expect(knopf(d, 'play').getAttribute('aria-pressed')).toBe('false')
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 2 von 3')
    knopf(d, 'play').click()
    taste(knopf(d, 'close'), 'Escape')
    expect(d.open).toBe(false)
    expect(knopf(d, 'play').getAttribute('aria-pressed')).toBe('false')
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 2 von 3')
  })

  it('Enter auf „Anhalten“ haelt an und startet nicht neu', () => {
    const { d, galerie } = aufbau()
    galerie.click()
    const play = knopf(d, 'play')
    play.click()
    // taste(): erst keydown, dann der Klick am Knopf wie im Browser
    taste(play, 'Enter')
    expect(play.getAttribute('aria-pressed')).toBe('false')
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 1 von 3')
  })

  it('abbinden haelt das laufende Autoplay an', () => {
    const { b, d, galerie } = aufbau()
    galerie.click()
    knopf(d, 'play').click()
    abbinden(b)
    vi.advanceTimersByTime(12000)
    expect(zaehler(d)).toBe('Bild 1 von 3')
  })

  it('ausserhalb des Theaters: Filmstreifen leer, Autoplay-Knopf versteckt; im Theater die Zoomknoepfe', () => {
    const { d, karten, galerie } = aufbau()
    galerie.click()
    expect(knopf(d, 'play').hidden).toBe(false)
    // im Theater sind die Zoomknoepfe ausgeblendet, also nicht im Tab-Weg
    expect(['zoom-out', 'zoom-in', 'fit'].map((a) => knopf(d, a).hidden)).toEqual([true, true, true])
    knopf(d, 'close').click()
    karten[0].click()
    expect(d.querySelectorAll('.nc-lightbox__thumb')).toHaveLength(0)
    expect(knopf(d, 'play').hidden).toBe(true)
    expect(['zoom-out', 'zoom-in', 'fit'].map((a) => knopf(d, a).hidden)).toEqual([false, false, false])
  })

  it('reduzierte Bewegung: kein Balkenlauf, Weiterblaettern bleibt', () => {
    window.matchMedia = vi.fn((q) => ({ matches: q === '(prefers-reduced-motion: reduce)' }))
    const { d, galerie } = aufbau()
    galerie.click()
    knopf(d, 'play').click()
    vi.advanceTimersByTime(3000)
    expect(balken(d)).toBe(0)
    vi.advanceTimersByTime(3000)
    expect(zaehler(d)).toBe('Bild 2 von 3')
  })
})

// --------------------------------------------------------------------------
// Phase 5: Story Gallery — ganze Karte als Flaeche (Einstieg A), Kopien im
// Endlos-Modus, Fokus-Falle ohne unsichtbare Knoepfe
// --------------------------------------------------------------------------
describe('Lightbox: Karte als Flaeche, Kopien (I29 Phase 5)', () => {
  const karte = (n, { flaeche = true, kopie = false } = {}) => `<li class="karte"${flaeche ? ' data-lightbox-flaeche' : ''}${kopie ? ' aria-hidden="true"' : ''}>
    <img src="/bild-${n}-800.webp" alt=""><input type="range" aria-label="Regler"><span class="text">Karte ${n}</span>
    <button type="button" class="lupe" aria-controls="lb" aria-label="Bild ${n} vergrößern" data-lightbox-src="/bild-${n}-800.webp" data-lightbox-breite="2000" data-lightbox-hoehe="1000" data-lightbox-titel="Titel ${n}"></button></li>`
  const bau = (html) => {
    const b = buehne(`<ul>${html}</ul>${lightboxMarkup({ inline: false, attrs: ' id="lb"' })}`)
    const d = b.querySelector('dialog.nc-lightbox')
    d.querySelector('.nc-lightbox__stage').getBoundingClientRect = () => /** @type {DOMRect} */ ({ left: 0, top: 0, width: 1000, height: 800, right: 1000, bottom: 800, x: 0, y: 0 })
    anbinden(b)
    return { b, d, karten: [...b.querySelectorAll('.karte')] }
  }

  it('Klick auf das Bild oeffnet, auf Text und Rand nicht (08.12.2026)', () => {
    const { d, karten } = bau(karte(1) + karte(2))
    karten[1].querySelector('.text').click()
    karten[1].click()
    expect(d.open).toBe(false)
    karten[1].querySelector('img').click()
    expect(d.open).toBe(true)
    expect(zaehler(d)).toBe('Bild 2 von 2')
    knopf(d, 'close').click()
    // Fokus kehrt zum Ausloeser (Lupe) zurueck
    expect(document.activeElement).toBe(karten[1].querySelector('.lupe'))
  })

  it('Nach dem Klick auf das Bild bleibt die Lupe ohne Rahmen, bis der Fokus sie verlaesst (08.12.2026)', () => {
    const { d, karten } = bau(karte(1) + karte(2))
    const lupe = karten[0].querySelector('.lupe')
    karten[0].querySelector('img').click()
    knopf(d, 'close').click()
    expect(document.activeElement).toBe(lupe)
    expect(lupe.hasAttribute('data-lightbox-still')).toBe(true)
    lupe.blur()
    expect(lupe.hasAttribute('data-lightbox-still')).toBe(false)
    // Ueber die Lupe selbst (Enter) geoeffnet: der Rahmen bleibt
    lupe.focus()
    lupe.click()
    knopf(d, 'close').click()
    expect(document.activeElement).toBe(lupe)
    expect(lupe.hasAttribute('data-lightbox-still')).toBe(false)
  })

  it('Bedienbares in der Karte und Karten ohne Flaeche oeffnen nicht', () => {
    const { d, karten } = bau(karte(1) + karte(2, { flaeche: false }))
    karten[0].querySelector('input').click()
    expect(d.open).toBe(false)
    karten[1].querySelector('img').click()
    expect(d.open).toBe(false)
    karten[1].querySelector('.lupe').click()
    expect(d.open).toBe(true)
  })

  it('Spur mit tabindex (Story Gallery) um die Karten hindert das Oeffnen nicht', () => {
    const b = buehne(`<div class="spur" tabindex="0"><ul>${karte(1)}</ul></div>${lightboxMarkup({ inline: false, attrs: ' id="lb"' })}`)
    const d = b.querySelector('dialog.nc-lightbox')
    anbinden(b)
    b.querySelector('img').click()
    expect(d.open).toBe(true)
  })

  it('Kopien (aria-hidden) zaehlen nicht mit; ihre Lupe oeffnet das Original', () => {
    const { d, b } = bau(karte(1) + karte(2) + karte(3) + karte(1, { kopie: true }) + karte(2, { kopie: true }))
    const kopien = [...b.querySelectorAll('.karte[aria-hidden] .lupe')]
    kopien[1].click()
    expect(d.open).toBe(true)
    expect(zaehler(d)).toBe('Bild 2 von 3')
  })
})

describe('Lightbox: Fokus-Falle ohne unsichtbare Knoepfe (I29 Phase 5)', () => {
  it('Minikarte und Hinweis tragen hidden, solange sie nicht zu sehen sind', () => {
    const { d, karten } = aufbau({ punkte: { 0: [{ x: 20, y: 30, text: 'Suche' }] } })
    karten[0].click()
    const minikarte = d.querySelector('.nc-lightbox__minimap')
    const hinweis = d.querySelector('.nc-lightbox__hint')
    expect(minikarte.hidden).toBe(true)
    expect(hinweis.hidden).toBe(true)
    d.querySelector('.nc-lightbox__punkt').click()
    expect(minikarte.hidden).toBe(false)
    expect(hinweis.hidden).toBe(false)
    knopf(d, 'fit').click()
    expect(minikarte.hidden).toBe(true)
    expect(hinweis.hidden).toBe(true)
  })
})

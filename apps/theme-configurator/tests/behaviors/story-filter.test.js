/**
 * Story filter (I30, 02.12.2026): industry filter of the success-story grid
 * (data/story-raster-recipe.json). Markup as the website Twig renders it:
 * chip group [data-story-filter] (hidden without script, counts rendered by
 * the server) above the grid; buttons with data-branche and aria-controls;
 * cards carry data-branche.
 */
import { describe, it, expect, afterEach } from 'vitest'
import { anbinden, abbinden, BEHAVIORS, NUR_AUSDRUECKLICH } from 'neo-behaviors'
import { buehne, sammle, passtZumRecipe, taste } from './_helfer.js'

afterEach(() => { document.body.innerHTML = '' })

const karte = (name, branche) => `<article class="nc-card nc-card--story" data-branche="${branche}"><h3 class="nc-card__title">${name}</h3></article>`
const chip = (label, branche, n, an = false) =>
  `<button type="button" class="nc-chip" aria-pressed="${an}" aria-controls="r1" data-branche="${branche}"><span class="nc-chip__label">${label}</span> <span class="nc-chip__count">${n}</span></button>`
const markup = (lang = 'de') => `<section class="nc-story-raster" lang="${lang}">
<div class="nc-story-raster__filter nc-chip-group" role="group" aria-label="Nach Branche filtern" data-story-filter hidden>
  ${chip('Alle', '', 4, true)}${chip('Industrie', 'Industrie', 2)}${chip('Medien', 'Medien', 1)}${chip('Soziales', 'Soziales', 1)}
</div>
<div class="nc-story-raster__grid" id="r1">${karte('Festo', 'Industrie')}${karte('Ringier', 'Medien')}${karte('Trench', 'Industrie')}${karte('AWO', 'Soziales')}</div></section>`

function bau (lang) {
  const b = buehne(markup(lang))
  const wurzel = b.querySelector('[data-story-filter]')
  const ereignisse = sammle(wurzel, 'story-filter')
  anbinden(b, ['story-filter'])
  return { b, wurzel, ereignisse, knoepfe: [...wurzel.querySelectorAll('button')], karten: [...b.querySelectorAll('.nc-card')] }
}

describe('story-filter', () => {
  it('website component: nurAusdruecklich, recipe story-raster', () => {
    expect(NUR_AUSDRUECKLICH).toContain('story-filter')
    expect(BEHAVIORS['story-filter'].recipes).toEqual(['story-raster'])
  })

  it('without binding the group stays hidden and every card shows', () => {
    const b = buehne(markup())
    expect(b.querySelector('[data-story-filter]').hidden).toBe(true)
    expect([...b.querySelectorAll('.nc-card')].every((k) => !k.hidden)).toBe(true)
  })

  it('binding shows the group and adds a polite live region', () => {
    const { wurzel } = bau()
    expect(wurzel.hidden).toBe(false)
    expect(wurzel.nextElementSibling.getAttribute('aria-live')).toBe('polite')
  })

  it('an industry hides the other cards; event and announced count', () => {
    const { wurzel, knoepfe, karten, ereignisse } = bau()
    knoepfe[1].click()
    expect(knoepfe.map((k) => k.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false', 'false'])
    expect(karten.map((k) => k.hidden)).toEqual([false, true, false, true])
    expect(wurzel.nextElementSibling.textContent).toBe('2 Stories in Industrie')
    expect(ereignisse.at(-1).detail).toEqual({ branche: 'Industrie', count: 2 })
    passtZumRecipe('story-raster', ereignisse.at(-1))
  })

  it('one story: singular; “all” shows every card again', () => {
    const { wurzel, knoepfe, karten, ereignisse } = bau()
    knoepfe[2].click()
    expect(wurzel.nextElementSibling.textContent).toBe('1 Story in Medien')
    knoepfe[0].click()
    expect(karten.every((k) => !k.hidden)).toBe(true)
    expect(wurzel.nextElementSibling.textContent).toBe('4 Stories')
    expect(ereignisse.at(-1).detail).toEqual({ branche: '', count: 4 })
  })

  it('the count chip matches the cards it shows', () => {
    const { knoepfe, karten } = bau()
    for (const k of knoepfe) {
      k.click()
      const gezeigt = karten.filter((c) => !c.hidden).length
      expect(Number(k.querySelector('.nc-chip__count').textContent)).toBe(gezeigt)
    }
  })

  it('keyboard: arrows, Home and End move the focus; Enter and Space stay native', () => {
    const { knoepfe } = bau()
    knoepfe[0].focus()
    taste(knoepfe[0], 'ArrowRight')
    expect(document.activeElement).toBe(knoepfe[1])
    taste(knoepfe[1], 'ArrowLeft')
    expect(document.activeElement).toBe(knoepfe[0])
    taste(knoepfe[0], 'End')
    expect(document.activeElement).toBe(knoepfe[3])
    taste(knoepfe[3], 'Home')
    expect(document.activeElement).toBe(knoepfe[0])
    taste(knoepfe[0], 'ArrowRight')
    taste(knoepfe[1], 'Space')
    expect(knoepfe[1].getAttribute('aria-pressed')).toBe('true')
    // every chip stays in the tab order (aria-pressed buttons, not a radio group)
    expect(knoepfe.every((k) => k.tabIndex === 0)).toBe(true)
  })

  it('English text by lang', () => {
    const { knoepfe, wurzel } = bau('en')
    knoepfe[1].click()
    expect(wurzel.nextElementSibling.textContent).toBe('2 stories in Industrie')
    knoepfe[2].click()
    expect(wurzel.nextElementSibling.textContent).toBe('1 story in Medien')
  })

  it('unbinding: group hidden, all cards visible, aria-pressed restored, live region removed', () => {
    const { b, wurzel, knoepfe, karten } = bau()
    knoepfe[2].click()
    abbinden(b, ['story-filter'])
    expect(wurzel.hidden).toBe(true)
    expect(karten.every((k) => !k.hidden)).toBe(true)
    expect(knoepfe.map((k) => k.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false', 'false'])
    expect(b.querySelector('[aria-live]')).toBe(null)
  })

  it('no grid found: nothing bound', () => {
    const b = buehne('<div data-story-filter hidden><button data-branche="" aria-controls="fehlt">Alle</button></div>')
    anbinden(b, ['story-filter'])
    expect(b.querySelector('[data-story-filter]').hidden).toBe(true)
  })
})

/**
 * Success-Story-Bausteine (I30) auf der Buehne: Markup aus data/markup, damit
 * die Werte nc-metric-row-*, nc-story-feature-*, nc-story-raster-*,
 * nc-story-page-*, nc-story-overview-* und nc-card-story-* in der Wirkungspruefung sichtbar sind.
 */
import { describe, it, expect } from 'vitest'
import { vorlageFuer, mitZusatzSpecimens } from '../../src/arena-templates/index.js'
import { normalisiereRecipe, specimenAnsicht } from '../../src/lib/recipe-arena.js'
import { rohesRecipe } from './_recipes.js'

const zellen = (id, specimenId) => {
  const recipe = normalisiereRecipe(mitZusatzSpecimens(rohesRecipe(id), id))
  return recipe.specimens.filter((sp) => !specimenId || sp.id === specimenId)
    .flatMap((sp) => specimenAnsicht(sp, recipe, id, vorlageFuer(id)).zeilen.flatMap((z) => z.zellen))
    .map((z) => { const d = document.createElement('div'); d.innerHTML = z.html; return d })
}

describe('Success-Story-Bausteine auf der Buehne', () => {
  it('metric-row: Leitzahl, Wert oben und kompakt im dunklen Block', () => {
    const [kopf, story, kompakt] = zellen('metric-row')
    expect(kopf.querySelector('dl.nc-metric-row:not(.nc-metric-row--value-first) .nc-metric-row__item--lead')).not.toBeNull()
    expect(story.querySelectorAll('dl.nc-metric-row--value-first .nc-metric-row__item').length).toBe(4)
    expect(kompakt.querySelector('.neo-dark-theme > dl.nc-metric-row--compact.nc-metric-row--value-first')).not.toBeNull()
  })

  it('story-feature: dunkel im Theme-Bereich, hell ohne', () => {
    const [dunkel, hell] = zellen('story-feature')
    expect(dunkel.querySelector('article.nc-story-feature.neo-dark-theme.neo-surface .nc-metric-row--compact')).not.toBeNull()
    expect(hell.querySelector('article.nc-story-feature')).not.toBeNull()
    expect(hell.querySelector('[class*="-theme"]')).toBeNull()
  })

  it('story-raster: Filter sichtbar und mit dem Raster verbunden, zweite Fassung ohne Filter', () => {
    const [mit, ohne] = zellen('story-raster')
    const filter = mit.querySelector('[data-story-filter]')
    expect(filter.hidden).toBe(false)
    for (const chip of filter.querySelectorAll('button')) expect(mit.querySelector(`#${chip.getAttribute('aria-controls')}`)).not.toBeNull()
    expect(ohne.querySelector('.nc-story-raster__filter')).toBeNull()
    expect(ohne.querySelectorAll('.nc-story-raster__grid > .nc-card--story').length).toBe(4)
  })

  it('story-page: ganze Seite aus dem Muster-Markup', () => {
    const [seite] = zellen('story-page')
    for (const teil of ['crumbs', 'header', 'metrics', 'chapters', 'quote', 'aside', 'more-grid', 'cta-button']) {
      expect(seite.querySelector(`article.t-story .t-story__${teil}`), teil).not.toBeNull()
    }
  })

  it('story-overview: Kopf mit Zahlen samt Filter, heller Kopf mit Leitgeschichte', () => {
    const [zahlen, leit] = zellen('story-overview')
    for (const teil of ['head.nc-hero', 'kicker', 'lead', 'metrics', 'note', 'body', 'cta-button']) {
      expect(zahlen.querySelector(`.t-story-overview .t-story-overview__${teil}`), teil).not.toBeNull()
    }
    expect(zahlen.querySelector('[data-story-filter]').hidden).toBe(false)
    expect(leit.querySelector('.t-story-overview__head--light')).not.toBeNull()
    expect(leit.querySelector('.t-story-overview__feature .nc-story-feature')).not.toBeNull()
  })

  it('card: Muster story als Zusatz-Specimen', () => {
    const [karte] = zellen('card', 'story')
    expect(karte.querySelector('article.nc-card.nc-card--story .nc-card__metric > .nc-card__metric-value')).not.toBeNull()
  })

  it('keine Bilder unter /assets/, ids je Zelle eindeutig', () => {
    for (const id of ['metric-row', 'story-feature', 'story-raster', 'story-page', 'story-overview']) {
      const alle = zellen(id)
      for (const z of alle) expect(z.innerHTML, id).not.toContain('src="/')
      const ids = alle.flatMap((z) => [...z.querySelectorAll('[id]')].map((e) => e.id))
      expect(new Set(ids).size, id).toBe(ids.length)
    }
  })
})

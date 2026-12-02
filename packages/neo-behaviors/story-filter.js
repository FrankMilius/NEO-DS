// @ts-check
// ==========================================================================
// Story filter — industry filter of the success-story grid
// (data/story-raster-recipe.json)
// ==========================================================================
// Website component (I30, 02.12.2026), modelled on logo-filter. Root: the
// chip group [data-story-filter] above the grid; every button carries
// data-branche ("" = all) and aria-controls = id of the grid. The counts in
// the chips (.nc-chip__count) come from the server; the behavior does not
// recount them.
//
//   - Without script the group stays [hidden] and every card shows.
//   - Binding shows the group. A click presses exactly one button
//     (aria-pressed) and hides the cards of other industries ([hidden]).
//   - Arrow keys, Home and End move the focus between the chips; Enter and
//     Space stay native (button). Every chip stays in the tab order.
//   - A polite live region after the group reports the result
//     ("2 Stories in Industrie" / "2 stories in Industrie", by lang).
//
// Event `story-filter` { branche, count } at the root after each change.
// Unbinding hides the group again, shows every card, restores aria-pressed
// and removes the live region.
// ==========================================================================
import { sende, zielFuerTaste } from './kern.js'
import { spracheVon } from './gallery.js'

export const TEXTS = {
  de: (/** @type {number} */ n, /** @type {string} */ b) => `${n} ${n === 1 ? 'Story' : 'Stories'}${b ? ` in ${b}` : ''}`,
  en: (/** @type {number} */ n, /** @type {string} */ b) => `${n} ${n === 1 ? 'story' : 'stories'}${b ? ` in ${b}` : ''}`
}

export const storyFilter = {
  id: 'story-filter',
  selektor: '[data-story-filter]',
  recipes: ['story-raster'],
  // Website component: in Drupal only via drupalSettings.neoBehaviors.nur
  nurAusdruecklich: true,
  /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
  binde (wurzel, signal) {
    const buttons = /** @type {HTMLButtonElement[]} */ ([...wurzel.querySelectorAll('button[data-branche]')])
    const doc = wurzel.ownerDocument
    const gridId = buttons[0] && buttons[0].getAttribute('aria-controls')
    const grid = gridId ? doc.getElementById(gridId) : null
    if (!buttons.length || !grid) return

    const cards = /** @type {HTMLElement[]} */ ([...grid.querySelectorAll('[data-branche]')])
    const pressedBefore = buttons.map((b) => b.getAttribute('aria-pressed'))
    const wasHidden = wurzel.hidden
    const text = TEXTS[/** @type {'de'|'en'} */ (spracheVon(wurzel))] || TEXTS.de

    const status = doc.createElement('p')
    status.className = 'u-sr-only'
    status.setAttribute('aria-live', 'polite')
    wurzel.after(status)
    wurzel.hidden = false

    signal.addEventListener('abort', () => {
      wurzel.hidden = wasHidden
      status.remove()
      for (const c of cards) c.hidden = false
      buttons.forEach((b, i) => {
        const v = pressedBefore[i]
        if (v === null) b.removeAttribute('aria-pressed')
        else b.setAttribute('aria-pressed', v)
      })
    })

    /** @param {HTMLButtonElement} pressed */
    const apply = (pressed) => {
      const branche = pressed.dataset.branche || ''
      for (const b of buttons) b.setAttribute('aria-pressed', String(b === pressed))
      let count = 0
      for (const c of cards) {
        c.hidden = branche !== '' && c.dataset.branche !== branche
        if (!c.hidden) count++
      }
      status.textContent = text(count, branche)
      sende(wurzel, 'story-filter', { branche, count })
    }

    for (const b of buttons) b.addEventListener('click', () => apply(b), { signal })

    wurzel.addEventListener('keydown', (e) => {
      const aktuell = /** @type {HTMLElement} */ (e.target).closest('button[data-branche]')
      if (!aktuell) return
      const ziel = zielFuerTaste(e.key, buttons, aktuell)
      if (!ziel) return
      e.preventDefault()
      ziel.focus()
    }, { signal })
  }
}

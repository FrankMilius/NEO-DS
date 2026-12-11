// KLICKPFAD-01 (11.12.2026): „Farbe ändern“ (KontrastBefunde.korrigieren) verlor den Modus des
// Befunds, sobald der Hash-Router die Sektion wechselte — setActiveSection setzt bearbeitungsModus
// auf den gemerkten Vorschaumodus der Zielsektion zurück. Im Browser kam es schlimmer: Der Watcher
// des Routers (Microtask) lief vor hashchange (Aufgabe) und schrieb die alte Sektion zurück in die URL.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { useThemeStore } from '../../src/stores/theme.js'
import { starteHashRouter } from '../../src/navigation/hash-router.js'
import KontrastBefunde from '../../src/components/drupal/KontrastBefunde.vue'

// Fenster-Double mit History-Stack wie in hash-router.test.js, dazu ein setzbares location.hash
// (happy-dom löst bei location.hash = … kein hashchange aus). asynchron: hashchange kommt wie im
// Browser als eigene Aufgabe, also nach den Microtasks (Vue-Watcher).
function erzeugeFenster (startHash, { asynchron = false } = {}) {
  const listener = { hashchange: new Set(), popstate: new Set() }
  const eintraege = [{ hash: startHash, state: null }]
  let index = 0
  const hashAus = (url) => { const i = url.indexOf('#'); return i < 0 ? '' : url.slice(i) }
  const feuere = (typ) => { for (const fn of [...listener[typ]]) fn({ type: typ }) }
  return {
    location: {
      pathname: '/', search: '',
      get hash () { return eintraege[index].hash },
      set hash (h) {
        eintraege.splice(index + 1); eintraege.push({ hash: h, state: null }); index++
        if (asynchron) setTimeout(() => feuere('hashchange'), 0)
        else feuere('hashchange')
      }
    },
    history: {
      get state () { return eintraege[index].state },
      get length () { return eintraege.length },
      pushState (state, _t, url) { eintraege.splice(index + 1); eintraege.push({ hash: hashAus(url), state }); index++ },
      replaceState (state, _t, url) { eintraege[index] = { hash: hashAus(url), state } },
      back () { if (index > 0) { index--; feuere('popstate'); feuere('hashchange') } }
    },
    addEventListener (typ, fn) { listener[typ]?.add(fn) },
    removeEventListener (typ, fn) { listener[typ]?.delete(fn) }
  }
}
const warte = (ms = 30) => new Promise((r) => setTimeout(r, ms))
const DUNKEL_BEFUND = { modus: 'dark', vordergrund: 'text-link', hintergrund: 'background-base', verhaeltnis: 2.1, mindestens: 4.5, bestanden: false }

describe('KLICKPFAD-01 „Farbe ändern“ behält den Modus des Befunds', () => {
  let store, stop, f
  function starte (optionen) {
    store = useThemeStore()
    for (const k of Object.keys(store.state.sectionPreviewModes)) delete store.state.sectionPreviewModes[k]
    store.setActiveThemeSet('neo')
    store.setActiveSection('component-button') // Dialog wurde auf einer anderen Sektion geöffnet
    store.setPreviewMode('light')
    f = erzeugeFenster('#/component/button', optionen)
    vi.stubGlobal('location', f.location)        // korrigieren() schreibt location.hash
    stop = starteHashRouter(store, { fenster: f }) // wie App.vue
  }
  async function klicke () {
    const w = mount(KontrastBefunde, { props: { befunde: [DUNKEL_BEFUND] } })
    await w.find('[data-test="kontrast-korrigieren-0"]').trigger('click')
    await warte()
  }
  afterEach(() => { stop?.(); vi.unstubAllGlobals() })

  describe('hashchange sofort', () => {
    beforeEach(() => starte())

    it('Dunkel-Befund: nach dem Sprung zu Farben wird der dunkle Wert bearbeitet', async () => {
      await klicke()
      expect(store.state.activeSection).toBe('foundation-colors')
      expect(store.state.bearbeitungsModus).toBe('dark')
    })

    it('Nebenwirkung: der gemerkte Modus der Ausgangssektion bleibt unverändert', async () => {
      await klicke()
      expect(store.state.sectionPreviewModes['component-button']).toBe('light')
    })
  })

  describe('hashchange wie im Browser (nach dem Watcher des Routers)', () => {
    beforeEach(() => starte({ asynchron: true }))

    it('Sprung kommt an: Farben, dunkler Wert, Ausgangssektion unverändert', async () => {
      await klicke()
      expect(store.state.activeSection).toBe('foundation-colors')
      expect(store.state.bearbeitungsModus).toBe('dark')
      expect(store.state.sectionPreviewModes['component-button']).toBe('light')
      expect(f.location.hash).toBe('#/foundation/colors?modus=dark')
    })

    it('ein Verlaufseintrag: „Zurück“ führt direkt zur Ausgangssektion', async () => {
      const vorher = f.history.length
      await klicke()
      expect(f.history.length).toBe(vorher + 1)
      f.history.back()
      expect(store.state.activeSection).toBe('component-button')
      expect(store.state.previewMode).toBe('light')
    })
  })
})

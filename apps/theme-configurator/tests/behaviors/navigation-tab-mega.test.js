/**
 * neo-behaviors: Hauptnavigation V3 Tab-Mega (navigation-tab-mega-recipe.json,
 * Entscheidung 03.10.2026 „Markup per Twig, Verhalten in neo-behaviors").
 * Gebunden wird an genau das Markup, das die Arena im Modus „Ausprobieren"
 * aus dem Recipe baut (src/arena-templates/navigation-tab-mega.js) — dasselbe
 * Markup rendert neo-nav.html.twig in Drupal. Jede Taste aus `keyboard` wird
 * geprueft, jedes Ereignis gegen `events`. Abgedeckt ist alles, was
 * neo_fe/js/neo-nav.js konnte, ausser dem Aufbau des Markups.
 */
import { describe, it, expect, afterEach, vi } from 'vitest'
import { anbinden, abbinden } from 'neo-behaviors'
import { lebendigesMarkup, zellenMarkup, buehne, taste, tastenAus, deckeTastenAb, sammle, passtZumRecipe } from './_helfer.js'
import { vorlageFuer } from '../../src/arena-templates/index.js'
import { normalisiereRecipe, specimenAnsicht } from '../../src/lib/recipe-arena.js'
import { rohesRecipe, WURZEL } from '../arena/_recipes.js'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ID = 'navigation-tab-mega'
// Erst loesen, dann leeren: sonst haengen Klick-Lauscher alter Instanzen am
// Dokument und greifen nach Panels, die es nicht mehr gibt (I28 Phase 2).
afterEach(() => { abbinden(document.body); document.body.innerHTML = ''; vi.useRealTimers() })
const aktiv = () => document.activeElement

/** Desktop- (Standard) oder Mobil-Instanz, gebunden. */
function aufbau ({ specimen = 'desktop-geschlossen', vorBinden, markup } = {}) {
  const b = buehne(`<button type="button" id="draussen">draussen</button>\n${markup ?? lebendigesMarkup(ID, specimen)}`)
  const kopf = b.querySelector('header.site-header[data-neo-nav]')
  vorBinden?.(kopf, b)
  anbinden(b)
  const $ = (s) => b.querySelector(s)
  const $$ = (s) => [...b.querySelectorAll(s)]
  const ziel = (el) => (el ? document.getElementById(el.getAttribute('aria-controls')) : null)
  const knoepfe = $$('.nav-btn')
  const menue = (art) => {
    const knopf = $(`.hdr-btn[id$="${art === 'sprache' ? 'langToggle' : 'themeToggle'}"]`)
    return { knopf, pop: ziel(knopf), optionen: [...ziel(knopf).querySelectorAll('.hdr-opt')] }
  }
  return {
    b, kopf, $, $$, ziel, knoepfe,
    mega: knoepfe[0],
    dropdown: knoepfe[1],
    panel: (k) => ziel(k),
    tabs: () => [...ziel(knoepfe[0]).querySelectorAll('[role="tab"]')],
    suche: $('.search-toggle'),
    band: ziel($('.search-toggle')),
    feld: $('.search-input'),
    sprache: menue('sprache'),
    ansicht: menue('ansicht'),
    burger: $('.burger'),
    drawer: ziel($('.burger')),
    draussen: $('#draussen')
  }
}
const istOffen = (panel) => !panel.hidden && panel.classList.contains('is-open')
const alleEreignisse = (el) => {
  const liste = []
  for (const name of ['panel', 'tab', 'search', 'menu', 'select', 'language', 'drawer', 'screen', 'hidden']) el.addEventListener(`navigation-tab-mega-${name}`, (e) => liste.push(e))
  return liste
}

describe('navigation-tab-mega: Startzustand', () => {
  it('Ausprobieren startet zu (auch bei offenen Specimens), Auto-Hide aus', () => {
    for (const sp of ['desktop-geschlossen', 'panel-offen', 'kopfleiste-offen', 'mobil']) {
      const d = aufbau({ specimen: sp })
      expect(d.kopf.getAttribute('data-neo-behavior')).toContain(ID)
      expect(d.kopf.dataset.neoNavAutohide).toBe('aus')
      expect(d.$$('.panel').every((p) => p.hidden && !p.classList.contains('is-open'))).toBe(true)
      expect(d.band.hidden).toBe(true)
      expect(d.sprache.pop.hidden && d.ansicht.pop.hidden).toBe(true)
      expect(d.drawer.classList.contains('is-open')).toBe(false)
      expect(d.$$('[aria-expanded="true"]')).toHaveLength(0)
      document.body.innerHTML = ''
    }
  })

  it('Markup aus dem Recipe: Panels, Tabs, Drawer-Bildschirme stehen fertig da (nichts wird gebaut)', () => {
    const vorher = lebendigesMarkup(ID, 'desktop-geschlossen')
    const d = aufbau()
    expect(d.$$('.panel')).toHaveLength(4)
    expect(d.$$('.m-screen')).toHaveLength(5)
    expect(d.$$('.m-row[aria-controls]').every((z) => d.ziel(z)?.classList.contains('m-screen'))).toBe(true)
    // Bis auf Zustandsattribute unveraendert
    expect(d.$$('*').length).toBe(buehne(vorher).querySelectorAll('*').length + 1)
  })

  it('abbinden loest alles: Klick wirkt nicht mehr', () => {
    const d = aufbau()
    abbinden(d.b)
    expect(d.kopf.hasAttribute('data-neo-behavior')).toBe(false)
    d.mega.click()
    expect(istOffen(d.panel(d.mega))).toBe(false)
  })
})

describe('navigation-tab-mega: Panels', () => {
  it('Klick oeffnet (hidden weg, .is-open, aria-expanded), erneuter Klick schliesst mit Fokus zurueck; [hidden] nach 200 ms', () => {
    vi.useFakeTimers()
    const d = aufbau()
    const ev = sammle(d.kopf, 'navigation-tab-mega-panel')
    d.mega.click()
    const p = d.panel(d.mega)
    expect(istOffen(p)).toBe(true)
    expect(d.mega.getAttribute('aria-expanded')).toBe('true')
    d.mega.click()
    expect(p.classList.contains('is-open')).toBe(false)
    expect(d.mega.getAttribute('aria-expanded')).toBe('false')
    expect(aktiv()).toBe(d.mega)
    expect(p.hidden).toBe(false)
    vi.advanceTimersByTime(200)
    expect(p.hidden).toBe(true)
    expect(ev.map((e) => e.detail)).toEqual([{ value: 'nav-loesungen', open: true }, { value: 'nav-loesungen', open: false }])
    for (const e of ev) passtZumRecipe(ID, e)
  })

  it('nur ein Panel; Oeffnen schliesst Such-Band und Kopfleisten-Menues', () => {
    const d = aufbau()
    d.mega.click()
    d.dropdown.click()
    expect(istOffen(d.panel(d.dropdown))).toBe(true)
    expect(d.panel(d.mega).classList.contains('is-open')).toBe(false)
    expect(d.mega.getAttribute('aria-expanded')).toBe('false')
    d.suche.click()
    expect(d.panel(d.dropdown).classList.contains('is-open')).toBe(false)
    d.sprache.knopf.click()
    expect(d.band.classList.contains('is-open')).toBe(false)
    d.mega.click()
    expect(d.sprache.pop.hidden).toBe(true)
    expect(istOffen(d.panel(d.mega))).toBe(true)
  })

  it('Klick ausserhalb schliesst; Klick im Panel nicht', () => {
    const d = aufbau()
    d.mega.click()
    d.panel(d.mega).querySelector('.link-grid').click()
    expect(istOffen(d.panel(d.mega))).toBe(true)
    d.draussen.click()
    expect(d.panel(d.mega).classList.contains('is-open')).toBe(false)
  })

  it('ein Panel offen haelt den Wiederoeffnen-Wettlauf aus (kein spaetes hidden)', () => {
    vi.useFakeTimers()
    const d = aufbau()
    d.mega.click(); d.mega.click(); d.mega.click()
    vi.advanceTimersByTime(300)
    expect(istOffen(d.panel(d.mega))).toBe(true)
  })
})

describe('navigation-tab-mega: Mega-Tabs', () => {
  it('Klick waehlt (aria-selected, roving tabindex, tabpanel per hidden); navigation-tab-mega-tab wie im Recipe', () => {
    const d = aufbau()
    d.mega.click()
    const [t1, t2] = d.tabs()
    const ev = sammle(d.kopf, 'navigation-tab-mega-tab')
    t2.click()
    expect(t2.getAttribute('aria-selected')).toBe('true')
    expect(t1.getAttribute('aria-selected')).toBe('false')
    expect([t1.tabIndex, t2.tabIndex]).toEqual([-1, 0])
    expect(d.ziel(t2).hidden).toBe(false)
    expect(d.ziel(t1).hidden).toBe(true)
    t2.click() // gleicher Tab: kein Ereignis
    expect(ev.map((e) => e.detail)).toEqual([{ value: t2.id, previousValue: t1.id }])
    passtZumRecipe(ID, ev[0])
    expect(istOffen(d.panel(d.mega))).toBe(true)
  })
})

describe('navigation-tab-mega: Such-Band', () => {
  it('Ausloeser oeffnet, Fokus ins Feld; Schliessen-Knopf schliesst, Fokus zurueck; Ereignisse', () => {
    const d = aufbau()
    const ev = sammle(d.kopf, 'navigation-tab-mega-search')
    d.suche.click()
    expect(istOffen(d.band)).toBe(true)
    expect(d.suche.getAttribute('aria-expanded')).toBe('true')
    expect(aktiv()).toBe(d.feld)
    d.band.querySelector('.search-close').click()
    expect(d.band.classList.contains('is-open')).toBe(false)
    expect(aktiv()).toBe(d.suche)
    d.suche.click(); d.suche.click()
    expect(ev.map((e) => e.detail.open)).toEqual([true, false, true, false])
    for (const e of ev) passtZumRecipe(ID, e)
  })

  it('Loeschen-Knopf nur mit Text; leert, meldet input und fokussiert das Feld', () => {
    const d = aufbau()
    const knopf = d.band.querySelector('.search-clear')
    d.suche.click()
    expect(knopf.hidden).toBe(true)
    d.feld.value = 'Intranet'
    d.feld.dispatchEvent(new Event('input', { bubbles: true }))
    expect(knopf.hidden).toBe(false)
    const eingaben = sammle(d.feld, 'input')
    knopf.click()
    expect(d.feld.value).toBe('')
    expect(knopf.hidden).toBe(true)
    expect(eingaben).toHaveLength(1)
    expect(aktiv()).toBe(d.feld)
    expect(istOffen(d.band)).toBe(true)
  })

  it('Klick ausserhalb schliesst, Klick ins Band nicht', () => {
    const d = aufbau()
    d.suche.click()
    d.feld.click()
    expect(istOffen(d.band)).toBe(true)
    d.draussen.click()
    expect(d.band.classList.contains('is-open')).toBe(false)
  })
})

describe('navigation-tab-mega: Kopfleisten-Menues und Sprache', () => {
  it('Klick oeffnet (Fokus auf die erste Option), nur eines offen, erneuter Klick schliesst', () => {
    const d = aufbau()
    const ev = sammle(d.kopf, 'navigation-tab-mega-menu')
    d.sprache.knopf.click()
    expect(d.sprache.pop.hidden).toBe(false)
    expect(d.sprache.knopf.getAttribute('aria-expanded')).toBe('true')
    expect(aktiv()).toBe(d.sprache.optionen[0])
    d.ansicht.knopf.click()
    expect(d.sprache.pop.hidden).toBe(true)
    expect(d.ansicht.pop.hidden).toBe(false)
    d.ansicht.knopf.click()
    expect(d.ansicht.pop.hidden).toBe(true)
    expect(ev.map((e) => e.detail)).toEqual([
      { value: 'sprache', open: true }, { value: 'sprache', open: false }, { value: 'ansicht', open: true }, { value: 'ansicht', open: false }
    ])
    for (const e of ev) passtZumRecipe(ID, e)
  })

  it('Klick ausserhalb schliesst', () => {
    const d = aufbau()
    d.sprache.knopf.click()
    d.draussen.click()
    expect(d.sprache.pop.hidden).toBe(true)
  })

  it('Sprache EN: live neu beschriftet (Text, aria-label, data-text, placeholder), Haken, Kuerzel, lang an Header und Drawer', () => {
    const d = aufbau()
    const ev = alleEreignisse(d.kopf)
    d.sprache.knopf.click()
    d.sprache.optionen[1].click()
    expect(d.sprache.pop.hidden).toBe(true)
    expect(aktiv()).toBe(d.sprache.knopf)
    expect(d.sprache.optionen.map((o) => o.getAttribute('aria-checked'))).toEqual(['false', 'true'])
    expect(d.$('[data-lang-code]').textContent).toBe('EN')
    expect(d.mega.querySelector('.nav-btn__label > span').textContent).toBe('Solutions')
    expect(d.mega.querySelector('.nav-btn__label').dataset.text).toBe('Solutions')
    expect(d.panel(d.mega).getAttribute('aria-label')).toBe('Solutions')
    expect(d.feld.placeholder).toBe('Search the website …')
    expect(d.$('.panel-overview span').textContent).toBe('View overview')
    expect(d.$('.m-cta').textContent).toBe('Contact')
    expect(d.$('.m-back span').textContent).toBe('Back')
    expect(d.$('.nav-link').textContent).toBe('Editions & pricing')
    expect(d.$('.nav-btn[id$="nav-inside"] .nav-btn__label > span').textContent).toBe('Inside') // ohne Uebersetzung: DE
    expect(d.$$('.lang-switch button').map((x) => x.getAttribute('aria-pressed'))).toEqual(['false', 'true'])
    expect(d.kopf.getAttribute('lang')).toBe('en')
    expect(d.drawer.getAttribute('lang')).toBe('en')
    expect(document.documentElement.getAttribute('lang')).not.toBe('en')
    const namen = ev.map((e) => e.type)
    expect(namen).toEqual(['navigation-tab-mega-menu', 'navigation-tab-mega-language', 'navigation-tab-mega-select', 'navigation-tab-mega-menu'])
    expect(ev[1].detail).toEqual({ value: 'en' })
    expect(ev[2].detail).toEqual({ menu: 'sprache', value: 'en' })
    for (const e of ev) passtZumRecipe(ID, e)
    // zurueck ueber den Umschalter im Drawer
    d.$('.lang-switch button[data-lang="de"]').click()
    expect(d.mega.querySelector('.nav-btn__label > span').textContent).toBe('Lösungen')
    expect(d.sprache.optionen.map((o) => o.getAttribute('aria-checked'))).toEqual(['true', 'false'])
    expect(d.$('[data-lang-code]').textContent).toBe('DE')
  })

  it('Erscheinungsbild: meldet die Wahl (navigation-tab-mega-select), schliesst mit Fokus zurueck', () => {
    const d = aufbau()
    const ev = sammle(d.kopf, 'navigation-tab-mega-select')
    d.ansicht.knopf.click()
    d.ansicht.optionen[1].click()
    expect(ev.map((e) => e.detail)).toEqual([{ menu: 'ansicht', value: 'neo-dark-theme' }])
    passtZumRecipe(ID, ev[0])
    expect(d.ansicht.pop.hidden).toBe(true)
    expect(aktiv()).toBe(d.ansicht.knopf)
  })
})

describe('navigation-tab-mega: mobiler Drawer', () => {
  const mobil = () => aufbau({ specimen: 'mobil' })

  it('Burger oeffnet/schliesst: .is-open, aria-expanded, aria-label, Symbol; Ereignis mit reason', () => {
    const d = mobil()
    const ev = sammle(d.kopf, 'navigation-tab-mega-drawer')
    d.burger.click()
    expect(d.drawer.classList.contains('is-open')).toBe(true)
    expect(d.burger.getAttribute('aria-expanded')).toBe('true')
    expect(d.burger.getAttribute('aria-label')).toBe('Menü schließen')
    expect(d.burger.querySelector('path').getAttribute('d')).toBe('M6 6l12 12M18 6L6 18')
    d.burger.click()
    expect(d.drawer.classList.contains('is-open')).toBe(false)
    expect(d.burger.getAttribute('aria-label')).toBe('Menü öffnen')
    expect(d.burger.querySelector('path').getAttribute('d')).toBe('M3 6h18M3 12h18M3 18h18')
    expect(ev.map((e) => e.detail)).toEqual([{ open: true, reason: 'trigger' }, { open: false, reason: 'trigger' }])
    for (const e of ev) passtZumRecipe(ID, e)
  })

  it('Push-Navigation: Zeile schiebt ihren Bildschirm (vorheriger .is-prev), Fokus auf Zurueck; Zurueck stellt wieder her, Fokus auf die Zeile', () => {
    const d = mobil()
    const ev = sammle(d.kopf, 'navigation-tab-mega-screen')
    d.burger.click()
    const start = d.$('.m-screen[data-screen="root"]')
    const zeile = start.querySelector('button.m-row')
    zeile.click()
    const unter = d.ziel(zeile)
    expect(unter.classList.contains('is-active')).toBe(true)
    expect(start.classList.contains('is-prev')).toBe(true)
    expect(start.classList.contains('is-active')).toBe(false)
    expect(aktiv()).toBe(unter.querySelector('.m-back'))
    unter.querySelector('.m-back').click()
    expect(start.classList.contains('is-active')).toBe(true)
    expect(unter.classList.contains('is-active') || unter.classList.contains('is-prev')).toBe(false)
    expect(aktiv()).toBe(zeile)
    expect(ev.map((e) => e.detail.value)).toEqual(['nav-loesungen', 'root'])
    for (const e of ev) passtZumRecipe(ID, e)
  })

  it('offener Drawer sperrt main und footer; schliessen gibt nur die eigene Sperre frei', () => {
    const main = document.createElement('main')
    const fuss = document.createElement('footer')
    const fremd = document.createElement('footer')
    fremd.setAttribute('inert', '')
    const d = mobil()
    document.body.append(main, fuss, fremd)
    d.burger.click()
    expect([main, fuss, fremd].map((e) => e.hasAttribute('inert'))).toEqual([true, true, true])
    expect(d.kopf.closest('[inert]')).toBe(null)
    taste(d.drawer, 'Escape')
    expect([main, fuss, fremd].map((e) => e.hasAttribute('inert'))).toEqual([false, false, true])
    for (const e of [main, fuss, fremd]) e.remove()
  })

  it('inert: geschlossener Drawer und verschobene Bildschirme sind nicht bedienbar', () => {
    const d = mobil()
    const screens = d.$$('.m-screen')
    expect(d.drawer.hasAttribute('inert')).toBe(true)
    d.burger.click()
    expect(d.drawer.hasAttribute('inert')).toBe(false)
    expect(screens.filter((s) => !s.hasAttribute('inert')).map((s) => s.dataset.screen)).toEqual(['root'])
    d.$('.m-screen[data-screen="root"] button.m-row').click()
    expect(screens.filter((s) => !s.hasAttribute('inert')).map((s) => s.dataset.screen)).toEqual(['nav-loesungen'])
    d.burger.click()
    expect(d.drawer.hasAttribute('inert')).toBe(true)
    abbinden(d.b)
    expect(d.b.querySelector('[inert]')).toBeNull()
  })

  it('Schliessen setzt auf den Startbildschirm zurueck', () => {
    const d = mobil()
    d.burger.click()
    d.$$('.m-screen[data-screen="root"] button.m-row')[2].click()
    d.burger.click()
    expect(d.$('.m-screen[data-screen="root"]').classList.contains('is-active')).toBe(true)
    expect(d.$$('.m-screen.is-active')).toHaveLength(1)
    expect(d.$$('.m-screen.is-prev')).toHaveLength(0)
  })

  it('Zustände-Markup (Unterseite offen) wird uebernommen: Zurueck fuehrt zum Start', () => {
    const b = buehne(zellenMarkup(ID, 'mobil', 0, 2))
    anbinden(b)
    const unter = b.querySelector('.m-screen.is-active')
    expect(unter.dataset.screen).toBe('nav-loesungen')
    unter.querySelector('.m-back').click()
    expect(b.querySelector('.m-screen[data-screen="root"]').classList.contains('is-active')).toBe(true)
  })
})

describe('navigation-tab-mega: aktueller Ast', () => {
  const mitPfad = (pfad) => aufbau({ vorBinden: (k) => { k.dataset.neoNavPfad = pfad } })
  const markiert = (d) => d.$$('.nav-list [aria-current]').map((el) => [el.textContent.trim(), el.getAttribute('aria-current'), el.classList.contains('is-active')])

  it('Uebersichtsseite = page, Seite im Panel = true, einfacher Link = page; laengster Treffer, nur an Pfadgrenzen', () => {
    expect(markiert(mitPfad('/loesungen/'))).toEqual([['Lösungen', 'page', true]])
    document.body.innerHTML = ''
    expect(markiert(mitPfad('/gesundheitswesen'))).toEqual([['Lösungen', 'true', true]])
    document.body.innerHTML = ''
    expect(markiert(mitPfad('/produkte/ai/details'))).toEqual([['Produkte', 'true', true]])
    document.body.innerHTML = ''
    expect(markiert(mitPfad('/editionen-preise'))).toEqual([['Editionen & Preise', 'page', true]])
    document.body.innerHTML = ''
    expect(markiert(mitPfad('/loesungen-archiv'))).toEqual([])
  })

  it('serverseitig gesetztes aria-current bleibt unangetastet', () => {
    const d = aufbau({ vorBinden: (k) => { k.dataset.neoNavPfad = '/produkte'; k.querySelector('.nav-link').setAttribute('aria-current', 'page') } })
    expect(d.$$('.nav-list [aria-current]')).toHaveLength(1)
    expect(d.dropdown.hasAttribute('aria-current')).toBe(false)
  })
})

describe('navigation-tab-mega: Auto-Hide', () => {
  function scrolle (y) {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
    window.dispatchEvent(new Event('scroll'))
  }
  function mitAutohide () {
    window.requestAnimationFrame = (fn) => { fn(0); return 0 }
    scrolle(0)
    return aufbau({ vorBinden: (k) => k.removeAttribute('data-neo-nav-autohide') })
  }
  afterEach(() => { Object.defineProperty(window, 'scrollY', { value: 0, configurable: true }) })

  it('runter (ab 120 px, Schwelle 8 px) versteckt, hoch zeigt; Ereignis navigation-tab-mega-hidden', () => {
    const d = mitAutohide()
    const ev = sammle(d.kopf, 'navigation-tab-mega-hidden')
    scrolle(100)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
    scrolle(300)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(true)
    scrolle(295) // unter der Schwelle
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(true)
    scrolle(280)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
    expect(ev.map((e) => e.detail.hidden)).toEqual([true, false])
    for (const e of ev) passtZumRecipe(ID, e)
  })

  it('gesperrt bei offenem Panel, Fokus im Header oder Sprung per Skript', () => {
    const d = mitAutohide()
    scrolle(130)
    d.mega.click()
    scrolle(400)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
    d.draussen.click()
    d.draussen.focus()
    scrolle(800)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(true)
    d.mega.focus() // focusin zeigt sofort
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
    d.draussen.focus()
    document.documentElement.setAttribute('data-neo-sprung', '')
    scrolle(1400)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
    document.documentElement.removeAttribute('data-neo-sprung')
  })

  it('data-neo-nav-autohide="aus" (Arena): nichts passiert', () => {
    const d = aufbau()
    scrolle(0); scrolle(600)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
  })
})

describe('navigation-tab-mega: Tasten aus dem Recipe', () => {
  const kurz = (init, ziel = document.body) => { const e = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }); ziel.dispatchEvent(e); return e }
  /** Variante auswahl aus dem Muster-Markup (Fassung „Auswahl — geschlossen“). */
  const aufbauAuswahl = () => {
    const markup = readFileSync(resolve(WURZEL, 'data/markup/navigation-tab-mega.html'), 'utf8').split(/<!--\s*@fassung:[^>]*-->/)[10]
    const d = aufbau({ markup })
    return { d, palette: d.$('#suchPalette'), feld: d.$('#suchPaletteFeld') }
  }
  const pruefungen = {
    Enter: () => {
      const d = aufbau()
      d.mega.focus()
      taste(d.mega, 'Enter')
      expect(istOffen(d.panel(d.mega))).toBe(true)
      taste(d.mega, 'Enter')
      expect(d.panel(d.mega).classList.contains('is-open')).toBe(false)
      expect(aktiv()).toBe(d.mega)
    },
    Space: () => {
      const d = aufbau()
      taste(d.dropdown, 'Space')
      expect(istOffen(d.panel(d.dropdown))).toBe(true)
      expect(d.dropdown.getAttribute('aria-expanded')).toBe('true')
    },
    ArrowDown: () => {
      const d = aufbau()
      d.mega.click()
      const [t1, t2] = d.tabs()
      t1.focus()
      const e = taste(t1, 'ArrowDown')
      expect(e.defaultPrevented).toBe(true)
      expect(aktiv()).toBe(t2)
      expect(t2.getAttribute('aria-selected')).toBe('true')
      taste(t2, 'ArrowDown') // rundum
      expect(aktiv()).toBe(t1)
      expect(t1.getAttribute('aria-selected')).toBe('true')
      // Menue: naechste Option, rundum
      d.ansicht.knopf.click()
      const o = d.ansicht.optionen
      taste(o[0], 'ArrowDown'); expect(aktiv()).toBe(o[1])
      taste(o[1], 'ArrowDown'); taste(o[2], 'ArrowDown'); expect(aktiv()).toBe(o[0])
    },
    ArrowUp: () => {
      const d = aufbau()
      d.mega.click()
      const [t1, t2] = d.tabs()
      taste(t1, 'ArrowUp')
      expect(aktiv()).toBe(t2)
      expect(t2.getAttribute('aria-selected')).toBe('true')
      d.sprache.knopf.click()
      taste(d.sprache.optionen[0], 'ArrowUp')
      expect(aktiv()).toBe(d.sprache.optionen[1])
    },
    Escape: () => {
      // Reihenfolge: Menue, Such-Band, Panel (je Fokus zurueck), Drawer (ohne)
      const d = aufbau()
      d.mega.click()
      d.sprache.knopf.click()
      let e = taste(d.sprache.optionen[0], 'Escape')
      expect(e.defaultPrevented).toBe(true)
      expect(d.sprache.pop.hidden).toBe(true)
      expect(aktiv()).toBe(d.sprache.knopf)
      d.suche.click()
      taste(d.feld, 'Escape')
      expect(d.band.classList.contains('is-open')).toBe(false)
      expect(aktiv()).toBe(d.suche)
      d.dropdown.click()
      d.panel(d.dropdown).querySelector('a').focus()
      taste(aktiv(), 'Escape')
      expect(d.panel(d.dropdown).classList.contains('is-open')).toBe(false)
      expect(aktiv()).toBe(d.dropdown)
      e = taste(d.dropdown, 'Escape') // nichts offen: nichts zu tun
      expect(e.defaultPrevented).toBe(false)
      document.body.innerHTML = ''
      const m = aufbau({ specimen: 'mobil' })
      const ev = sammle(m.kopf, 'navigation-tab-mega-drawer')
      m.burger.click()
      m.$('.m-screen[data-screen="root"] button.m-row').click()
      const fokusVorher = aktiv()
      taste(fokusVorher, 'Escape')
      expect(m.drawer.classList.contains('is-open')).toBe(false)
      expect(aktiv()).toBe(m.burger) // Fokus lag im Drawer, der jetzt inert ist
      expect(m.$('.m-screen[data-screen="root"]').classList.contains('is-active')).toBe(true)
      expect(ev.at(-1).detail).toEqual({ open: false, reason: 'escape' })
    },
    // Variante auswahl (I28): Kürzel öffnen die Such-Palette am Dokument
    'Mod+K': () => {
      const a = aufbauAuswahl()
      for (const mod of [{ metaKey: true }, { ctrlKey: true }]) {
        const e = kurz({ key: 'k', ...mod })
        expect(e.defaultPrevented).toBe(true)
        expect(a.palette.hidden).toBe(false)
        expect(aktiv()).toBe(a.feld)
        taste(a.feld, 'Escape')
        expect(a.palette.hidden).toBe(true)
      }
    },
    '/': () => {
      const a = aufbauAuswahl()
      const eingabe = document.createElement('input')
      a.d.b.append(eingabe)
      expect(kurz({ key: '/' }, eingabe).defaultPrevented).toBe(false)
      expect(a.palette.hidden).toBe(true)
      expect(kurz({ key: '/' }).defaultPrevented).toBe(true)
      expect(a.palette.hidden).toBe(false)
      expect(aktiv()).toBe(a.feld)
    }
  }
  it('jede Taste hat eine Pruefung', () => deckeTastenAb(ID, pruefungen))
  for (const t of tastenAus(ID)) it(t, () => pruefungen[t]())
})

// Variante „zentriert“ (I06 Phase 2): dasselbe Behavior auf dem Markup ohne Tabs.
describe('navigation-tab-mega: Variante zentriert', () => {
  /** Lebendiges Markup eines Specimens, Achse variante auf zentriert gestellt. */
  const zentriert = (specimenId) => {
    const roh = structuredClone(rohesRecipe(ID))
    roh.specimens.find((s) => s.id === specimenId).matrix.axes.variante = ['zentriert']
    const recipe = normalisiereRecipe(roh)
    const sp = recipe.specimens.find((s) => s.id === specimenId)
    return specimenAnsicht(sp, recipe, ID, vorlageFuer(ID), { ausprobieren: true }).zeilen[0].zellen[0].html
  }
  const aufbauZ = (optionen = {}) => aufbau({ markup: zentriert(optionen.specimen ?? 'desktop-geschlossen'), ...optionen })

  it('Mega-Panel oeffnet ohne tablist, Escape schliesst und setzt den Fokus auf den Ausloeser, keine Konsolenfehler', () => {
    const fehler = vi.spyOn(console, 'error')
    const d = aufbauZ()
    expect(d.kopf.dataset.navVariante).toBe('zentriert')
    const panel = d.panel(d.mega)
    expect(panel.querySelector('.mega-gruppen')).not.toBeNull()
    expect(panel.querySelector('[role="tablist"], [role="tab"], [role="tabpanel"]')).toBeNull()
    d.mega.focus()
    d.mega.click()
    expect(istOffen(panel)).toBe(true)
    expect(d.mega.getAttribute('aria-expanded')).toBe('true')
    taste(panel.querySelector('.nav-eintrag'), 'Escape')
    expect(panel.classList.contains('is-open')).toBe(false)
    expect(d.mega.getAttribute('aria-expanded')).toBe('false')
    expect(aktiv()).toBe(d.mega)
    expect(fehler).not.toHaveBeenCalled()
    fehler.mockRestore()
  })

  it('Pfeiltasten auf einem Eintrag bleiben dem Browser (kein Tab-Code greift)', () => {
    const d = aufbauZ()
    d.mega.click()
    const e = taste(d.panel(d.mega).querySelector('.nav-eintrag'), 'ArrowDown')
    expect(e.defaultPrevented).toBe(false)
    expect(istOffen(d.panel(d.mega))).toBe(true)
  })

  it('aktueller Ast: Eintraege im Panel zaehlen wie im Standard', () => {
    const mitPfad = (pfad) => aufbauZ({ vorBinden: (k) => { k.dataset.neoNavPfad = pfad } })
    const markiert = (d) => d.$$('.nav-list [aria-current]').map((el) => [el.textContent.trim(), el.getAttribute('aria-current')])
    expect(markiert(mitPfad('/gesundheitswesen'))).toEqual([['Lösungen', 'true']])
    document.body.innerHTML = ''
    expect(markiert(mitPfad('/produkte/ai/details'))).toEqual([['Produkte', 'true']])
  })

  it('mobil: Erklaersatz liegt im Link, nicht als eigener Fokuspunkt', () => {
    const d = aufbauZ({ specimen: 'mobil' })
    expect(d.drawer.dataset.navVariante).toBe('zentriert')
    const links = d.$$('.m-link--eintrag')
    expect(links.length).toBeGreaterThan(0)
    for (const a of links) {
      expect(a.tagName).toBe('A')
      expect(a.querySelector('a, button, [tabindex]')).toBeNull()
    }
    // Der Satz ist optional; wo er steht, liegt er im Link.
    const saetze = d.$$('.m-drawer .nav-eintrag__desc')
    expect(saetze.length).toBeGreaterThan(0)
    expect(saetze.every((s) => s.closest('a.m-link--eintrag'))).toBe(true)
  })
})

// ---------------------------------------------------------------------------
// Variante „auswahl“ (I28 Phase 2): geschlossener Kopf wie der digitale
// Zwilling R7. jsdom rechnet kein Layout — die Masse, die das Behavior liest,
// werden je Element gesetzt (Rechteck, Breite der Liste, Fensterbreite).
// ---------------------------------------------------------------------------
describe('navigation-tab-mega: Variante auswahl, geschlossener Kopf', () => {
  const muster = () => readFileSync(resolve(WURZEL, 'data/markup/navigation-tab-mega.html'), 'utf8').split(/<!--\s*@fassung:[^>]*-->/)[10]
  const rechteck = (el, r) => { el.getBoundingClientRect = () => ({ x: r.left, y: r.top, right: r.left + r.width, bottom: r.top + r.height, ...r }) }
  const fenster = (w, h = 1080) => {
    Object.defineProperty(window, 'innerWidth', { value: w, configurable: true })
    Object.defineProperty(window, 'innerHeight', { value: h, configurable: true })
  }
  const scrolle = (y) => { Object.defineProperty(window, 'scrollY', { value: y, configurable: true }); window.dispatchEvent(new Event('scroll')) }
  afterEach(() => { fenster(1024, 768); Object.defineProperty(window, 'scrollY', { value: 0, configurable: true }) })

  /**
   * Bühne mit Hero danach und Massen wie im Zwilling bei 1920 px: Leiste so
   * breit wie das Fenster, Logo 137, Menü 648, Aktionen 315 mit CTA bzw. 151
   * ohne. jsdom kennt keinen Container → Kante 16 px (Mindestwert). Voll
   * passt ab 137 + 648 + 315 + 48 + 64 = 1212 px Innenbreite, also ab
   * 1244 px Fensterbreite; ohne CTA ab 1048 px Innenbreite.
   */
  function aufbauA ({ w = 1920, hero = 'dunkel', heroUnten = 700, vorBinden } = {}) {
    fenster(w)
    window.requestAnimationFrame = (fn) => { fn(0); return 0 }
    const heroHtml = hero ? `<section class="nc-hero${hero === 'dunkel' ? ' nc-hero--surface-dark' : ''}"></section>` : ''
    return aufbau({
      markup: muster() + heroHtml,
      vorBinden: (kopf, b) => {
        kopf.setAttribute('data-neo-nav-autohide', 'aus')
        const leiste = kopf.querySelector('.nav-auswahl__leiste')
        Object.defineProperty(leiste, 'clientWidth', { get: () => window.innerWidth, configurable: true })
        rechteck(leiste, { left: 0, top: 0, width: window.innerWidth, height: 72 })
        rechteck(kopf.querySelector('.nav-auswahl__logo'), { left: 192, top: 28, width: 137, height: 15 })
        Object.defineProperty(kopf.querySelector('.nav-auswahl__liste'), 'scrollWidth', { get: () => 648, configurable: true })
        const akt = kopf.querySelector('.nav-auswahl__aktionen')
        const schmal = () => kopf.classList.contains('is-ohne-cta') || kopf.classList.contains('is-mobil')
        akt.getBoundingClientRect = () => ({ left: 0, top: 18, height: 36, width: schmal() ? 151 : 315 })
        const h = b.querySelector('.nc-hero')
        if (h) rechteck(h, { left: 0, top: 0, width: window.innerWidth, height: heroUnten })
        vorBinden?.(kopf, b)
      }
    })
  }

  it('Ton vom Hero: dunkler Hero unter dem halben Kopf → dunkel, sonst hell; ohne oder mit hellem Hero hell', () => {
    expect(aufbauA().kopf.dataset.navTon).toBe('dunkel')
    document.body.innerHTML = ''
    expect(aufbauA({ heroUnten: 30 }).kopf.dataset.navTon).toBe('hell')
    document.body.innerHTML = ''
    expect(aufbauA({ hero: null }).kopf.dataset.navTon).toBe('hell')
    document.body.innerHTML = ''
    expect(aufbauA({ hero: 'hell' }).kopf.dataset.navTon).toBe('hell')
  })

  // Dunkler Modus (13.12.2026): Ohne dunklen Hero stand dunkle Schrift auf der
  // dunklen Seite (1,05:1). Der Ton folgt dort dem Farbmodus der Seite.
  describe('Ton im dunklen Modus', () => {
    afterEach(() => {
      document.body.classList.remove('neo-dark-theme', 'neo-light-theme')
      document.documentElement.removeAttribute('data-theme')
    })

    it('dunkle Seite ohne Hero oder mit Hero aus dem Kopf → dunkel, heller oder getönter Hero darunter → hell', () => {
      document.body.classList.add('neo-dark-theme')
      expect(aufbauA({ hero: null }).kopf.dataset.navTon).toBe('dunkel')
      document.body.innerHTML = ''
      expect(aufbauA({ heroUnten: 30 }).kopf.dataset.navTon).toBe('dunkel')
      document.body.innerHTML = ''
      const d = aufbauA({ vorBinden: (kopf, b) => { b.querySelector('.nc-hero').className = 'nc-hero nc-hero--surface-light' } })
      expect(d.kopf.dataset.navTon).toBe('hell')
      document.body.innerHTML = ''
      const g = aufbauA({ vorBinden: (kopf, b) => { b.querySelector('.nc-hero').className = 'nc-hero nc-hero--surface-muted' } })
      expect(g.kopf.dataset.navTon).toBe('hell')
    })

    it('Umschalten des Farbmodus ohne Neuladen zieht den Ton nach', async () => {
      const d = aufbauA({ hero: null })
      expect(d.kopf.dataset.navTon).toBe('hell')
      document.body.classList.add('neo-dark-theme')
      await new Promise((r) => setTimeout(r, 0))
      expect(d.kopf.dataset.navTon).toBe('dunkel')
      document.body.classList.replace('neo-dark-theme', 'neo-light-theme')
      await new Promise((r) => setTimeout(r, 0))
      expect(d.kopf.dataset.navTon).toBe('hell')
    })
  })

  it('Ton folgt dem Scrollen: Hero aus dem Kopf → hell; ab 5 px Scroll is-solid', () => {
    const d = aufbauA()
    expect(d.kopf.classList.contains('is-solid')).toBe(false)
    rechteck(d.b.querySelector('.nc-hero'), { left: 0, top: -680, width: 1920, height: 700 })
    scrolle(680)
    expect(d.kopf.dataset.navTon).toBe('hell')
    expect(d.kopf.classList.contains('is-solid')).toBe(true)
    rechteck(d.b.querySelector('.nc-hero'), { left: 0, top: -4, width: 1920, height: 700 })
    scrolle(4)
    expect(d.kopf.dataset.navTon).toBe('dunkel')
    expect(d.kopf.classList.contains('is-solid')).toBe(false)
  })

  it('offenes Panel macht den Kopf fest (is-solid, is-offen)', () => {
    const d = aufbauA()
    d.mega.click()
    expect(d.kopf.classList.contains('is-solid')).toBe(true)
    expect(d.kopf.classList.contains('is-offen')).toBe(true)
    d.mega.click()
    expect(d.kopf.classList.contains('is-offen')).toBe(false)
    expect(d.kopf.classList.contains('is-solid')).toBe(false)
  })

  it('Platzregel: unter 1200 px mobil; zu eng erst ohne CTA, dann mobil; sonst voll', () => {
    const zustand = (d) => (d.kopf.classList.contains('is-mobil') ? 'mobil' : d.kopf.classList.contains('is-ohne-cta') ? 'ohne-cta' : 'voll')
    const fall = (w, menue = 648) => {
      const d = aufbauA({ w, vorBinden: (k) => Object.defineProperty(k.querySelector('.nav-auswahl__liste'), 'scrollWidth', { get: () => menue, configurable: true }) })
      const z = zustand(d)
      document.body.innerHTML = ''
      return z
    }
    expect(fall(1199)).toBe('mobil')
    expect(fall(1200)).toBe('ohne-cta')
    expect(fall(1243)).toBe('ohne-cta')
    expect(fall(1244)).toBe('voll')
    expect(fall(1920)).toBe('voll')
    // auch ohne CTA zu eng → mobil
    expect(fall(1300, 1100)).toBe('mobil')
    // Fenster wird breiter: Klassen folgen
    const d = aufbauA({ w: 1200 })
    expect(zustand(d)).toBe('ohne-cta')
    fenster(1600)
    window.dispatchEvent(new Event('resize'))
    expect(zustand(d)).toBe('voll')
  })

  it('Inhaltskante: --nav-auswahl-kante aus dem Inhalts-Container, mindestens 16 px', () => {
    const d = aufbauA()
    expect(d.kopf.style.getPropertyValue('--nav-auswahl-kante')).toBe('16px')
  })

  it('Gleiter liegt auf der aktuellen Rubrik, wandert beim Zeigen und kehrt zurück', () => {
    const d = aufbauA({ vorBinden: (k) => { k.dataset.neoNavPfad = '/produkte/ai' } })
    const g = d.$('.nav-auswahl__gleiter')
    const punkte = d.$$('.nav-auswahl__punkt')
    punkte.forEach((p, i) => rechteck(p, { left: 365 + i * 120, top: 18, width: 108, height: 36 }))
    const aktuell = d.$('.nav-auswahl__punkt[aria-current]')
    expect(aktuell).not.toBeNull()
    window.dispatchEvent(new Event('resize'))
    const i = punkte.indexOf(aktuell)
    expect(g.classList.contains('is-an')).toBe(true)
    expect(g.classList.contains('is-offen')).toBe(false)
    expect(g.style.transform).toBe(`translate(${365 + i * 120}px, 18px)`)
    expect(g.style.width).toBe('108px')
    const anderer = punkte[(i + 1) % punkte.length]
    anderer.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    expect(g.style.transform).toBe(`translate(${365 + punkte.indexOf(anderer) * 120}px, 18px)`)
    d.$('.nav-auswahl__leiste').dispatchEvent(new MouseEvent('mouseleave'))
    expect(g.style.transform).toBe(`translate(${365 + i * 120}px, 18px)`)
  })

  it('ohne aktuelle Rubrik und ohne Zeiger ist der Gleiter aus; offenes Panel → is-an und is-offen', () => {
    const d = aufbauA({ vorBinden: (k) => { k.dataset.neoNavPfad = '/gibt-es-nicht' } })
    const g = d.$('.nav-auswahl__gleiter')
    expect(g.classList.contains('is-an')).toBe(false)
    d.mega.click()
    expect(g.classList.contains('is-an') && g.classList.contains('is-offen')).toBe(true)
  })

  it('kein Auto-Hide: der Kopf bleibt beim Scrollen stehen wie im Zwilling', () => {
    const d = aufbauA({ vorBinden: (k) => k.removeAttribute('data-neo-nav-autohide') })
    scrolle(0); scrolle(300); scrolle(900)
    expect(d.kopf.classList.contains('is-nav-hidden')).toBe(false)
    expect(d.kopf.classList.contains('is-solid')).toBe(true)
  })

  it('Standard bleibt unberührt (kein Ton, keine Platzklassen, keine Kante)', () => {
    const d = aufbau()
    expect(d.kopf.dataset.navTon).toBeUndefined()
    expect(['is-solid', 'is-mobil', 'is-ohne-cta'].some((k) => d.kopf.classList.contains(k))).toBe(false)
    expect(d.kopf.style.getPropertyValue('--nav-auswahl-kante')).toBe('')
  })

  // I28 Phase 3: Karten und Kopfmenüs liegen unter ihrem Knopf, 8 px nach
  // links versetzt, mindestens 8 px vom Rand (Zwilling: --drop-x, --pop-x).
  it('Karte und Kopfmenü: --nav-auswahl-x = Knopf links − Leiste links − 8, mindestens 8 px', () => {
    const d = aufbauA()
    const karteKnopf = d.$('#trigger-nav213')
    rechteck(karteKnopf, { left: 747.3, top: 18, width: 120, height: 36 })
    karteKnopf.click()
    expect(d.ziel(karteKnopf).style.getPropertyValue('--nav-auswahl-x')).toBe('739.3px')
    const sprache = d.sprache
    rechteck(sprache.knopf, { left: 4, top: 18, width: 36, height: 36 })
    sprache.knopf.click()
    expect(sprache.pop.style.getPropertyValue('--nav-auswahl-x')).toBe('8px')
  })

  it('aktueller Eintrag im Panel bekommt aria-current="page", auch wenn der Server den Menüpunkt schon markiert hat', () => {
    const d = aufbauA({
      vorBinden: (k) => {
        const a = k.querySelector('a.nav-auswahl__eintrag')
        k.dataset.neoNavPfad = a.getAttribute('href') + '/'
        k.querySelector('.nav-auswahl__punkt').setAttribute('aria-current', 'true')
      }
    })
    const eintraege = d.$$('a.nav-auswahl__eintrag[aria-current]')
    expect(eintraege).toHaveLength(1)
    expect(eintraege[0]).toBe(d.$('a.nav-auswahl__eintrag'))
    expect(eintraege[0].getAttribute('aria-current')).toBe('page')
  })

  // I28 Phase 4: Such-Palette (Zwilling R7, G7–G9). Dialog außerhalb des
  // Kopfes; Index aus den Links der Panels, Vorschläge aus der Block-Einstellung.
  describe('Such-Palette', () => {
    const teile = (d) => {
      const palette = d.$('#suchPalette')
      return {
        palette,
        lupe: d.$('#suchToggle'),
        feld: /** @type {HTMLInputElement} */ (d.$('#suchPaletteFeld')),
        vorschlaege: palette.querySelector('.nav-auswahl-palette__vorschlaege'),
        ergebnisse: palette.querySelector('.nav-auswahl-palette__ergebnisse'),
        leer: palette.querySelector('.nav-auswahl-palette__leer'),
        loeschen: palette.querySelector('.nav-auswahl-palette__loeschen'),
        sichtbareTreffer: () => [...palette.querySelectorAll('.nav-auswahl-palette__treffer')].filter((a) => !a.closest('[hidden]'))
      }
    }
    const tippe = (feld, text) => { feld.value = text; feld.dispatchEvent(new Event('input', { bubbles: true })) }

    it('Lupe öffnet: Palette sichtbar, Fokus im Feld, Ton vom Kopf, Seite gesperrt, Vorschläge, Ereignis search', () => {
      const d = aufbauA()
      const ev = alleEreignisse(d.kopf)
      const p = teile(d)
      expect(p.palette.hidden).toBe(true)
      p.lupe.click()
      expect(p.palette.hidden).toBe(false)
      expect(p.lupe.getAttribute('aria-expanded')).toBe('true')
      expect(aktiv()).toBe(p.feld)
      expect(p.palette.dataset.navTon).toBe('dunkel')
      expect(document.documentElement.classList.contains('nav-auswahl-gesperrt')).toBe(true)
      // Wie im Zwilling direkt an body: eine Drupal-Region (sticky, z-index)
      // würde sonst eine eigene Ebene unter dem Kopf bilden
      expect(p.palette.parentElement).toBe(document.body)
      // Wie im Zwilling wird der Kopf bei offener Suche deckend, auch oben auf der Seite
      expect(d.kopf.classList.contains('is-solid')).toBe(true)
      expect(p.vorschlaege.hidden).toBe(false)
      expect(p.ergebnisse.hidden).toBe(true)
      expect(p.leer.hidden).toBe(true)
      expect(ev.filter((e) => e.type === 'navigation-tab-mega-search').map((e) => e.detail.open)).toEqual([true])
      // Wie im Zwilling: Öffnen der Suche gibt den Zeiger frei, der Gleiter
      // verlässt die Lupe (Klick bringt ein mouseover mit)
      p.lupe.click()
      const g = d.$('.nav-auswahl__gleiter')
      // Ohne aktuelle Rubrik im Muster ruht der Gleiter (nicht is-an)
      expect(g.classList.contains('is-an')).toBe(false)
      p.lupe.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
      expect(g.classList.contains('is-an'), 'Zeiger setzt den Gleiter auf die Lupe').toBe(true)
      p.lupe.click()
      expect(g.classList.contains('is-an'), 'Suche offen: Gleiter verlässt die Lupe').toBe(false)
    })

    it('Esc, Esc-Knopf und Klick auf die Abdunklung schließen; Fokus zurück auf die Lupe', () => {
      const d = aufbauA()
      const p = teile(d)
      const ev = alleEreignisse(d.kopf)
      p.lupe.click()
      taste(p.feld, 'Escape')
      expect(p.palette.hidden).toBe(true)
      expect(p.lupe.getAttribute('aria-expanded')).toBe('false')
      expect(aktiv()).toBe(p.lupe)
      expect(document.documentElement.classList.contains('nav-auswahl-gesperrt')).toBe(false)
      expect(d.kopf.classList.contains('is-solid'), 'oben auf der Seite wieder durchsichtig').toBe(false)
      p.lupe.click()
      p.palette.querySelector('[data-such-palette-schliessen]').click()
      expect(p.palette.hidden).toBe(true)
      p.lupe.click()
      p.palette.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      expect(p.palette.hidden).toBe(true)
      p.lupe.click()
      p.palette.querySelector('.nav-auswahl-palette__box').dispatchEvent(new MouseEvent('click', { bubbles: true }))
      expect(p.palette.hidden, 'Klick in die Box schließt nicht').toBe(false)
      expect(ev.filter((e) => e.type === 'navigation-tab-mega-search').map((e) => e.detail.open)).toEqual([true, false, true, false, true, false, true])
    })

    it('⌘K, Strg+K und / öffnen — nicht aus einem Eingabefeld heraus', () => {
      const d = aufbauA()
      const p = teile(d)
      const kurz = (init, ziel = document.body) => { const e = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }); ziel.dispatchEvent(e); return e }
      expect(kurz({ key: 'k', metaKey: true }).defaultPrevented).toBe(true)
      expect(p.palette.hidden).toBe(false)
      taste(p.feld, 'Escape')
      kurz({ key: 'k', ctrlKey: true })
      expect(p.palette.hidden).toBe(false)
      taste(p.feld, 'Escape')
      kurz({ key: '/' })
      expect(p.palette.hidden).toBe(false)
      taste(p.feld, 'Escape')
      const eingabe = document.createElement('input')
      d.b.append(eingabe)
      const e = kurz({ key: '/' }, eingabe)
      expect(e.defaultPrevented).toBe(false)
      expect(p.palette.hidden).toBe(true)
      kurz({ key: 'k', metaKey: true }, eingabe)
      expect(p.palette.hidden).toBe(true)
    })

    it('Treffer aus den Panel-Links: ohne Akzente, markiert, mit Ort „Menüpunkt › Gruppe“, höchstens 8', () => {
      const d = aufbauA()
      const p = teile(d)
      const eintrag = d.$('.nav-auswahl__gruppe a.nav-auswahl__eintrag')
      const gruppe = eintrag.closest('.nav-auswahl__gruppe').querySelector('.nav-auswahl__eyebrow').textContent.trim()
      const punkt = d.$(`[aria-controls="${eintrag.closest('.nav-auswahl__panel').id}"] .nav-auswahl__label`).textContent.trim()
      const label = eintrag.textContent.trim()
      p.lupe.click()
      // Großschreibung und Akzente spielen keine Rolle
      const roh = label.split(' ')[0].slice(0, 4)
      const begriff = roh.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      tippe(p.feld, begriff)
      expect(p.vorschlaege.hidden).toBe(true)
      expect(p.ergebnisse.hidden).toBe(false)
      expect(p.leer.hidden).toBe(true)
      const treffer = p.sichtbareTreffer()
      expect(treffer.length).toBeGreaterThan(0)
      expect(treffer.length).toBeLessThanOrEqual(8)
      const t = treffer.find((a) => a.getAttribute('href') === eintrag.getAttribute('href'))
      expect(t, 'Eintrag gefunden').toBeTruthy()
      expect(t.querySelector('.nav-auswahl-palette__treffer-label mark').textContent).toBe(roh)
      expect(t.querySelector('.nav-auswahl-palette__ort').textContent).toBe(`${punkt} › ${gruppe}`)
      expect(p.palette.querySelector('[data-such-palette-zahl]').textContent).toBe(String(treffer.length))
      expect(p.loeschen.hidden).toBe(false)
    })

    it('Kein Treffer: Hinweis mit dem Begriff, Ergebnisse verborgen', () => {
      const d = aufbauA()
      const p = teile(d)
      p.lupe.click()
      tippe(p.feld, 'xqzvw')
      expect(p.leer.hidden).toBe(false)
      expect(p.ergebnisse.hidden).toBe(true)
      expect(p.vorschlaege.hidden).toBe(true)
      expect(p.palette.querySelector('[data-such-palette-begriff]').textContent).toBe('xqzvw')
    })

    it('Pfeiltasten wandern umlaufend, Enter öffnet den gewählten Treffer, ohne Wahl schickt das Formular', () => {
      const d = aufbauA()
      const p = teile(d)
      p.lupe.click()
      const liste = p.sichtbareTreffer()
      expect(liste.length).toBeGreaterThan(1)
      const gewaehlt = () => p.sichtbareTreffer().findIndex((a) => a.classList.contains('is-aktiv'))
      // ohne Wahl: Enter bleibt dem Formular (/?search=)
      expect(taste(p.feld, 'Enter').defaultPrevented).toBe(false)
      taste(p.feld, 'ArrowDown')
      expect(gewaehlt()).toBe(0)
      taste(p.feld, 'ArrowUp')
      expect(gewaehlt()).toBe(liste.length - 1)
      taste(p.feld, 'ArrowDown')
      expect(gewaehlt()).toBe(0)
      const klick = vi.fn((e) => e.preventDefault())
      liste[0].addEventListener('click', klick)
      expect(taste(p.feld, 'Enter').defaultPrevented).toBe(true)
      expect(klick).toHaveBeenCalledTimes(1)
    })

    it('Löschen-Knopf und Themen-Chip; Tab bleibt in der Palette', () => {
      const d = aufbauA()
      const p = teile(d)
      p.lupe.click()
      expect(p.loeschen.hidden).toBe(true)
      tippe(p.feld, 'xqzvw')
      p.loeschen.click()
      expect(p.feld.value).toBe('')
      expect(p.vorschlaege.hidden).toBe(false)
      expect(p.loeschen.hidden).toBe(true)
      expect(aktiv()).toBe(p.feld)
      const chip = p.palette.querySelector('[data-such-palette-thema]')
      chip.click()
      expect(p.feld.value).toBe(chip.textContent.trim())
      expect(aktiv()).toBe(p.feld)
      // Fokus-Falle: vom letzten Bedienbaren weiter zum ersten
      const box = p.palette.querySelector('.nav-auswahl-palette__box')
      const bedienbar = [...box.querySelectorAll('a[href], button:not([disabled]), input')].filter((el) => !el.closest('[hidden]') && !el.hidden)
      bedienbar.at(-1).focus()
      taste(bedienbar.at(-1), 'Tab')
      expect(aktiv()).toBe(bedienbar[0])
    })
  })

  // I28 Phase 5: Der heutige Drawer bleibt (Antwort Frank A), schaltet mit
  // der Platzregel des Kopfes um und trägt dessen Ton.
  describe('Drawer', () => {
    const striche = (burger) => [...burger.querySelectorAll('svg')].map((s) => s.innerHTML)

    it('Burger behält seine zwei Symbole: Öffnen und Schließen schreiben die Striche nicht um', () => {
      const d = aufbauA({ w: 1000 })
      const vorher = striche(d.burger)
      expect(vorher).toHaveLength(2)
      d.burger.click()
      expect(d.drawer.classList.contains('is-open')).toBe(true)
      expect(striche(d.burger)).toEqual(vorher)
      d.burger.click()
      expect(d.drawer.classList.contains('is-open')).toBe(false)
      expect(striche(d.burger)).toEqual(vorher)
    })

    it('Drawer trägt Ton und Platzregel des Kopfes (data-nav-ton, is-mobil)', () => {
      const d = aufbauA({ w: 1000 })
      expect(d.drawer.dataset.navTon).toBe('dunkel')
      expect(d.drawer.classList.contains('is-mobil')).toBe(true)
      rechteck(d.b.querySelector('.nc-hero'), { left: 0, top: -680, width: 1000, height: 700 })
      scrolle(680)
      expect(d.drawer.dataset.navTon).toBe('hell')
      abbinden(document.body)
      document.body.innerHTML = ''
      const breit = aufbauA({ w: 1920 })
      expect(breit.drawer.classList.contains('is-mobil')).toBe(false)
    })

    it('offener Drawer macht den Kopf deckend (is-solid, is-drawer)', () => {
      const d = aufbauA({ w: 1000 })
      d.burger.click()
      expect(d.kopf.classList.contains('is-solid')).toBe(true)
      expect(d.kopf.classList.contains('is-drawer')).toBe(true)
      d.burger.click()
      expect(d.kopf.classList.contains('is-drawer')).toBe(false)
      expect(d.kopf.classList.contains('is-solid')).toBe(false)
    })

    it('verlässt der Kopf den mobilen Zustand, schließt der Drawer (Ereignis drawer, reason resize)', () => {
      const d = aufbauA({ w: 1000 })
      d.burger.click()
      const ev = sammle(d.kopf, 'navigation-tab-mega-drawer')
      fenster(1920)
      window.dispatchEvent(new Event('resize'))
      expect(d.drawer.classList.contains('is-open')).toBe(false)
      expect(d.burger.getAttribute('aria-expanded')).toBe('false')
      expect(d.kopf.classList.contains('is-drawer')).toBe(false)
      expect(ev.map((e) => e.detail)).toEqual([{ open: false, reason: 'resize' }])
      passtZumRecipe(ID, ev[0])
    })
  })

  it('Klick auf die Abdunklung (den Kopf selbst) schließt das Mega-Panel', () => {
    const d = aufbauA()
    d.mega.click()
    expect(istOffen(d.panel(d.mega))).toBe(true)
    d.kopf.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    expect(d.panel(d.mega).classList.contains('is-open')).toBe(false)
    expect(d.mega.getAttribute('aria-expanded')).toBe('false')
  })
})

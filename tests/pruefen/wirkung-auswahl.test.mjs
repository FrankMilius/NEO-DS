// Wirkungsprüfung nur für betroffene Komponenten (I33 Phase 2, 04.12.2026).
// Grundsatz: lieber zu viel als zu wenig — was die Zuordnung nicht sicher
// kennt, misst alle Komponenten.
import { describe, it, expect } from 'vitest'
import { waehleKomponenten, klassenJeBuehne } from '../../scripts/pruefen/lib/wirkung-auswahl.mjs'

const gruppen = [
  { id: 'story-gallery', tokens: [{ id: 'nc-story-gallery-gap' }, { id: 'nc-story-gallery-card-height' }], subgroups: [{ id: 'alle', tokenIds: ['nc-story-gallery-paddle-disabled-opacity'] }] },
  { id: 'button', tokens: [{ id: 'nc-button-bg' }] },
  { id: 'card', tokens: [{ id: 'nc-card-hover-border' }] },
  { id: 'shot', tokens: [{ id: 'nc-shot-radius' }] },
]
const w = (aenderungen) => waehleKomponenten(aenderungen, { gruppen })
// gleiches gebautes CSS: nur die JSON-Vorgaben der App zählen
const wCss = (aenderungen) => waehleKomponenten(aenderungen, { gruppen, css: { alt: '.a{color:red}', neu: '.a{color:red}' } })
const scss = (pfad, alt, neu) => ({ pfad, alt, neu })

describe('waehleKomponenten', () => {
  // Seit dem Widersacher-Befund 04.12.2026 zählt das gebaute CSS, nicht die
  // Quelldatei: Ob ein Token wirkt, hängt an Variablen-Ketten über Dateigrenzen.
  const mitCss = (alt, neu, pfad = 'scss/scss/05-atoms/_button.scss') => waehleKomponenten([scss(pfad, 'a', 'b')], { gruppen: G2, css: { alt, neu } })
  const G2 = [
    { id: 'button', tokens: [{ id: 'nc-button-ghost-color' }, { id: 'nc-button-bg' }] },
    { id: 'share-bar', tokens: [{ id: 'nc-share-bar-icon-color' }] },
    { id: 'input', tokens: [{ id: 'nc-input-bg' }] },
    { id: 'form', tokens: [{ id: 'nc-form-control-bg' }] },
    { id: 'story-gallery', tokens: [{ id: 'nc-story-gallery-gap' }] },
    { id: 'card', tokens: [{ id: 'nc-card-x' }] },
    { id: 'hero', tokens: [{ id: 'nc-hero-bg' }] },
    { id: 'tag', tokens: [{ id: 'nc-tag-bg' }] },
  ]

  it('Widersacher-Fall: geänderte Button-Regel liest eine Variable, die die Share-Bar aus ihrem Token setzt', () => {
    const vorne = '.nc-share-bar{--mod-button-ghost-color:var(--nc-share-bar-icon-color)}'
    const r = mitCss(`${vorne}.nc-button--ghost{color:var(--mod-button-ghost-color, var(--nc-button-ghost-color))}`,
      `${vorne}.nc-button--ghost{color:var(--mod-button-ghost-colorX, var(--nc-button-ghost-color))}`)
    expect(r.komponenten).toEqual(['button', 'share-bar'])
  })

  it('Register-Zeile: geändertes Token und das Token, das es las', () => {
    expect(mitCss(':root{--nc-input-bg:var(--nc-form-control-bg)}', ':root{--nc-input-bg:red}', 'scss/scss/00-settings/_component-tokens.scss').komponenten).toEqual(['form', 'input'])
  })

  it('abwärts: geänderte Hilfsvariable trifft die Leser und deren Tokens', () => {
    const leser = '.nc-story-gallery__track{gap:calc(var(--sg-gap) + var(--nc-card-x))}'
    const r = mitCss(`.nc-story-gallery{--sg-gap:var(--nc-story-gallery-gap)}${leser}`, `.nc-story-gallery{--sg-gap:16px}${leser}`)
    expect(r.komponenten).toEqual(['card', 'story-gallery'])
  })

  it('Klassen im Selektor einer geänderten Regel zählen (.nc-hero .nc-button--ghost)', () => {
    expect(mitCss('', '.nc-hero .nc-button--ghost{display:none}').komponenten).toEqual(['button', 'hero'])
  })

  it('Widersacher 04.12.2026: geänderte Regel, deren Ziel keine Komponenten-Klasse hat (input, *, .u-…, :not(.nc-…)): alle', () => {
    for (const sel of ['input', 'button,a', '.nc-form input', '.u-sr-only', 'input:not(.nc-input)', '.nc-x :where(input)']) {
      const r = mitCss('', `${sel}{padding:0}`)
      expect(r.komponenten, sel).toBe('alle')
      expect(r.gruende[0], sel).toMatch(/ohne Komponenten-Klasse/)
    }
  })

  it('Ziel mit Komponenten-Klasse (auch Pseudo-Element, Zustand) bleibt bei der Komponente', () => {
    expect(mitCss('', '.nc-tag::before,.nc-tag:hover>.nc-tag__x{padding:0}').komponenten).toEqual(['tag'])
  })

  it('Widersacher Runde 2: Tausch gleichnamiger Regeln oder Deklarationen (Kaskade) → alle', () => {
    const a = '.nc-card{color:var(--nc-card-x)}'; const b = '.nc-card{color:red}'
    expect(mitCss(a + b, b + a).komponenten).toBe('alle')
    expect(mitCss(a + '.nc-x{a:b}' + b, b + '.nc-x{a:b}' + a).komponenten).toBe('alle')
    expect(mitCss('.nc-card{color:red;color:var(--nc-card-x)}', '.nc-card{color:var(--nc-card-x);color:red}').komponenten).toBe('alle')
  })

  it('Widersacher Runde 2: @-Regeln ohne Selektor und Anweisungen (@font-face, @property, @layer a,b;) → alle', () => {
    expect(mitCss('@font-face{src:url(a.woff)}', '@font-face{src:url(b.woff)}').komponenten).toBe('alle')
    expect(mitCss('@property --nc-card-x{inherits:true}', '@property --nc-card-x{inherits:false}').komponenten).toBe('alle')
    expect(mitCss('@layer a,b;.nc-card{color:red}', '@layer b,a;.nc-card{color:red}').komponenten).toBe('alle')
  })

  it('Widersacher Runde 2: geänderte Variable mit Leser ohne Komponenten-Klasse im Ziel → alle', () => {
    expect(mitCss(':root{--fnd-x:1px}h1{letter-spacing:var(--fnd-x)}', ':root{--fnd-x:2px}h1{letter-spacing:var(--fnd-x)}').komponenten).toBe('alle')
  })

  it('Token in mehreren Gruppen: alle diese Gruppen', () => {
    const g = [...G2, { id: 'teaser', tokens: [{ id: 'nc-card-x' }] }]
    expect(waehleKomponenten([scss('scss/a.scss', 'a', 'b')], { gruppen: g, css: { alt: '.nc-card{color:red}', neu: '.nc-card{color:var(--nc-card-x)}' } }).komponenten).toEqual(['card', 'teaser'])
  })

  it('Widersacher Runde 3: feste Deklaration schlägt eine Umlenkung, die eine andere Komponente über --mod-* setzt', () => {
    const basis = '.nc-share-bar .nc-button{--mod-button-ghost-color:var(--nc-share-bar-icon-color)}.nc-button--ghost{color:var(--mod-button-ghost-color, var(--nc-button-ghost-color))}'
    expect(mitCss(basis, basis + '.nc-button--ghost{color:rgb(9,9,9)}').komponenten).toEqual(['button', 'share-bar'])
    // auch über die Eigenschaftsfamilie (background ↔ background-color)
    const b2 = '.nc-share-bar .nc-tag{--mod-tag-bg:var(--nc-share-bar-icon-color)}.nc-tag{background-color:var(--mod-tag-bg, var(--nc-tag-bg))}'
    expect(mitCss(b2, b2 + '.nc-tag--x{background:red}').komponenten).toEqual(['share-bar', 'tag'])
  })

  // Bühnen-Quellen (Frank 04.12.2026, nach Widersacher Runde 5): eine geänderte
  // Regel wählt jede Komponente, auf deren Bühne eine Klasse ihres Selektors vorkommt.
  const G3 = [...G2, { id: 'content-feed', tokens: [{ id: 'nc-content-feed-gap' }] }, { id: 'card-grid', tokens: [{ id: 'nc-card-grid-gap' }] }, { id: 'toast', tokens: [{ id: 'nc-toast-gap' }] }, { id: 'tab-nav', tokens: [{ id: 'nc-tab-nav-x' }] }]
  const buehnen = klassenJeBuehne(new Map([
    ['content-feed', 'x = \'<ul class="nc-content-feed__top nc-card-grid">\''],
    ['toast', 'h = `<div class="nc-toaster">`'],
    ['tab-nav', 'const w = `nc-solution-tabs ${m.basisKlasse}`; k = [\'nc-chip\', `nc-tag--${v}`].join(\' \')'],
  ]))
  const mitBuehnen = (alt, neu) => waehleKomponenten([scss('scss/a.scss', 'a', 'b')], { gruppen: G3, buehnen, css: { alt, neu } })

  it('Bühnen-Quellen: Klasse einer fremden Bühne (Markup mit zwei Komponenten-Klassen) wählt diese Bühne', () => {
    expect(mitBuehnen('', '.nc-card-grid.nc-card-grid{display:grid}').komponenten).toEqual(['card-grid', 'content-feed'])
  })

  it('Bühnen-Quellen: Hilfsklasse ohne gleichnamige Gruppe (.nc-toaster) wählt ihre Bühne', () => {
    expect(mitBuehnen('.nc-toaster{display:flex}', '.nc-toaster{display:block}').komponenten).toEqual(['toast'])
  })

  it('Bühnen-Quellen: zusammengesetzte Klassen (Variable, Array, Präfix mit ${…}) zählen', () => {
    expect(mitBuehnen('', '.nc-solution-tabs{margin:0}').komponenten).toEqual(['tab-nav'])
    expect(mitBuehnen('', '.nc-tag--rot{margin:0}').komponenten).toEqual(['tab-nav', 'tag'])
    expect(mitBuehnen('', '.nc-chip{margin:0}').komponenten).toEqual(['tab-nav'])
  })

  it('Widersacher Runde 6: Bühne setzt Klassen ganz offen zusammen (nc-${typ}) → gilt für jede Klasse', () => {
    const b = klassenJeBuehne(new Map([['form', 'k = `nc-${typ}__control`']]))
    expect(waehleKomponenten([scss('scss/a.scss', 'a', 'b')], { gruppen: G3, buehnen: b, css: { alt: '', neu: '.nc-radio__label{margin:0}' } }).komponenten).toEqual(['form'])
  })

  it('Klasse ohne Gruppe und auf keiner Bühne: alle (Behaviors können sie zur Laufzeit setzen)', () => {
    const r = mitBuehnen('', '.nc-nirgends{margin:0}')
    expect(r.komponenten).toBe('alle')
    expect(r.gruende[0]).toMatch(/nc-nirgends/)
  })

  it('ohne Bühnen-Quellen: Klasse ohne gleichnamige Gruppe → alle', () => {
    expect(mitCss('.nc-toaster{display:flex}', '.nc-toaster{display:block}').komponenten).toBe('alle')
  })

  it('Widersacher Runde 4: gap, column-gap und row-gap sind eine Familie; inset und top/left auch', () => {
    const b = '.nc-share-bar .nc-tag{--mod-tag-gap:var(--nc-share-bar-icon-color)}.nc-tag{column-gap:var(--mod-tag-gap)}'
    expect(mitCss(b, b + '.nc-tag--x{gap:0}').komponenten).toEqual(['share-bar', 'tag'])
    const c = '.nc-share-bar .nc-tag{--mod-tag-top:var(--nc-share-bar-icon-color)}.nc-tag{top:var(--mod-tag-top)}'
    expect(mitCss(c, c + '.nc-tag--x{inset:0}').komponenten).toEqual(['share-bar', 'tag'])
  })

  it('gleiche Deklaration in anderem @media-Rahmen ist eine Änderung', () => {
    expect(mitCss('@media (min-width:1px){.nc-tag{color:var(--nc-tag-bg)}}', '@media (min-width:2px){.nc-tag{color:var(--nc-tag-bg)}}').komponenten).toEqual(['tag'])
  })

  it('geänderte Reihenfolge gleicher Regeln (Kaskade, z. B. _index.scss): alle', () => {
    const r = mitCss('.a{color:red}.b{color:blue}', '.b{color:blue}.a{color:red}', 'scss/scss/05-atoms/_index.scss')
    expect(r.komponenten).toBe('alle')
    expect(r.gruende[0]).toMatch(/Reihenfolge/)
  })

  it('gleiches CSS (z. B. nur Kommentar im SCSS): keine Komponente', () => {
    expect(mitCss('.a{color:var(--nc-tag-bg)}', '.a{color:var(--nc-tag-bg)}').komponenten).toEqual([])
  })

  it('Zeichenketten und Klammern in Werten stören das Zerlegen nicht', () => {
    const r = mitCss('.a{content:"{;}"}.nc-hero{color:var(--nc-hero-bg)}', '.a{content:"{;}"}.nc-hero{color:var(--nc-tag-bg)}')
    expect(r.komponenten).toEqual(['hero', 'tag'])
  })

  it('verschachtelte Regeln und @starting-style', () => {
    const r = mitCss('.nc-tag{color:red;@starting-style{opacity:var(--nc-tag-bg)}}', '.nc-tag{color:red;@starting-style{opacity:0}}')
    expect(r.komponenten).toEqual(['tag'])
  })

  it('SCSS oder Bau-Eingaben geändert, aber kein CSS-Vergleich übergeben: alle', () => {
    for (const p of ['scss/scss/07-organisms/_story-gallery.scss', 'scss/scss/00-settings/_component-tokens.scss', 'scripts/generate-tokens.js', 'package-lock.json']) {
      expect(waehleKomponenten([scss(p, 'a', 'b')], { gruppen }).komponenten, p).toBe('alle')
    }
  })

  it('design-tokens.json: Änderung in einer Komponentengruppe → diese Gruppe', () => {
    const alt = JSON.stringify({ $meta: { stand: 1 }, components: { groups: [{ id: 'button', tokens: [{ id: 'nc-button-bg', default: 'a' }] }, { id: 'card', tokens: [] }] } })
    const neu = JSON.stringify({ $meta: { stand: 2 }, components: { groups: [{ id: 'button', tokens: [{ id: 'nc-button-bg', default: 'b' }] }, { id: 'card', tokens: [] }] } })
    expect(wCss([scss('data/design-tokens.json', alt, neu)]).komponenten).toEqual(['button'])
    // ohne CSS-Vergleich: die JSON erzeugt auch SCSS, andere Komponenten können das Token lesen
    expect(w([scss('data/design-tokens.json', alt, neu)]).komponenten).toBe('alle')
  })

  it('design-tokens.json: Änderung außerhalb der Komponenten (Semantik, Foundation) → alle', () => {
    const alt = JSON.stringify({ semantic: { a: 1 }, components: { groups: [] } })
    const neu = JSON.stringify({ semantic: { a: 2 }, components: { groups: [] } })
    expect(w([scss('data/design-tokens.json', alt, neu)]).komponenten).toBe('alle')
  })

  it('design-tokens.json ohne alten oder neuen Stand → alle', () => {
    expect(w([scss('data/design-tokens.json', null, '{}')]).komponenten).toBe('alle')
  })

  it('tokens.generated.js: nur Datumszeile → keine; mit JSON zusammen → von der JSON abgedeckt; sonst alle', () => {
    const p = 'apps/theme-configurator/src/data/tokens.generated.js'
    expect(w([scss(p, '// Generated: 2026-12-02\nx', '// Generated: 2026-12-04\nx')]).komponenten).toEqual([])
    expect(w([scss(p, 'x', 'y')]).komponenten).toBe('alle')
    const alt = JSON.stringify({ components: { groups: [{ id: 'card', tokens: [{ id: 'nc-card-hover-border', default: 'a' }] }] } })
    const neu = JSON.stringify({ components: { groups: [{ id: 'card', tokens: [{ id: 'nc-card-hover-border', default: 'b' }] }] } })
    expect(wCss([scss(p, 'x', 'y'), scss('data/design-tokens.json', alt, neu)]).komponenten).toEqual(['card'])
  })

  it('neutrale Dateien (Text, Tests, Prüfwerkzeuge, Exporte) → keine', () => {
    for (const p of ['README.md', 'docs/content/card.html', '.claude/skills/x/SKILL.md', 'tests/pruefen/x.test.mjs', 'scripts/pruefen/alles.mjs',
      'scripts/ci-lokal.mjs', '.github/workflows/theme-configurator.yml', 'data/design-tokens.dtcg.json', 'data/design-tokens.tokens-studio.json',
      'data/design-tokens.golden.json', 'apps/theme-configurator/tests/utils/x.test.js', 'apps/theme-configurator/e2e/sektionen.spec.js']) {
      expect(w([scss(p, 'a', 'b')]).komponenten, p).toEqual([])
    }
  })

  it('App-Quelltext, Wirkungsprüfung selbst, Generator und unbekannte Pfade → alle', () => {
    for (const p of ['apps/theme-configurator/src/components/Lab.vue', 'apps/theme-configurator/e2e/wirkung.spec.js', 'apps/theme-configurator/e2e/wirkung-messung.js',
      'apps/theme-configurator/e2e/hilfen.js', 'apps/theme-configurator/scripts/wirkung.mjs', 'apps/theme-configurator/src/data/token-wirkung.json',
      'scripts/generate-tokens.js', 'package-lock.json', 'data/card-recipe.json', 'packages/neo-behaviors/src/x.js', 'irgendwo/neu.txt']) {
      expect(w([scss(p, 'a', 'b')]).komponenten, p).toBe('alle')
    }
  })

  it('nennt je Komponente oder für „alle“ den Grund', () => {
    const r = w([scss('scss/scss/01-tools/_mixins.scss', 'a', 'b')])
    expect(r.gruende.join(' ')).toMatch(/01-tools\/_mixins\.scss/)
  })
})

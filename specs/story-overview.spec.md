# story-overview Component Spec
> Version 1.1.0 | Status: draft | Layer: template

Tags: `templates`, `content`, `success-story`, `website`

## Anatomy
Root element: `.t-story-overview`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| head | `.t-story-overview__head` | Yes | Kopf über die volle Breite. Dunkel zusätzlich mit .nc-hero.nc-hero--surface-dark.neo-dark-theme, hell mit --light. |
| head-inner | `.t-story-overview__head-inner` | Yes | Inhalt des Kopfs im Seitenrahmen. |
| kicker | `.t-story-overview__kicker` | No | Dachzeile. |
| intro | `.t-story-overview__intro` | Yes | Titel links, Einleitung rechts ab Desktop. |
| title | `.t-story-overview__title` | Yes | <h1> der Seite. |
| lead | `.t-story-overview__lead` | No | Einleitung. |
| metrics | `.t-story-overview__metrics` | No | .nc-metric-row mit Summe, Stories und Branchen. |
| note | `.t-story-overview__note` | No | Hinweis, woraus sich die Summe ergibt. |
| feature | `.t-story-overview__feature` | No | Zeile mit .nc-story-feature. |
| body | `.t-story-overview__body` | Yes | Zeile mit .nc-story-raster. |
| cta | `.t-story-overview__cta` | No | Abschluss-Aufruf über die volle Breite. |
| cta-inner | `.t-story-overview__cta-inner` | No | Inhalt des Aufrufs im Seitenrahmen. |
| cta-title | `.t-story-overview__cta-title` | No | Frage als <h2>. |
| cta-button | `.t-story-overview__cta-button` | No | .nc-button.nc-button--primary in den Farben der Markenfläche. |

### DOM Notes
- Der dunkle Kopf trägt .nc-hero.nc-hero--surface-dark: Daran hängt, dass die Navigation über dem Kopf liegt und hell schreibt.
- Steht eine Leitgeschichte oben, fehlt sie im Raster.
- Ohne Summe entfallen Leitzahl und Hinweis; Stories und Branchen bleiben.

## Variants
### Kopf (`head`)
Zahlen-Kopf oder helle Titelzeile über der Leitgeschichte.

| Value | CSS Modifier | Default |
| --- | --- | --- |
| metrics | — |  |
| light | — |  |

## States
Supported: `default`

## CSS Token API
Base classes: `t-story-overview`

### Geometrie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-overview-max-width` | — | — |
| `--nc-story-overview-head-gap` | — | — |
| `--nc-story-overview-intro-gap` | — | — |
| `--nc-story-overview-section-gap` | — | `--mod-story-overview-section-gap` |
| `--nc-story-overview-cta-padding` | — | — |

### Typografie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-overview-kicker-family` | — | — |
| `--nc-story-overview-kicker-size` | — | — |
| `--nc-story-overview-kicker-tracking` | — | — |
| `--nc-story-overview-title-size` | — | `--mod-story-overview-title-size` |
| `--nc-story-overview-title-weight` | — | — |
| `--nc-story-overview-lead-size` | — | — |
| `--nc-story-overview-note-size` | — | — |
| `--nc-story-overview-cta-title-size` | — | — |
| `--nc-role-gap-tight` | — | — |

### Farben
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-overview-head-bg` | — | — |
| `--nc-story-overview-muted` | — | — |
| `--nc-story-overview-cta-bg` | — | `--mod-story-overview-cta-bg` |
| `--nc-story-overview-cta-color` | — | `--mod-story-overview-cta-color` |
| `--nc-story-overview-cta-button-bg` | — | — |
| `--nc-story-overview-cta-button-color` | — | — |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

- Ein <h1>; Raster und Abschluss mit <h2>, Karten mit <h3>
- Kennzahlen als <dl> (dt vor dd)
- Filter mit Tastatur bedienbar, Ergebnis wird angesagt
- Ohne Skript sind alle Karten sichtbar
- Bei 390 px kein seitliches Scrollen

## Web Components Mapping
Derived from anatomy for potential `<nc-story-overview>` custom element:

```js
class NcStoryOverview extends HTMLElement {
  static observedAttributes = ['head'];
  // Slots: <slot name="head">, <slot name="head-inner">, <slot name="intro">, <slot name="title">, <slot name="body">
}
```

---

*Generated from `data/story-overview-recipe.json` by `scripts/generate-component-specs.js`*

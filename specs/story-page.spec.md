# story-page Component Spec
> Version 1.1.0 | Status: draft | Layer: template

Tags: `templates`, `content`, `success-story`, `website`

## Anatomy
Root element: `.t-story`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| crumbs | `.t-story__crumbs` | No | Zeile mit .nc-breadcrumb (Community / Success Stories / Kunde). |
| header | `.t-story__header` | Yes | Kopf: Text links, Bild rechts ab Tablet. |
| kicker | `.t-story__kicker` | No | Dachzeile „Success Story · Branche“. |
| title | `.t-story__title` | Yes | <h1> der Seite (Kunde und Motto). |
| lead | `.t-story__lead` | No | Einleitung (Teasertext). |
| media | `.t-story__media` | No | <figure> mit dem Teaserbild, enthaltend skaliert. |
| metrics | `.t-story__metrics` | No | Zeile mit .nc-metric-row--value-first (2 bis 4 Kennzahlen). |
| body | `.t-story__body` | Yes | Kapitelspalte und Steckbrief-Spalte (ab Desktop nebeneinander). |
| chapters | `.t-story__chapters` | Yes | Kapitel in Lesebreite. |
| chapter | `.t-story__chapter` | Yes | <section> je Kapitel: Ausgangslage, Loesung, Wirkung. |
| chapter-label | `.t-story__chapter-label` | No | Nummer und Name des Kapitels. |
| chapter-title | `.t-story__chapter-title` | Yes | <h2> des Kapitels. |
| quote | `.t-story__quote` | No | <figure> mit <blockquote> und <figcaption> (Person, Funktion) auf inverser Flaeche. |
| aside | `.t-story__aside` | No | Spalte fuer .nc-facts-block--steckbrief.nc-facts-block--sticky. |
| website | `.t-story__website` | No | Absatz mit Link zur Website des Kunden, unter der Liste im Steckbrief. |
| sections | `.t-story__sections` | No | Frei gestaltete Layout-Builder-Bereiche in voller Breite. |
| more | `.t-story__more` | No | „Weitere Stories“ mit Ueberschrift, Raster und Abschluss-Aufruf. |
| more-title | `.t-story__more-title` | No | <h2>. |
| more-grid | `.t-story__more-grid` | No | Raster der .nc-card--story (1 / 2 / 3 Spalten). |
| cta | `.t-story__cta` | No | Abschluss-Aufruf auf Markenflaeche. |
| cta-title | `.t-story__cta-title` | No | Frage. |
| cta-button | `.t-story__cta-button` | No | .nc-button.nc-button--primary in den Farben der Markenflaeche. |

### DOM Notes
- Alle Zeilen ausser .t-story__sections sitzen im selben Container (--nc-story-page-max-width).
- Der Steckbrief klebt selbst (.nc-facts-block--sticky); .t-story__aside streckt sich ueber die Hoehe der Kapitel.
- Ohne Kennzahlen, Zitat oder Steckbrief-Zeilen entfallen die Elemente ganz — keine leeren Huellen.

## Variants
### Steckbrief (`aside`)
Mit Steckbrief-Spalte oder ohne.

| Value | CSS Modifier | Default |
| --- | --- | --- |
| with | — |  |
| without | — |  |

## States
Supported: `default`

## CSS Token API
Base classes: `t-story`

### Geometrie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-page-max-width` | — | — |
| `--nc-story-page-gap` | — | `--mod-story-page-gap` |
| `--nc-story-page-header-gap` | — | — |
| `--nc-story-page-media-radius` | — | — |
| `--nc-story-page-media-padding` | — | — |
| `--nc-story-page-aside-width` | — | — |
| `--nc-story-page-prose-measure` | — | — |
| `--nc-story-page-chapter-gap` | — | — |
| `--nc-story-page-quote-radius` | — | — |
| `--nc-story-page-quote-padding` | — | — |
| `--nc-story-page-more-gap` | — | — |
| `--nc-story-page-cta-radius` | — | — |
| `--nc-story-page-cta-padding` | — | — |

### Typografie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-page-kicker-family` | — | — |
| `--nc-story-page-kicker-size` | — | — |
| `--nc-story-page-kicker-tracking` | — | — |
| `--nc-story-page-title-size` | — | `--mod-story-page-title-size` |
| `--nc-story-page-title-weight` | — | — |
| `--nc-story-page-lead-size` | — | — |
| `--nc-story-page-chapter-title-size` | — | — |
| `--nc-story-page-quote-size` | — | — |
| `--nc-story-page-cta-title-size` | — | — |
| `--nc-role-gap-head` | — | — |
| `--nc-role-gap-medium` | — | — |
| `--nc-role-gap-tight` | — | — |
| `--nc-role-text` | — | — |

### Farben
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-page-kicker-color` | — | — |
| `--nc-story-page-lead-color` | — | — |
| `--nc-story-page-media-bg` | — | `--mod-story-page-media-bg` |
| `--nc-story-page-quote-bg` | — | `--mod-story-page-quote-bg` |
| `--nc-story-page-quote-color` | — | `--mod-story-page-quote-color` |
| `--nc-story-page-cta-bg` | — | `--mod-story-page-cta-bg` |
| `--nc-story-page-cta-color` | — | `--mod-story-page-cta-color` |
| `--nc-story-page-cta-button-bg` | — | — |
| `--nc-story-page-cta-button-color` | — | — |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

- Ein <h1> je Seite, Kapitel und „Weitere Stories“ als <h2>, Karten als <h3>
- Brotkrumen als <nav aria-label> mit aria-current="page"
- Steckbrief als <aside aria-label="Steckbrief"> mit <dl>
- Kennzahlen als <dl> (dt vor dd)
- Zitat in <figure> mit <blockquote> und <figcaption>
- Bei 390 px kein seitliches Scrollen

## Web Components Mapping
Derived from anatomy for potential `<nc-story-page>` custom element:

```js
class NcStoryPage extends HTMLElement {
  static observedAttributes = ['aside'];
  // Slots: <slot name="header">, <slot name="title">, <slot name="body">, <slot name="chapters">, <slot name="chapter">, <slot name="chapter-title">
}
```

---

*Generated from `data/story-page-recipe.json` by `scripts/generate-component-specs.js`*

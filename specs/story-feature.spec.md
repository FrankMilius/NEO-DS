# story-feature Component Spec
> Version 1.1.0 | Status: draft | Layer: organism

Tags: `content`, `success-story`, `feature`, `hero`, `organisms`

## Anatomy
Root element: `.nc-story-feature`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| body | `.nc-story-feature__body` | Yes | — |
| kicker | `.nc-story-feature__kicker` | No | — |
| title | `.nc-story-feature__title` | Yes | — |
| text | `.nc-story-feature__text` | No | — |
| action | `.nc-story-feature__action` | Yes | — |
| media | `.nc-story-feature__media` | No | — |

### DOM Notes
- Leitgeschichte: eine Success Story gross — links Dachzeile, Titel, Text, Kennzahl-Leiste (nc-metric-row--compact) und Aufruf, rechts das Bild, das oben und rechts an den Rand ragt (Entwurf Ue-B).
- Die dunkle Flaeche setzt das Markup mit .neo-dark-theme.neo-surface an der Wurzel; das Bauteil nutzt nur semantische Farben.
- Ab Tablet zwei Spalten (1 : 1.25), darunter einspaltig mit dem Bild unter dem Text.

## Variants
### Flaeche (`theme`)
Dunkel (Entwurf) oder hell

| Value | CSS Modifier | Default |
| --- | --- | --- |
| dark | — |  |
| light | — |  |

## States
Supported: `default`

## CSS Token API
Base classes: `nc-story-feature`

### Geometrie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-feature-radius` | — | `--mod-story-feature-radius` |
| `--nc-story-feature-padding` | — | `--mod-story-feature-padding` |
| `--nc-story-feature-gap` | — | `--mod-story-feature-gap` |
| `--nc-story-feature-media-inset` | — | — |
| `--nc-story-feature-media-min-height` | — | — |

### Typografie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-feature-kicker-family` | — | — |
| `--nc-story-feature-kicker-size` | — | — |
| `--nc-story-feature-kicker-tracking` | — | — |
| `--nc-story-feature-title-size` | — | `--mod-story-feature-title-size` |
| `--nc-story-feature-title-weight` | — | — |
| `--nc-role-text` | — | — |

### Farben
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-feature-bg` | — | `--mod-story-feature-bg` |
| `--nc-story-feature-color` | — | `--mod-story-feature-color` |
| `--nc-story-feature-muted` | — | `--mod-story-feature-muted` |
| `--nc-story-feature-media-bg` | — | `--mod-story-feature-media-bg` |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

## Web Components Mapping
Derived from anatomy for potential `<nc-story-feature>` custom element:

```js
class NcStoryFeature extends HTMLElement {
  static observedAttributes = ['theme'];
  // Slots: <slot name="body">, <slot name="title">, <slot name="action">
}
```

---

*Generated from `data/story-feature-recipe.json` by `scripts/generate-component-specs.js`*

# facts Component Spec
> Version 1.4.0 | Status: stable | Layer: molecule

Tags: `display`, `content`, `data`

## Anatomy
Root element: `.nc-facts-block`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| title | `.nc-facts-title` | No | — |
| list | `.nc-facts-list` | Yes | — |
| term | `.nc-facts-term` | Yes | — |
| desc | `.nc-facts-desc` | Yes | — |

### DOM Notes
- Block: background-base, radius-xl, elevation-raised, padding spacing-05.
- List: CSS Grid 2-Spalten (auto 1fr). Term: semibold. Desc: text-secondary.
- Steckbrief (--steckbrief, I30): umrandet statt erhoben, ein Paar je Zeile, Begriff leise ueber dem Wert, Wert semibold; --sticky laeuft ab Tablet neben dem Text mit.

## Variants
### Content (`content`)
Inhalt — with-title, without-title

| Value | CSS Modifier | Default |
| --- | --- | --- |
| with-title | — |  |
| without-title | — |  |

### Variante (`variant`)
Standard (erhobene Flaeche) oder Steckbrief der Success Story

| Value | CSS Modifier | Default |
| --- | --- | --- |
| default | — |  |
| steckbrief | `.nc-facts-block--steckbrief` |  |
| steckbrief-sticky | `.nc-facts-block--steckbrief nc-facts-block--sticky` |  |

## States
Supported: `default`

## CSS Token API
Base classes: `nc-facts-block`

### Geometrie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-facts-padding` | — | `--mod-facts-padding` |
| `--nc-facts-radius` | — | `--mod-facts-radius` |
| `--nc-facts-shadow` | — | `--mod-facts-shadow` |
| `--nc-facts-steckbrief-radius` | — | — |
| `--nc-facts-steckbrief-padding` | — | — |
| `--nc-facts-steckbrief-border-width` | — | — |
| `--nc-facts-steckbrief-gap` | — | — |
| `--nc-facts-sticky-top` | — | — |

### Typografie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-facts-term-weight` | — | `--mod-facts-term-weight` |
| `--nc-role-kicker` | — | — |

### Farben
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-facts-bg` | — | `--mod-facts-bg` |
| `--nc-facts-desc-color` | — | `--mod-facts-desc-color` |
| `--nc-facts-steckbrief-bg` | — | — |
| `--nc-facts-steckbrief-border` | — | `--mod-facts-steckbrief-border` |
| `--nc-facts-steckbrief-term-color` | — | `--mod-facts-steckbrief-term-color` |
| `--nc-facts-steckbrief-desc-color` | — | `--mod-facts-steckbrief-desc-color` |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

## Web Components Mapping
Derived from anatomy for potential `<nc-facts>` custom element:

```js
class NcFacts extends HTMLElement {
  static observedAttributes = ['content', 'variant'];
  // Slots: <slot name="list">, <slot name="term">, <slot name="desc">
}
```

---

*Generated from `data/facts-recipe.json` by `scripts/generate-component-specs.js`*

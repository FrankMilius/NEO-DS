# card-grid Component Spec
> Version 1.6.0 | Status: stable | Layer: organism

Tags: `display`, `content`, `grid`, `cards`

## Anatomy
Root element: `.nc-card-grid`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| card | `.nc-card` | Yes | Einzelne Card im Grid. |
| cq | `.nc-card-grid-cq` | No | container-type: inline-size am .nc-container des Blocks — die Karten reagieren auf die Blockbreite. Steht AUSSEN. |

### DOM Notes
- CSS Grid mit auto-fit oder fester Spaltenanzahl. Karten aus field_cards_json, aufbereitet in includes/neo_card_grid.inc und im Twig gerendert (ohne Skript vollstaendig); Kartenbild alt="", Icons (summary) als SVG aria-hidden.
- Bilder einfärben (I12): data-medien-ton="gruen|aqua|lime|forest" am Raster färbt alle Kartenbilder im Duoton (Soll und Tokens: card-recipe, Gruppe medien); eine Karte mit eigenem data-medien-ton schlägt das Raster, "aus" zeigt sie im Original. Bewusst keine Achse und kein Specimen: Die Card-Grid-Bühne setzt das Attribut nicht, die Card-Bühne zeigt es über die Zusatzfläche (Entscheidung Frank 20.11.2026).
- nc-card-grid--lines (Z05): Das Website-Twig setzt den Modifier ab sechs Karten mit ein und demselben Ziel.
- nc-card-grid--textlinks (B02): <ul> mit a.link-with-arrow statt Karten. Das Website-Twig setzt es, wenn alle Karten das Merkmal textlink tragen.

## Variants
### Pattern (`pattern`)
Card-Variante

| Value | CSS Modifier | Default |
| --- | --- | --- |
| standard | — |  |
| preview | — |  |
| featured | — |  |
| horizontal | — |  |

### Animation (`animation`)
Scroll-basierte Einblendanimation

| Value | CSS Modifier | Default |
| --- | --- | --- |
| none | — |  |
| reverse-domino | — |  |

## States
Supported: `default`, `hover`

## CSS Token API
Base classes: `nc-card-grid`

### Layout
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-card-grid-columns` | — | — |
| `--nc-card-grid-gap` | — | `--mod-card-grid-gap` |

### Animation
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-card-grid-anim-duration` | — | `--mod-card-grid-anim-duration` |
| `--nc-card-grid-anim-translate-y` | — | `--mod-card-grid-anim-translate-y` |

## Keyboard Interactions
| Key | Action | Notes |
| --- | --- | --- |
| `Tab` | focus-next | Keine eigene Bedienung: verlinkte Glieder in Dokumentreihenfolge. Die Einblendung versteckt nur optisch (opacity); ein noch nicht eingeblendetes Glied wird beim Fokussieren ins Bild gescrollt und dabei eingeblendet. |

## Events
| Event | Bubbles | Detail |
| --- | --- | --- |
| `einblenden` | Yes | `{"reason":"string"}` |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

## Dependencies
`card`

## Web Components Mapping
Derived from anatomy for potential `<nc-card-grid>` custom element:

```js
class NcCardGrid extends HTMLElement {
  static observedAttributes = ['pattern', 'animation'];
  // Slots: <slot name="card">
}
```

---

*Generated from `data/card-grid-recipe.json` by `scripts/generate-component-specs.js`*

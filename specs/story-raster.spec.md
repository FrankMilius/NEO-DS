# story-raster Component Spec
> Version 1.0.0 | Status: draft | Layer: organism

Tags: `content`, `success-story`, `filter`, `grid`, `organisms`

## Anatomy
Root element: `.nc-story-raster`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| filter | `.nc-story-raster__filter` | No | — |
| label | `.nc-story-raster__label` | No | — |
| grid | `.nc-story-raster__grid` | Yes | — |

### DOM Notes
- Wirkungs-Raster: alle Success Stories als Story-Karten (nc-card--story) in 1 / 2 / 3 Spalten, darueber der Branchen-Filter aus Chips mit Zahl (Entwurf Ue-A).
- Filter: .nc-story-raster__filter.nc-chip-group[role=group][data-story-filter][hidden]; je Chip button.nc-chip[aria-pressed][data-branche][aria-controls=<id des Rasters>] mit .nc-chip__count (Zahl vom Server). Karten tragen data-branche.
- Verhalten story-filter (neo-behaviors): blendet Karten anderer Branchen aus ([hidden]), sagt das Ergebnis in einer hoeflichen Live-Region an. Ohne Skript bleibt die Gruppe verborgen und alle Karten sind sichtbar.

## Variants
### Filter (`filter`)
Mit Branchen-Filter oder nur Raster

| Value | CSS Modifier | Default |
| --- | --- | --- |
| with-filter | — |  |
| without-filter | — |  |

## States
Supported: `default`

## CSS Token API
Base classes: `nc-story-raster`

### Geometrie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-raster-gap` | — | `--mod-story-raster-gap` |
| `--nc-story-raster-grid-gap` | — | `--mod-story-raster-grid-gap` |
| `--nc-story-raster-chip-min-height` | — | — |

### Typografie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-raster-label-family` | — | — |
| `--nc-story-raster-label-size` | — | — |
| `--nc-story-raster-label-tracking` | — | — |

### Farben
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-story-raster-label-color` | — | `--mod-story-raster-label-color` |

## Keyboard Interactions
| Key | Action | Notes |
| --- | --- | --- |
| `Tab` | focus-next | Erreicht jeden Filter-Chip (alle bleiben im Tab-Fluss), danach die Karten. |
| `ArrowRight` | focus-next | Naechster Chip (behavior story-filter); ArrowDown ebenso. |
| `ArrowLeft` | focus-previous | Vorheriger Chip; ArrowUp ebenso. |
| `Home` | focus-first | Erster Chip („Alle“). |
| `End` | focus-last | Letzter Chip. |
| `Enter` | activate | Nativ (button): waehlt die Branche. |
| `Space` | activate | Nativ (button): waehlt die Branche. |

## Events
| Event | Bubbles | Detail |
| --- | --- | --- |
| `story-filter` | Yes | `{"branche":"string","count":"number"}` |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

## Web Components Mapping
Derived from anatomy for potential `<nc-story-raster>` custom element:

```js
class NcStoryRaster extends HTMLElement {
  static observedAttributes = ['filter'];
  // Slots: <slot name="grid">
}
```

---

*Generated from `data/story-raster-recipe.json` by `scripts/generate-component-specs.js`*

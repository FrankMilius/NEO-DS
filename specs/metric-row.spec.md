# metric-row Component Spec
> Version 1.2.0 | Status: draft | Layer: molecule

Tags: `display`, `data`, `kpi`, `success-story`, `molecules`

## Anatomy
Root element: `.nc-metric-row`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| item | `.nc-metric-row__item` | Yes | — |
| label | `.nc-metric-row__label` | Yes | — |
| value | `.nc-metric-row__value` | Yes | — |
| name | `.nc-metric-row__name` | No | — |
| link | `.nc-metric-row__link` | No | — |

### DOM Notes
- Kennzahl-Leiste: zwei bis vier grosse Kennzahlen nebeneinander, getrennt durch Haarlinien, ohne eigene Flaeche (Entwuerfe Ue-A Kopf und D-A Story).
- <dl>, je Kennzahl <div class=nc-metric-row__item> mit <dt> (Beschriftung) vor <dd> (Wert). --value-first dreht nur die sichtbare Reihenfolge.
- Spalten per auto-fit (min. --nc-metric-row-item-min), erste Kennzahl ohne Trennlinie. __item--lead: Akzentbalken (Lime) unter dem Wert.
- Im dunklen Block (.neo-dark-theme.neo-surface) kippen die semantischen Farben mit; kein eigener Dunkel-Modifier.
- nc-metric-row--display (G15): groessere Werte, Beschriftung in normaler Schreibung. Das Website-Twig setzt es fuer zwei bis vier Karten, die nur Zahl und Beschriftung tragen.
- nc-metric-row--proof (B01, zusammen mit --display): je Kunde <dt class=nc-metric-row__name>, dann <dd> Zahl, <dd> Satz, <dd> Link. Ab 900 px stehen die vier Zeilen ueber alle Spalten auf einer Linie. Das Website-Twig setzt es fuer bis zu drei Karten mit Kicker (Kunde), Zahl, Satz und Link.

## Variants
### Reihenfolge (`order`)
Beschriftung oben (Ue-A) oder Wert oben (D-A)

| Value | CSS Modifier | Default |
| --- | --- | --- |
| label-first | — |  |
| value-first | `.nc-metric-row--value-first` |  |

### Groesse (`size`)
Standard oder kompakt (in der Leitgeschichte)

| Value | CSS Modifier | Default |
| --- | --- | --- |
| default | — |  |
| compact | `.nc-metric-row--compact` |  |

## States
Supported: `default`

## CSS Token API
Base classes: `nc-metric-row`

### Geometrie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-metric-row-item-min` | — | `--mod-metric-row-item-min` |
| `--nc-metric-row-gap` | — | `--mod-metric-row-gap` |
| `--nc-metric-row-padding-block` | — | `--mod-metric-row-padding-block` |
| `--nc-metric-row-padding-inline` | — | `--mod-metric-row-padding-inline` |
| `--nc-metric-row-rule-width` | — | `--mod-metric-row-rule-width` |
| `--nc-metric-row-divider-width` | — | — |
| `--nc-metric-row-accent-width` | — | — |
| `--nc-metric-row-accent-height` | — | — |
| `--nc-metric-row-compact-item-min` | — | — |

### Typografie
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-metric-row-label-family` | — | `--mod-metric-row-label-family` |
| `--nc-metric-row-label-size` | — | `--mod-metric-row-label-size` |
| `--nc-metric-row-label-tracking` | — | `--mod-metric-row-label-tracking` |
| `--nc-metric-row-label-transform` | — | `--mod-metric-row-label-transform` |
| `--nc-metric-row-value-family` | — | `--mod-metric-row-value-family` |
| `--nc-metric-row-value-size` | — | `--mod-metric-row-value-size` |
| `--nc-metric-row-value-weight` | — | `--mod-metric-row-value-weight` |
| `--nc-metric-row-value-tracking` | — | `--mod-metric-row-value-tracking` |
| `--nc-metric-row-compact-value-size` | — | — |

### Farben
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-metric-row-rule-color` | — | `--mod-metric-row-rule-color` |
| `--nc-metric-row-divider-color` | — | `--mod-metric-row-divider-color` |
| `--nc-metric-row-label-color` | — | `--mod-metric-row-label-color` |
| `--nc-metric-row-value-color` | — | `--mod-metric-row-value-color` |
| `--nc-metric-row-accent-color` | — | `--mod-metric-row-accent-color` |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

## Web Components Mapping
Derived from anatomy for potential `<nc-metric-row>` custom element:

```js
class NcMetricRow extends HTMLElement {
  static observedAttributes = ['order', 'size'];
  // Slots: <slot name="item">, <slot name="label">, <slot name="value">
}
```

---

*Generated from `data/metric-row-recipe.json` by `scripts/generate-component-specs.js`*

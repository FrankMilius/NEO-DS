# lightbox Component Spec
> Version 1.5.0 | Status: stable | Layer: organism

Tags: `organisms`, `overlay`, `media`, `gallery`, `website`

## Anatomy
Root element: `.nc-lightbox`

| Slot | Selector | Required | Description |
| --- | --- | --- | --- |
| inner | `.nc-lightbox__inner` | Yes | Raster aus Leiste, Bühne, Text und Filmstreifen; hält die Ränder des Geräts frei (safe-area). |
| bar | `.nc-lightbox__bar` | Yes | Obere Leiste: Zähler „Bild 3 von 6“ (.nc-lightbox__count, aria-live="polite"), Zoomknöpfe mit Zoomstufe (.nc-lightbox__zoom, nur Lightbox), Detailpunkte, Autoplay (nur Theater), Vollbild und Schließen. |
| button | `.nc-lightbox__button` | Yes | Runder Knopf mit Tabler-Symbol (aria-hidden) und aria-label. Umschalter tragen aria-pressed; gedrückt in Akzentfarbe. data-lightbox-action nennt die Aktion: zoom-out, zoom-in, fit, punkte, play, theater, close. |
| zoom-level | `.nc-lightbox__zoom-level` | No | <output> mit der Zoomstufe in Prozent der eingepassten Größe („100 %“). |
| stage | `.nc-lightbox__stage` | Yes | Bühne: nimmt Zeiger, Rad und Gesten auf (touch-action: none). Zeiger über dem Bild: „zoom-in“, gezoomt „zoom-out“ (.is-zoomed), beim Ziehen „grabbing“ (.is-dragging). |
| layer | `.nc-lightbox__layer` | Yes | Bildebene in Originalmaßen (Breite/Höhe des Bildes in px), verschoben und skaliert per transform (Ursprung oben links). Darin das Bild (.nc-lightbox__image) oder das Video (.nc-lightbox__video) und die Detailpunkte. |
| punkt | `.nc-lightbox__punkt` | No | Detailpunkt als Knopf (aria-label „Detail 1: …“), Lage in Prozent der Bildgröße (left/top). Bleibt beim Zoomen gleich groß (Kehrwert der Skalierung in --_lightbox-inv). Sichtbar nur mit .is-punkte an der Bühne; der gewählte trägt .is-active. Pulsiert nicht bei reduzierter Bewegung. |
| nav | `.nc-lightbox__nav` | No | Blätterknöpfe links und rechts auf der Bühne (--prev, --next), zusammen mit .nc-lightbox__button. |
| minimap | `.nc-lightbox__minimap` | No | Minikarte unten rechts, sichtbar mit .is-visible (ab 1,05-facher eingepasster Größe): verkleinertes Bild und Rahmen des sichtbaren Ausschnitts (.nc-lightbox__minimap-frame). Ein Klick springt dorthin; ein Knopf mit aria-label. |
| hint | `.nc-lightbox__hint` | No | Hinweis unten mittig zu einem Detailpunkt (aria-live="polite"): „1/3 · Satz“ (.nc-lightbox__hint-text) und Knopf „Nächster Punkt“ (.nc-lightbox__hint-next). Sichtbar mit .is-visible. |
| progress | `.nc-lightbox__progress` | No | Nur Theater: Fortschrittsbalken des Autoplay oben auf der Bühne; die Länge setzt das Verhalten als --_lightbox-progress (0 bis 1). |
| caption | `.nc-lightbox__caption` | No | Nur Lightbox: Titel (.nc-lightbox__heading, bewusst nicht __title: die Blockstufen-Regel h2[class*=__title] gewaenne) und Text (.nc-lightbox__text) der Karte unter dem Bild. |
| aside | `.nc-lightbox__aside` | No | Nur Theater: Nummer („3 / 6“, .nc-lightbox__number), Titel und Text neben dem Bild; unter 860px Fensterbreite darunter. |
| filmstrip | `.nc-lightbox__filmstrip` | No | Nur Theater: Vorschaubilder als Knöpfe (.nc-lightbox__thumb, aria-label „Bild 2: Titel“), das gezeigte mit aria-current="true". |

### DOM Notes
- Wurzel ist ein natives <dialog class="nc-lightbox" aria-label="Bildansicht">, geöffnet mit showModal(). Fokus beim Öffnen auf „Schließen“, beim Schließen zurück auf den Auslöser.
- Die Fläche ist in jedem Farbmodus dunkel (Fotobetrachter); Text, Knöpfe und Fokusring sind hell. Im Dialog gilt --fnd-focus-ring-color = --nc-lightbox-color.
- Übergänge: .is-opening und .is-closing blenden Leiste, Text und Filmstreifen aus, während das Bild von der Karte fliegt (Morph); .is-animated an der Bildebene schaltet den Übergang von transform ein. Bei prefers-reduced-motion keine Übergänge und kein Puls.
- Eingebettete Vorschau .nc-lightbox--inline (kein Dialog, feste Höhe im Fluss) für Doku-Seite, Konfig-App und Storybook; auf der Website nicht verwenden.

## Variants
### Ansicht (`view`)
Lightbox (ein Bild mit Zoom, Bildunterschrift darunter) oder Theater (ganze Galerie im Vollbild: Text daneben, Filmstreifen, Autoplay).

| Value | CSS Modifier | Default |
| --- | --- | --- |
| lightbox | — |  |
| theater | `.nc-lightbox--theater` |  |

## States
Supported: `default`, `hover`, `focus`

## CSS Token API
Base classes: `nc-lightbox`

### Fläche
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-lightbox-bg` | — | — |
| `--nc-lightbox-color` | — | — |
| `--nc-lightbox-color-muted` | — | — |
| `--nc-lightbox-accent` | — | — |
| `--nc-lightbox-on-accent` | — | — |
| `--nc-lightbox-divider` | — | — |
| `--nc-lightbox-bar-padding` | — | — |
| `--nc-lightbox-caption-title-size` | — | — |
| `--nc-lightbox-caption-text-size` | — | — |

### Knöpfe
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-lightbox-button-size` | — | — |
| `--nc-lightbox-button-bg` | — | — |
| `--nc-lightbox-button-bg-hover` | — | — |
| `--nc-lightbox-button-gap` | — | — |
| `--nc-lightbox-tooltip-bg` | — | — |
| `--nc-lightbox-tooltip-color` | — | — |

### Bild und Bewegung
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-lightbox-image-radius` | — | — |
| `--nc-lightbox-motion-duration` | — | — |
| `--nc-lightbox-motion-ease` | — | — |

### Detailpunkte
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-lightbox-punkt-size` | — | — |
| `--nc-lightbox-punkt-ring` | — | — |
| `--nc-lightbox-hint-bg` | — | — |

### Minikarte
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-lightbox-minimap-width` | — | — |
| `--nc-lightbox-minimap-border` | — | — |

### Theatermodus
| Token | CSS Property | Override |
| --- | --- | --- |
| `--nc-lightbox-aside-width` | — | — |
| `--nc-lightbox-aside-title-size` | — | — |
| `--nc-lightbox-thumb-height` | — | — |
| `--nc-lightbox-progress-height` | — | — |

## Keyboard Interactions
| Key | Action | Notes |
| --- | --- | --- |
| `0` | fit | Zurück auf die eingepasste Größe. |
| `Escape` | close | Schließt die Ansicht, Fokus zurück auf den Auslöser. |
| `ArrowRight` | next | Nächstes Bild, nach dem letzten wieder das erste. |
| `ArrowLeft` | previous | Vorheriges Bild, vor dem ersten das letzte. |
| `+` | zoom-in | Vergrößert um das 1,5-Fache zur Bildmitte (auch =). |
| `-` | zoom-out | Verkleinert um das 1,5-Fache, nicht unter die eingepasste Größe. |
| `h` | toggle-punkte | Detailpunkte ein- und ausblenden (auch H). |
| ` ` | toggle-play | Nur Theater: Autoplay starten oder anhalten. |
| `Tab` | focus-next | Bleibt im Dialog (Fokus-Falle). |

## Events
| Event | Bubbles | Detail |
| --- | --- | --- |
| `lightbox-open` | Yes | `{"index":"number","view":"string"}` |
| `lightbox-close` | Yes | `{"reason":"string"}` |
| `lightbox-change` | Yes | `{"index":"number"}` |
| `lightbox-zoom` | Yes | `{"stufe":"number"}` |
| `lightbox-play` | Yes | `{"laeuft":"boolean"}` |
| `lightbox-punkt` | Yes | `{"index":"number"}` |

## Accessibility
Contrast Target: WCAG AA normal text (4.5:1)

- Natives <dialog> mit aria-label, Fokus-Falle, Esc schließt, Fokus kehrt zum Auslöser zurück
- Zähler „Bild 3 von 6“ in aria-live="polite"
- Jeder Knopf mit aria-label, Symbole aria-hidden; Umschalter mit aria-pressed
- Knöpfe mindestens 44 × 44 px (WCAG 2.5.5), Detailpunkte ebenso als Trefferfläche
- Autoplay startet nur auf Knopfdruck und hält bei jeder Berührung an (WCAG 2.2.2)
- Filmstreifen: gezeigtes Bild mit aria-current="true"
- Symbolknöpfe zeigen ihren Namen als Tooltip bei Überfahren und Tastaturfokus; überfahrbar, Esc blendet aus (WCAG 1.4.13); nicht beim Fokus, den das Öffnen setzt

## Web Components Mapping
Derived from anatomy for potential `<nc-lightbox>` custom element:

```js
class NcLightbox extends HTMLElement {
  static observedAttributes = ['view'];
  // Slots: <slot name="inner">, <slot name="bar">, <slot name="button">, <slot name="stage">, <slot name="layer">
}
```

---

*Generated from `data/lightbox-recipe.json` by `scripts/generate-component-specs.js`*

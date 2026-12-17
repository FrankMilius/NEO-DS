// Vorlage: product-showcase — Markup aus data/markup/product-showcase.html
// (drei Stationen, erste aktiv). Alle Achsen per Modifier; zusaetzlich
// aendern sie das Markup: interaktion=accordion nutzt Trigger + Panel wie
// im geernteten Markup, sonst Optionsgruppen (Auswahl wie die Website seit
// Plan v4, Phase 7: aria-expanded, Bilder alt=""); optionStyle=indicator
// setzt den Farbpunkt (slotConfig option-indicator); mediaFrame=device legt
// das Bild in ein nc-device.
import { BILD_SRC, buehne } from './_helfer.js'

const STATIONEN = [
  ['Zugang', 'Anmelden wie gewohnt — auch ohne Firmen-E-Mail', 'Wer in der Produktion arbeitet, hat oft gar keine Adresse im Unternehmen. Der Zugang über Personalnummer oder Einladungscode löst genau das.', 'var(--fnd-color-accent, #aef359)'],
  ['Orientierung', 'Drei Fingertipps bis zur wichtigsten Information', 'Die Startseite zeigt, was heute zählt. Alles andere liegt eine Ebene tiefer und bleibt auffindbar.', 'var(--fnd-color-text-info, #3b82f6)'],
  ['Austausch', 'Die Spätschicht antwortet, bevor Sie zu Hause sind', 'Communities, Blogs und das Verzeichnis sind vollständig dabei: lesen, posten, kommentieren.', 'var(--fnd-color-text-warning, #f59e0b)']
]

/** Szene (17.12.2026): jeder Eintrag traegt seine Buehne selbst. */
const szene = (m) => {
  const breit = m.wert('interaktion') === 'scene-wide'
  const klassen = [...new Set(['nc-product-showcase', 'nc-product-showcase--scene', ...m.klassen])]
  return `
<div class="${klassen.join(' ')}"${m.attrs}>
<div class="nc-product-showcase__options" role="group" aria-label="Funktionen">
${STATIONEN.map(([, titel, text], i) => `<div class="nc-product-showcase__option-group">
<h3 class="nc-product-showcase__option-heading"><button type="button" class="nc-product-showcase__option${i === 0 ? ' is-active' : ''}" aria-expanded="${i === 0}"><span class="nc-product-showcase__option-text">${titel}</span></button></h3>
<div class="nc-product-showcase__description${i === 0 ? ' is-open' : ''}"><p class="nc-product-showcase__description-text">${text}</p>
${i === 0 ? '<ul class="nc-product-showcase__points"><li>Personalnummer</li><li>Einladungscode</li></ul>\n' : ''}${buehne(titel, { hoch: i === 1 && !breit, breit })}</div>
</div>`).join('\n')}
</div>
</div>`
}

export default (zelle, m) => {
  if ((m.wert('interaktion') || '').startsWith('scene')) return szene(m)
  const akkordeon = m.wert('interaktion') === 'accordion'
  const indikator = m.slot('option-indicator') || m.wert('optionStyle') === 'indicator'
  const geraet = m.wert('mediaFrame') === 'device'
  const bilder = STATIONEN.map(([, titel], i) => `<img class="nc-product-showcase__media-item${i === 0 ? ' is-active' : ''}" src="${BILD_SRC}" alt="" decoding="async">`).join('\n')
  const medien = geraet ? `<div class="nc-device"><div class="nc-device__screen">\n${bilder}\n</div></div>` : bilder
  const punkt = (farbe) => indikator ? `<span class="nc-product-showcase__option-indicator" style="background-color: ${farbe};" aria-hidden="true"></span>` : ''
  const optionen = STATIONEN.map(([label, titel, text, farbe], i) => akkordeon
    ? `<div class="nc-product-showcase__option${i === 0 ? ' is-active' : ''}">
<button type="button" class="nc-product-showcase__trigger" id="${m.uid}-t${i}" aria-expanded="${i === 0}" aria-controls="${m.uid}-p${i}">${punkt(farbe)}
<span class="nc-product-showcase__label">${label}</span>
<span class="nc-product-showcase__title">${titel}</span>
</button>
<div class="nc-product-showcase__panel" id="${m.uid}-p${i}" role="region" aria-labelledby="${m.uid}-t${i}"><div><p class="nc-product-showcase__description-text">${text}</p></div></div>
</div>`
    : `<div class="nc-product-showcase__option-group">
<button type="button" class="nc-product-showcase__option${i === 0 ? ' is-active' : ''}" aria-expanded="${i === 0}">${punkt(farbe)}<span class="nc-product-showcase__title">${titel}</span></button>
${i === 0 ? `<div class="nc-product-showcase__description"><p class="nc-product-showcase__description-text">${text}</p></div>` : ''}
</div>`).join('\n')
  return `
<div class="${m.klasse}"${m.attrs}>
<div class="nc-product-showcase__media-panel">
${medien}
</div>
<div class="nc-product-showcase__options">
${optionen}
</div>
</div>`
}

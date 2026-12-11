// Vorlage: lightbox — Markup aus _lightbox.js (I29, 02.12.2026), dieselbe
// Quelle wie data/markup/lightbox.html und die Doku-Seite. In der Arena als
// eingebettete Vorschau (--inline, kein Dialog); die Specimens zeigen die
// Zustaende, die spaeter das Verhalten setzt: eingepasst, auf einen
// Detailpunkt gezoomt (Minikarte, Hinweis) und den Theatermodus.
//
// Ausprobieren (m.ausprobieren, I29 Phase 2): sechs Ausloeser und der echte
// Dialog; neo-behaviors oeffnet ihn (Phase 4: dazu „Ganze Galerie im
// Vollbild“ fuer das Theater). Ohne Direktlink
// (data-lightbox-anker=""), weil die Navigation der App am Anker haengt.
import { lightbox, LIGHTBOX_KARTEN, LIGHTBOX_BILD } from './_lightbox.js'

export default (zelle, m) => {
  const ansicht = m.wert('view') === 'theater' ? 'theater' : (m.specimen?.id === 'detailpunkt' ? 'detailpunkt' : 'eingepasst')
  if (!m.ausprobieren) return lightbox({ ansicht, klasse: m.basisKlasse, attrs: m.attrs })
  const id = `${m.uid}-dialog`
  const ausloeser = LIGHTBOX_KARTEN.map((k, i) =>
    `<button type="button" class="nc-button" aria-haspopup="dialog" aria-controls="${id}" data-lightbox-src="${LIGHTBOX_BILD}" data-lightbox-breite="1400" data-lightbox-hoehe="1050" data-lightbox-titel="${k.titel}" data-lightbox-text="${k.text}">Bild ${i + 1} öffnen</button>`).join('\n')
  // Phase 4: Knopf fuer die ganze Galerie im Theater; die Ansicht waehlt
  // das Verhalten nach dem Ausloeser, der Dialog startet deshalb eingepasst
  const galerie = `<button type="button" class="nc-button" aria-haspopup="dialog" aria-controls="${id}" data-lightbox-ansicht="theater">Ganze Galerie im Vollbild</button>`
  return `<div class="ra-stapel">
${ausloeser}
${galerie}
${lightbox({ klasse: m.basisKlasse, attrs: ` id="${id}" data-lightbox-anker=""${m.attrs || ''}`, inline: false })}
</div>`
}

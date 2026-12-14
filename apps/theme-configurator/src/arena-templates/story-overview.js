// Vorlage: story-overview (08-templates/_story-overview.scss, I30) — Markup
// aus data/markup/story-overview.html (Entwurf Ue-A). Achse head: metrics =
// dunkler Kopf mit Zahlen, Filter, Karten und Abschluss; light = heller Kopf
// ueber der Leitgeschichte. Ganze Seite, deshalb Rahmen ra-desktop; die
// Umbrueche sind Media Queries der Fensterbreite. „Zustaende" laeuft ohne
// Behavior, dort ist der Filter wie bei story-raster sichtbar.
import MUSTER from '../../../../data/markup/story-overview.html?fassungen=Wirkungs-Raster|Leitgeschichte'
import { musterFassungen, fuerZelle, mitWurzel } from './_muster.js'

const SEITEN = musterFassungen(MUSTER)

export default (zelle, m) => {
  let html = mitWurzel(SEITEN[m.wert('head') === 'light' ? 'Leitgeschichte' : 'Wirkungs-Raster'], m, 't-story-overview')
  if (!m.ausprobieren) html = html.replace(' data-story-filter hidden>', ' data-story-filter>')
  return `<div class="ra-desktop">${fuerZelle(html, m)}</div>`
}

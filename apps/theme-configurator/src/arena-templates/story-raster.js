// Vorlage: story-raster (07-organisms/_story-raster.scss, I30) — Markup aus
// data/markup/story-raster.html. Achse filter: without-filter laesst die
// Chip-Gruppe weg. Die Gruppe steht im Markup [hidden], das Behavior
// story-filter zeigt sie. „Zustaende" laeuft ohne Behavior: dort ist sie
// sichtbar, in „Ausprobieren" schaltet das Behavior sie ein. Seitenbreiter
// Block, deshalb Rahmen ra-desktop.
import MUSTER from '../../../../data/markup/story-raster.html?fassungen=Mit Filter'
import { musterFassungen, fuerZelle, mitWurzel } from './_muster.js'

const RASTER = musterFassungen(MUSTER)['Mit Filter']

export default (zelle, m) => {
  let html = mitWurzel(RASTER, m, 'nc-story-raster')
  if (m.wert('filter') === 'without-filter') html = html.replace(/<div class="nc-story-raster__filter[\s\S]*?<\/div>\n/, '')
  else if (!m.ausprobieren) html = html.replace(' data-story-filter hidden>', ' data-story-filter>')
  return `<div class="ra-desktop">${fuerZelle(html, m)}</div>`
}

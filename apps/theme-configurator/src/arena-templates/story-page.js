// Vorlage: story-page (08-templates/_story-page.scss, I30) — Markup aus
// data/markup/story-page.html (Entwurf D-A „Fakten zuerst"). Achse aside:
// without laesst den Steckbrief weg. Ganze Seite, deshalb Rahmen ra-desktop;
// die Umbrueche sind Media Queries der Fensterbreite.
import MUSTER from '../../../../data/markup/story-page.html?fassungen=Fakten zuerst'
import { musterFassungen, fuerZelle, mitWurzel } from './_muster.js'

const SEITE = musterFassungen(MUSTER)['Fakten zuerst']

export default (zelle, m) => {
  let html = mitWurzel(SEITE, m, 't-story')
  if (m.wert('aside') === 'without') html = html.replace(/<div class="t-story__aside">[\s\S]*?<\/aside>\n<\/div>\n/, '')
  return `<div class="ra-desktop">${fuerZelle(html, m)}</div>`
}

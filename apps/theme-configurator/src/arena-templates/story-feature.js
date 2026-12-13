// Vorlage: story-feature (07-organisms/_story-feature.scss, I30) — Markup aus
// data/markup/story-feature.html. Achse theme: dark setzt wie auf der Website
// .neo-dark-theme.neo-surface an die Wurzel, light nicht. Seitenbreiter
// Block, deshalb Rahmen ra-desktop.
import MUSTER from '../../../../data/markup/story-feature.html?fassungen=Dunkel|Hell'
import { musterFassungen, fuerZelle, mitWurzel } from './_muster.js'

const FASSUNG = musterFassungen(MUSTER)

export default (zelle, m) => {
  const hell = m.wert('theme') === 'light'
  const html = mitWurzel(FASSUNG[hell ? 'Hell' : 'Dunkel'], m, 'nc-story-feature', hell ? '' : 'neo-dark-theme neo-surface')
  return `<div class="ra-desktop">${fuerZelle(html, m)}</div>`
}

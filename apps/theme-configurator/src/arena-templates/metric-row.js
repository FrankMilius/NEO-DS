// Vorlage: metric-row (06-molecules/_metric-row.scss, I30) — Markup aus
// data/markup/metric-row.html. Achse order: label-first = Wirkungs-Kopf der
// Uebersicht mit Leitzahl (__item--lead, Akzentbalken), value-first = Leiste
// der Story-Seite. Achse size kommt im Recipe-Specimen nicht vor; die
// kompakte Fassung im dunklen Block zeigt ein Zusatz-Specimen, sonst waeren
// die Werte --nc-metric-row-compact-* auf der Buehne nicht zu sehen.
import MUSTER from '../../../../data/markup/metric-row.html?fassungen=Wirkungs-Kopf|Story (Wert oben)|Kompakt im dunklen Block'
import { musterFassungen, fuerZelle, mitWurzel } from './_muster.js'

const FASSUNG = musterFassungen(MUSTER)

export const zusatzSpecimens = [
  {
    id: 'kompakt',
    label: 'Kompakt im dunklen Block',
    description: 'Kleinere Werte wie in der Leitgeschichte; die Farben kippen mit dem Theme-Bereich',
    matrix: { axes: { order: ['value-first'], size: ['compact'] }, states: ['default'] },
    layout: 'single',
    render: { label: 'Kompakt' }
  }
]

export default (zelle, m) => {
  const name = m.wert('size') === 'compact'
    ? 'Kompakt im dunklen Block'
    : m.wert('order') === 'value-first' ? 'Story (Wert oben)' : 'Wirkungs-Kopf'
  return `<div class="ra-feld ra-feld--sehr-breit">${fuerZelle(mitWurzel(FASSUNG[name], m, 'nc-metric-row'), m)}</div>`
}

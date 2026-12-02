// Vorlage: lightbox — Markup aus _lightbox.js (I29, 02.12.2026), dieselbe
// Quelle wie data/markup/lightbox.html und die Doku-Seite. In der Arena als
// eingebettete Vorschau (--inline, kein Dialog); die Specimens zeigen die
// Zustaende, die spaeter das Verhalten setzt: eingepasst, auf einen
// Detailpunkt gezoomt (Minikarte, Hinweis) und den Theatermodus.
import { lightbox } from './_lightbox.js'

export default (zelle, m) => lightbox({
  ansicht: m.wert('view') === 'theater' ? 'theater' : (m.specimen?.id === 'detailpunkt' ? 'detailpunkt' : 'eingepasst'),
  klasse: m.basisKlasse,
  attrs: m.attrs
})

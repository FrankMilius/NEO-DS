// Markup aus data/markup in eine Arena-Zelle setzen (keine Vorlage — `_` am
// Anfang). Die Vorlage importiert nur die Fassungen, die sie zeigt
// (`…/<id>.html?fassungen=Name A|Name B`, fassungen-plugin.js), statt das
// Markup nachzubauen: Storybook, Website und Buehne zeigen dieselbe Quelle.
import { BILD_SRC } from './_helfer.js'
import { eindeutig } from './navigation-tab-mega.js'

/** Fassungen einer Musterdatei als { Name: Markup } */
export function musterFassungen (text) {
  const teile = text.split(/<!--\s*@fassung:\s*(.+?)\s*-->/)
  const f = {}
  for (let i = 1; i < teile.length; i += 2) f[teile[i]] = teile[i + 1].trim()
  return f
}

/**
 * Musterbilder durch den Platzhalter ersetzen (Bilder unter /assets/ erreicht
 * der Konfigurator in Drupal nicht) und ids samt Bezuegen je Zelle eindeutig
 * machen.
 */
export const fuerZelle = (html, m) => eindeutig(html.replace(/src="\/assets\/[^"]*"/g, `src="${BILD_SRC}"`), m.uid)

/**
 * Das Wurzel-Element (erstes Element, dessen Klassen mit `basis` beginnen)
 * bekommt Klassen und Attribute des Modells; `extra` haengt feste Klassen an.
 */
export const mitWurzel = (html, m, basis, extra = '') =>
  html.replace(new RegExp(`class="${basis}(?: [^"]*)?"`), () => `class="${[m.klasse, extra].filter(Boolean).join(' ')}"${m.attrs}`)

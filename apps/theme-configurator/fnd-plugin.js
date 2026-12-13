// ==========================================================================
// --fnd-*-Deklarationen aus styles.css (13.12.2026)
// ==========================================================================
// Import `virtual:neo-fnd-deklarationen` liefert als Text nur die
// --fnd-*-Deklarationen des gebauten styles.css (je Name die erste). Mehr liest
// der DTCG-Export nicht (gebautAusCss in packages/dtcg-export). Mit
// `styles.css?raw` lag das ganze Stylesheet ein zweites Mal als JavaScript-Text
// im Bundle (1,36 MB) und sprengte das Bundle-Budget (bundle-budget.json).
// Gefiltert wird mit derselben Funktion, die den Text spaeter liest — beide
// koennen nicht auseinanderlaufen. Gilt fuer Vite und Vitest.
// ==========================================================================
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gebautAusCss } from '../../packages/dtcg-export/index.js'

const ID = 'virtual:neo-fnd-deklarationen'
const STYLES = resolve(import.meta.dirname, '../../styles.css')

/** Nur die --fnd-*-Deklarationen eines Stylesheets, als CSS-Text */
export function fndDeklarationen (css) {
  return [...gebautAusCss(css)].map(([name, wert]) => `--fnd-${name}:${wert}`).join(';')
}

export function fndPlugin () {
  return {
    name: 'neo-fnd-deklarationen',
    resolveId (id) { return id === ID ? `\0${ID}` : null },
    load (id) {
      if (id !== `\0${ID}`) return null
      this.addWatchFile(STYLES)
      return `export default ${JSON.stringify(fndDeklarationen(readFileSync(STYLES, 'utf8')))}`
    }
  }
}

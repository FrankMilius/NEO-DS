// ==========================================================================
// Fassungen aus dem Muster-Markup (I28 Phase 6, 03.12.2026)
// ==========================================================================
// Import `…/navigation-tab-mega.html?fassungen=Name A|Name B` liefert als Text nur
// die genannten Fassungen (`<!-- @fassung: Name -->` bis zur nächsten), Namen
// mit `|` getrennt — Einrückung am Zeilenanfang entfernt. Mit `?raw` käme
// die ganze Datei (rund 620 kB) ins Bundle und sprengte das Bundle-Budget
// (gesamt höchstens 7 MB, bundle-budget.json). Gilt für Vite und Vitest.
// ==========================================================================
import { readFileSync } from 'node:fs'

const MARKE = /<!--\s*@fassung:\s*(.+?)\s*-->/

/** Die Fassungen mit den Namen aus `namen` („A|B“), samt ihrer Marke */
export function fassungenAus (text, namen) {
  const gesucht = new Set(namen.split('|'))
  const teile = text.split(MARKE)
  const aus = []
  for (let i = 1; i < teile.length; i += 2) {
    if (gesucht.has(teile[i])) aus.push(`<!-- @fassung: ${teile[i]} -->\n${teile[i + 1].trim().replace(/\n[ \t]+/g, '\n')}`)
  }
  return aus.join('\n')
}

export function fassungenPlugin () {
  return {
    name: 'neo-fassungen',
    enforce: 'pre',
    load (id) {
      const [pfad, abfrage = ''] = id.split('?')
      const namen = new URLSearchParams(abfrage).get('fassungen')
      if (namen === null) return null
      this.addWatchFile(pfad)
      return `export default ${JSON.stringify(fassungenAus(readFileSync(pfad, 'utf8'), namen))}`
    }
  }
}

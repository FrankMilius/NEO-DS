// Bestand der Sichtprüfung (pruefen:sicht, 14.12.2026).
// Die Website trägt Fehler, die es vor der Prüfung schon gab. Sie stehen in
// sicht-bestand.json und machen die Prüfung nicht rot; alles darüber hinaus
// schon. Gezählt wird je Seite, Regel, Text und Breite: Ein bekannter Fehler,
// der auf einer weiteren Breite oder ein zweites Mal auftritt, ist neu.
// Gemessene Werte (Pixel) zählen nicht zum Schlüssel, sonst gälte ein Fehler
// nach jeder Rundung als neu. Reine Funktionen, Test: tests/pruefen/.

const TEXTLAENGE = 24

// Hier trägt der Text die Unterscheidung nicht: volle Meldung bzw. Dateiname
const GENAU = ['Skriptfehler', 'Datei fehlt', 'Bild fehlt']
// Querrollen hat keinen Text; hier zählt der Überstand. Im Bestand steht statt
// der Anzahl der Wert in px, mehr als ZUWACHS darüber ist neu.
const QUER = 'Seite rollt quer'
const ZUWACHS = 8

export const schluessel = (b) => (GENAU.includes(b.regel) ? `${b.regel} | ${b.text} ${b.wert}`.trim() : `${b.regel} | ${b.text.slice(0, TEXTLAENGE).trim()}`)

/** Befunde → { seite: { schluessel: { breite: anzahl } } }, sortiert, damit der Diff lesbar bleibt. */
export function ausBefunden (befunde) {
  const roh = {}
  for (const b of befunde) {
    const je = ((roh[b.seite] ??= {})[schluessel(b)] ??= {})
    je[b.breite] = b.regel === QUER ? Number(b.wert) : (je[b.breite] ?? 0) + 1
  }
  const sortiert = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)))
  return sortiert(Object.fromEntries(Object.entries(roh).map(([s, o]) => [s, sortiert(o)])))
}

/**
 * Trennt Befunde in neu und bekannt. Treten mehr gleiche auf als im Bestand,
 * gelten die überzähligen als neu.
 */
export function vergleiche (befunde, bestand) {
  const rest = structuredClone(bestand)
  const neu = []
  const bekannt = []
  for (const b of befunde) {
    const je = rest[b.seite]?.[schluessel(b)]
    if (b.regel === QUER) (je?.[b.breite] + ZUWACHS >= Number(b.wert) ? bekannt : neu).push(b)
    else if (je?.[b.breite] > 0) { je[b.breite]--; bekannt.push(b) } else neu.push(b)
  }
  return { neu, bekannt }
}

/**
 * Bestandseinträge, die auf den geprüften Seiten und Breiten nicht mehr
 * auftreten: behoben, sie gehören aus dem Bestand entfernt.
 */
export function behoben (befunde, bestand, { seiten, breiten }) {
  const ist = ausBefunden(befunde)
  const liste = []
  for (const seite of seiten) {
    for (const [k, je] of Object.entries(bestand[seite] ?? {})) {
      for (const breite of breiten) {
        const war = je[breite] ?? 0
        const noch = ist[seite]?.[k]?.[breite] ?? 0
        const weg = k.startsWith(QUER) ? Number(war > 0 && !noch) : war - noch
        if (weg > 0) liste.push({ seite, schluessel: k, breite, anzahl: weg })
      }
    }
  }
  return liste
}

/** Gleiche Befunde über Seiten und Breiten zusammenfassen, häufigste zuerst. */
export function gruppiere (befunde) {
  const g = new Map()
  for (const b of befunde) {
    const k = `${b.regel} | ${b.stelle} | ${b.text}`
    if (!g.has(k)) g.set(k, { regel: b.regel, stelle: b.stelle, text: b.text, wert: b.wert, anzahl: 0, breiten: new Set(), seiten: new Set() })
    const e = g.get(k)
    e.anzahl++
    e.breiten.add(b.breite)
    e.seiten.add(b.seite)
  }
  return [...g.values()]
    .map((e) => ({ ...e, breiten: [...e.breiten].sort((a, b) => a - b), seiten: [...e.seiten].sort() }))
    .sort((a, b) => b.anzahl - a.anzahl)
}

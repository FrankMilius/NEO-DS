// Seitenliste der Sichtprüfung (pruefen:sicht, 15.12.2026).
// Folgt den Verweisen der Website ab der Startseite. Nötig, weil die Produktion
// keine Datenbankabfrage zulässt und englische Adressen (/en/node/…) keinen
// Alias haben. Die Liste darf nicht still schrumpfen: Seiten eines früheren
// Laufs bleiben dabei, Serverfehler brechen ab, Ausgelassenes wird benannt.

const DATEI = /\.[a-z0-9]{2,5}$|\/feed$/i
const ohneSchraegstrich = (p) => p.replace(/(.)\/$/, '$1')
const lesbar = (p) => { try { return decodeURI(p) } catch { return p } }
/** Pfad einer Adresse, wie er in Seitenlisten steht. */
export const pfadVon = (adresse) => ohneSchraegstrich(lesbar(new URL(adresse).pathname))

/** Eigene Seitenpfade aus den <a> einer Seite, ohne Anker, Abfrage (außer ?page=) und Dateien. */
export function verweise (html, pfad, basis) {
  const gefunden = []
  for (const [, , h] of html.matchAll(/<a\s[^>]*?href=(["'])(.*?)\1/gi)) {
    let u
    try { u = new URL(h.replaceAll('&amp;', '&'), basis + pfad) } catch { continue }
    if (u.origin !== new URL(basis).origin || DATEI.test(u.pathname)) continue
    const blatt = u.searchParams.get('page')
    gefunden.push(pfadVon(u.href) + (blatt ? `?page=${blatt}` : ''))
  }
  return [...new Set(gefunden)]
}

/**
 * Sammelt alle erreichbaren Seiten. hole(pfad) → { status, html, ziel }, ziel =
 * Adresse nach Weiterleitungen. start muss antworten, frueher darf fehlen.
 * Ergebnis: seiten · tot (404, 410, 403 mit Fundstelle) · verschwunden (frueher,
 * jetzt weg) · weiter (Weiterleitungen) · ausgeschlossen. Andere Fehler werfen.
 */
export async function sammle (hole, { start, frueher = [], basis, ausschluss, gleichzeitig = 4, pause = 2000 }) {
  const muster = ausschluss.map((m) => new RegExp(m))
  const gesehen = new Map()
  const offen = []
  const ausgeschlossen = new Set()
  const merke = (p, von) => {
    if (gesehen.has(p)) return
    if (muster.some((m) => m.test(p.split('?')[0]))) { ausgeschlossen.add(p); return }
    gesehen.set(p, von)
    offen.push(p)
  }
  start.forEach((p) => merke(p, 'start'))
  frueher.forEach((p) => merke(p, 'frueher'))
  const seiten = []
  const tot = []
  const weiter = []
  const verschwunden = []

  const besuche = async (pfad) => {
    const von = gesehen.get(pfad)
    let a
    for (let versuch = 1; ; versuch++) {
      a = await hole(pfad)
      if ([200, 403, 404, 410].includes(a.status)) break
      if (versuch === 3) throw new Error(`${pfad} (HTTP ${a.status})`)
      await new Promise((r) => setTimeout(r, pause))
    }
    if (a.status !== 200) {
      if (von === 'start') throw new Error(`${pfad === '/' ? 'Startseite' : pfad} nicht erreichbar (HTTP ${a.status})`)
      if (von === 'frueher') verschwunden.push(pfad)
      else tot.push({ pfad, status: a.status, von })
      return
    }
    const fremd = new URL(a.ziel).origin !== new URL(basis).origin
    const ende = pfadVon(a.ziel)
    if (fremd || ende !== pfad.split('?')[0]) {
      weiter.push({ pfad, ziel: fremd ? a.ziel : ende })
      if (!fremd) merke(ende, pfad)
      return
    }
    if (!pfad.includes('?')) seiten.push(pfad)
    verweise(a.html, pfad, basis).forEach((v) => merke(v, pfad))
  }
  while (offen.length) await Promise.all(offen.splice(0, gleichzeitig).map(besuche))
  const nachPfad = (x, y) => (x.pfad < y.pfad ? -1 : 1)
  return { seiten: seiten.sort(), tot: tot.sort(nachPfad), weiter: weiter.sort(nachPfad), verschwunden: verschwunden.sort(), ausgeschlossen: [...ausgeschlossen].sort() }
}

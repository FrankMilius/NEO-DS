// @ts-check
// ==========================================================================
// Zoomrechnung der Lightbox (I29 Phase 2, 02.12.2026) — ohne DOM
// ==========================================================================
// Zustand { k, x, y }: die Bildebene steht in Originalmassen und wird per
// transform: translate(x px, y px) scale(k) mit Ursprung oben links gesetzt.
// Bild und Flaeche als { breite, hoehe } in px.
// ==========================================================================

/** @typedef {{ breite: number, hoehe: number }} Masse */
/** @typedef {{ k: number, x: number, y: number }} Zustand */

/** Rand um das eingepasste Bild: 48 px, unter 600 px Breite 16 px. @param {number} breite */
export function rand (breite) {
  return breite < 600 ? 16 : 48
}

/**
 * Faktor, der das Bild mit Rand ganz in die Flaeche bringt; nie groesser als
 * die Originalgroesse.
 * @param {Masse} bild @param {Masse} flaeche @param {number} abstand
 */
export function einpassen (bild, flaeche, abstand) {
  const k = Math.min((flaeche.breite - 2 * abstand) / bild.breite, (flaeche.hoehe - 2 * abstand) / bild.hoehe)
  return Math.max(0.01, Math.min(1, k))
}

/**
 * Untere und obere Grenze des Faktors: eingepasst bis 4-fach davon,
 * mindestens aber 1,6-fach der Originalgroesse.
 * @param {number} eingepasst
 */
export function grenzen (eingepasst) {
  return { min: eingepasst, max: Math.max(4 * eingepasst, 1.6) }
}

/**
 * Zentriert ein Bild, das in einer Richtung kleiner als die Flaeche ist,
 * und klemmt ein groesseres so, dass keine Luft am Rand entsteht.
 * @param {Zustand} z @param {Masse} bild @param {Masse} flaeche
 * @returns {Zustand}
 */
export function begrenzen (z, bild, flaeche) {
  /** @param {number} pos @param {number} laenge @param {number} platz */
  const achse = (pos, laenge, platz) => {
    // auf tausendstel Pixel gerundet, damit Rechenreste nicht als Lage zaehlen
    const gross = Math.round(laenge * z.k * 1000) / 1000
    if (gross <= platz) return (platz - gross) / 2
    return Math.min(0, Math.max(platz - gross, pos))
  }
  return { k: z.k, x: achse(z.x, bild.breite, flaeche.breite), y: achse(z.y, bild.hoehe, flaeche.hoehe) }
}

/**
 * Neuer Faktor k, der Bildpunkt unter (px, py) bleibt an seinem Platz.
 * @param {Zustand} z @param {number} k @param {number} px @param {number} py
 * @returns {Zustand}
 */
export function zoomAm (z, k, px, py) {
  return { k, x: px - ((px - z.x) / z.k) * k, y: py - ((py - z.y) / z.k) * k }
}

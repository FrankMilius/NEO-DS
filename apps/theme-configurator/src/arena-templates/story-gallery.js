// Vorlage: story-gallery — Markup aus data/markup/story-gallery.html
// (geerntet von der Website), abgeglichen mit
// block--block-content--neo-story-gallery.html.twig (neo_fe): der Footer mit
// den Paddles ist Geschwister der Galerie, nicht Kind.
// Nicht uebernommen, weil das DS sie nicht gestaltet (gemeldet):
//   .nc-story-gallery--nav-below   Website-Klasse ohne Regel in styles.css
// Das Medium ist auf der Website das DS-Bauteil shot (seit 07.10.2026,
// eigene Arena) — hier das Bild direkt im __media, wie es
// .nc-story-gallery__media img gestaltet.
// Die Groessen (--sg-card-height-block, --sg-card-ratio-w/-h) sind
// Instanzwerte, die Drupal je Block und Karte inline setzt (Hoehe seit I18
// als -block, damit die Handy-Hoehe greift).
//
// Achse navigation: below = Paddles unter der Galerie (__footer >
// __paddles--below), overlay = Paddles ueber den Karten (__paddles--overlay
// in der Galerie). Achse loop: on = .nc-story-gallery--loop (Spur ohne
// Einzug, Cursor-Paddle statt Mauszeiger); das Cursor-Paddle (position:
// fixed, folgt der Maus) zeigt die Zelle im Rahmen ra-bildschirm sichtbar
// (.is-visible, Richtung next) an fester Stelle.
//
// Kopf (I16 Phase 4, 23.11.2026): wie im Twig steht der Sektionskopf direkt
// vor der Galerie; das DS setzt ihn dort linksbündig, größer und mit mehr
// Abstand (--nc-story-gallery-head-*), sonst wirkten diese Werte nicht.
//
// Zustände: statisch, erste Karte am Anfang. Abspielen: die Spur blaettert
// Karte um Karte — die Bewegung ist scroll-behavior: smooth aus dem DS
// (bei prefers-reduced-motion: auto); „Zurueck"/„Weiter" sperren sich am
// Anfang bzw. Ende wie auf der Website.
//
// Bildansicht (I29 Phase 5, 02.12.2026): Achse vergroessern (Vorgabe on) =
// Lupe .nc-story-gallery__zoom im Medium jeder Karte, Ausloeser der Lightbox
// (nc-lightbox, Verhalten lightbox); ohne Endlos-Modus traegt die Karte
// data-lightbox-flaeche, dann oeffnet die ganze Karte. Achse vollbild
// (Vorgabe on) = Knopf .nc-story-gallery__fullscreen in der Fussleiste vor
// den Pfeilen (Theatermodus). Die Lightbox steht einmal je Galerie hinter
// der Fussleiste, ohne Direktlink (data-lightbox-anker=""), weil die
// Navigation der App am Anker haengt. Die erste Karte zeigt drei
// Detailpunkte.
import { BILD_SRC, PFEIL_LINKS, PFEIL_RECHTS } from './_helfer.js'
import { lightbox, LIGHTBOX_BILD, LIGHTBOX_PUNKTE, LIGHTBOX_SYMBOL } from './_lightbox.js'
import { wurzelKlassen } from './_overlay.js'
import { blaettere, alle } from './_bewegung.js'

const KARTEN = [
  ['Fokus-Crop', 'Ein Master-Bild, Ausschnitt per Fokuspunkt + Zoom.', 4, 3],
  ['Device-Frame', 'Derselbe Screenshot im Browser-Rahmen.', 16, 10],
  ['Hotspots', 'Annotationen mit Detail-Zoom.', 4, 3],
  ['Ken-Burns', 'Langsamer Zoom über den Ausschnitt.', 4, 3]
]

// Fußleiste (I16 Phase 5, 23.11.2026): bei „unten“ und im Endlos-Modus
// Fortschrittsbalken links, Pfeile rechts — wie das Twig. Der Balken steht
// statisch bei einem Viertel; die Lage setzt auf der Website das Skript.
const FORTSCHRITT = '<div class="nc-story-gallery__progress" aria-hidden="true"><span class="nc-story-gallery__progress-bar" style="--sg-fortschritt-breite: 0.25; --sg-fortschritt-lage: 0;"></span></div>'

// Tabler zoom-in, Strichstaerke 1.5
const LUPE = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M10 7l0 6"/><path d="M21 21l-6 -6"/></svg>'

const attr = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const paddles = (art) => `<div class="nc-story-gallery__paddles nc-story-gallery__paddles--${art}">
<button type="button" class="nc-story-gallery__paddle nc-story-gallery__paddle--prev" aria-label="Zurück" disabled>${PFEIL_LINKS}</button>
<button type="button" class="nc-story-gallery__paddle nc-story-gallery__paddle--next" aria-label="Weiter">${PFEIL_RECHTS}</button>
</div>`

export default (zelle, m) => {
  const oben = m.wert('navigation') === 'overlay'
  const schleife = m.wert('loop') === 'on'
  // Achse anordnung (I18 Phase 9): Klasse an jeder Karte, unten = keine
  const anordnung = m.wert('anordnung')
  const kartenKlasse = anordnung && anordnung !== 'unten' ? ` nc-story-gallery__card--anordnung-${anordnung}` : ''
  // Achsen vergroessern und vollbild (I29 Phase 5): Vorgabe an
  const gross = m.wert('vergroessern') !== 'off'
  const vollbild = m.wert('vollbild') !== 'off'
  const lbId = `${m.uid}-lightbox`
  const lupe = (titel, text, i) => gross
    ? `<button type="button" class="nc-story-gallery__zoom" aria-haspopup="dialog" aria-controls="${lbId}" aria-label="Bild vergrößern: ${attr(titel)}" data-lightbox-src="${LIGHTBOX_BILD}" data-lightbox-breite="1400" data-lightbox-hoehe="1050" data-lightbox-titel="${attr(titel)}" data-lightbox-text="${attr(text)}"${i === 0 ? ` data-lightbox-punkte="${attr(JSON.stringify(LIGHTBOX_PUNKTE))}"` : ''}>${LUPE}</button>`
    : ''
  const flaeche = gross && !schleife ? ' data-lightbox-flaeche' : ''
  const karten = KARTEN.map(([titel, text, w, h], i) => `<li class="nc-story-gallery__card${kartenKlasse}"${flaeche} style="--sg-card-ratio-w: ${w}; --sg-card-ratio-h: ${h};">
<div class="nc-story-gallery__media"><img src="${BILD_SRC}" alt="${titel}" decoding="async">${lupe(titel, text, i)}</div>
<div class="nc-story-gallery__caption"><h3 class="nc-story-gallery__title">${titel}</h3><p class="nc-story-gallery__desc">${text}</p></div>
</li>`).join('\n')
  const kopf = `<div class="nc-section-header">
<span class="nc-section-header__label">NEO Workplace</span>
<h2 class="nc-section-header__title">Unsere Highlights</h2>
</div>`
  const knopfVollbild = vollbild && gross
    ? `<button type="button" class="nc-story-gallery__fullscreen" aria-haspopup="dialog" aria-controls="${lbId}" data-lightbox-ansicht="theater" aria-label="Galerie im Vollbild">${LIGHTBOX_SYMBOL.vollbild}</button>\n`
    : ''
  const dialog = gross ? '\n' + lightbox({ attrs: ` id="${lbId}" data-lightbox-anker=""`, inline: false }) : ''
  const galerie = `${kopf}
<div class="${wurzelKlassen(m)}" style="--sg-card-height-block: 280px;" role="group" aria-roledescription="Galerie" aria-label="Screenshot-System"${m.attrs}>
<div class="nc-story-gallery__scroll" tabindex="0">
<ul class="nc-story-gallery__track" role="list">
${karten}
</ul>
</div>
${oben && !schleife ? paddles('overlay') + '\n' : ''}</div>
${oben && !schleife
  // Overlay: Fussleiste nur fuer den Vollbild-Knopf (I29 Phase 5)
  ? (knopfVollbild ? `<div class="nc-story-gallery__footer">\n${knopfVollbild}</div>` : '')
  : `<div class="nc-story-gallery__footer">\n${FORTSCHRITT}\n${knopfVollbild}${paddles('below')}\n</div>`}${dialog}`
  if (!schleife) return galerie
  return `<div class="ra-bildschirm ra-bildschirm--voll">
${galerie}
<div class="nc-story-gallery__cursor-paddle is-visible" data-cursor-dir="next" aria-hidden="true" style="left: 70%; top: 140px;"><span class="nc-story-gallery__cursor-icon nc-story-gallery__cursor-icon--prev">${PFEIL_LINKS}</span><span class="nc-story-gallery__cursor-icon nc-story-gallery__cursor-icon--next">${PFEIL_RECHTS}</span></div>
</div>`
}

export const abspielen = {
  hinweis: 'Die Spur blättert Karte um Karte; die Bewegung ist scroll-behavior: smooth aus dem DS.',
  starten (zelle) {
    return alle([...zelle.querySelectorAll('.nc-story-gallery')].map((galerie) => {
      const spur = galerie.querySelector('.nc-story-gallery__scroll')
      const karten = [...galerie.querySelectorAll('.nc-story-gallery__card')]
      // Paddles: in der Galerie (overlay) oder im Footer dahinter (below)
      const bereich = galerie.querySelector('.nc-story-gallery__paddles') ? galerie : galerie.nextElementSibling
      const zurueck = bereich?.querySelector('.nc-story-gallery__paddle--prev')
      const weiter = bereich?.querySelector('.nc-story-gallery__paddle--next')
      return blaettere(spur, karten, (i) => {
        if (zurueck) zurueck.disabled = i === 0
        if (weiter) weiter.disabled = i === karten.length - 1
      })
    }))
  }
}

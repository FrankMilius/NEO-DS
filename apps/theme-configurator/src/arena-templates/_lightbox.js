// ==========================================================================
// Helfer: Markup der Lightbox (I29, 02.12.2026)
// ==========================================================================
// Eine Quelle fuer die Arena-Vorlage lightbox.js, data/markup/lightbox.html
// und die Beispiele auf docs/content/lightbox.html (scripts/baue-lightbox-
// markup.mjs). Ohne Import aus der App, damit Node es direkt laden kann.
//
// Statisch, ohne Verhalten: Die Bildebene steht per Inline-Stil mittig
// (left/top 50 %, scale und translate −50 %), so wie das Verhalten sie spaeter
// per transform setzt. --_lightbox-inv ist der Kehrwert der Skalierung.
// ==========================================================================

const svg = (pfade) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${pfade.map((d) => `<path d="${d}"/>`).join('')}</svg>`

// Tabler Icons (assets/icons), Strichstaerke 1.5
export const LIGHTBOX_SYMBOL = {
  minus: svg(['M5 12l14 0']),
  plus: svg(['M12 5l0 14', 'M5 12l14 0']),
  einpassen: svg(['M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10', 'M7 12v-3h3', 'M17 12v3h-3']),
  punkte: svg(['M11.5 12a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0', 'M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M12 3l0 2', 'M3 12l2 0', 'M12 19l0 2', 'M19 12l2 0']),
  play: svg(['M7 4v16l13 -8l-13 -8']),
  pause: svg(['M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12', 'M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12']),
  vollbild: svg(['M16 4l4 0l0 4', 'M14 10l6 -6', 'M8 20l-4 0l0 -4', 'M4 20l6 -6', 'M16 20l4 0l0 -4', 'M14 14l6 6', 'M8 4l-4 0l0 4', 'M4 4l6 6']),
  schliessen: svg(['M18 6l-12 12', 'M6 6l12 12']),
  zurueck: svg(['M15 6l-6 6l6 6']),
  weiter: svg(['M9 6l6 6l-6 6'])
}

// Platzhalter-Bildschirmfoto 1400 × 1050 (Kopfleiste, Seitenleiste, Karten)
const BILD_W = 1400
const BILD_H = 1050
export const LIGHTBOX_BILD = 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BILD_W} ${BILD_H}" width="${BILD_W}" height="${BILD_H}">` +
  '<rect width="1400" height="1050" fill="#f2f4f7"/>' +
  '<rect width="1400" height="84" fill="#ffffff"/><rect x="40" y="28" width="160" height="28" rx="6" fill="#c9ced6"/><rect x="520" y="22" width="360" height="40" rx="20" fill="#e3e7ec"/>' +
  '<rect x="0" y="84" width="260" height="966" fill="#ffffff"/>' +
  [140, 200, 260, 320, 380].map((y) => `<rect x="40" y="${y}" width="180" height="18" rx="4" fill="#d5dae1"/>`).join('') +
  '<rect x="300" y="124" width="1060" height="260" rx="14" fill="#c9ced6"/>' +
  [300, 660, 1020].map((x) => `<rect x="${x}" y="424" width="340" height="300" rx="14" fill="#ffffff"/><rect x="${x + 24}" y="448" width="292" height="150" rx="8" fill="#d5dae1"/><rect x="${x + 24}" y="622" width="220" height="18" rx="4" fill="#aab1bc"/><rect x="${x + 24}" y="656" width="260" height="14" rx="4" fill="#d5dae1"/>`).join('') +
  '<rect x="300" y="764" width="1060" height="240" rx="14" fill="#ffffff"/>' +
  [800, 850, 900, 950].map((y) => `<rect x="330" y="${y}" width="${y % 100 === 0 ? 720 : 560}" height="16" rx="4" fill="#d5dae1"/>`).join('') +
  '</svg>'
)

export const LIGHTBOX_KARTEN = [
  { titel: 'Jeder sieht, was relevant ist', text: 'Die personalisierte Startseite spielt News, Termine und Themen passend zu Abonnements, Standort und Interessen aus.' },
  { titel: 'Wissen, das man sofort findet', text: 'Übersichtsseiten ordnen alle Inhalte klar und führen mit wenigen Klicks ans Ziel.' },
  { titel: 'Gemeinsam an einem Ort', text: 'Gruppen bündeln Gespräche, Dateien und Termine.' },
  { titel: 'Alles organisiert', text: 'Termine, Räume und Abläufe liegen dort, wo die Arbeit passiert.' },
  { titel: 'Unterwegs im Gespräch', text: 'Die App bringt Neuigkeiten aufs Telefon, auch ohne Firmenrechner.' },
  { titel: 'Kolleginnen und Kollegen finden', text: 'Profile und Gruppen machen sichtbar, wer woran arbeitet.' }
]

export const LIGHTBOX_PUNKTE = [
  { x: 49, y: 4, text: 'Eine Suche über alle Inhalte' },
  { x: 48, y: 24, text: 'Aufmacher mit den wichtigsten Neuigkeiten' },
  { x: 33, y: 52, text: 'Jede Meldung mit Kategorie und Datum' }
]

const knopf = (aktion, label, symbol, { klasse = '', gedrueckt = null, versteckt = false } = {}) =>
  `<button type="button" class="nc-lightbox__button${klasse ? ' ' + klasse : ''}" data-lightbox-action="${aktion}" aria-label="${label}"${gedrueckt === null ? '' : ` aria-pressed="${gedrueckt}"`}${versteckt ? ' hidden' : ''}>${symbol}</button>`

/**
 * Markup einer Lightbox.
 * @param {{ ansicht?: 'eingepasst'|'detailpunkt'|'theater', klasse?: string,
 *   attrs?: string, inline?: boolean }} o
 */
export function lightbox ({ ansicht = 'eingepasst', klasse = 'nc-lightbox', attrs = '', inline = true } = {}) {
  const theater = ansicht === 'theater'
  const detail = ansicht === 'detailpunkt'
  const nr = theater ? 3 : 1
  const karte = LIGHTBOX_KARTEN[nr - 1]
  const anzahl = LIGHTBOX_KARTEN.length
  const klassen = [...new Set([...klasse.split(' '), ...(theater ? ['nc-lightbox--theater'] : []), ...(inline ? ['nc-lightbox--inline'] : [])])].filter(Boolean).join(' ')
  const wurzel = inline ? 'div' : 'dialog'
  const rolle = inline ? ' role="group"' : ''

  // Bildebene: eingepasst 0,38-fach mittig; Detailpunkt 2,6-fach eingepasst
  // auf den zweiten Punkt, Mitte der Buehne
  const k = detail ? 0.988 : (theater ? 0.24 : 0.38)
  const versatz = detail
    ? `translate(-${LIGHTBOX_PUNKTE[1].x}%, -${LIGHTBOX_PUNKTE[1].y}%)`
    : 'translate(-50%, -50%)'
  const ebene = `inline-size: ${BILD_W}px; block-size: ${BILD_H}px; inset-inline-start: 50%; inset-block-start: 50%; transform: scale(${k}) ${versatz}; --_lightbox-inv: ${(1 / k).toFixed(3)};`

  const punkte = LIGHTBOX_PUNKTE.map((p, i) =>
    `<button type="button" class="nc-lightbox__punkt${detail && i === 1 ? ' is-active' : ''}" style="left: ${p.x}%; top: ${p.y}%;" aria-label="Detail ${i + 1}: ${p.text}"></button>`).join('')

  const leiste = `<div class="nc-lightbox__bar">
<span class="nc-lightbox__count" aria-live="polite">Bild ${nr} von ${anzahl}</span>
<span class="nc-lightbox__zoom">${knopf('zoom-out', 'Verkleinern', LIGHTBOX_SYMBOL.minus, { versteckt: false })}<output class="nc-lightbox__zoom-level">${detail ? '260 %' : '100 %'}</output>${knopf('zoom-in', 'Vergrößern', LIGHTBOX_SYMBOL.plus)}${knopf('fit', 'Einpassen', LIGHTBOX_SYMBOL.einpassen)}</span>
${knopf('punkte', 'Detailpunkte zeigen', LIGHTBOX_SYMBOL.punkte, { gedrueckt: detail ? 'true' : 'false' })}
${knopf('play', theater ? 'Anhalten' : 'Automatisch weiterblättern', theater ? LIGHTBOX_SYMBOL.pause : LIGHTBOX_SYMBOL.play, { klasse: 'nc-lightbox__button--play', gedrueckt: theater ? 'true' : 'false' })}
${knopf('theater', theater ? 'Browser-Vollbild' : 'Ganze Galerie im Vollbild', LIGHTBOX_SYMBOL.vollbild)}
${knopf('close', 'Schließen', LIGHTBOX_SYMBOL.schliessen)}
</div>`

  const buehne = `<div class="nc-lightbox__stage${detail ? ' is-zoomed is-punkte' : ''}">
${theater ? '<div class="nc-lightbox__progress" style="--_lightbox-progress: 0.4;"><span class="nc-lightbox__progress-bar"></span></div>' : (inline ? '' : '<div class="nc-lightbox__progress"><span class="nc-lightbox__progress-bar"></span></div>')}
<div class="nc-lightbox__layer" style="${ebene}"><img class="nc-lightbox__image" src="${LIGHTBOX_BILD}" alt="${karte.titel}" width="${BILD_W}" height="${BILD_H}" draggable="false">${punkte}</div>
${knopf('previous', 'Vorheriges Bild', LIGHTBOX_SYMBOL.zurueck, { klasse: 'nc-lightbox__nav nc-lightbox__nav--prev' })}
${knopf('next', 'Nächstes Bild', LIGHTBOX_SYMBOL.weiter, { klasse: 'nc-lightbox__nav nc-lightbox__nav--next' })}
<button type="button" class="nc-lightbox__minimap${detail ? ' is-visible' : ''}" aria-label="Minikarte: Ausschnitt wählen"><img src="${LIGHTBOX_BILD}" alt=""><span class="nc-lightbox__minimap-frame" style="left: 30%; top: 8%; width: 38%; height: 32%;"></span></button>
<div class="nc-lightbox__hint${detail ? ' is-visible' : ''}" aria-live="polite"><span class="nc-lightbox__hint-text">2/3 · ${LIGHTBOX_PUNKTE[1].text}</span><button type="button" class="nc-lightbox__hint-next">Nächster Punkt</button></div>
</div>`

  // Der Dialog (inline: false) traegt Text und Filmstreifen beider Ansichten;
  // das Verhalten schaltet um (I29 Phase 4) und fuellt den Filmstreifen
  const seite = `<div class="nc-lightbox__aside"><span class="nc-lightbox__number">${nr} / ${anzahl}</span><h2 class="nc-lightbox__heading">${karte.titel}</h2><p class="nc-lightbox__text">${karte.text}</p></div>`
  const unten = `<div class="nc-lightbox__caption"><h2 class="nc-lightbox__heading">${karte.titel}</h2><p class="nc-lightbox__text">${karte.text}</p></div>`
  const text = theater ? seite : (inline ? unten : unten + '\n' + seite)

  const film = theater
    ? `<div class="nc-lightbox__filmstrip">${LIGHTBOX_KARTEN.map((kk, i) => `<button type="button" class="nc-lightbox__thumb" aria-label="Bild ${i + 1}: ${kk.titel}" aria-current="${i + 1 === nr}"><img src="${LIGHTBOX_BILD}" alt=""></button>`).join('')}</div>`
    : (inline ? '' : '<div class="nc-lightbox__filmstrip"></div>')

  return `<${wurzel} class="${klassen}"${rolle} aria-label="Bildansicht"${attrs}><div class="nc-lightbox__inner">
${leiste}
${buehne}
${text}
${film}
</div></${wurzel}>`
}

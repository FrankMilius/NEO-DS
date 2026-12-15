#!/usr/bin/env node
// ==========================================================================
// pruefen:sicht-selbsttest — findet die Sichtprüfung die bekannten Fehler noch?
//
//   npm run pruefen:sicht-selbsttest
//
// Baut je Fall einen Fehler in eine echte Seite der DDEV-Website ein (nur im
// Prüfbrowser) und misst vorher und nachher. Die Regel muss danach öfter
// anschlagen als davor, sonst ist sie blind.
//
// Findet Frank oder eine Sichtabnahme einen Fehler, den pruefen:sicht übersah:
// zuerst hier als Fall eintragen (muss ÜBERSEHEN melden), dann die Regel in
// lib/sicht-messen.mjs bauen, dann den Fehler beheben. Fälle bleiben für immer.
//
// Ausgang: 0 alle gefunden · 1 mindestens einer übersehen · 2 nicht prüfbar
// ==========================================================================
import { lade } from './lib/einstellungen.mjs'
import { chromium } from './lib/browser.mjs'
import { messeAnsicht, oeffneSicht } from './lib/sicht-ansicht.mjs'

// stoere läuft im Browser und wirft, wenn die Seite das gesuchte Element nicht
// mehr hat — dann ist der Fall nicht prüfbar und braucht eine andere Seite.
const FAELLE = [
  {
    name: 'Überschrift über dem Logoband klebt am Fensterrand (Fund Frank, 13.12.2026)',
    regel: 'Text am Fensterrand', seite: '/', breite: 2000,
    stoere: () => {
      const h = [...document.querySelectorAll('main section:not([class*=hero]) h2')].find((e) => e.checkVisibility() && e.getBoundingClientRect().width > 50)
      const d = h.getBoundingClientRect().left
      const r = document.createRange(); r.selectNodeContents(h)
      h.style.setProperty('transform', `translateX(${-Math.max(d, r.getBoundingClientRect().left)}px)`, 'important')
    },
  },
  {
    name: 'Überschrift 40 px neben der Seitenkante',
    regel: 'Überschrift neben der Seitenkante', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const h = [...document.querySelectorAll('main section:not([class*=hero]) h2')].filter((e) => e.checkVisibility() && getComputedStyle(e).textAlign !== 'center')
      h[1].style.setProperty('transform', 'translateX(40px)', 'important')
    },
  },
  {
    name: 'Einleitung rutscht in die Überschrift',
    regel: 'Text überlappt Text', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      for (const h of document.querySelectorAll('main section:not([class*=hero]) h2')) {
        const p = [...h.closest('section').querySelectorAll('p')].find((e) => e.textContent.trim())
        if (!p || !h.checkVisibility() || !p.checkVisibility() || h.contains(p)) continue
        const a = h.getBoundingClientRect(); const b = p.getBoundingClientRect()
        if (b.top < a.bottom || b.left > a.right) continue
        p.style.setProperty('transform', `translateY(${a.top - b.top}px)`, 'important')
        return
      }
      throw new Error('keine Überschrift mit Einleitung')
    },
  },
  {
    name: 'Überschrift unten abgeschnitten',
    regel: 'Text abgeschnitten', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const h = [...document.querySelectorAll('main section:not([class*=hero]) h2')].find((e) => e.checkVisibility())
      h.style.setProperty('height', '14px', 'important'); h.style.setProperty('overflow', 'hidden', 'important')
    },
  },
  {
    name: 'Text in einer Karte abgeschnitten (Karten galten als Wischband, 14.12.2026)',
    regel: 'Text abgeschnitten', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const h = [...document.querySelectorAll('main .nc-card h3')].find((e) => e.checkVisibility())
      h.style.setProperty('height', '10px', 'important'); h.style.setProperty('overflow', 'hidden', 'important')
    },
  },
  {
    name: 'Zu breites Element, Seite rollt quer',
    regel: 'Seite rollt quer', seite: '/impressum', breite: 390,
    stoere: () => {
      const d = document.createElement('div')
      d.style.cssText = 'width:calc(100vw + 60px);height:20px'
      document.documentElement.style.setProperty('overflow-x', 'visible', 'important'); document.body.style.setProperty('overflow-x', 'visible', 'important')
      document.body.append(d)
    },
  },
  {
    name: 'Bild verzerrt',
    regel: 'Bild verzerrt', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const i = [...document.querySelectorAll('main img')].find((e) => e.naturalWidth && !/\.svg/.test(e.currentSrc) && e.checkVisibility() && e.getBoundingClientRect().width > 200)
      i.style.setProperty('object-fit', 'fill', 'important'); i.style.setProperty('width', '300px', 'important'); i.style.setProperty('height', '600px', 'important')
    },
  },
  {
    name: 'Bild fehlt',
    regel: 'Bild fehlt', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: async () => {
      const i = [...document.querySelectorAll('main img')].find((e) => e.naturalWidth && e.checkVisibility() && e.getBoundingClientRect().width > 200)
      i.style.setProperty('min-height', '100px', 'important')
      i.closest('picture')?.querySelectorAll('source').forEach((s) => s.remove())
      i.removeAttribute('srcset')
      await new Promise((r) => { i.onerror = r; i.src = '/gibt-es-nicht.webp' })
    },
  },
  {
    name: 'Kein Abstand zwischen zwei Abschnitten',
    regel: 'Keine Luft über dem Inhalt|Keine Luft unter dem Inhalt|Abschnitte kleben aneinander', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const s = document.createElement('style')
      s.textContent = 'main section:not(#a#b), main section:not(#a#b) *{padding-block:0!important;margin-block:0!important}'
      document.head.append(s)
    },
  },
  ...['Keine Luft über dem Inhalt', 'Keine Luft unter dem Inhalt', 'Abschnitte kleben aneinander'].map((regel) => ({
    name: `Eingebaute Abschnitte ohne Abstand: ${regel}`,
    regel, seite: '/impressum', breite: 1440, stoere: () => {
      const h = document.createElement('div')
      h.innerHTML = ['#fff', '#fff', '#dfe', '#fff'].map((f, i) => `<section style="width:100vw;margin:0;padding:0 80px;background:${f}"><p style="margin:0">Prüfabsatz Nummer ${i}</p></section>`).join('')
      h.style.cssText = 'margin-left:calc(50% - 50vw);width:100vw'
      document.querySelector('main').append(h)
    },
  })),
  {
    name: 'Tabelle beginnt neben der Überschriftkante',
    regel: 'Block neben der Überschriftkante', seite: '/impressum', breite: 1440,
    stoere: () => {
      const s = document.createElement('section')
      s.innerHTML = '<h2 style="margin:0;text-align:left">Prüfabschnitt</h2><table style="margin:24px 0 0 90px;width:300px"><tr><td>a</td><td>b</td></tr></table>'
      s.style.cssText = 'padding:80px'
      document.querySelector('main').append(s)
    },
  },
  {
    name: 'Ganzer Abschnitt steht rechts ohne Nachbar',
    regel: 'Abschnitt neben der Seitenkante', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const s = document.createElement('section')
      s.innerHTML = '<h2 style="margin:0;text-align:left">Prüfabschnitt</h2><p>Text unter der Überschrift</p>'
      s.style.cssText = 'padding:80px 80px 80px 600px'
      document.querySelector('main').append(s)
    },
  },
  {
    name: 'Aufzählungspunkt hängt vor der Trennlinie',
    regel: 'Punkt vor der Trennlinie', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const l = document.querySelector('main section h2').closest('section').appendChild(document.createElement('ul'))
      l.innerHTML = '<li style="display:list-item!important;list-style:disc!important;border-top:1px solid #000!important">Punkt</li>'
    },
  },
  {
    name: 'Linie des Zeitstrahls neben der Kreismitte (Fund der Sichtabnahme, 13.12.2026)',
    regel: 'Linie neben der Kreismitte', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 390,
    stoere: () => {
      if (!document.querySelector('main ol.nc-timeline--rail')) throw new Error('kein Zeitstrahl')
      const s = document.createElement('style')
      s.textContent = 'main ol.nc-timeline--rail:not(#a#b)::before{left:60px!important}'
      document.head.append(s)
    },
  },
  {
    name: 'Kleine Tabelle auf dem Handy angeschnitten (Fund der Sichtabnahme, 14.12.2026)',
    regel: 'Kleine Tabelle passt nicht', seite: '/impressum', breite: 390,
    stoere: () => {
      const t = document.createElement('div')
      t.style.cssText = 'overflow-x:auto'
      t.innerHTML = '<table style="width:480px;min-width:480px"><tr><td>Funktion</td><td>Standard</td><td>Premium</td></tr></table>'
      document.querySelector('main').append(t)
    },
  },
  {
    name: 'Wort in der Überschrift ohne Trennstrich gebrochen (Fund der Durchsicht, 14.12.2026)',
    regel: 'Wort ohne Trennstrich gebrochen', seite: '/datenschutz', breite: 1440,
    stoere: () => {
      const h = [...document.querySelectorAll('main h1, main h2')].find((e) => e.checkVisibility() && /\p{L}{9,}/u.test(e.textContent))
      h.style.cssText = 'width:90px!important;max-width:90px!important;hyphens:manual!important;overflow-wrap:anywhere!important;word-break:break-all!important;font-size:40px!important'
    },
  },
  {
    name: 'Inhalt klebt unter der Überschrift (Fund der Durchsicht, 14.12.2026)',
    regel: 'Inhalt klebt unter der Überschrift', seite: '/im_einsatz/branchen/oeffentliche-verwaltung', breite: 1440,
    stoere: () => {
      const h = [...document.querySelectorAll('main section:not([class*=hero]) h2')].find((e) => e.checkVisibility())
      const p = document.createElement('p')
      p.textContent = 'Dieser Absatz steht ohne Abstand direkt unter der Überschrift.'
      p.style.cssText = 'margin:0!important;padding:0!important'
      h.style.setProperty('margin-bottom', '0', 'important')
      h.after(p)
      h.parentElement.style.setProperty('gap', '0', 'important')
    },
  },
  {
    name: 'Inhalt 24 px gegen die Überschrift eingerückt',
    regel: 'Inhalt gegen die Überschrift eingerückt', seite: '/impressum', breite: 1440,
    stoere: () => {
      const s = document.createElement('section')
      s.innerHTML = '<h2 style="margin:0;text-align:left">Prüfabschnitt</h2><p style="margin:24px 0 0 24px">Eingerückter Text</p>'
      const h = document.querySelector('main h1, main h2'); const r = document.createRange(); r.selectNodeContents(h)
      s.style.cssText = `padding:80px 0 80px ${r.getBoundingClientRect().left}px`
      document.querySelector('main').append(s)
    },
  },
  {
    name: 'Helle Schrift auf smaragdgrüner Fläche (G27, Durchsicht des Zwillings, 15.12.2026)',
    regel: 'Kontrast zu schwach', seite: '/plattform/workplace', breite: 1440,
    stoere: () => {
      const h = [...document.querySelectorAll('main section:not([class*=hero]) h2')].find((e) => e.checkVisibility())
      h.style.setProperty('background', '#00a67e', 'important'); h.style.setProperty('color', '#e6f7f2', 'important')
    },
  },
  {
    name: 'Halbtransparente Schrift zu blass',
    regel: 'Kontrast zu schwach', seite: '/impressum', breite: 390,
    stoere: () => {
      // nicht im Hero: Über dessen Foto ist der Kontrast nicht bestimmbar
      const p = [...document.querySelectorAll('main p')].filter((e) => e.textContent.trim().length > 20 && e.checkVisibility() && !e.closest('[class*=hero]')).at(-1)
      p.style.setProperty('color', 'color-mix(in srgb, #000 35%, transparent)', 'important')
    },
  },
]

const einst = lade()
const browser = await chromium().launch()
const s = await oeffneSicht(browser, einst)
let uebersehen = 0
let unpruefbar = 0
for (const f of FAELLE) {
  const treffer = ({ befunde }) => befunde.filter((b) => f.regel.split('|').includes(b.regel)).length
  try {
    const vorher = treffer(await messeAnsicht(s.seite, f.seite, f.breite))
    const nachher = treffer(await messeAnsicht(s.seite, f.seite, f.breite, { stoere: f.stoere }))
    if (nachher > vorher) console.log(`gefunden    ${f.name}`)
    else { uebersehen++; console.log(`ÜBERSEHEN   ${f.name} (${f.seite}, vorher ${vorher}, nachher ${nachher})`) }
  } catch (e) { unpruefbar++; console.log(`UNPRÜFBAR   ${f.name} (${f.seite}): ${e.message.split('\n')[0]}`) }
}
await s.schliesse()
await browser.close()
console.log(`\n${FAELLE.length - uebersehen - unpruefbar} von ${FAELLE.length} eingebauten Fehlern gefunden.`)
process.exit(unpruefbar ? 2 : uebersehen ? 1 : 0)

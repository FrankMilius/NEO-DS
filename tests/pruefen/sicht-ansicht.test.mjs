// Eine Ansicht der Sichtprüfung gilt nur, wenn wirklich alles geladen war:
// fehlende Dateien, hängende Bilder und Weiterleitungen dürfen nicht grün sein.
import { afterAll, beforeAll, describe, it, expect } from 'vitest'
import { createServer } from 'node:http'
import { chromium } from '../../scripts/pruefen/lib/browser.mjs'
import { messeAnsicht, oeffneSicht } from '../../scripts/pruefen/lib/sicht-ansicht.mjs'

const seite = (kopf, inhalt = '') => `<!doctype html><html lang="de"><head><title>x</title>${kopf}</head><body style="margin:0"><main style="padding:60px"><h1>Titel</h1>${inhalt}</main></body></html>`
const SEITEN = {
  '/gut': seite('', '<p>Text</p>'),
  '/css-503': seite('<link rel="stylesheet" href="/503.css">'),
  '/js-503': seite('<script src="/503.js"></script>'),
  '/schrift-503': seite('<style>@font-face{font-family:x;src:url(/503.woff2)}h1{font-family:x}</style>'),
  '/js-404': seite('<script src="/404.js"></script>'),
  '/bild-haengt': seite('', '<img loading="lazy" src="/haengt.png" width="200" height="100" alt="Bild">'),
  '/bild-503': seite('', '<img src="/503.webp" width="200" height="100" alt="Bild">'),
  '/bild-404': seite('', '<img src="/404.webp" width="200" height="100" alt="Bild">'),
  '/skriptfehler': seite('<script>throw new Error("kaputt")</script>'),
  '/blass-strong': seite('', '<p><strong style="color:#ddd">Blasser Text</strong></p>'),
  '/blass-div': seite('', '<div style="color:#ddd">Blasser Text</div>'),
  '/blass-band': seite('', '<div style="overflow-x:auto;width:300px"><div style="width:900px;display:flex"><p style="color:#ddd">Blasser Text</p></div></div>'),
  '/blass-deckung': seite('', '<div style="opacity:.3"><p style="color:#000">Blasser Text</p></div>'),
  '/blass-flaeche': seite('', '<div style="background:rgba(0,0,0,.55)"><p style="color:#555">Text auf halbtransparenter Fläche</p></div>'),
  '/verlauf': seite('', '<div style="background:linear-gradient(red,blue)"><p style="color:#fff">Text auf Verlauf</p></div>'),
}
let server; let browser; let s
beforeAll(async () => {
  server = createServer((q, a) => {
    if (q.url in SEITEN) { a.setHeader('content-type', 'text/html; charset=utf-8'); return a.end(SEITEN[q.url]) }
    if (q.url === '/um') { a.writeHead(302, { location: '/gut' }); return a.end() }
    if (q.url.startsWith('/haengt')) return
    a.writeHead(q.url.startsWith('/503') ? 503 : 404); a.end()
  })
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  browser = await chromium().launch()
  s = await oeffneSicht(browser, {}, { basis: `http://127.0.0.1:${server.address().port}` })
}, 60000)
afterAll(async () => { await browser?.close(); server?.closeAllConnections(); server?.close() })
const miss = (pfad) => messeAnsicht(s.seite, pfad, 1000, { grenze: 800, pause: 0 })
const regeln = async (pfad) => (await miss(pfad)).befunde.map((b) => b.regel)

describe('pruefen:sicht Ansicht', () => {
  it('eine einwandfreie Seite hat keine Befunde, der Kontrast ist gemessen', async () => {
    expect(await miss('/gut')).toEqual({ befunde: [], kontrast: { gemessen: 2, unbestimmbar: 0, verdeckt: 0 } })
  })
  it.each(['/css-503', '/js-503', '/schrift-503', '/bild-503'])('%s: nicht geladene Datei lässt die Ansicht scheitern', async (p) => {
    await expect(miss(p)).rejects.toThrow(/nicht geladen.*503/)
  })
  it('dauerhaft fehlende Datei (404) ist ein Befund', async () => {
    expect(await regeln('/js-404')).toEqual(['Datei fehlt'])
  })
  it('ein hängendes Bild lässt die Ansicht scheitern', async () => {
    await expect(miss('/bild-haengt')).rejects.toThrow(/haengt\.png/)
  })
  it('ein Bild mit 404 fehlt wirklich', async () => { expect(await regeln('/bild-404')).toEqual(['Bild fehlt']) })
  it('eine Weiterleitung gilt nicht als geprüfte Seite', async () => {
    await expect(miss('/um')).rejects.toThrow(/leitet weiter/)
  })
  it('meldet Skriptfehler', async () => { expect(await regeln('/skriptfehler')).toEqual(['Skriptfehler']) })
  it.each(['/blass-strong', '/blass-div', '/blass-band', '/blass-deckung', '/blass-flaeche'])('%s: schwacher Kontrast wird gemeldet', async (p) => {
    expect(await regeln(p)).toEqual(['Kontrast zu schwach'])
  })
  it('über einem Verlauf wird nicht geraten, sondern als nicht bestimmbar gezählt', async () => {
    expect(await miss('/verlauf')).toEqual({ befunde: [], kontrast: { gemessen: 1, unbestimmbar: 1, verdeckt: 0 } })
  })
})

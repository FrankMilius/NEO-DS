// Seitenliste der Sichtprüfung: folgt den Verweisen der Website, weil die
// Produktion keine Datenbankabfrage zulässt und englische Adressen keinen
// Alias haben.
import { describe, it, expect } from 'vitest'
import { sammle, verweise } from '../../scripts/pruefen/lib/sicht-seiten.mjs'

const BASIS = 'https://beispiel.test'
const netz = (s) => async (pfad) => (pfad in s ? { status: 200, html: s[pfad], ziel: BASIS + pfad } : { status: 404, html: '', ziel: BASIS + pfad })
const a = (...l) => l.map((h) => `<a href="${h}">x</a>`).join('')

describe('pruefen:sicht Seitenliste', () => {
  it('nimmt eigene Seiten, ohne Anker, Abfrage, Schrägstrich am Ende und Dateien', () => {
    expect(verweise(a('/a#x', '/a?b=1', '/a/', `${BASIS}/b`, 'https://fremd.test/c', '/d.pdf', 'mailto:x@y.z', '/taxonomy/term/1/feed', '/e&amp;f'), '/', BASIS)).toEqual(['/a', '/b', '/e&f'])
  })

  it('nimmt nur Verweise aus <a>, nicht aus <link>', () => {
    expect(verweise('<link rel="shortlink" href="/node/7"><a class="x" href="/a">x</a>', '/', BASIS)).toEqual(['/a'])
  })

  it('folgt Verweisen über mehrere Ebenen, jede Seite einmal', async () => {
    const { seiten, tot } = await sammle(netz({ '/': a('/a', '/en'), '/a': a('/', '/b'), '/b': a('/a'), '/en': '' }), { start: ['/'], basis: BASIS, ausschluss: [] })
    expect(seiten).toEqual(['/', '/a', '/b', '/en'])
    expect(tot).toEqual([])
  })

  it('meldet tote Verweise mit der Seite, auf der sie stehen', async () => {
    const { seiten, tot } = await sammle(netz({ '/': a('/weg'), }), { start: ['/'], basis: BASIS, ausschluss: [] })
    expect(seiten).toEqual(['/'])
    expect(tot).toEqual([{ pfad: '/weg', status: 404, von: '/' }])
  })

  it('ausgeschlossene Seiten werden weder geprüft noch abgerufen', async () => {
    const geholt = []
    const hole = async (p) => { geholt.push(p); return { status: 200, html: a('/form/contact/x'), ziel: BASIS + p } }
    expect((await sammle(hole, { start: ['/'], basis: BASIS, ausschluss: ['^/form/contact/.'] })).seiten).toEqual(['/'])
    expect(geholt).toEqual(['/'])
  })

  it('Ausgeschlossene werden benannt, nicht verschwiegen', async () => {
    const r = await sammle(netz({ '/': a('/usability-test-x') }), { start: ['/'], basis: BASIS, ausschluss: ['(^|[/-])test($|[/-])'] })
    expect(r.ausgeschlossen).toEqual(['/usability-test-x'])
  })

  it('Serverfehler ist kein toter Verweis: wiederholen, dann abbrechen', async () => {
    let n = 0
    const wackelig = async (p) => (p === '/a' && ++n < 3 ? { status: 503, html: '', ziel: BASIS + p } : netz({ '/': a('/a'), '/a': '' })(p))
    expect((await sammle(wackelig, { start: ['/'], basis: BASIS, ausschluss: [], pause: 0 })).seiten).toEqual(['/', '/a'])
    const kaputt = async (p) => (p === '/a' ? { status: 503, html: '', ziel: BASIS + p } : netz({ '/': a('/a') })(p))
    await expect(sammle(kaputt, { start: ['/'], basis: BASIS, ausschluss: [], pause: 0 })).rejects.toThrow('/a (HTTP 503)')
  })

  it('früher geprüfte Seiten bleiben dabei, auch wenn nichts mehr auf sie verweist', async () => {
    const r = await sammle(netz({ '/': '', '/alt': '' }), { start: ['/'], frueher: ['/alt', '/geloescht'], basis: BASIS, ausschluss: [] })
    expect(r.seiten).toEqual(['/', '/alt'])
    expect(r.verschwunden).toEqual(['/geloescht'])
    expect(r.tot).toEqual([])
  })

  it('Weiterleitung: geprüft wird das Ziel unter seiner eigenen Adresse', async () => {
    const s = netz({ '/': a('/um', '/raus'), '/ziel': '' })
    const hole = async (p) => ({ '/um': { status: 200, html: '', ziel: `${BASIS}/ziel` }, '/raus': { status: 200, html: '', ziel: 'https://fremd.test/' } })[p] ?? s(p)
    const r = await sammle(hole, { start: ['/'], basis: BASIS, ausschluss: [] })
    expect(r.seiten).toEqual(['/', '/ziel'])
    expect(r.weiter).toEqual([{ pfad: '/raus', ziel: 'https://fremd.test/' }, { pfad: '/um', ziel: '/ziel' }])
  })

  it('Blätterseiten werden nach Verweisen durchsucht, aber nicht selbst geprüft', async () => {
    const r = await sammle(netz({ '/': a('/?page=1&x=2'), '/?page=1': a('/b'), '/b': '' }), { start: ['/'], basis: BASIS, ausschluss: [] })
    expect(r.seiten).toEqual(['/', '/b'])
  })

  it('ein falsch geschriebener Verweis bricht das Sammeln nicht ab', () => {
    expect(verweise(a('/100%', '/a'), '/', BASIS)).toEqual(['/100%', '/a'])
  })

  it('eine nicht erreichbare Startseite ist ein Fehler, keine leere Liste', async () => {
    await expect(sammle(netz({}), { start: ['/'], basis: BASIS, ausschluss: [] })).rejects.toThrow(/Startseite/)
  })
})

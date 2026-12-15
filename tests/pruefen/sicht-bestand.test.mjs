// Bestand der Sichtprüfung: bekannte Fehler bleiben grün, jeder weitere ist neu.
import { describe, it, expect } from 'vitest'
import { ausBefunden, behoben, gruppiere, schluessel, vergleiche } from '../../scripts/pruefen/lib/sicht-bestand.mjs'

const b = (o = {}) => ({ seite: '/', breite: 390, regel: 'Text am Fensterrand', stelle: 'nc-section > h2', text: 'Über 70 Organisationen', wert: '0/300', ...o })

describe('pruefen:sicht Bestand', () => {
  it('ein Fehler im Bestand ist bekannt, auch wenn sich der Messwert ändert', () => {
    const bestand = ausBefunden([b()])
    expect(vergleiche([b({ wert: '3/297' })], bestand)).toEqual({ neu: [], bekannt: [b({ wert: '3/297' })] })
  })

  it('andere Breite, Seite, Regel oder anderer Text ist neu', () => {
    const bestand = ausBefunden([b()])
    const andere = [b({ breite: 1440 }), b({ seite: '/x' }), b({ regel: 'Bild fehlt' }), b({ text: 'Anderer Titel' })]
    expect(vergleiche(andere, bestand).neu).toEqual(andere)
  })

  it('derselbe Fehler ein zweites Mal auf derselben Ansicht ist neu', () => {
    const { neu, bekannt } = vergleiche([b(), b()], ausBefunden([b()]))
    expect([neu.length, bekannt.length]).toEqual([1, 1])
  })

  it('leerer Bestand: alles ist neu; der Vergleich ändert den Bestand nicht', () => {
    expect(vergleiche([b()], {}).neu).toHaveLength(1)
    const bestand = ausBefunden([b()])
    const kopie = structuredClone(bestand)
    vergleiche([b()], bestand)
    expect(bestand).toEqual(kopie)
  })

  it('meldet behobene Fehler nur für geprüfte Seiten und Breiten', () => {
    const bestand = ausBefunden([b(), b({ breite: 1440 }), b({ seite: '/x' })])
    expect(behoben([], bestand, { seiten: ['/'], breiten: [390] })).toEqual([{ seite: '/', schluessel: schluessel(b()), breite: 390, anzahl: 1 }])
    expect(behoben([b()], bestand, { seiten: ['/'], breiten: [390] })).toEqual([])
  })

  it('Skriptfehler und fehlende Bilder unterscheiden sich über Meldung und Dateiname', () => {
    const s = (text) => b({ regel: 'Skriptfehler', text, wert: '' })
    expect(vergleiche([s("Cannot read properties of null (reading 'b')")], ausBefunden([s("Cannot read properties of null (reading 'a')")])).neu).toHaveLength(1)
    const i = (wert) => b({ regel: 'Bild fehlt', text: '', wert })
    expect(vergleiche([i('b.webp')], ausBefunden([i('a.webp')])).neu).toHaveLength(1)
  })

  it('Querrollen: bekannt bis 8 px Zuwachs, darüber neu; kleiner geworden ist nicht behoben', () => {
    const q = (wert) => b({ regel: 'Seite rollt quer', text: '', wert })
    const bestand = ausBefunden([q(20)])
    expect(vergleiche([q(28)], bestand).neu).toHaveLength(0)
    expect(vergleiche([q(400)], bestand).neu).toHaveLength(1)
    expect(behoben([q(10)], bestand, { seiten: ['/'], breiten: [390] })).toEqual([])
    expect(behoben([], bestand, { seiten: ['/'], breiten: [390] })).toMatchObject([{ anzahl: 1 }])
  })

  it('Bestand ist unabhängig von der Reihenfolge der Befunde', () => {
    const liste = [b({ seite: '/b' }), b({ seite: '/a', breite: 1440 }), b({ seite: '/a' })]
    expect(JSON.stringify(ausBefunden(liste))).toBe(JSON.stringify(ausBefunden([...liste].reverse())))
  })

  it('fasst gleiche Befunde zusammen, häufigste zuerst', () => {
    const g = gruppiere([b({ regel: 'Bild fehlt' }), b(), b({ breite: 320 }), b({ seite: '/x' })])
    expect(g.map((x) => [x.regel, x.anzahl])).toEqual([['Text am Fensterrand', 3], ['Bild fehlt', 1]])
    expect(g[0].breiten).toEqual([320, 390])
    expect(g[0].seiten).toEqual(['/', '/x'])
  })
})

// Wirkungsprüfung für einen Teil der Komponenten (I33 Phase 2, 04.12.2026):
// WIRKUNG_KOMPONENTEN=a,b misst nur diese Bühnen; die Ratsche vergleicht dann
// nur deren Tokens, und ein Teilstand wird nie festgeschrieben.
import { describe, it, expect } from 'vitest'
import { auswerten, teilAusUmgebung, vergleiche } from '../../scripts/wirkung.mjs'

const gruppe = (id, tokens) => ({ id, tokens: tokens.map((t) => ({ id: t })) })
const gruppen = [gruppe('card', ['nc-card-bg']), gruppe('button', ['nc-button-bg']), gruppe('ohne-buehne', ['nc-x'])]

describe('teilAusUmgebung', () => {
  it('nicht gesetzt oder leer: alle (null)', () => {
    expect(teilAusUmgebung(undefined, gruppen)).toBeNull()
    expect(teilAusUmgebung('', gruppen)).toBeNull()
    expect(teilAusUmgebung('  ', gruppen)).toBeNull()
  })
  it('Liste mit Komma, Leerzeichen erlaubt', () => {
    expect([...teilAusUmgebung('card, button', gruppen)].sort()).toEqual(['button', 'card'])
  })
  it('„keine“: leere Menge — keine Komponente betroffen (leer hieße alle)', () => {
    expect(teilAusUmgebung('keine', gruppen)).toEqual(new Set())
  })
  it('unbekannte Komponente ist ein Fehler (Tippfehler mäße still nichts)', () => {
    expect(() => teilAusUmgebung('card,karte', gruppen)).toThrow(/karte/)
  })
})

describe('Teil-Ratsche', () => {
  const stand = { 'nc-card-bg': 'wirkt', 'nc-button-bg': 'wirkt', 'nc-x': 'ohne-buehne' }

  it('nur gemessene Gruppen werden ausgewertet — ungemessene gelten nicht als ohne Bühne', () => {
    const teil = teilAusUmgebung('card', gruppen)
    const jetzt = auswerten({ card: { ergebnis: { 'nc-card-bg': 3 } } }, gruppen.filter((g) => teil.has(g.id)))
    expect(jetzt).toEqual({ 'nc-card-bg': 'wirkt' })
    expect(vergleiche(stand, jetzt).schlechter).toEqual([])
  })

  it('schlechter in der gemessenen Gruppe fällt auf', () => {
    const jetzt = auswerten({ card: { ergebnis: { 'nc-card-bg': 'unbenutzt' } } }, [gruppen[0]])
    expect(vergleiche(stand, jetzt).schlechter).toEqual(['nc-card-bg: wirkt → unbenutzt'])
  })

  it('ohne Teil: alle Gruppen wie bisher (ungemessene Bühne gilt als ohne-buehne)', () => {
    const jetzt = auswerten({ card: { ergebnis: { 'nc-card-bg': 3 } } }, gruppen)
    expect(vergleiche(stand, jetzt).schlechter).toEqual(['nc-button-bg: wirkt → ohne-buehne'])
  })
})

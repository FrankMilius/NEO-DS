// Freie Ports je Gate-Lauf (I32 Phase 1, 03.12.2026). In I29 waren drei
// Fertig-Gates rot, weil Port 3100 schon vom Docs-Server eines anderen
// Worktrees belegt war („…:3100/config/theme-config.html is already used“).
// pruefen:alles wählt deshalb je Lauf freie Ports für Docs-Server und
// Drupal-Attrappe und gibt sie als E2E_PORT / E2E_DRUPAL_PORT weiter.
import { describe, it, expect, afterEach } from 'vitest'
import net from 'node:net'
import { freiePorts, portBelegt } from '../../scripts/pruefen/lib/ports.mjs'

const offen = []
afterEach(async () => { await Promise.all(offen.splice(0).map((s) => new Promise((r) => s.close(r)))) })

/** Belegt einen Port wie ein fremder Server (Docs-Server bindet 127.0.0.1). */
function belege (port, host = '127.0.0.1') {
  return new Promise((fertig, fehler) => {
    const s = net.createServer()
    s.once('error', fehler)
    s.listen(port, host, () => { offen.push(s); fertig(s.address().port) })
  })
}

describe('portBelegt', () => {
  it('meldet einen Port mit laufendem Server als belegt', async () => {
    const p = await belege(0)
    expect(await portBelegt(p)).toBe(true)
  })

  it('meldet einen Port auch dann als belegt, wenn der Server auf allen Adressen lauscht', async () => {
    const p = await belege(0, '0.0.0.0')
    expect(await portBelegt(p)).toBe(true)
  })

  it('meldet einen freien Port als frei', async () => {
    const p = await belege(0)
    await new Promise((r) => offen.pop().close(r))
    expect(await portBelegt(p)).toBe(false)
  })
})

describe('freiePorts', () => {
  it('überspringt einen belegten Startport', async () => {
    const p = await belege(0)
    const [frei] = await freiePorts(1, p)
    expect(frei).not.toBe(p)
    expect(frei).toBeGreaterThan(p)
  })

  it('liefert verschiedene Ports, wenn mehrere gebraucht werden', async () => {
    const p = await belege(0)
    await new Promise((r) => offen.pop().close(r))
    const ports = await freiePorts(2, p)
    expect(ports).toHaveLength(2)
    expect(new Set(ports).size).toBe(2)
    for (const q of ports) expect(await portBelegt(q)).toBe(false)
  })

  it('gibt auf, wenn im Suchbereich kein Port frei ist', async () => {
    const p = await belege(0)
    await expect(freiePorts(1, p, { bereich: 1 })).rejects.toThrow(/kein freier Port/)
  })
})

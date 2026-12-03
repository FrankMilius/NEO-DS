// Freie Ports je Gate-Lauf (I32 Phase 1, 03.12.2026).
// Docs-Server und Drupal-Attrappe der e2e-Tests lauschen auf 127.0.0.1; mit
// CI=1 (ci:lokal) startet Playwright sie selbst und bricht ab, wenn die URL
// schon antwortet. In I29 lief dort dreimal der Server eines anderen
// Worktrees. pruefen:alles wählt deshalb je Lauf freie Ports und gibt sie als
// E2E_PORT / E2E_DRUPAL_PORT weiter (apps/theme-configurator/playwright.config.js).
// Getestet in tests/pruefen/ports.test.mjs.
import net from 'node:net'

/** Belegt, wenn ein Verbindungsaufbau gelingt oder sich der Port nicht binden lässt. */
export async function portBelegt (port, host = '127.0.0.1') {
  const antwortet = await new Promise((fertig) => {
    const s = net.connect({ port, host })
    s.once('connect', () => { s.destroy(); fertig(true) })
    s.once('error', () => fertig(false))
    s.setTimeout(500, () => { s.destroy(); fertig(false) })
  })
  if (antwortet) return true
  return new Promise((fertig) => {
    const s = net.createServer()
    s.once('error', () => fertig(true))
    s.listen(port, host, () => s.close(() => fertig(false)))
  })
}

/**
 * anzahl verschiedene freie Ports ab start (aufsteigend).
 * Zwischen Prüfung und Serverstart kann ein anderer Prozess den Port nehmen;
 * dann scheitert der Start laut wie bisher (kein falsches Grün).
 * @param {number} anzahl
 * @param {number} start
 * @param {{ bereich?: number }} [o] wie viele Ports ab start durchsucht werden
 * @returns {Promise<number[]>}
 */
export async function freiePorts (anzahl, start, { bereich = 200 } = {}) {
  const frei = []
  for (let p = start; p < start + bereich && frei.length < anzahl; p++) {
    if (!(await portBelegt(p))) frei.push(p)
  }
  if (frei.length < anzahl) throw new Error(`kein freier Port zwischen ${start} und ${start + bereich - 1} (gebraucht: ${anzahl})`)
  return frei
}

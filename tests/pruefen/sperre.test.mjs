// Warteschlange über alle Worktrees (I32 Phase 2, 03.12.2026). In I29 liefen
// Gates mehrerer Sitzungen gleichzeitig: Rechnerlast bis 141, Vitest-Zeit-
// überschreitungen, und pruefen:modul (gemeinsames DRUPAL11-Modul) und
// pruefen:bilder (gemeinsame Docker-Volumes) konnten den falschen Worktree
// testen. Eine Sperrdatei lässt höchstens einen schweren Abschnitt laufen.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mkdtempSync, rmSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { nimm, inhaber } from '../../scripts/pruefen/lib/sperre.mjs'

const MODUL = path.resolve(import.meta.dirname, '../../scripts/pruefen/lib/sperre.mjs')
let ordner, datei
beforeEach(() => { ordner = mkdtempSync(path.join(tmpdir(), 'sperre-')); datei = path.join(ordner, '.gate-lock') })
afterEach(() => rmSync(ordner, { recursive: true, force: true }))

const wer = (worktree) => ({ worktree, zweig: 'punkt/test', pruefung: 'ci' })
const warte = (ms) => new Promise((r) => setTimeout(r, ms))

/** Kindprozess, der die Sperre nimmt und „genommen“ meldet. */
function kind (code) {
  const k = spawn(process.execPath, ['--input-type=module', '-e', `
    import { nimm } from ${JSON.stringify(MODUL)}
    const s = await nimm({ datei: ${JSON.stringify(datei)}, wer: { worktree: 'kind', zweig: 'z', pruefung: 'ci' }, abfrage: 20 })
    console.log('genommen')
    ${code}
  `], { stdio: ['ignore', 'pipe', 'pipe'] })
  const genommen = new Promise((r) => k.stdout.on('data', (d) => { if (String(d).includes('genommen')) r() }))
  const ende = new Promise((r) => k.on('exit', (c, sig) => r({ c, sig })))
  return { k, genommen, ende }
}

describe('nimm', () => {
  it('legt die Sperrdatei mit Worktree, Prüfung und Prozess-Kennung an und gibt sie wieder frei', async () => {
    const s = await nimm({ datei, wer: wer('a') })
    const inhalt = JSON.parse(readFileSync(datei, 'utf8'))
    expect(inhalt).toMatchObject({ worktree: 'a', pruefung: 'ci', pid: process.pid })
    expect(s.wartezeit).toBeLessThan(1000)
    s.gib()
    expect(existsSync(datei)).toBe(false)
  })

  it('lässt einen zweiten Nehmer warten, bis der erste freigibt, und meldet, auf wen er wartet', async () => {
    const erst = await nimm({ datei, wer: wer('a') })
    const meldungen = []
    let zweit = null
    const p = nimm({ datei, wer: wer('b'), abfrage: 20, meldeAlle: 30, melde: (m) => meldungen.push(m) }).then((s) => { zweit = s })
    await warte(150)
    expect(zweit).toBeNull()
    erst.gib()
    await p
    expect(zweit.wartezeit).toBeGreaterThanOrEqual(100)
    expect(meldungen.some((m) => /wartet auf a · ci/.test(m))).toBe(true)
    expect(JSON.parse(readFileSync(datei, 'utf8')).worktree).toBe('b')
    zweit.gib()
  })

  it('übernimmt eine Sperre, deren Prozess nicht mehr lebt, und nennt das', async () => {
    writeFileSync(datei, JSON.stringify({ worktree: 'tot', pruefung: 'pixel', pid: 2 ** 22 - 7, host: (await import('node:os')).hostname(), start: Date.now(), herzschlag: Date.now() }))
    const meldungen = []
    const s = await nimm({ datei, wer: wer('a'), abfrage: 20, melde: (m) => meldungen.push(m) })
    expect(s.uebernommen).toMatchObject({ worktree: 'tot', grund: 'Prozess lebt nicht mehr' })
    expect(meldungen.some((m) => /übernommen von tot · pixel/.test(m))).toBe(true)
    s.gib()
  })

  it('übernimmt eine Sperre, deren Herzschlag älter als die Frist ist', async () => {
    writeFileSync(datei, JSON.stringify({ worktree: 'still', pruefung: 'modul', pid: process.pid, host: 'anderer-rechner', start: 0, herzschlag: Date.now() - 11 * 60_000 }))
    const s = await nimm({ datei, wer: wer('a'), abfrage: 20, melde: () => {} })
    expect(s.uebernommen).toMatchObject({ worktree: 'still', grund: 'Herzschlag älter als 10 min' })
    s.gib()
  })

  it('übernimmt eine lebende Sperre dieses Rechners auch mit altem Herzschlag nicht (angehaltenes Gate)', async () => {
    const os = await import('node:os')
    writeFileSync(datei, JSON.stringify({ worktree: 'schlaeft', pruefung: 'ci', pid: process.pid, host: os.hostname(), start: Date.now(), herzschlag: Date.now() - 20 * 60_000 }))
    const p = nimm({ datei, wer: wer('b'), abfrage: 20, melde: () => {} })
    const sieger = await Promise.race([p.then(() => 'b'), warte(200).then(() => 'niemand')])
    expect(sieger).toBe('niemand')
    rmSync(datei)
    ;(await p).gib()
  })

  it('übernimmt eine Sperre, deren Prozessnummer inzwischen ein jüngerer Prozess trägt', async () => {
    const os = await import('node:os')
    writeFileSync(datei, JSON.stringify({ worktree: 'alt', pruefung: 'ci', pid: process.pid, host: os.hostname(), start: Date.now() - 10 * 365 * 86_400_000, herzschlag: Date.now() }))
    const s = await nimm({ datei, wer: wer('b'), abfrage: 20, melde: () => {} })
    expect(s.uebernommen?.grund).toBe('Prozess lebt nicht mehr')
    s.gib()
  })

  it('legt den Ordner der Sperrdatei an, wenn er fehlt', async () => {
    const s = await nimm({ datei: path.join(ordner, 'neu', 'tief', '.gate-lock'), wer: wer('a') })
    expect(existsSync(path.join(ordner, 'neu', 'tief', '.gate-lock'))).toBe(true)
    s.gib()
  })

  it('übernimmt eine lebende Sperre mit frischem Herzschlag nicht', async () => {
    const erst = await nimm({ datei, wer: wer('a') })
    const p = nimm({ datei, wer: wer('b'), abfrage: 20, melde: () => {} })
    const sieger = await Promise.race([p.then(() => 'b'), warte(200).then(() => 'niemand')])
    expect(sieger).toBe('niemand')
    erst.gib()
    ;(await p).gib()
  })

  it('gibt die Sperre eines anderen nicht frei', async () => {
    const erst = await nimm({ datei, wer: wer('a') })
    const fremd = JSON.parse(readFileSync(datei, 'utf8'))
    writeFileSync(datei, JSON.stringify({ ...fremd, token: 'fremd' }))
    erst.gib()
    expect(existsSync(datei)).toBe(true)
  })
})

describe('Abbruch', () => {
  it('gibt die Sperre bei SIGINT frei', async () => {
    const { k, genommen, ende } = kind('setInterval(() => {}, 1000)')
    await genommen
    expect(existsSync(datei)).toBe(true)
    k.kill('SIGINT')
    await ende
    expect(existsSync(datei)).toBe(false)
  })

  it('gibt die Sperre bei einer unbehandelten Ausnahme frei', async () => {
    const { genommen, ende } = kind("setTimeout(() => { throw new Error('kaputt') }, 10)")
    await genommen
    const { c } = await ende
    expect(c).not.toBe(0)
    expect(existsSync(datei)).toBe(false)
  })

  it('nach kill -9 übernimmt der nächste Nehmer sofort', async () => {
    const { k, genommen, ende } = kind('setInterval(() => {}, 1000)')
    await genommen
    k.kill('SIGKILL')
    await ende
    expect(existsSync(datei)).toBe(true)
    const s = await nimm({ datei, wer: wer('a'), abfrage: 20, melde: () => {} })
    expect(s.uebernommen?.grund).toBe('Prozess lebt nicht mehr')
    s.gib()
  })
})

describe('viele Wartende gleichzeitig (Befund Widersacher 03.12.2026)', () => {
  // Hälfte der Prozesse stirbt mit der Sperre in der Hand (kill -9), die andere
  // betritt einen kritischen Abschnitt (Datei exklusiv anlegen). Halten zwei
  // Prozesse die Sperre zugleich, scheitert das exklusive Anlegen.
  it('hält nie zwei Halter zugleich, auch wenn mehrere eine verwaiste Sperre übernehmen', async () => {
    const krit = path.join(ordner, 'krit')
    const log = path.join(ordner, 'verletzt')
    const skript = (stirbt) => `
      import { nimm } from ${JSON.stringify(MODUL)}
      import { openSync, closeSync, unlinkSync, appendFileSync } from 'node:fs'
      const s = await nimm({ datei: ${JSON.stringify(datei)}, wer: { worktree: 'w' + process.pid, pruefung: 'x' }, abfrage: 1, melde: () => {} })
      if (${stirbt}) process.kill(process.pid, 'SIGKILL')
      let ok = true
      try { closeSync(openSync(${JSON.stringify(krit)}, 'wx')) } catch { ok = false; appendFileSync(${JSON.stringify(log)}, 'x\\n') }
      await new Promise((r) => setTimeout(r, 5))
      if (ok) unlinkSync(${JSON.stringify(krit)})
      s.gib()
    `
    for (let runde = 0; runde < 4; runde++) {
      await Promise.all(Array.from({ length: 16 }, (_, i) => new Promise((r) => {
        spawn(process.execPath, ['--input-type=module', '-e', skript(i % 2 === 1)], { stdio: 'ignore' }).on('exit', r)
      })))
      rmSync(datei, { force: true })
    }
    expect(existsSync(log) ? readFileSync(log, 'utf8').length : 0).toBe(0)
  }, 60_000)

  it('der Herzschlag legt eine weggenommene Sperre nicht neu an', async () => {
    vi.useFakeTimers({ toFake: ['setInterval'] })
    try {
      const s = await nimm({ datei, wer: wer('a') })
      rmSync(datei)
      vi.advanceTimersByTime(31_000)
      expect(existsSync(datei)).toBe(false)
      s.gib()
    } finally { vi.useRealTimers() }
  })
})

describe('inhaber', () => {
  it('liefert null ohne Sperre und den Inhalt mit Sperre', async () => {
    expect(inhaber(datei)).toBeNull()
    const s = await nimm({ datei, wer: wer('a') })
    expect(inhaber(datei)).toMatchObject({ worktree: 'a', pruefung: 'ci' })
    s.gib()
  })
})

// ci-lokal liest die Schritte aus dem Workflow — dieser Test stellt sicher,
// dass der Leser die Datei noch versteht (sonst liefe lokal still weniger als
// in GitHub). Anlass: 05.10.2026, typecheck und Docs-Pruefung liefen lokal nie.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { schritte, lokalerPlan, schrittUmgebung, jobsAus } from '../scripts/ci-lokal.mjs'

const text = readFileSync(new URL('../.github/workflows/theme-configurator.yml', import.meta.url), 'utf8')

describe('ci-lokal: Schritte aus theme-configurator.yml', () => {
  it('Job tokens enthaelt alle run-Schritte, auch mehrzeilige', () => {
    const runs = schritte(text, 'tokens').filter((s) => s.run).map((s) => s.run)
    const imWorkflow = text.split('\n  app:')[0].split('\n  tokens:')[1].match(/^ {6}- run:|^ {8}run:/gm).length
    expect(runs.length).toBe(imWorkflow)
    expect(runs).toContain('node scripts/build-docs.cjs --check')
    expect(runs).toContain('npm run specs:pruefen')
    expect(runs).toContain('npm run registry:pruefen')
    expect(runs).toContain('npm run components:pruefen')
    expect(runs.some((r) => r.includes('generate-tokens.cjs') && r.includes('git diff'))).toBe(true)
  })

  it('Job app enthaelt Lint, Typen, Tests und Build mit Arbeitsverzeichnis', () => {
    const app = schritte(text, 'app').filter((s) => s.run)
    const typen = app.find((s) => s.run === 'npm run typecheck')
    expect(typen?.['working-directory']).toBe('apps/theme-configurator')
    for (const r of ['npm run lint', 'npx vitest run', 'npx vite build']) {
      expect(app.map((s) => s.run)).toContain(r)
    }
  })

  it('unbekannter Job meldet sich laut', () => {
    expect(() => schritte(text, 'gibt-es-nicht')).toThrow(/fehlt/)
  })

  // 02.11.2026: Locally all jobs share one checkout. Before, every
  // `ci:lokal --e2e` reinstalled the root node_modules (`npm ci && …` in the
  // e2e job slipped past the `^npm ci$` filter) and built styles.css three times.
  it('lokal: npm ci auch in Verkettungen weg, gleiche Schritte nur einmal', () => {
    const plan = lokalerPlan(text, ['tokens', 'app', 'e2e'], { mitCi: false })
    const laeuft = plan.filter((s) => !s.weg)
    expect(laeuft.some((s) => /(^|&&\s*)npm ci(\s|$)/.test(s.run))).toBe(false)
    expect(laeuft.filter((s) => s.run === 'npm run build:css' && s.cwd === '.')).toHaveLength(1)
    expect(plan.find((s) => s.job === 'e2e' && s.weg === 'schon gelaufen')?.run).toBe('npm run build:css')
    const schluessel = laeuft.map((s) => `${s.cwd}\0${s.run}`)
    expect(new Set(schluessel).size).toBe(schluessel.length)
    for (const r of ['npx vitest run', 'npm run e2e', 'npm run typecheck']) expect(laeuft.map((s) => s.run)).toContain(r)
  })

  it('mit --mit-ci: npm ci bleibt wie in GitHub', () => {
    const plan = lokalerPlan(text, ['tokens', 'app', 'e2e'], { mitCi: true })
    expect(plan.filter((s) => !s.weg).some((s) => /^npm ci/.test(s.run))).toBe(true)
  })

  // I33 Phase 1 (04.12.2026): Lokal setzt ci:lokal CI=1, und playwright.config.js
  // gab dann fest 2 Worker vor (GitHub-Rechner). Der Rechner hat 8 Kerne:
  // E2E_WORKERS kommt aus scripts/pruefen/einstellungen.json (e2eWorker) und
  // bleibt per Umgebung überschreibbar; GitHub ruft ci:lokal nicht auf.
  describe('Schrittumgebung: CI und Playwright-Worker', () => {
    it('setzt CI=1 und E2E_WORKERS aus den Einstellungen', () => {
      const env = schrittUmgebung({ PATH: '/bin' }, { e2eWorker: 4 })
      expect(env).toMatchObject({ PATH: '/bin', CI: '1', E2E_WORKERS: '4' })
    })
    it('E2E_WORKERS aus der Umgebung gewinnt', () => {
      expect(schrittUmgebung({ E2E_WORKERS: '6' }, { e2eWorker: 4 }).E2E_WORKERS).toBe('6')
    })
    it('ohne Einstellung bleibt es bei 2 wie in GitHub', () => {
      expect(schrittUmgebung({}, {}).E2E_WORKERS).toBe('2')
    })
  })
})

// I33 Phase 5 (04.12.2026): Das Fertig-Gate lässt vor den schweren Stufen nur
// den tokens-Job laufen („vorab“) — veraltete Erzeugnisse fallen dann nach
// unter einer Minute auf statt erst nach Sperre und e2e.
describe('Jobauswahl', () => {
  it('ohne Schalter tokens und app, mit --e2e dazu e2e', () => {
    expect(jobsAus([])).toEqual(['tokens', 'app'])
    expect(jobsAus(['--e2e'])).toEqual(['tokens', 'app', 'e2e'])
  })
  it('--nur-job tokens: nur dieser Job', () => {
    expect(jobsAus(['--nur-job', 'tokens'])).toEqual(['tokens'])
    expect(jobsAus(['--nur-job', 'tokens', '--e2e'])).toEqual(['tokens'])
  })
  it('unbekannter oder fehlender Job: Fehler', () => {
    expect(() => jobsAus(['--nur-job', 'gibt-es-nicht'])).toThrow(/nur-job/)
    expect(() => jobsAus(['--nur-job'])).toThrow(/nur-job/)
  })
  it('lokalerPlan mit nur tokens liefert nur tokens-Schritte, darunter das Generat', () => {
    const plan = lokalerPlan(text, jobsAus(['--nur-job', 'tokens']), { mitCi: false })
    expect(new Set(plan.map((s) => s.job))).toEqual(new Set(['tokens']))
    expect(plan.some((s) => /Generat aktuell/.test(s.name))).toBe(true)
  })
})

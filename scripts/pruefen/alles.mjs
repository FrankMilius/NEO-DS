#!/usr/bin/env node
// ==========================================================================
// pruefen:alles — Fertig-Gate: alle nötigen Prüfungen, ein Bericht (E4)
//
//   npm run pruefen:alles                 Auswahl nach Änderungen gegen main
//        [-- --alle] [--ohne modul --ohne bilder] [--basis main]
//        [--gleichzeitig] [--pixel-erzwingen] [--nur-zeigen] [--ausgabe <ordner>]
//        [--leicht]
//
// Stufe leicht (--leicht, I33 Phase 3): Dateien seit dem letzten ganz grünen
// Gate dieses Worktrees statt gegen die Basis (lib/stand.mjs); die
// Wirkungsprüfung in ci misst nur die betroffenen Komponenten
// (lib/wirkung-auswahl.mjs, WIRKUNG_KOMPONENTEN), alles andere wie immer.
// Kein grüner Stand, älter als 24 h oder anderer Zweig: volle Auswahl, Grund
// im Bericht. Jeder ganz grüne Lauf (leicht oder voll, ohne --ohne) merkt
// seinen Stand in .pruefen/letztes-gruen/. Vor dem Push immer voll
// (`--ohne-cache`).
//
// Welche Prüfung wann (lib/auswahl.mjs): npm test immer; ci:lokal --e2e bei
// Code; Bildvergleich bei App/SCSS/Token; Pixelvergleich der Website bei
// SCSS/Token/Recipes; Modul-e2e bei App/SCSS.
//
// Reihenfolge (Standard nacheinander, Entscheidung Frank 21.10.2026):
//   build:css → npm test → ci:lokal --e2e → pruefen:bilder --bauen
//   → pruefen:modul → pruefen:pixel (mit --gleichzeitig: modul zuletzt)
// Der Pixelvergleich prüft eine eingefrorene Kopie der frisch gebauten
// styles.css gegen die ausgelieferte von neo_fe. Ist beides byte-gleich, kann
// sich die Website nicht ändern: dann entfällt er als grün (sonst fände er
// nur Rauschen, z. B. /produkte/workplace) — erzwingen mit --pixel-erzwingen.
// --gleichzeitig lässt den Pixelvergleich neben test/ci/bilder laufen; im
// Probelauf vom 21.10.2026 war das langsamer (CI 761 s statt ~263 s unter Last).
// Im leichten Gate auch mit leichtGleichzeitig: true in den Einstellungen
// (lib/auswahl.mjs gleichzeitig, Messung I33 Phase 4 im README).
// Schlägt npm test, CI oder Bilder fehl, entfallen die folgenden davon;
// pruefen:modul entfällt, wenn npm test oder CI rot sind.
// CI bekommt je Lauf freie Ports ab 3100 für Docs-Server und Drupal-Attrappe
// (E2E_PORT, E2E_DRUPAL_PORT; lib/ports.mjs, I32 Phase 1); der Bericht nennt sie.
// Die schweren Stufen (ci, bilder, pixel, modul) warten in einer Warteschlange
// über alle Worktrees (~/Sites/_worktrees/.gate-lock, lib/sperre.mjs, I32
// Phase 2); --sperre-probe <s> nimmt nur die Sperre und hält sie s Sekunden.
// Scheitert ci an einem belegten Port oder an Rechnerlast (nur
// Zeitüberschreitungen bei Last > 30) oder findet der Pixelvergleich DDEV nicht,
// wird die Stufe einmal wiederholt (lib/umgebung.mjs, I32 Phase 3): ci ganz,
// pixel nur die Fehlerseiten. Der Bericht nennt Ursache und beide Protokolle;
// ein zweites Rot bleibt rot.
// Ergebnis-Cache (lib/cache.mjs, I32 Phase 4): Hat eine Prüfung mit denselben
// Eingaben (eigener Schlüssel je Prüfung) in den letzten 24 h grün gemeldet,
// gilt sie als grün „aus Cache“ mit Verweis auf den alten Bericht. Rote
// Ergebnisse werden nie gemerkt. --ohne-cache prüft alles frisch (vor dem
// Merge Pflicht); --nur <prüfung> prüft diese frisch und nimmt die übrigen
// nur aus dem Cache.
//
// Ausgang: 0 alles grün · 1 mindestens eine Prüfung rot oder entfallen.
// Zeigt der Pixelvergleich Unterschiede, steht „HALTEPUNKT“ im Bericht (E6).
// Bericht: .pruefen/fertig-<zeit>/bericht.md und bericht.json, je Prüfung
// ein Protokoll. Anleitung: README.md.
// ==========================================================================
import { spawn, execFileSync } from 'node:child_process'
import { copyFileSync, createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { lade } from './lib/einstellungen.mjs'
import { waehle, kennzahl, urteil, gleichzeitig, vorabNoetig, vorabSperrt, PRUEFUNGEN } from './lib/auswahl.mjs'
import { freiePorts } from './lib/ports.mjs'
import { nimm as nimmSperre, SPERRDATEI } from './lib/sperre.mjs'
import { wiederholeCi as wiederholeCiAblauf, wiederholePixel as wiederholePixelAblauf } from './lib/wiederholung.mjs'
import { baumHash, baumListe, hashListe, dateiHash, seitenFingerabdruck, schluessel, lies as liesCache, merke, treffer } from './lib/cache.mjs'
import { merkeGruen, liesGruen, geaendertSeit, ciEingaben } from './lib/stand.mjs'
import { waehleKomponenten, ladeBuehnen } from './lib/wirkung-auswahl.mjs'
import { pathToFileURL } from 'node:url'
import { seiten as seitenListe } from './lib/seiten.mjs'

const WURZEL = path.resolve(import.meta.dirname, '../..')
let a
try {
  ;({ values: a } = parseArgs({
    options: {
      alle: { type: 'boolean', default: false },
      ohne: { type: 'string', multiple: true, default: [] },
      basis: { type: 'string', default: 'main' },
      'nur-zeigen': { type: 'boolean', default: false },
      gleichzeitig: { type: 'boolean', default: false },
      'pixel-erzwingen': { type: 'boolean', default: false },
      ausgabe: { type: 'string' },
      'sperre-probe': { type: 'string' },
      'ohne-cache': { type: 'boolean', default: false },
      nur: { type: 'string', multiple: true, default: [] },
      leicht: { type: 'boolean', default: false },
    },
  }))
} catch (f) { console.error(`Aufruf: ${f.message}`); process.exit(2) }
// Kindprozesse laufen in eigenen Prozessgruppen (detached) und werden bei Abbruch
// des Gates mitsamt ihren Kindern (npm, Playwright, Docker-Aufrufe) beendet; sonst
// liefen sie nach Freigabe der Sperre weiter (Befund Widersacher 03.12.2026).
// Registriert vor der Sperre: process.exit löst deren Freigabe über 'exit' aus.
const kinder = new Set()
const beendeKinder = () => { for (const pid of kinder) { try { process.kill(-pid, 'SIGTERM') } catch {} } kinder.clear() }
process.on('exit', beendeKinder)
for (const [sig, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) process.on(sig, () => { console.error(`\n${sig}: Gate abgebrochen, Prüfungen werden beendet`); beendeKinder(); process.exit(code) })
if (a['pixel-erzwingen'] && a.ohne.includes('pixel')) { console.error('--pixel-erzwingen und --ohne pixel widersprechen sich.'); process.exit(2) }
// --sperre-probe <s>: nur die Warteschlange prüfen — Sperre nehmen, s Sekunden halten, freigeben
if (a['sperre-probe'] !== undefined) {
  const s = await nimmSperre({ wer: { worktree: WURZEL, zweig: 'probe', pruefung: 'sperre-probe' } })
  console.log(`Sperre genommen nach ${Math.round(s.wartezeit / 1000)} s gewartet${s.uebernommen ? ` (übernommen von ${s.uebernommen.worktree}: ${s.uebernommen.grund})` : ''} — halte ${a['sperre-probe']} s`)
  await new Promise((r) => setTimeout(r, Number(a['sperre-probe']) * 1000))
  s.gib()
  console.log('Sperre freigegeben')
  process.exit(0)
}
let einst
try { einst = lade() } catch (f) { console.error(`Einstellungen: ${f.message}`); process.exit(2) }
for (const [opt, liste] of [['--ohne', a.ohne], ['--nur', a.nur]]) {
  const unbekannt = liste.filter((p) => !PRUEFUNGEN.includes(p))
  if (unbekannt.length) { console.error(`Unbekannte Prüfung bei ${opt}: ${unbekannt.join(', ')} (bekannt: ${PRUEFUNGEN.join(', ')})`); process.exit(2) }
}
if (a.nur.some((p) => a.ohne.includes(p))) { console.error('--nur und --ohne nennen dieselbe Prüfung.'); process.exit(2) }

// --- Was hat sich geändert? (Zweig gegen Basis + nicht Committetes) ---------
const git = (...args) => execFileSync('git', ['-C', WURZEL, '-c', 'core.quotePath=false', ...args], { encoding: 'utf8' })
try { git('rev-parse', '--verify', '--quiet', `${a.basis}^{commit}`) } catch {
  console.error(`Basis „${a.basis}“ gibt es nicht — ohne sie fielen committete Änderungen still heraus.`)
  process.exit(2)
}
// Das Gate selbst schreibt die Datumszeile des Generats neu; sie zählt nicht
const GENERAT = 'apps/theme-configurator/src/data/tokens.generated.js'
const ohneDatum = (t) => t.replace(/^\/\/ Generated: .*$/m, '')
const NORMALISIERE = { [GENERAT]: ohneDatum }
const zweig = git('branch', '--show-current').trim()
// Stand beim Start: Grundlage für „seit dem letzten grünen Gate“ und für das
// Merken nach einem ganz grünen Lauf (lib/stand.mjs, I33 Phase 3)
const GRUEN = path.join(WURZEL, '.pruefen/letztes-gruen')
const listeStart = baumListe(WURZEL, { normalisiere: NORMALISIERE })
let leicht = null
let leichtRueckfall = null
if (a.leicht) {
  const eintrag = liesGruen(GRUEN)
  const r = geaendertSeit(eintrag, listeStart, { zweig })
  if (r.pfade) leicht = { eintrag, pfade: r.pfade }
  else leichtRueckfall = r.grund
}
const dateien = new Set()
if (leicht) for (const d of leicht.pfade) dateien.add(d)
else {
  // -z: Pfade ohne Anführungszeichen (Leerzeichen, Umlaute); --no-renames: bei
  // Verschiebungen zählen alter und neuer Pfad; -uall: neue Ordner Datei für Datei
  for (const d of git('diff', '--name-only', '-z', '--no-renames', `${a.basis}...HEAD`).split('\0')) if (d) dateien.add(d)
  for (const z of git('status', '--porcelain', '-z', '--no-renames', '-uall').split('\0')) if (z.length > 3) dateien.add(z.slice(3))
}
dateien.delete('STAND.md')

let wahl
try { wahl = waehle([...dateien].sort(), { alle: a.alle, ohne: a.ohne }) } catch (f) { console.error(f.message); process.exit(2) }
const { pruefungen, gruende } = wahl
if (a['pixel-erzwingen'] && !a.ohne.includes('pixel') && !pruefungen.includes('pixel')) {
  gruende.pixel = '--pixel-erzwingen'
  pruefungen.splice(PRUEFUNGEN.filter((p) => pruefungen.includes(p) || p === 'pixel').indexOf('pixel'), 0, 'pixel')
}
const BEFEHL = {
  vorab: 'node scripts/ci-lokal.mjs --nur-job tokens',
  test: 'npm test',
  ci: 'npm run ci:lokal -- --e2e',
  bilder: 'npm run pruefen:bilder -- --bauen',
  pixel: 'npm run pruefen:pixel -- --vorher <neo_fe styles.css> --nachher <frischer Bau>',
  modul: 'npm run pruefen:modul',
}
const herkunft = leicht ? `seit grünem Gate ${new Date(leicht.eintrag.zeit).toISOString()} (${leicht.eintrag.bericht})` : `gegen ${a.basis}`
console.log(`Fertig-Gate${a.leicht ? ` · Stufe ${leicht ? 'leicht' : 'voll'}` : ''} · ${dateien.size} geänderte Datei(en) ${herkunft}`)
if (leichtRueckfall) console.log(`  leicht nicht möglich: ${leichtRueckfall} — volle Auswahl gegen ${a.basis}`)
for (const p of PRUEFUNGEN) console.log(`  ${pruefungen.includes(p) ? '▸' : '·'} ${p.padEnd(7)} ${pruefungen.includes(p) ? `${BEFEHL[p]}  — ${gruende[p]}` : 'entfällt'}`)
if (!pruefungen.includes('pixel') && !a.ohne.includes('pixel')) console.log('    (pixel kommt dazu, falls die frisch gebaute styles.css von der ausgelieferten abweicht)')
// pixel kann nach dem Bau noch dazukommen (styles.css weicht ab) — dann läuft vorab auch
if (vorabNoetig(pruefungen, einst)) console.log(`  ▸ vorab   ${BEFEHL.vorab}  — vor den schweren Stufen`)
else if (vorabNoetig(['pixel'], einst) && !a.ohne.includes('pixel')) console.log(`  · vorab   läuft nur, falls pixel dazukommt`)

// --- Wirkung nur für betroffene Komponenten (leicht) --------------------------
// Grundlage: alte styles.css aus dem grünen Stand, neue aus dem frischen Bau
// (lib/wirkung-auswahl.mjs). Ohne alten Stand: alle.
let wirkung = 'alle'
let wirkungGruende = []
let gruppenZahl = null
async function waehleWirkung (nachherCss) {
  if (!leicht || !pruefungen.includes('ci')) return
  const { componentTokenGroups: gruppen } = await import(`${pathToFileURL(path.join(WURZEL, GENERAT)).href}?t=${Date.now()}`)
  gruppenZahl = gruppen.length
  const lies = (d) => { try { return readFileSync(d, 'utf8') } catch { return null } }
  const aenderungen = leicht.pfade.map((p) => ({
    pfad: p,
    alt: p === 'data/design-tokens.json' && leicht.eintrag.tokensDatei ? lies(leicht.eintrag.tokensDatei) : null,
    neu: lies(path.join(WURZEL, p)),
  }))
  const css = leicht.eintrag.cssDatei ? { alt: lies(leicht.eintrag.cssDatei), neu: lies(nachherCss) } : null
  const r = waehleKomponenten(aenderungen, { gruppen, css, buehnen: ladeBuehnen(WURZEL, gruppen) })
  wirkung = r.komponenten
  wirkungGruende = r.gruende
  gruende.ci += ` · leicht: Smoke voll, ${wirkungText()}`
  console.log(`  Wirkung (leicht): ${wirkungText()}${wirkung === 'alle' && r.gruende[0] ? ` — ${r.gruende[0]}` : ''}`)
}
const wirkungText = () => wirkung === 'alle' ? `Wirkung alle ${gruppenZahl ?? ''} Komponenten`.replace('  ', ' ') : `Wirkung ${wirkung.length} von ${gruppenZahl}${wirkung.length ? `: ${wirkung.join(', ')}` : ''}`
// leicht mit voller Wirkung ist derselbe ci-Lauf wie voll — dann zählt er auch so
const ciStufe = () => leicht && wirkung !== 'alle' ? 'leicht' : 'voll'
const ciUmgebung = () => ({ ...ports, WIRKUNG_KOMPONENTEN: wirkung === 'alle' ? '' : wirkung.length ? wirkung.join(',') : 'keine' })

if (a['nur-zeigen']) {
  if (leicht && pruefungen.includes('ci')) {
    execFileSync('npm', ['run', 'build:css'], { cwd: WURZEL, stdio: 'ignore' })
    await waehleWirkung(path.join(WURZEL, 'styles.css'))
  }
  process.exit(0)
}

// --- Lauf -------------------------------------------------------------------
const zeit = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15)
const aus = path.resolve(WURZEL, a.ausgabe ?? `.pruefen/fertig-${zeit}`)
mkdirSync(aus, { recursive: true })
const ergebnisse = {}
// Rechnerlast mitschreiben: unter hoher Last (andere Sitzungen) überschreiten
// Vitest und e2e ihre Zeitgrenzen — ein rotes CI ist dann kein Code-Befund.
const last = () => { try { return execFileSync('uptime', { encoding: 'utf8' }).match(/load averages?: ([\d.,]+)/)?.[1].replace(',', '.') ?? '?' } catch { return '?' } }
const lastStart = last()

// Freie Ports für Docs-Server und Drupal-Attrappe der e2e-Tests (I32 Phase 1):
// ein Server eines anderen Worktrees auf 3100/3101 macht CI sonst rot.
let ports = null
let portFehler = null
if (pruefungen.includes('ci')) {
  try {
    const [e2e, drupal] = await freiePorts(2, 3100)
    ports = { E2E_PORT: String(e2e), E2E_DRUPAL_PORT: String(drupal) }
    console.log(`  e2e-Ports ${e2e} (Docs-Server) und ${drupal} (Drupal-Attrappe)`)
  } catch (f) { portFehler = f.message }
}

function lauf (name, befehl, args, env = {}, datei = name) {
  return new Promise((fertig) => {
    const start = Date.now()
    const lastVorher = last()
    const protokoll = path.join(aus, `${datei}.log`)
    const log = createWriteStream(protokoll)
    let text = ''
    console.log(`▸ ${name} gestartet`)
    const k = spawn(befehl, args, { cwd: WURZEL, detached: true, env: { ...process.env, FORCE_COLOR: '0', ...env } })
    const kpid = k.pid
    kinder.add(kpid)
    const nimm = (b) => { log.write(b); text += b; if (text.length > 400000) text = text.slice(-200000) }
    k.stdout.on('data', nimm); k.stderr.on('data', nimm)
    k.on('close', (ausgang) => {
      kinder.delete(kpid)
      log.end()
      let k = kennzahl(name, text)
      if (ausgang !== 0 && !(k ?? '').startsWith('rot')) k = `rot (Ausgang ${ausgang})${k ? ` — ${k}` : ''}`
      // höchste Last am Anfang und Ende der Stufe: Grundlage der Erkennung „Rechnerlast“
      const lastMax = Math.max(...[lastVorher, last()].map(Number).filter(Number.isFinite), -1)
      const e = { ausgang, dauer: Math.round((Date.now() - start) / 1000), kennzahl: k, protokoll, ...(lastMax >= 0 ? { last: lastMax } : {}) }
      if (name !== 'bau') ergebnisse[name] = e
      console.log(`${ausgang === 0 ? '✓' : '✗'} ${name} (${e.dauer} s)${e.kennzahl ? ` — ${e.kennzahl}` : ''}`)
      fertig(e)
    })
  })
}
// Warteschlange über alle Worktrees (I32 Phase 2): die schweren Stufen ci, bilder,
// pixel, modul laufen erst, wenn kein anderes Gate gerade schwer prüft. Eine
// Sperre je Gate, genommen vor der ersten schweren Stufe, freigegeben am Ende.
let sperre = null
const warteSek = {}
let uebernahme = null
async function schwerLauf (name, befehl, args, env) {
  if (!sperre) {
    sperre = nimmSperre({ wer: { worktree: WURZEL, zweig: git('branch', '--show-current').trim(), pruefung: name } })
    const s = await sperre
    warteSek[name] = Math.round(s.wartezeit / 1000)
    uebernahme = s.uebernommen
    if (warteSek[name]) console.log(`  Warteschlange: ${warteSek[name]} s gewartet`)
  } else (await sperre).setzePruefung(name)
  const e = await lauf(name, befehl, args, env)
  if (warteSek[name]) e.wartezeit = warteSek[name]
  return e
}
// --- Einmal wiederholen bei Umgebungsfehlern (I32 Phase 3) --------------------
const wiederholungen = []
const pause = (ms) => new Promise((r) => setTimeout(r, ms))
async function warteBis (bedingung, { hoechstens, abstand, was }) {
  const ende = Date.now() + hoechstens
  while (!(await bedingung())) {
    if (Date.now() >= ende) { console.log(`  ${was}: Frist von ${Math.round(hoechstens / 60_000)} min abgelaufen, wiederhole trotzdem`); return false }
    await pause(abstand)
  }
  return true
}

async function wiederholeCi (erst, args) {
  const r = await wiederholeCiAblauf(erst, { env: ports, lastStart, last, freiePorts, warteBis, lauf: (env) => lauf('ci', 'npm', args, { ...env, WIRKUNG_KOMPONENTEN: ciUmgebung().WIRKUNG_KOMPONENTEN }, 'ci-2') })
  if (!r.wiederholung) return erst
  ports = r.env
  wiederholungen.push(r.wiederholung)
  ergebnisse.ci = r.ergebnis
  return r.ergebnis
}

const ddevAntwortet = () => {
  try { const c = Number(execFileSync('curl', ['-sk', '-o', '/dev/null', '-m', '10', '-w', '%{http_code}', einst.ddevUrl], { encoding: 'utf8' })); return c >= 200 && c < 500 } catch { return false }
}

async function wiederholePixel (erst, pixelArgs) {
  const r = await wiederholePixelAblauf(erst, {
    ordner: path.join(aus, 'pixel'), aus, ddevAntwortet, ddevUrl: einst.ddevUrl, warteBis,
    lauf: (seitenDatei, breiten, zweitOrdner) => lauf('pixel', 'node', [...pixelArgs, '--seiten', seitenDatei, ...breiten.flatMap((x) => ['--breite', x]), '--ausgabe', zweitOrdner], {}, 'pixel-2'),
  })
  if (!r.wiederholung) return erst
  wiederholungen.push(r.wiederholung)
  ergebnisse.pixel = r.ergebnis
  return r.ergebnis
}

// --- Ergebnis-Cache (I32 Phase 4) -----------------------------------------------
const CACHE = path.join(WURZEL, '.pruefen/cache.json')
const nur = new Set(a.nur)
const ausCache = []
let basisSchluessel = null
const basis = () => (basisSchluessel ??= {
  baum: baumHash(WURZEL, { normalisiere: NORMALISIERE }),
  node: process.version,
  pakete: [dateiHash(path.join(WURZEL, 'node_modules/.package-lock.json')), dateiHash(path.join(WURZEL, 'apps/theme-configurator/node_modules/.package-lock.json'))],
})
const abbildKennung = () => { try { return execFileSync('docker', ['image', 'inspect', '-f', '{{.Id}}', einst.dockerAbbild], { encoding: 'utf8' }).trim() } catch { return 'fehlt' } }
// Kopien, die pruefen:modul selbst ins Modul schreibt (scripts/app-uebernehmen.sh des Moduls), stammen aus diesem Worktree
const modulKopien = () => {
  const m = path.relative(einst.drupalWurzel, einst.modulPfad)
  return [`${m}/app/`, `${m}/daten/neo-theme-defaults.json`, `${m}/daten/kontrast-paare.json`, `${m}/tests/fixtures/speicher-vertrag.json`]
}
const SCHLUESSEL = {
  test: () => schluessel({ pruefung: 'test', ...basis() }),
  // leicht: mit Stufe und Wirkungsliste — ein leichtes Grün gilt nie als volles (R2)
  ci: () => schluessel(ciEingaben(basis(), { stufe: ciStufe(), wirkung })),
  vorab: () => schluessel({ pruefung: 'vorab', ...basis() }),
  bilder: () => schluessel({ pruefung: 'bilder', ...basis(), abbild: einst.dockerAbbild, abbildKennung: abbildKennung(), volumes: einst.dockerVolumes }),
  modul: () => schluessel({ pruefung: 'modul', ...basis(), einst, drupal: baumHash(einst.drupalWurzel, { ohne: modulKopien() }), neoFe: baumHash(einst.themePfad) }),
}

/**
 * Prüfung aus dem Cache nehmen oder ausführen und ein grünes Ergebnis merken.
 * Ist der Schlüssel nicht berechenbar, läuft sie ohne Cache.
 */
async function mitCache (name, schluesselFn, ausfuehren) {
  const berechne = async () => {
    basisSchluessel = null // je Prüfung frisch: der Stand kann sich seit der vorigen geändert haben
    try { return await schluesselFn() } catch (f) { console.log(`  ${name}: Cache-Schlüssel nicht berechenbar (${f.message.split('\n')[0]}) — läuft ohne Cache`); return null }
  }
  const k = await berechne()
  if (k && !a['ohne-cache'] && !nur.has(name)) {
    const t = treffer(liesCache(CACHE), name, k)
    if (t) {
      const e = { ausgang: 0, dauer: 0, kennzahl: t.kennzahl, protokoll: null, ausCache: { bericht: t.bericht, zeit: new Date(t.zeit).toISOString() } }
      ergebnisse[name] = e
      ausCache.push(name)
      console.log(`✓ ${name} — aus Cache: ${t.bericht}${t.kennzahl ? ` — ${t.kennzahl}` : ''}`)
      return e
    }
  }
  if (nur.size && !nur.has(name)) { entfaellt(name, 'nicht angefordert (--nur) und kein passendes Grün im Cache'); return ergebnisse[name] }
  const e = await ausfuehren()
  // Nur merken, wenn der Stand während der Prüfung gleich blieb; sonst gälte das
  // Grün eines späteren Stands für den früheren (Befund Widersacher 03.12.2026)
  if (k && e.ausgang === 0) {
    if (await berechne() === k) { if (merke(CACHE, name, k, e, path.relative(WURZEL, path.join(aus, 'bericht.md')))) e.gemerkt = true }
    else console.log(`  ${name}: Eingaben haben sich während der Prüfung geändert — Ergebnis nicht gemerkt`)
  }
  return e
}

const entfaellt = (name, grund) => { ergebnisse[name] = { ausgang: null, dauer: 0, kennzahl: null, entfallen: grund }; console.log(`· ${name} entfällt — ${grund}`) }

const bau = await lauf('bau', 'npm', ['run', 'build:css'])
if (bau.ausgang !== 0) {
  for (const p of pruefungen) entfaellt(p, '`npm run build:css` ist gescheitert')
} else {
  const nachherCss = path.join(aus, 'nachher.css')
  copyFileSync(path.join(WURZEL, 'styles.css'), nachherCss)
  try { await waehleWirkung(nachherCss) } catch (f) { wirkung = 'alle'; console.log(`  Wirkung (leicht): Auswahl gescheitert (${f.message.split('\n')[0]}) — alle`) }

  const lokal = async () => {
    let rot = null
    for (const [p, args] of [['test', ['test']], ['ci', ['run', 'ci:lokal', '--', '--e2e']], ['bilder', ['run', 'pruefen:bilder', '--', '--bauen']]]) {
      if (!pruefungen.includes(p)) continue
      const gesperrt = vorabSperrt(ergebnisse, p)
      if (gesperrt) { entfaellt(p, gesperrt); continue }
      if (rot) { entfaellt(p, `${rot} ist rot`); continue }
      if (p === 'ci' && !ports) { entfaellt(p, `keine freien e2e-Ports: ${portFehler}`); rot = p; continue }
      const laeufer = p === 'test' ? lauf : schwerLauf
      const e = await mitCache(p, SCHLUESSEL[p], async () => {
        let e = await laeufer(p, 'npm', args, p === 'ci' ? ciUmgebung() : {})
        if (p === 'ci' && e.ausgang !== 0) e = await wiederholeCi(e, args)
        return e
      })
      if (!e.entfallen && e.ausgang !== 0) rot = p
    }
  }
  // CSS immer vergleichen: weicht der Bau von der ausgelieferten styles.css ab,
  // kommt der Pixelvergleich dazu, egal welche Datei es verursacht hat.
  const vorher = path.join(einst.themePfad, 'css/styles.css')
  const gleich = existsSync(vorher) && readFileSync(vorher).equals(readFileSync(nachherCss))
  if (!gleich && !pruefungen.includes('pixel') && !a.ohne.includes('pixel')) {
    pruefungen.splice(pruefungen.includes('modul') ? pruefungen.indexOf('modul') : pruefungen.length, 0, 'pixel')
    gruende.pixel = 'styles.css weicht von der ausgelieferten ab'
    console.log('▸ pixel kommt dazu — styles.css weicht von der ausgelieferten ab')
  }
  const website = async () => {
    if (!pruefungen.includes('pixel')) return
    if (vorabSperrt(ergebnisse, 'pixel')) return entfaellt('pixel', vorabSperrt(ergebnisse, 'pixel'))
    if (!existsSync(vorher)) return entfaellt('pixel', `ausgelieferte styles.css fehlt: ${vorher}`)
    if (!a['pixel-erzwingen'] && gleich) {
      ergebnisse.pixel = { ausgang: 0, dauer: 0, kennzahl: 'styles.css byte-gleich mit neo_fe — kein Unterschied möglich, nicht gemessen', protokoll: null }
      console.log(`✓ pixel — ${ergebnisse.pixel.kennzahl}`)
      return
    }
    const pixelArgs = ['scripts/pruefen/pixel.mjs', '--vorher', vorher, '--nachher', nachherCss]
    // Seitenliste einmal holen: Schlüssel und Pixelvergleich prüfen dieselben Seiten
    let liste = null
    const seitenDatei = path.join(aus, 'pixel-seiten.txt')
    const schl = async () => {
      liste = seitenListe(einst)
      writeFileSync(seitenDatei, liste.join('\n') + '\n')
      return schluessel({
        pruefung: 'pixel', vorher: dateiHash(vorher), nachher: dateiHash(nachherCss), seiten: liste, breiten: einst.breiten, einst,
        html: await seitenFingerabdruck(einst.ddevUrl, liste), neoFe: baumHash(einst.themePfad), node: process.version,
        skripte: baumHash(WURZEL, { nur: ['scripts/pruefen/'] }), pakete: basis().pakete,
      })
    }
    await mitCache('pixel', schl, async () => {
      const e = await schwerLauf('pixel', 'node', [...pixelArgs, ...(liste ? ['--seiten', seitenDatei] : []), '--ausgabe', path.join(aus, 'pixel')])
      return e.ausgang === 2 ? await wiederholePixel(e, pixelArgs) : e
    })
  }
  const modulLauf = async () => {
    if (!pruefungen.includes('modul')) return
    if (vorabSperrt(ergebnisse, 'modul')) return entfaellt('modul', vorabSperrt(ergebnisse, 'modul'))
    const rotLokal = ['test', 'ci'].find((p) => ergebnisse[p] && ergebnisse[p].ausgang !== 0)
    if (rotLokal) entfaellt('modul', `${rotLokal} ist rot`)
    else await mitCache('modul', SCHLUESSEL.modul, () => schwerLauf('modul', 'npm', ['run', 'pruefen:modul']))
  }
  // modul vor pixel (I32 Phase 4): pruefen:modul leert den Drupal-Cache
  // (drush cr), danach liefert Drupal die Seiten neu aus. Liefe pixel davor,
  // passte sein gemerkter HTML-Fingerabdruck im nächsten Lauf nicht mehr.
  // Stufe vorab (I33 Phase 5): tokens-Job aus ci:lokal vor allen anderen Prüfungen
  // und vor der Sperre — veraltete Erzeugnisse fallen nach Sekunden auf, nicht
  // erst nach e2e. Rot: npm test läuft, die schweren Stufen entfallen.
  // Aus mit "vorab": false in den Einstellungen.
  if (vorabNoetig(pruefungen, einst)) {
    gruende.vorab = 'veraltete Erzeugnisse vor den schweren Stufen erkennen'
    const vorabLauf = () => lauf('vorab', 'node', ['scripts/ci-lokal.mjs', '--nur-job', 'tokens'])
    // mit --nur frisch (8 s): sonst entfiele vorab als „nicht angefordert“
    const v = nur.size ? await vorabLauf() : await mitCache('vorab', SCHLUESSEL.vorab, vorabLauf)
    if (v.ausgang !== 0) console.log('  vorab rot — ci, bilder, pixel, modul entfallen; beheben, dann neu starten')
  }
  if (gleichzeitig(a, einst)) { await Promise.all([lokal(), website()]); await modulLauf() }
  else { await lokal(); await modulLauf(); await website() }
}

if (sperre) (await sperre).gib()

// --- Ganz grünen Stand merken (I33 Phase 3) -------------------------------------
// Nur ohne --ohne (sonst fehlte eine Prüfung) und nur, wenn der Baum während des
// Laufs gleich blieb (sonst gälte das Grün für einen anderen Stand).
let gemerkt = null
const ganzGruen = Object.values(ergebnisse).length > 0 && Object.values(ergebnisse).every((e) => e.ausgang === 0)
if (ganzGruen && !a.ohne.length) {
  if (hashListe(baumListe(WURZEL, { normalisiere: NORMALISIERE })) === hashListe(listeStart)) {
    merkeGruen(GRUEN, { zweig, liste: listeStart, bericht: path.relative(WURZEL, path.join(aus, 'bericht.md')), stufe: leicht ? 'leicht' : 'voll', css: path.join(aus, 'nachher.css'), tokens: path.join(WURZEL, 'data/design-tokens.json') })
    gemerkt = path.relative(WURZEL, GRUEN)
  } else console.log('  Baum hat sich während des Laufs geändert — grüner Stand nicht gemerkt')
}

// --- Bericht ------------------------------------------------------------------
const u = urteil(ergebnisse)
const zeile = (p) => {
  const e = ergebnisse[p]
  const ergebnis = e.entfallen ? `entfallen: ${e.entfallen}` : e.ausCache ? 'grün (aus Cache)' : e.ausgang === 0 ? 'grün' : `rot (Ausgang ${e.ausgang})`
  const protokoll = e.ausCache ? `aus Cache: ${e.ausCache.bericht} (${e.ausCache.zeit})` : e.protokoll ? path.relative(WURZEL, e.protokoll) : '–'
  return `| ${p} | ${gruende[p]} | ${ergebnis} | ${e.kennzahl ?? '–'} | ${e.dauer} s${e.wartezeit ? ` (+ ${e.wartezeit} s gewartet)` : ''} | ${protokoll} |`
}
const md = [
  `# Fertig-Gate ${zeit}`,
  '',
  `Zweig: ${zweig || '(losgelöst)'} · Stand ${git('rev-parse', '--short', 'HEAD').trim()} · ${leicht ? `Stufe leicht · seit grünem Gate ${new Date(leicht.eintrag.zeit).toISOString()} (${leicht.eintrag.bericht})` : `Basis ${a.basis}`} · ${dateien.size} geänderte Datei(en) · Rechnerlast ${lastStart} → ${last()}${ports ? ` · e2e-Ports ${ports.E2E_PORT}/${ports.E2E_DRUPAL_PORT}` : ''}`,
  ...(leicht ? ['', `Stufe leicht: npm test, Bau, tokens- und app-Job und Smoke voll; ${wirkungText()}${wirkung === 'alle' && wirkungGruende[0] ? ` (${wirkungGruende[0]})` : ''}. bilder, modul, pixel nach den Dateien seit dem grünen Gate. Vor dem Push immer voll: \`npm run pruefen:alles -- --ohne-cache\`.`] : []),
  ...(leichtRueckfall ? ['', `Stufe leicht nicht möglich: ${leichtRueckfall} — volle Auswahl gegen ${a.basis}.`] : []),
  ...(gemerkt ? ['', `Ganz grüner Stand gemerkt in ${gemerkt} (Grundlage für \`--leicht\`).`] : []),
  ...(Object.keys(warteSek).length ? ['', `Warteschlange (${SPERRDATEI}): ${Object.values(warteSek).reduce((x, y) => x + y, 0)} s gewartet, bevor die schweren Stufen starteten${uebernahme ? ` · verwaiste Sperre von ${uebernahme.worktree} · ${uebernahme.pruefung} übernommen (${uebernahme.grund})` : ''}. Die Dauer je Prüfung zählt ohne Wartezeit.`] : []),
  ...(ausCache.length ? ['', `Aus Cache (grün mit denselben Eingaben in den letzten 24 h): ${ausCache.join(', ')}. Vor dem Merge immer \`npm run pruefen:alles -- --ohne-cache\`.`] : []),
  ...(a['ohne-cache'] ? ['', 'Ohne Cache geprüft (--ohne-cache).'] : []),
  ...(nur.size ? ['', `Nur frisch geprüft: ${[...nur].join(', ')} (--nur); die übrigen nur aus dem Cache.`] : []),
  ...(wiederholungen.length ? ['', ...wiederholungen.map((w) => `↻ Wiederholt: ${w.pruefung} wegen ${w.ursache}${w.seiten ? ` (${w.seiten} Seite(n))` : ''} → ${w.ergebnis} · Protokolle ${w.protokolle.map((x) => path.relative(WURZEL, x)).join(' und ')}`)] : []),
  ...(Number(lastStart) > 40 && ergebnisse.ci?.ausgang ? ['', `> Hinweis: Rechnerlast beim Start ${lastStart}. Zeitüberschreitungen in CI sind dann oft Last, kein Code-Befund — den roten Test einzeln wiederholen, bevor etwas geändert wird.`] : []),
  '',
  `**Gesamt: ${u.gruen ? 'GRÜN' : `ROT — ${u.rot.join(', ')}`}**`,
  ...(u.haltepunkt ? ['', '> **HALTEPUNKT (E6):** Der Pixelvergleich zeigt Unterschiede oder unklare Seiten auf der Website. Anhalten, Frank die Seiten zeigen (Bericht unter pixel/), auch wenn die Änderung gewollt ist.'] : []),
  '',
  '| Prüfung | Grund | Ergebnis | Kennzahl | Dauer | Protokoll |',
  '|---|---|---|---|---|---|',
  ...['vorab', ...PRUEFUNGEN].filter((p) => ergebnisse[p]).map(zeile),
  '',
  '## Beleg für den Commit-Rumpf',
  ...['vorab', ...PRUEFUNGEN].filter((p) => ergebnisse[p]?.kennzahl).map((p) => `- ${BEFEHL[p].split(' -- ')[0]}: ${ergebnisse[p].kennzahl}`),
  '',
].join('\n')
writeFileSync(path.join(aus, 'bericht.md'), md)
writeFileSync(path.join(aus, 'bericht.json'), JSON.stringify({ zeit, basis: a.basis, stufe: leicht ? 'leicht' : 'voll', ...(leicht ? { seitGruen: { zeit: leicht.eintrag.zeit, bericht: leicht.eintrag.bericht }, wirkung, wirkungGruende } : {}), ...(leichtRueckfall ? { leichtRueckfall } : {}), gemerkt, dateien: [...dateien], gruende, ports, wiederholungen, cache: { datei: CACHE, ohneCache: a['ohne-cache'], nur: [...nur], ausCache }, warteschlange: { datei: SPERRDATEI, gewartet: warteSek, uebernommen: uebernahme }, ergebnisse, urteil: u }, null, 2) + '\n')
console.log(`\n${u.gruen ? '✓ GRÜN' : `✗ ROT — ${u.rot.join(', ')}`}${u.haltepunkt ? ' · HALTEPUNKT Website-Unterschiede' : ''}`)
console.log(`Bericht: ${path.relative(WURZEL, path.join(aus, 'bericht.md'))}`)
process.exit(u.gruen ? 0 : 1)

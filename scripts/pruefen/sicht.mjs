#!/usr/bin/env node
// ==========================================================================
// pruefen:sicht — klar erkennbare grafische Fehler auf DDEV oder Produktion
//
//   npm run pruefen:sicht                      alle Seiten, alle Breiten
//        [-- --ziel ddev|produktion] [--nur <muster>] [--seiten <datei>] [--breite 390 --breite 1440]
//        [--css <styles.css>] [--alle-zeigen] [--parallel 4]
//        [--bestand-schreiben] [--ausgabe <ordner>]
//
// Misst jede deutsche und englische Seite (lib/sicht-messen.mjs): klebt Text am
// Fensterrand, sitzt eine Überschrift neben der Seitenkante, überlappt,
// verschwindet oder bricht Text falsch, rollt die Seite quer, fehlt ein Bild?
// Bekannte Fehler stehen je Ziel in sicht-bestand*.json; rot wird nur, was neu ist
// (lib/sicht-bestand.mjs). --css prüft eine gebaute styles.css, bevor sie ins
// Theme kommt. Ob die Regeln noch greifen: npm run pruefen:sicht-selbsttest.
//
// Ändert nichts an Website, Theme oder Datenbank. Findet nur, was sich messen
// lässt: Die Durchsicht ganzer Seiten durch einen Menschen oder unbefangenen
// Prüfer ersetzt sie nicht.
//
// Ausgang: 0 nichts Neues · 1 neue Fehler · 2 Aufruf oder Ansichten gescheitert
// (dann gilt das Ergebnis nicht). Bericht: .pruefen/sicht-<zeit>/bericht.json
// ==========================================================================
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { lade } from './lib/einstellungen.mjs'
import { seiten, SQL_EN } from './lib/seiten.mjs'
import { chromium } from './lib/browser.mjs'
import { nimm } from './lib/sperre.mjs'
import { messeAnsicht, oeffneSicht } from './lib/sicht-ansicht.mjs'
import { sammle } from './lib/sicht-seiten.mjs'
import { ausBefunden, behoben, gruppiere, vergleiche } from './lib/sicht-bestand.mjs'

// Auch Breiten zwischen und über den Umbruchstellen: Der Anlass (13.12.2026)
// war nur ab 1700 px zu sehen.
const BREITEN = [320, 390, 768, 1024, 1280, 1440, 1600, 1700, 1920, 2000, 2560]
// Je Ziel ein Bestand: Inhalte und Theme-Stand unterscheiden sich
const ZIELE = {
  ddev: { feld: 'ddevUrl', bestand: './sicht-bestand.json' },
  produktion: { feld: 'produktionUrl', bestand: './sicht-bestand-produktion.json' },
}

let a
try {
  a = parseArgs({
    options: {
      ziel: { type: 'string', default: 'ddev' },
      nur: { type: 'string' },
      seiten: { type: 'string' },
      breite: { type: 'string', multiple: true },
      css: { type: 'string' },
      'alle-zeigen': { type: 'boolean', default: false },
      'bestand-schreiben': { type: 'boolean', default: false },
      parallel: { type: 'string', default: '4' },
      ausgabe: { type: 'string' },
    },
  }).values
} catch (f) { console.error(f.message); process.exit(2) }

const ende = (text) => { console.error(text); process.exit(2) }
if (!Object.hasOwn(ZIELE, a.ziel)) ende(`--ziel kennt nur: ${Object.keys(ZIELE).join(', ')}`)
const BESTAND = fileURLToPath(new URL(ZIELE[a.ziel].bestand, import.meta.url))
const breiten = (a.breite ?? BREITEN).map(Number)
if (breiten.some((b) => !Number.isInteger(b) || b < 200)) ende('--breite erwartet ganze Pixelwerte.')
const teil = Boolean(a.nur || a.seiten || a.breite)
if (a['bestand-schreiben'] && (teil || a.css)) ende('--bestand-schreiben nur mit allen Seiten, allen Breiten und der ausgelieferten CSS.')
if (a.css && a.ziel === 'produktion') ende('--css geht nur auf DDEV: Die Produktion bündelt ihre CSS, ein Ersatz bliebe wirkungslos.')
if (a.css && !existsSync(a.css)) ende(`CSS nicht gefunden: ${a.css}`)

const einst = lade()
// { seiten: zuletzt geprüfte Seiten, fehler: siehe lib/sicht-bestand.mjs }
const bestand = existsSync(BESTAND) ? JSON.parse(readFileSync(BESTAND, 'utf8')) : { seiten: [], fehler: {} }
const basis = einst[ZIELE[a.ziel].feld]
if (!basis) ende(`In einstellungen.json fehlt ${ZIELE[a.ziel].feld}.`)
const browser = await chromium().launch()

// Alle verlinkten Seiten, auf DDEV dazu die unverlinkten aus der Datenbank
async function seitenliste () {
  if (a.seiten) return { seiten: seiten(einst, { datei: a.seiten }), tot: [], weiter: [], verschwunden: [], ausgeschlossen: [] }
  const kontext = await browser.newContext({ baseURL: basis, ignoreHTTPSErrors: true })
  const hole = async (pfad) => {
    const r = await kontext.request.get(pfad, { timeout: 60000 })
    return { status: r.status(), html: await r.text(), ziel: r.url() }
  }
  const ausDatenbank = a.ziel === 'ddev' ? [...seiten(einst), ...seiten(einst, { sql: SQL_EN })] : []
  const ergebnis = await sammle(hole, { start: ['/', '/en', ...ausDatenbank], frueher: bestand.seiten, basis, ausschluss: einst.seitenAusschluss })
  await kontext.close()
  return ergebnis
}
let umfang
try { umfang = await seitenliste() } catch (f) { ende(`Seitenliste nicht lesbar (${basis} erreichbar?): ${f.message.split('\n')[0]}`) }
const { tot, weiter, verschwunden, ausgeschlossen } = umfang
let liste = umfang.seiten
if (a.nur) liste = liste.filter((s) => new RegExp(a.nur).test(s))
if (!liste.length) ende('Keine Seiten zu prüfen.')

// Ein voller Lauf belastet den Rechner wie ein Fertig-Gate: hinten anstellen
const zweig = () => { try { return execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { encoding: 'utf8' }).trim() } catch { return '?' } }
const sperre = teil ? null : await nimm({ wer: { worktree: path.basename(process.cwd()), zweig: zweig(), pruefung: 'sicht' } })

const start = Date.now()
const css = a.css ? readFileSync(a.css, 'utf8') : null
const faelle = liste.flatMap((seite) => breiten.map((breite) => ({ seite, breite })))
const gesamt = faelle.length
const befunde = []
const gescheitert = []
const kontrast = { gemessen: 0, unbestimmbar: 0, verdeckt: 0 }
let fertig = 0
let ohneErsatz = 0

async function arbeiter () {
  const s = await oeffneSicht(browser, einst, { css, basis })
  for (let fall; (fall = faelle.shift());) {
    try {
      const m = await messeAnsicht(s.seite, fall.seite, fall.breite)
      befunde.push(...m.befunde)
      for (const k in kontrast) kontrast[k] += m.kontrast[k]
    } catch (f) { gescheitert.push({ ...fall, fehler: f.message.split('\n')[0].slice(0, 120) }) }
    process.stderr.write(`\rSichtprüfung: ${++fertig}/${gesamt}`)
  }
  if (css !== null && !s.ersetzt()) ohneErsatz++
  await s.schliesse()
}
const anzahl = Math.min(Math.max(1, Number(a.parallel) || 1), gesamt)
await Promise.all(Array.from({ length: anzahl }, arbeiter))
// Unter Last antwortet DDEV vereinzelt zu spät (14.12.2026: 2 von 1.199): einmal
// in Ruhe und nacheinander wiederholen. Scheitert es wieder, gilt der Lauf nicht.
if (gescheitert.length) {
  faelle.push(...gescheitert.splice(0).map(({ seite, breite }) => ({ seite, breite })))
  fertig -= faelle.length
  await arbeiter()
}
await browser.close()
sperre?.gib()
process.stderr.write('\n')

befunde.sort((x, y) => x.seite.localeCompare(y.seite) || x.breite - y.breite)
const { neu, bekannt } = vergleiche(befunde, bestand.fehler)
const summe = (l) => l.reduce((n, w) => n + w.anzahl, 0)
const weg = gescheitert.length ? [] : behoben(befunde, bestand.fehler, { seiten: liste, breiten })

const zeile = (g) => `  ${String(g.anzahl).padStart(3)}× ${g.regel}${g.text ? ` · „${g.text}“` : ''} · ${g.stelle}${g.wert === '' ? '' : ` · ${g.wert}`}\n       ${g.breiten.join(', ')} px · ${g.seiten.slice(0, 3).join(' ')}${g.seiten.length > 3 ? ` und ${g.seiten.length - 3} weitere` : ''}`
console.log(`${basis}: ${liste.length} Seiten × ${breiten.length} Breiten = ${gesamt} Ansichten · ${Math.round((Date.now() - start) / 1000)} s${a.css ? ` · mit ${a.css}` : ''}`)
console.log(`Neu: ${neu.length} · bekannt: ${bekannt.length} · aus dem Bestand behoben: ${summe(weg)}`)
const zeige = gruppiere(a['alle-zeigen'] ? befunde : neu)
if (zeige.length) console.log((a['alle-zeigen'] ? '\nAlle Befunde:\n' : '\nNeu:\n') + zeige.slice(0, 60).map(zeile).join('\n') + (zeige.length > 60 ? `\n  … ${zeige.length - 60} weitere im Bericht` : ''))

const zeit = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15)
const aus = path.resolve(a.ausgabe ?? `.pruefen/sicht-${zeit}`)
mkdirSync(aus, { recursive: true })
writeFileSync(path.join(aus, 'bericht.json'), JSON.stringify({ ziel: basis, css: a.css ?? null, seiten: liste, breiten, gescheitert, neu, bekannt, behoben: weg, kontrast, toteVerweise: tot, weiter, verschwunden, ausgeschlossen }, null, 1))
console.log(`\nKontrast: ${kontrast.gemessen} Textstellen gemessen, ${kontrast.unbestimmbar} über Foto oder Verlauf nicht bestimmbar, ${kontrast.verdeckt} verdeckt oder im Wischband außerhalb des Fensters`)
if (ausgeschlossen.length) console.log(`Nach seitenAusschluss nicht geprüft: ${ausgeschlossen.join(' ')}`)
if (verschwunden.length) console.log(`Früher geprüft, jetzt nicht mehr erreichbar: ${verschwunden.join(' ')}`)
if (weiter.length) console.log(`Weiterleitungen, geprüft ist das Ziel: ${weiter.map((w) => `${w.pfad} → ${w.ziel}`).join(' · ')}`)
if (tot.length) console.log(`\nNebenbei: ${tot.length} Verweise führen ins Leere (Inhalt, macht die Prüfung nicht rot):\n${tot.map((t) => `  ${t.status} ${t.pfad} · steht auf ${t.von}`).join('\n')}`)
console.log(`\nBericht: ${path.relative(process.cwd(), path.join(aus, 'bericht.json'))}`)

if (gescheitert.length) ende(`Ergebnis gilt nicht: ${gescheitert.length} Ansichten nicht geprüft, z. B. ${gescheitert.slice(0, 3).map((g) => `${g.seite} (${g.breite} px, ${g.fehler})`).join(' · ')}`)
if (ohneErsatz) ende('Ergebnis gilt nicht: styles.css wurde nicht ersetzt, cssRoute in einstellungen.json prüfen.')
if (a['bestand-schreiben']) {
  writeFileSync(BESTAND, JSON.stringify({ seiten: liste, fehler: ausBefunden(befunde) }, null, 1) + '\n')
  console.log(`Bestand geschrieben: ${befunde.length} Befunde (${neu.length} dazu, ${summe(weg)} weg). Neue Einträge vor dem Commit einzeln begründen.`)
  process.exit(0)
}
if (weg.length) console.log('Behobene Fehler stehen noch im Bestand: --bestand-schreiben, damit sie nicht unbemerkt zurückkommen.')
process.exit(neu.length ? 1 : 0)

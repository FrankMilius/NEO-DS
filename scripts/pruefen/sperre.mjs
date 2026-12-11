#!/usr/bin/env node
// ==========================================================================
// pruefen:sperre — Warteschlange der Fertig-Gates anzeigen (I32 Phase 2)
//
//   npm run pruefen:sperre                 wer hält die Sperre, seit wann
//   npm run pruefen:sperre -- --freigeben  Sperre löschen (nur wenn sie hängt)
//
// Eine verwaiste Sperre (Prozess tot oder Herzschlag älter als 10 min)
// übernimmt das nächste Gate von selbst; --freigeben ist für den Fall, dass
// ein Gate nicht warten soll, bis die Frist abläuft. Hält ein lebendes Gate
// die Sperre, verweigert --freigeben ohne --erzwingen.
// Ausgang: 0 · 1 Sperre gehalten und nicht freigegeben · 2 Aufruf.
// ==========================================================================
import { unlinkSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { inhaber, verwaist, SPERRDATEI } from './lib/sperre.mjs'

let a
try {
  ;({ values: a } = parseArgs({ options: { freigeben: { type: 'boolean', default: false }, erzwingen: { type: 'boolean', default: false } } }))
} catch (f) { console.error(`Aufruf: ${f.message}`); process.exit(2) }

const s = inhaber()
if (!s) { console.log(`Keine Sperre (${SPERRDATEI}).`); process.exit(0) }
const seit = (t) => `${Math.round((Date.now() - t) / 1000)} s`
const grund = verwaist(s)
console.log(`Sperre ${SPERRDATEI}`)
console.log(`  Worktree  ${s.worktree}`)
console.log(`  Zweig     ${s.zweig ?? '?'}`)
console.log(`  Prüfung   ${s.pruefung}`)
console.log(`  Prozess   ${s.pid} auf ${s.host}`)
console.log(`  seit      ${seit(s.start)} · letzter Herzschlag vor ${seit(s.herzschlag)}`)
console.log(`  Zustand   ${grund ? `verwaist (${grund}) — das nächste Gate übernimmt sie` : 'aktiv'}`)
if (!a.freigeben) process.exit(0)
if (!grund && !a.erzwingen) {
  console.error('Das Gate lebt noch; Freigabe nur mit --erzwingen (dann laufen zwei Gates gleichzeitig).')
  process.exit(1)
}
unlinkSync(SPERRDATEI)
console.log('Sperre freigegeben.')

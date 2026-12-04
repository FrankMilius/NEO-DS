---
name: fertig-pruefen
description: Fertig-Gate vor jeder Fertigmeldung und vor dem Zweig-Commit „(…, Freigabe ausstehend)“ — je Phase leicht (--leicht), vor dem Push voll (--ohne-cache); führt mit npm run pruefen:alles alle nötigen Prüfungen aus (npm test, ci:lokal mit e2e, Bildvergleich, Pixelvergleich der Website, Modul-e2e; Auswahl nach Änderungen), hält bei Website-Unterschieden an und lässt die Fertigmeldung danach vom Widersacher widerlegen. Ein Bericht statt fünf Einzelläufen.
---

# Fertig prüfen

Eine Phase ist erst fertig, wenn ein **frischer** Lauf es belegt und jemand
ohne Kenntnis des Wegs versucht hat, es zu widerlegen. Dieser Skill macht
beides in einem Durchgang.

## 1 · Gate laufen lassen

```bash
npm run pruefen:alles -- --leicht --nur-zeigen   # erst ansehen, was laufen wird (baut styles.css, um die Wirkung zu zeigen)
npm run pruefen:alles -- --leicht                # je Phase (im Hintergrund)
npm run pruefen:alles -- --ohne-cache            # vor dem Push und vor dem Commit der letzten Phase: voll, alles frisch
```

**Wann leicht, wann voll** (Entscheidung Frank 04.12.2026, I33):

| Lage | Befehl |
|---|---|
| Phase fertig melden, Zweig-Commit einer Phase | `--leicht` |
| Zweig-Commit der **letzten** Phase eines Plans, vor dem Push, vor dem Merge | `--ohne-cache` (voll) |
| Bericht sagt „leicht nicht möglich: …“ | nichts tun — es lief schon voll gegen die Basis |

Leicht vergleicht mit dem letzten **ganz grünen** Gate dieses Worktrees
(`.pruefen/letztes-gruen/`): npm test, Bau, vorab, tokens- und app-Job und
Smoke voll, Wirkung nur der betroffenen Komponenten, bilder/modul/pixel nach
den Dateien seither. Ein leichtes Grün gilt sonst nie als volles. Kein gemerkter
Stand, anderer Zweig, älter als 24 h oder sonst unbrauchbar: Rückfall auf
die volle Auswahl (Gründe: `scripts/pruefen/README.md`, „Stufe leicht“).
Ausnahme: Trifft die Wirkungs-Auswahl ohnehin „alle“, ist der ci-Lauf
derselbe wie voll und zählt auch so.

Ohne `--leicht` richtet sich die Auswahl nach den Änderungen gegen `main`; `--alle` erzwingt
alle fünf, `--ohne <prüfung>` lässt eine weg — nur mit Grund, und der Grund
gehört in die Fertigmeldung. **Ist das lokale `main` älter als
`origin/main`, immer `--basis origin/main`** (nicht `main` umschalten oder
aktualisieren — das macht Frank). Den Lauf im Hintergrund starten und nicht
nebenher an Dateien weiterarbeiten: Ändert sich eine Eingabe während der
Prüfung, merkt das Gate das Ergebnis nicht.

Was das Gate seit I32 (03.12.2026) selbst erledigt — nicht nachbauen,
nicht umgehen:

- **Ergebnis-Speicher:** Eine Prüfung, die mit genau denselben Eingaben in
  den letzten 24 h grün war, meldet „grün (aus Cache: <Bericht>)“, ohne neu zu
  laufen. Derselbe Stand noch einmal dauert Sekunden statt ~16 min. Das ist
  ein gültiger Beleg für einen Phasen-Commit: Kennzahl **mit** „aus Cache“
  und dem Ursprungsbericht in den Rumpf. **Vor dem Push und dem Merge
  (Abschlusslauf aller Phasen) immer `--ohne-cache`** — der Speicher kennt
  z. B. die Drupal-Datenbank nicht.
- **Stufe vorab (seit I33, 04.12.2026):** Vor den schweren Stufen prüft der tokens-Job (8 s), ob
  Erzeugnisse veraltet sind. Rot: die schweren Stufen entfallen mit dem
  Schritt — Erzeugnis neu erzeugen (`npm run tokens`, `specs`, `registry` …),
  dann das Gate neu.
- **Warteschlange:** Läuft ein Gate in einem anderen Worktree, trotzdem
  starten. Die schweren Stufen warten von selbst („wartet auf …“); nie die
  Sperre freigeben oder ein fremdes Gate abbrechen.
- **Eigene Ports** je Lauf ab 3100; der Bericht nennt sie.
- **Umgebungsfehler einmal wiederholt:** belegter Port, Rechnerlast über 30
  (nur Zeitüberschreitungen), DDEV nicht erreichbar. Die Kennzahl heißt
  dann „grün nach Wiederholung (…)“ — so in den Rumpf übernehmen.

`pruefen:modul` ändert Drupal (App im Modul, Test-Themes) — das ist im
Ablauf vorgesehen. Bricht es mit Ausgang 2 ab (Zweig passt nicht), nennt es
den Umschaltbefehl: **nicht selbst umschalten**, Frank fragen.

## 2 · Bericht lesen

`.pruefen/fertig-<zeit>/bericht.md`: Gesamturteil, je Prüfung Grund,
Ergebnis, Kennzahl, Dauer, Protokoll.

- **ROT:** nicht melden, sondern `systematic-debugging` an der ersten roten
  Prüfung (Protokoll daneben). Danach das Gate erneut — ganz, nicht nur die
  rote Prüfung, weil eine Korrektur Nachbarn trifft (der Speicher macht den
  Rest billig).
- **„rot auch nach Wiederholung (Port belegt / Rechnerlast / DDEV …)“:** Die
  Umgebung ist zweimal gescheitert — kein Code-Befund, aber auch nicht grün.
  Ursache ansehen (`npm run pruefen:sperre`, `lsof -i :<port>`, `uptime`,
  `ddev describe`), nichts Fremdes beenden; ist sie nicht von selbst weg,
  Frank sagen, was die Umgebung blockiert. Dann das Gate neu.
- **HALTEPUNKT (E6):** Der Pixelvergleich zeigt Unterschiede auf der Website.
  **Sofort anhalten** und Frank die Seiten zeigen (Bilder unter `pixel/`),
  zusammen mit der Frage, ob die Phase laut `STAND.md` die Website ändern
  darf. Auch bei gewollter Änderung entscheidet Frank.
- **GRÜN:** weiter mit 3.

## 3 · Widersacher

Die Fertigmeldung als **eine** Behauptung formulieren, mit den Kennzahlen aus
„Beleg für den Commit-Rumpf“ — z. B. „Phase 2 von E4 ist fertig: npm test 214
passed, ci:lokal 25 Schritte grün, Website 0 von 71 Seiten verändert“.
Dann den Subagenten `widersacher` mit **nur dieser Behauptung** und dem Pfad
des Berichts starten, nicht mit dem Weg dorthin.

- Widerlegt: Befund beheben, zurück zu 1.
- Nicht widerlegt: melden — Behauptung, Kennzahlen, Pfad des Berichts, und
  was der Widersacher geprüft hat.

## 4 · Weiter

Vor dem Zweig-Commit gilt der Haltepunkt aus `/phase`: Überschrift, Dateien
und die Kennzahlen aus dem Bericht vorlegen; der Schutz-Hook fragt dann
nach. Die Kennzahlen gehören in den Commit-Rumpf.

## Verwandt

`/phase` (ruft diesen Skill als Prüfschranke) · `/widersacher` ·
`verification-before-completion` · `scripts/pruefen/README.md`

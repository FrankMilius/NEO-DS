# Prüfwerkzeuge (`scripts/pruefen/`)

Vier Prüfungen, die bisher nur im Protokoll lebten, als feste npm-Befehle
(Roadmap E3, 21.10.2026), dazu das Fertig-Gate `pruefen:alles`, das sie
zusammenführt (E4). Agenten rufen sie auf, statt sie neu zu schreiben.
Pixel, Gegenprobe und Bilder ändern nichts an der Website: Sie ersetzen die
CSS nur im Prüfbrowser. **`pruefen:modul` ändert Drupal:** Es ersetzt die App
im Modul und löscht Test-Themes (siehe dort). Ausgaben landen unter
`.pruefen/` (nicht versioniert).

| Befehl | Frage | Dauer (21.10.2026) |
|---|---|---|
| `npm run pruefen:pixel` | Sieht eine CSS-Änderung auf den DDEV-Seiten anders aus? | 5–10 min |
| `npm run pruefen:sicht` | Hat die Website klar erkennbare grafische Fehler, die es bisher nicht gab? | ~7 min (14.12.2026) |
| `npm run pruefen:gegenprobe` | Wirkt eine Setzung (Token) überhaupt auf die Bauteile? | ~10 s |
| `npm run pruefen:bilder` | Stimmen die Arenen der Konfig-App mit den Referenzbildern? | ~30 s |
| `npm run pruefen:modul` | Läuft die App im DRUPAL11-Modul gegen echtes Drupal? | ~1 min |

Ausgang aller Befehle: **0** in Ordnung · **1** Befund (Unterschied,
wirkungslos, Test rot) · **2** Vorprüfung oder Aufruf gescheitert — der Grund
steht in der letzten Ausgabe.

## `pruefen:alles` — Fertig-Gate (E4)

```bash
npm run pruefen:alles -- --nur-zeigen   # Auswahl ansehen
npm run pruefen:alles                   # laufen lassen
#   [--alle] [--ohne modul --ohne bilder] [--basis main] [--ausgabe <ordner>]
#   [--gleichzeitig] [--pixel-erzwingen] [--ohne-cache] [--nur ci] [--leicht]
npm run pruefen:alles -- --leicht       # je Phase: nur, was sich seit dem letzten Grün geändert hat
npm run pruefen:alles -- --ohne-cache   # vor dem Push, vor dem Merge und vor dem Commit der letzten Phase: alles frisch
```

Wählt nach den Änderungen gegen `main` (Zweig + nicht Committetes, ohne
`STAND.md`). Ist das lokale `main` älter als `origin/main`, mit
`--basis origin/main` laufen lassen, sonst zählt das Gate fremde Änderungen
mit und wählt mehr Prüfungen als nötig:

| Geändert | npm test | ci:lokal --e2e | bilder | pixel | modul |
|---|---|---|---|---|---|
| nur `.claude/`, `docs/`, `specs/`, `*.md` (überall) | ✓ | | | | |
| Skripte, `package.json`, Sonstiges | ✓ | ✓ | | | |
| `apps/theme-configurator/`, `packages/` | ✓ | ✓ | ✓ | | ✓ |
| `scss/`, `data/design-tokens.json`, `data/*-recipe.json`, `scripts/generate-tokens*`, `package-lock.json`, `styles.css` | ✓ | ✓ | ✓ | ✓ | ✓ |

`npm test` lässt sich nicht abwählen. Eine unbekannte `--basis` bricht ab
(Ausgang 2), statt still nur den Arbeitsstand zu prüfen. **Unabhängig von
der Auswahl** vergleicht das Gate nach dem Bau die `styles.css` mit der
ausgelieferten: weicht sie ab, kommt der Pixelvergleich dazu.

Nacheinander (Standard): `build:css` → `npm test` → `ci:lokal --e2e` →
`pruefen:bilder --bauen` → `pruefen:modul` → `pruefen:pixel` (seit I32:
`pruefen:modul` leert den Drupal-Cache; der Pixelvergleich misst danach,
sonst passt sein gemerkter HTML-Fingerabdruck im nächsten Lauf nicht). Nach einer
roten Prüfung unter test/ci/bilder entfallen die folgenden davon;
`pruefen:modul` entfällt, wenn `npm test` oder CI rot sind.

- **Pixelvergleich** prüft eine eingefrorene Kopie des frischen Baus gegen die
  ausgelieferte `styles.css` von neo_fe. **Sind beide byte-gleich, entfällt er
  als grün** („kein Unterschied möglich“) — sonst fände er nur Rauschen
  (`/produkte/workplace`). Erzwingen: `--pixel-erzwingen`.
- **`--gleichzeitig`** lässt den Pixelvergleich neben test/ci/bilder laufen.
  Im Probelauf vom 21.10.2026 war das nicht schneller: CI brauchte unter der
  Last 761 s statt ~263 s (gesamt ~15 min). Im leichten Gate (I33 Phase 4,
  04.12.2026, Probe in `_story-gallery.scss`, gleicher Vergleichsstand,
  `--ohne-cache`, abwechselnd, Last der letzten Minute beim Start unter 8):
  gleichzeitig 565 und 649 s, nacheinander 759 und 768 s — 20,5 % schneller.
  Der Pixelvergleich brauchte neben ci 467 und 541 s statt 328 und 340 s, und
  beide gleichzeitigen Läufe endeten rot durch Rauschen auf
  `/produkte/workplace` (0 von 98, „unklar“). Nacheinander kam das am selben
  Tag einmal in fünf Läufen vor — bei so wenigen Läufen ein Hinweis, kein
  Beleg für eine Ursache. Ein rotes Gate merkt keinen Stand für das nächste
  leichte. Darum bleibt nacheinander Standard (Entscheidung Frank
  04.12.2026); `"leichtGleichzeitig": true` in `einstellungen.lokal.json`
  schaltet es für das leichte Gate ein (`gleichzeitig` in `lib/auswahl.mjs`).
  Die Einstellungen gehen in die Schlüssel von pixel und modul ein: Wer den
  Wert setzt, lässt beide einmal neu laufen — in `einstellungen.json` stünde
  das für alle Arbeitsplätze zugleich an.
- **Dauer (I05, 03.11.2026, nacheinander, alle fünf grün):** test 16 s,
  ci 563 s (25 Schritte, vorher 27 in 794–1013 s), bilder 35 s, pixel 236 s,
  modul 58 s — gesamt 910 s. Schläft der Rechner während des Laufs (Akku,
  Deckel zu), melden Tests Zeitüberschreitungen nach Minuten: vorher
  `pmset -g log` ansehen, nicht die Zeitgrenze anheben.
- **Dauer (I32, 03.12.2026, `--alle`):** frisch rund 16 min (ci 525 s,
  pixel 300–330 s, modul 65 s, bilder 24 s, test 18 s); derselbe Stand
  noch einmal aus dem Ergebnis-Speicher 3 s; nach einer Textänderung nur
  `test` und `ci` neu. In I29 kosteten 15 Gates 4 h 11 min, 9 davon nur
  wegen der Umgebung rot.

Ausgang **0** alles grün, **1** sonst. Zeigt der Pixelvergleich geänderte
oder unklare Seiten, steht im Bericht **HALTEPUNKT** (E6) — auch wenn er
wegen eines Seitenfehlers mit Ausgang 2 endet: anhalten, Frank die Seiten
zeigen. Kennzahlen nennen fehlgeschlagene und wackelnde Tests mit.
Bericht `.pruefen/fertig-<zeit>/bericht.md` mit Kennzahlen „für den
Commit-Rumpf“, `bericht.json`, je Prüfung ein Protokoll. Der Skill
`/fertig-pruefen` ruft das Gate und danach den Widersacher.

### Ergebnis-Cache (I32, 03.12.2026)

Hat eine Prüfung mit **genau denselben Eingaben** in den letzten 24 h grün
gemeldet, läuft sie nicht neu: Der Bericht zeigt „grün (aus Cache)“ mit der
alten Kennzahl und dem Bericht, aus dem sie stammt. Rote Ergebnisse werden
nie gemerkt. Speicher: `.pruefen/cache.json` im Worktree (`lib/cache.mjs`).

| Prüfung | Schlüssel (sha256 über) |
|---|---|
| `test`, `ci` | Inhalt des Worktrees: alle versionierten und neuen, nicht ignorierten Dateien samt Pfad, wie sie auf der Platte liegen (ohne die Datumszeile von `tokens.generated.js`, die das Gate selbst schreibt); Node-Version; `node_modules/.package-lock.json` der Wurzel und der App |
| `bilder` | dazu Name und Kennung des Docker-Abbilds, Docker-Volumes |
| `modul` | dazu Inhalt von DRUPAL11 (ohne die Kopien, die `pruefen:modul` selbst ins Modul schreibt) und von neo_fe, Einstellungen |
| `pixel` | statt des Worktrees: ausgelieferte und frisch gebaute `styles.css`, Seitenliste, Breiten, Einstellungen, HTML-Fingerabdruck aller Seiten (ohne `form_build_id`, `form_token`, View-Kennungen, `nonce` und ohne die Kennung hinter CSS- und JS-Adressen, die `drush cr` neu setzt), Inhalt von neo_fe, `scripts/pruefen/`, Node-Version, Paketstände |

- **Vor dem Push, vor dem Merge und vor dem Zweig-Commit der letzten Phase
  immer `--ohne-cache`** (Entscheidung Frank 03.12.2026, ergänzt 04.12.2026, I33):
  Was der Schlüssel nicht kennt, etwa Bilddateien in DDEV oder ein
  zeitabhängiger Test, kann sonst falsch grün bleiben.
- `--nur ci` prüft `ci` frisch und nimmt die übrigen nur aus dem Cache; was
  dort nicht passt, entfällt (und zählt als rot).
- Nur Text geändert (`specs/`, `*.md`): `test` und `ci` laufen neu (soweit gewählt), `pixel`
  kommt aus dem Cache. Eine Änderung, die die `styles.css` ändert, lässt
  alle neu laufen.
- Der Schlüssel wird vor **und** nach der Prüfung berechnet; gemerkt wird
  nur, wenn beide gleich sind (sonst: „Eingaben haben sich während der
  Prüfung geändert — Ergebnis nicht gemerkt“).
- Grenzen — der Schlüssel kennt nicht: den Datenbankstand von DRUPAL11
  (`modul`), Bilddateien in DDEV (`pixel`), Umgebungsvariablen wie
  `NODE_OPTIONS` oder `TZ`, die installierten Playwright-Browser und den
  Inhalt hinter einem Verweis auf ein Verzeichnis. Darum vor dem Merge
  `--ohne-cache`.

### Stufe leicht (I33 Phase 3, 04.12.2026)

`--leicht` wählt die Dateien **seit dem letzten ganz grünen Gate dieses
Worktrees** statt gegen die Basis. Jeder ganz grüne Lauf (leicht oder voll,
ohne `--ohne`, Baum während des Laufs unverändert) merkt seinen Stand in
`.pruefen/letztes-gruen/` (`lib/stand.mjs`): Pfade mit Inhalts-Hash, die
geprüfte `styles.css` und `design-tokens.json`. Kein Stand, älter als 24 h
oder anderer Zweig: volle Auswahl gegen die Basis, der Grund steht im Bericht.

Leicht heißt: `npm test`, Bau, tokens- und app-Job und Smoke laufen **voll**;
die **Wirkungsprüfung** misst nur die betroffenen Komponenten
(`lib/wirkung-auswahl.mjs`, alte gegen neue `styles.css`;
`WIRKUNG_KOMPONENTEN=a,b`, `keine` = keine). `bilder`, `modul` und `pixel`
wählen nach den Dateien seit dem grünen Gate; der Pixelvergleich kommt wie
immer dazu, sobald `styles.css` von der ausgelieferten abweicht. Ergibt die
Auswahl „alle“, ist der ci-Lauf derselbe wie voll und zählt im Cache auch so;
sonst hat ci im leichten Lauf einen eigenen Cache-Schlüssel (Stufe und
Wirkungsliste) — ein leichtes Grün gilt nie als volles. Der Bericht nennt
Stufe, Vergleichsstand und „Wirkung n von N“. Vor dem Push immer voll mit
`--ohne-cache`.

Ebenfalls Rückfall: losgelöster Kopf (kein Zweig), Stand-Zeit in der Zukunft,
unbrauchbares `stand.json`. Bewusst so (Widersacher 04.12.2026): Jeder ganz
grüne Lauf erneuert die 24 h, auch ein leichter — eine Kette leichter Läufe
vergleicht immer mit dem letzten Grün, nie mit der Basis; das fängt das volle
Gate vor dem Push. `--nur-zeigen --leicht` baut `styles.css`, um die Wirkung
zeigen zu können.

### Stufe vorab: veraltete Erzeugnisse zuerst (I33 Phase 5, 04.12.2026)

Ist eine schwere Stufe gewählt (ci, bilder, pixel, modul), läuft nach dem Bau
zuerst `node scripts/ci-lokal.mjs --nur-job tokens` — die 17 Schritte des
tokens-Jobs (Generat, Specs, Registry, Docs, Behaviors-dist, Prüfvektoren …),
vor der Warteschlange und vor `npm test`. Rot: `npm test` läuft noch, ci,
bilder, pixel und modul entfallen mit „vorab rot: <Schritt>“, der Bericht nennt
den Schritt. Grün kostet sie 8 s (gemessen 04.12.2026); ci prüft dieselben
Schritte danach noch einmal (25 Schritte bleiben). Mit Cache-Schlüssel wie
test (Baum, Node, Pakete), mit `--nur` frisch. Aus: `"vorab": false` in den
Einstellungen.

### Umgebungsfehler: einmal wiederholen (I32, 03.12.2026)

Scheitert eine Stufe eindeutig an der Umgebung, wiederholt das Gate nur diese
Stufe, **höchstens einmal** (`lib/umgebung.mjs`, `lib/wiederholung.mjs`).
Erkannt wird nur, was in den I29-Protokollen vorkam:

| Ursache | Erkennung | Wiederholung |
|---|---|---|
| Port belegt | im gescheiterten CI-Schritt `is already used` oder `EADDRINUSE` | `ci` mit neuen freien Ports |
| Rechnerlast | Last über 30 (Anfang oder Ende der Stufe) **und** der Fehlerteil von Vitest („Failed Tests“) oder Playwright („1) [projekt] ›“) enthält nur ganze Zeitüberschreitungen (`Test timed out in …ms`, `Hook timed out in …ms`, `Test timeout of …ms exceeded`) und ausdrücklich harmlose Kopf- und Summenzeilen; jede andere Zeile mit einem Fehlerwort verhindert die Wiederholung | `ci`, nachdem die Last unter 30 liegt (höchstens 15 min warten) |
| DDEV nicht erreichbar | **alle** Fehlerseiten des Pixelvergleichs mit `net::ERR_CONNECTION_REFUSED/CLOSED/RESET`, `ERR_EMPTY_RESPONSE` oder HTTP 502/503/504, und zwar zur Adresse der Website (`ddevUrl`) | nur diese Seiten neu aufnehmen (`pixel-2/`), sobald DDEV antwortet (höchstens 5 min warten); zusammengeführt in `pixel/bericht-gesamt.txt` |

Nicht wiederholt wird alles andere, etwa eine gescheiterte Zusicherung neben
Zeitüberschreitungen, eine Playwright-Erwartung mit Zeitgrenze
(`expect(…) failed … Timeout`) oder Aktion (`locator.click: Test timeout …`),
ein Speicherüberlauf, ein Lint- oder Snapshot-Fehler, ein veraltetes Generat,
ein Schritt ohne Vitest- oder Playwright-Fehlerteil oder eine Fehlerseite mit
HTTP 404. Der Bericht nennt jede Wiederholung mit Ursache und beiden
Protokollen (`ci.log` und `ci-2.log`, `pixel.log` und `pixel-2.log`); die
Kennzahl heißt dann „grün nach Wiederholung (…)“ oder „rot auch nach
Wiederholung (…)“. Ein zweites Rot bleibt rot, ein Unterschied auf einer
wiederholten Seite bleibt ein Haltepunkt. Grenze: Ein Test, der unter Last
wirklich langsamer geworden ist, kann nach der Wiederholung grün sein — darum
zählt der Bericht die Wiederholungen, und die Kennzahl gehört so in den
Commit-Rumpf.

## `pruefen:pixel`

```bash
npm run pruefen:pixel -- --vorher alt.css --nachher neu.css
#   [--breite 1280 --breite 390] [--seiten liste.txt] [--nur '^/produkte']
#   [--parallel 3] [--ausgabe .pruefen/mein-lauf]
```

Je Seite drei Aufnahmen mit ersetzter `styles.css` des Themes: **a** vorher,
**b** nachher, **c** Kontrolle (vorher noch einmal). Gezählt werden Pixel mit
Graudifferenz > 8. Eine Seite gilt als *geändert*, wenn der Unterschied (a↔b)
größer ist als 2 × Rauschen (a↔c), sonst als *unklar* (von Hand ansehen).
Auffällige Seiten werden einmal frisch wiederholt; Bilder nur von diesen
unter `.pruefen/pixel-<zeit>/<breite>/`, dazu `bericht.txt` und `bericht.json`.

```
1280 Seiten mit Unterschied: 0 von 71
390 Seiten mit Unterschied: 0 von 71
  unklar    /produkte/workplace  Unterschied 311800 · Rauschen 571780
```

- **Seitenliste** frisch aus der DDEV-Datenbank (`path_alias`), ohne
  unveröffentlichte Knoten, plus Startseite; Ausschluss über
  `seitenAusschluss`. Die Liste des Laufs steht in `seiten.txt` daneben.
- **Ruhige Aufnahme (I32, 03.12.2026):** CSS-Animationen sind aus,
  „Bewegung reduzieren“ ist an. Außerdem bekommt jeder
  `requestAnimationFrame`-Aufruf denselben Zeitstempel, und `Math.random`
  liefert je Seitenaufruf dieselbe Folge. So steht die Aurora auf
  `/loesungen` in jeder Aufnahme gleich. Es wird nichts verdeckt oder
  ausgenommen; eine Maske wäre erst der Rückfall. Gemessen unter
  Rechnerlast 50 bis 80: `/loesungen` alt 4 von 6 Läufen mit Rauschen,
  neu 0 von 6.
- **Bekanntes Rauschen:** `/produkte/workplace` malt unter Last selten ein
  großes Bildschirmbild aus `neo-feature-list.js` nicht und bleibt dann
  *unklar* (Entscheidung Frank 21.10.2026, kein Ausschluss). I32 maß
  2 von 30 Läufen mit der alten Aufnahme, 0 von 68 mit der neuen;
  `decoding="sync"` brachte nachweislich nichts und ist nicht drin.
  Grenze: Ein Skript, das etwas über die Zeitdifferenz zwischen zwei
  `requestAnimationFrame`-Bildern einblendet, bliebe am Anfang stehen.
  Im Theme gibt es das bei reduzierter Bewegung nicht (Widersacher
  03.12.2026: alle Aufrufer in `neo-behaviors.js` und
  `neo-story-gallery.js` nutzen den Zeitstempel nicht, Parallax endet
  vorher). Ein neues Skript dieser Art braucht einen Weg ohne Bewegung.
- **Die Kopfzeile zählt nur *geändert*.** Seiten mit *unklar* stehen
  darunter und zählen nicht mit; eine echte Änderung auf einer rauschenden
  Seite kann so „0 von N“ ergeben. Dann ist der Ausgang trotzdem 1 —
  Ausgang und Liste lesen, nicht nur die Zahl.
- **Wiederholung:** Eine auffällige Seite wird einmal frisch gemessen, der
  zweite Durchgang gilt. Eine Änderung, die nur manchmal erscheint, kann
  dadurch verschwinden.
- **Nur Sichtbares zählt:** Eine Änderung, die auf keiner Seite zu sehen ist
  (z. B. `body{background:…}` unter deckenden Abschnitten), ergibt 0.
- **Probe vor dem ersten Einsatz:** zweimal dieselbe CSS muss
  „0 von N“ ergeben.

## `pruefen:sicht` — klar erkennbare grafische Fehler (14.12.2026)

```bash
npm run pruefen:sicht                                  # DDEV: alle Seiten, elf Breiten von 320 bis 2560 px
npm run pruefen:sicht -- --ziel produktion             # dasselbe auf der öffentlichen Website, nur lesend
npm run pruefen:sicht -- --nur '^/$' --breite 2000     # Ausschnitt, ohne Warteschlange
npm run pruefen:sicht -- --css styles.css              # gebaute CSS prüfen, bevor sie ins Theme kommt
npm run pruefen:sicht -- --alle-zeigen                 # auch die bekannten Fehler auflisten
npm run pruefen:sicht-selbsttest                       # greifen die Regeln noch?
```

`pruefen:pixel` fragt, ob sich etwas **verändert** hat. `pruefen:sicht` fragt,
ob etwas **falsch aussieht**, und braucht dafür kein Vorher. Anlass: Am
13.12.2026 klebte eine Überschrift am Fensterrand, und Frank sah es zuerst.
Gemessen werden unter anderem Text am Fensterrand, Überschriften neben der
Seitenkante, überlappender, abgeschnittener oder falsch gebrochener Text,
Querrollen, fehlende und verzerrte Bilder, fehlender Abstand zwischen
Abschnitten, zu schwacher Kontrast auf einfarbigen Flächen
(`lib/sicht-messen.mjs`).

**Ziele und Seiten.** `--ziel ddev` (Vorgabe) oder `--ziel produktion`
(`produktionUrl` in `einstellungen.json`). Geprüft werden alle Seiten, die von
der deutschen oder englischen Startseite aus verlinkt sind
(`lib/sicht-seiten.mjs`), dazu alle eines früheren Laufs (`seiten` im Bestand)
und auf DDEV die unverlinkten aus der Datenbank. So schrumpft die Liste nicht
unbemerkt, wenn ein Menü leer bleibt. Ausgeschlossene, verschwundene und
weitergeleitete Seiten nennt die Ausgabe.

**Grün heißt geprüft.** Antwortet eine Seite mit Serverfehler, lädt eine CSS-,
Skript- oder Schriftdatei nicht oder hängt ein Bild, wird wiederholt; bleibt es
dabei, endet der Lauf mit Ausgang 2 statt mit einem geratenen Ergebnis. Wie viele
Textstellen ohne Kontrastmessung blieben, steht in der Ausgabe.

Verweise ins Leere stehen am Ende der Ausgabe und im Bericht; sie sind Sache der
Redaktion und machen die Prüfung nicht rot. `--css` geht nur auf DDEV, weil die
Produktion ihre CSS bündelt. Vor einem Vergleich beider Ziele prüfen, welchen
Theme-Stand DDEV einhängt (`DRUPAL11/.ddev/docker-compose.*.yaml`).

**Bestand.** Fehler, die es am 15.12.2026 schon gab, stehen je Ziel in
`sicht-bestand.json` (DDEV) und `sicht-bestand-produktion.json` und machen die
Prüfung nicht rot. Jeder weitere schon,
auch ein bekannter auf einer neuen Breite oder mehr als 8 px zusätzliches
Querrollen. Der Bestand soll nur schrumpfen:
Nach einer Behebung `--bestand-schreiben`, sonst kommt der Fehler unbemerkt
zurück. Kommt ein Eintrag hinzu, gehört die Begründung in den Commit. Geänderte
Inhalte (neue News, anderer Titel) können bekannte Fehler als neu melden, weil
der Text zum Schlüssel gehört.

**Übersehener Fehler.** Findet Frank oder eine Sichtabnahme etwas, das hier
grün war: zuerst als Fall in `sicht-selbsttest.mjs`, dann die Regel, dann die
Behebung. Der Fall bleibt.

**Grenzen.** Nur Chromium, nur heller Modus, nur der Inhalt
in `<main>` (Kopf und Fuß allein beim Querrollen), keine Zustände beim
Überfahren oder Aufklappen, kein Kontrast über Fotos und Verläufen, keine Fehler innerhalb
von Bildern. Grün ersetzt keine Durchsicht ganzer Seiten. Nicht Teil von
`pruefen:alles`.

## `pruefen:gegenprobe`

```bash
npm run pruefen:gegenprobe -- --setze '--font-ui: var(--font-mono)'
#   [--eigenschaft font-family] [--bauteile '.nc-button,.nc-chip']
#   [--css neu.css] [--breite 1280] [--seiten liste.txt] [--nur <muster>]
```

Erzwingt die Deklaration auf `:root` und den vier Theme-Klassen und zählt je
Bauteil, bei wie vielen Elementen sich die Eigenschaft ändert. Ohne `--css`
gilt die ausgelieferte `styles.css`.

| Urteil | Bedeutung |
|---|---|
| wirkt | mindestens ein Element ändert sich |
| wirkungslos | 0 von n — das Bauteil kommt vor, die Setzung erreicht es nicht |
| nicht geprüft | 0 von 0 — das Bauteil kommt auf keiner Seite vor |

- **`--eigenschaft` passend wählen:** Vorgabe ist `font-family`. Wer ein
  Farb- oder Abstandstoken prüft und die Eigenschaft nicht angibt, bekommt
  fälschlich „wirkungslos“.
- **Ausgang 0, sobald ein Bauteil wirkt** — auch wenn andere „nicht geprüft“
  sind. Ein Tippfehler im Bauteilnamen fällt nur in der Tabelle auf.

## `pruefen:bilder`

```bash
npm run pruefen:bilder              # nur prüfen
npm run pruefen:bilder -- --bauen   # vorher styles.css und Konfigurator bauen
npm run pruefen:bilder -- --aktualisieren   # Referenzbilder neu schreiben
```

Startet `npm run e2e:visuell` im Playwright-Abbild (Referenzbilder gibt es nur
für Linux, siehe `apps/theme-configurator/e2e/README.md`) und meldet
„N passed, M failed“. Bricht vorher ab, wenn der Worktree nicht unter
`dockerEinhaengen` liegt, die Abbild-Version nicht zu `@playwright/test` der
App passt, der Bau veraltet ist oder Docker nicht läuft.

**Nach `npm test` gilt der Konfigurator als veraltet:** `npm test` schreibt
`styles.css` neu, auch bei gleichem Inhalt. Dann mit `--bauen` starten.

## `pruefen:modul`

```bash
npm run pruefen:modul -- --nur-zeigen   # Vorprüfung, was aufgeräumt würde
npm run pruefen:modul                   # übernehmen, testen, aufräumen
#   [--drupal-zweig master] [--theme-zweig master]
```

1. Vorprüfung: `styles.css` aktuell, Playwright im Modul (`tests/e2e`),
   DRUPAL11 und neo_fe auf dem erwarteten Zweig, DDEV und Testkonto da.
   **Zweige werden nie umgeschaltet** — der Befehl nennt den Umschaltbefehl
   und bricht ab (Entscheidung Frank 21.10.2026).
2. `scripts/app-uebernehmen.sh` des Moduls mit diesem Worktree, `ddev drush cr`.
3. Modul-e2e (`tests/e2e/ablaeufe.spec.mjs`).
4. Aufräumen, auch nach Fehlschlag: nur `neo_theme` mit Label „E2E…“ oder
   „UX-Audit…“ und die Vorschau unter der Benutzer-Nummer von `e2eKonto`.
   „Kundentheme NEU“ bleibt immer; andere Vorschauen (z. B. Nummer 1)
   bleiben. `config/sync` wird nicht berührt. Das Muster prüft nur den
   Anfang des Labels: Auch ein Theme, das schon vor dem Lauf „E2E…“ hieß
   (oder „UX-Auditor…“), wird gelöscht — eigene Themes nicht so benennen.

Danach enthält das Modul die App aus diesem Worktree. Zurück auf den Stand
von `main`: `bash scripts/app-uebernehmen.sh ~/Sites/WEBSITE26` im Modul,
dann `ddev drush cr`.

## `medien-ton-messen` — trifft das Einfärben die Vorlage? (I12)

```bash
node scripts/pruefen/medien-ton-messen.mjs   # Prod-Vorlage aus tests/fixtures/medien-ton/
#   [--original <jpg>] [--vorlage <jpg>] [--ton '#99f5c0'] [--schwarzpunkt 0.26]
#   [--grenze 12] [--suche]
node scripts/pruefen/medien-ton-messen.mjs --css styles.css [--medien-ton gruen]
```

Färbt das Original in Chromium so, wie die Website es tut (Graustufen →
Schwarzpunkt über `brightness()` und `contrast()` → `mix-blend-mode: multiply`
mit dem Ton auf der Fläche dahinter), und gibt die mittlere Abweichung je
Farbkanal (0–255) gegen die von Hand gefärbte Vorlage aus. `--suche` probiert
Schwarzpunkte von 0,20 bis 0,40. `--css` misst das gebaute Stylesheet
(`data-medien-ton` am Grid) und prüft zusätzlich, dass eine Karte „aus“ im
selben Grid pixelgleich zum Original bleibt. Ausgang 0, wenn jeder Kanal ≤ Grenze; ein
Lauf dauert wenige Sekunden.

## `pruefen:nav-zwilling` — liegt die Hauptnavigation wie im Zwilling? (I28)

```bash
npm run pruefen:nav-zwilling -- --selbsttest          # Zwilling gegen sich selbst
npm run pruefen:nav-zwilling                          # Zwilling gegen Website
#   [--seite index,workplace] [--groesse 1336x728] [--zustand geschlossen,plattform]
#   [--css <styles.css>] [--js <neo-behaviors.js>] [--parallel 4] [--ausgabe <ordner>]
```

Vergleicht den digitalen Zwilling der Hauptnavigation (git-ignoriert in
DRUPAL11 unter `web/sites/default/files/navi-zwilling/`, nur über DDEV) mit
der Website: 9 Seiten (Pfad aus dem `canonical` der Zwillingsdatei) × 6
Größen × 10 Zustände (geschlossen, gescrollt, Hover, Fokus, Panels
„Plattform“ und „Im Einsatz“, Karte „Community“, Palette leer, mit Treffern,
ohne Treffer). Gemessen werden Lage von Logo, Menüpunkten, Symbolen und CTA
(±1 px), Kopfhöhe, Ton, aktuelle Rubrik samt Kontrast (≥ 3:1) und die
Bilddifferenz von Kopfzone und Such-Dialog (Schwelle 0,2 % der Fläche; der
Seiteninhalt dahinter zählt nicht). axe-Verstöße stehen als Befund im Bericht.
Die Fühler suchen über Landmarke, Beschriftung und Rolle, nicht über Klassen.
Der Zwilling wird nach dem Schriftladen einmal neu ausgerichtet (er misst
sonst teils vor der Webschrift); die Website nicht. Seine Inhaltskante misst
er an einem eingefügten Normcontainer — auf der Startseite ist der erste
Bereich vollbreit, und der Kopf gehört laut Entscheidung 02.12.2026 auch dort
an die Inhaltskante. Voller Lauf rund 15
Minuten. Ausgang 0 gleich, 1 Abweichung, 2 Fehler; Bericht unter
`.pruefen/nav-zwilling-<zeit>/`.

## `pruefen:link-signale` — antworten Links und Karten beim Hover? (I27)

```bash
npm run pruefen:link-signale                    # was DDEV ausliefert
npm run pruefen:link-signale -- --css styles.css [--nur link,karte,bento,events]
```

Der Pixelvergleich sieht keine Hover-Zustände. Diese Prüfung fährt mit der
Maus über einen Fließtext-Link (`/datenschutz`), eine navigierende Karte
(`/loesungen`), eine Bento-Zelle und eine eingesetzte Events-Karte
(`/musterseite-bauteile`) und vergleicht den berechneten Stil in Ruhe und
beim Hover mit Variante B „Fläche antwortet“: Strich 1,5 px / 0,25 em ohne
Dickenwechsel, Lime-Fläche 20 %; Karten ohne Anheben, Schatten-Sprung und
Leuchten, Rahmen `border-control`, Fläche plus 4 % Textfarbe. Übergänge aus,
Bewegung an (unter `reduce` wäre das Anheben ohnehin weg). Ausgang 0 alles
wie verlangt; ein Lauf dauert etwa 15 s. `I27_ROH=1` gibt die Rohwerte aus.

Since 02.12.2026 the navigational card follows variant 12 "ink edge +
highlighter" instead: edge `border-strong` at 2px (border plus an outline
ring with offset −2 × border width), no tinted surface, lime highlighter
behind the kicker (or the title when there is no kicker) with `on-accent`
text, and the marked text must not move. Bento cell and events card are
still checked against "surface responds".

Befund 29.11.2026: In Rastern mit Einblenden gewinnt `.is-revealed > .nc-card
{ transform: translateY(0) }` gegen das Anheben — dort hob sich auf der
Website schon vorher nichts. Dort prüft der Befehl zusätzlich, dass
`--nc-card-hover-lift` 0 ist; das Anheben selbst belegt die Events-Probe.
Ruhewerte liest er erst nach dem Einblenden (`.is-revealed`).

## Parallel prüfen: was nicht geht (E10, 22.10.2026)

Mehrere Worktrees dürfen gleichzeitig **bauen und reparieren**, aber nicht
gleichzeitig **prüfen**. Der Skill `/pakete-parallel` hält das ein.

| Prüfung | Gemeinsamer Zustand | Folge bei Gleichzeitigkeit |
|---|---|---|
| `pruefen:modul` | App im Drupal-Modul, Test-Themes | der zweite Lauf überschreibt die App des ersten |
| `ci:lokal --e2e`, `e2e:wirkung` | Playwright-Ports 3100/3101 (`E2E_PORT`, `E2E_DRUPAL_PORT`) | Server-Start scheitert oder misst den falschen Bau — **`pruefen:alles` wählt seit I32 je Lauf freie Ports ab 3100** und nennt sie im Bericht; nur ein direkter Aufruf von `ci:lokal` nutzt noch fest 3100/3101 |
| `pruefen:bilder` | Docker-Volumes `dockerVolumes` | `node_modules` des Abbilds werden gegenseitig ersetzt |
| `pruefen:pixel`, `pruefen:gegenprobe` | DDEV-Website (nur gelesen) | möglich, aber unter Last mehr „unklar“ |

### Warteschlange über alle Worktrees (I32, 03.12.2026)

`pruefen:alles` hält das selbst ein: Vor der ersten schweren Stufe (`ci` mit
e2e, `bilder`, `pixel`, `modul`) nimmt es die Sperrdatei
`~/Sites/_worktrees/.gate-lock` und gibt sie am Ende frei; Bau und `npm test`
laufen ohne Warten. Ein zweites Gate wartet und meldet jede Minute „wartet auf
<Worktree> · <Prüfung> seit …“. Der Bericht nennt die Wartezeit getrennt von
der Prüfdauer.

- Verwaist ist eine Sperre, wenn ihr Prozess nicht mehr lebt oder ihr
  Herzschlag (alle 30 s) älter als 10 min ist; das nächste Gate übernimmt sie
  und nennt das im Bericht. Auch wenn mehrere Gates zugleich eine verwaiste
  Sperre übernehmen wollen, räumt nur eines sie weg (Räumdatei
  `.gate-lock.ueb`, exklusiv angelegt) und hält sie danach nur eines.
- Abbruch mit Strg-C, SIGTERM oder SIGHUP beendet alle laufenden Prüfungen
  samt ihren Kindprozessen (npm, Playwright, Docker-Aufrufe) und gibt die
  Sperre sofort frei. Nur nach `kill -9` des Gates laufen sie weiter; die
  Sperre übernimmt dann das nächste Gate.
- `npm run pruefen:sperre` zeigt, wer sie hält; `-- --freigeben` löscht eine
  verwaiste, `-- --freigeben --erzwingen` auch eine lebende (dann prüfen zwei
  Gates gleichzeitig).
- `npm run pruefen:alles -- --sperre-probe 20` nimmt nur die Sperre und hält
  sie 20 s (zum Ausprobieren).
- Nur `pruefen:alles` kennt die Sperre. Einzelaufrufe (`pruefen:modul`,
  `pruefen:bilder`, `ci:lokal`) und Worktrees mit älterem Stand warten nicht.

`pruefen:gegenprobe` misst ohne `--css` die **ausgelieferte** `styles.css` —
für ein Paket also `--css <Worktree des Pakets>/styles.css` (den frischen Bau)
und `--bauteile` mit dem Selektor des betroffenen Elements angeben. Ist die
Gegenprobe im Paket älter, läuft sie aus einem anderen Worktree:
`npm --prefix <worktree> run pruefen:gegenprobe -- … --css <paket>/styles.css`.
Seit 22.10.2026 schaltet sie während der Messung Übergänge ab; ältere
Fassungen melden bei Elementen mit `transition` fälschlich „wirkungslos“.

Vor `pruefen:alles` in einem Paket mit Token-Änderungen die geänderten Dateien
**stagen** (nicht committen): Der CI-Schritt „Generat aktuell“ vergleicht das
frisch erzeugte `tokens.generated.js` mit dem Index und ist sonst immer rot.

## Einstellungen

`einstellungen.json` (versioniert) enthält Franks Pfade als Vorgabe. Eigene
Werte gehören in `einstellungen.lokal.json` daneben (nicht versioniert),
feldweise überschreibend, `~` wird aufgelöst.

| Feld | Wofür |
|---|---|
| `drupalWurzel`, `modulPfad`, `themePfad` | DRUPAL11, Modul `neo_theme_konfigurator`, Theme `neo_fe` |
| `ddevUrl` | Adresse der Website |
| `produktionUrl` | Öffentliche Website, nur für `pruefen:sicht -- --ziel produktion` (nur lesend) |
| `e2eKonto` | Testkonto der Modul-e2e; seine Vorschau wird aufgeräumt |
| `cssRoute` | Muster der `styles.css`, die Pixel und Gegenprobe ersetzen |
| `dockerAbbild`, `dockerEinhaengen`, `dockerVolumes` | Bildvergleich: Abbild, eingehängter Ordner, Volumes für Linux-`node_modules` |
| `breiten` | Breiten des Pixelvergleichs |
| `seitenAusschluss` | Muster für Seiten, die nicht geprüft werden |
| `vorab` | `false` schaltet die Stufe vorab aus (ohne Feld an) |
| `e2eWorker` | Playwright-Worker für Smoke und Wirkung in `ci:lokal` (ohne Feld 2 wie in GitHub; `E2E_WORKERS` in der Umgebung gewinnt). Gemessen 04.12.2026 (I33): 4 ist am schnellsten, 6 überlastet den Rechner |

## Aufbau

`lib/` enthält die Bausteine, je mit Test in `tests/pruefen/`:
`einstellungen` · `seiten` · `bau` (gleiche Regel wie der Schutz-Hook) ·
`browser` (Playwright aus `apps/theme-configurator`, keine zweite Fassung in
der Wurzel) · `aufnahme` · `vergleich` (Canvas, in Streifen) · `messung` ·
`pixel-bericht` · `gegenprobe` · `bilder` · `modul` · `medien-ton` · `ports` · `sperre` ·
`umgebung` · `wiederholung` · `cache` · `wirkung-auswahl` · `stand` ·
`sicht-messen` (läuft im Browser, geprüft durch `pruefen:sicht-selbsttest`) ·
`sicht-ansicht` · `sicht-seiten` · `sicht-bestand`.

`wirkung-auswahl` (I33 Phase 2) ordnet eine Änderung den Komponenten zu,
deren Wirkungsprüfung sie braucht (`WIRKUNG_KOMPONENTEN=a,b npm run
e2e:wirkung` misst nur diese Bühnen, die Ratsche vergleicht nur deren Tokens,
`--setzen` verweigert einen Teilstand). SCSS zählt über das **gebaute CSS**:
alte und neue `styles.css` werden Deklaration für Deklaration verglichen, und
von jeder geänderten Deklaration aus folgt die Zuordnung den Variablen-Ketten
aufwärts (welche Tokens fließen ein) und abwärts (wer liest eine geänderte
Variable). Dazu kommen die Komponenten-Klassen im Selektor. Grund: Eine
Zuordnung nach Quelldatei übersah, dass die Share-Bar
`--mod-button-ghost-color` setzt, die `_button.scss` liest (Widersacher
04.12.2026). Geänderte Reihenfolge von Regeln oder Deklarationen und
geänderte Anweisungen wie `@layer a,b;` → alle (Kaskade). Hat das Ziel einer
geänderten Regel (letztes Selektor-Glied) keine `.nc-`-Klasse (`input`, `*`,
`.u-…`, `@keyframes`, `@font-face`, `@property`), oder liest eine solche Regel
eine geänderte Variable, kann das jede Bühne treffen → alle. Zu jeder geänderten Deklaration
zählen auch ihre Konkurrenten: Deklarationen derselben Eigenschaftsfamilie auf
derselben Komponenten-Klasse, samt den Tokens, die sie lesen (eine feste Farbe
auf `.nc-button--ghost` schlägt die Umlenkung der Share-Bar über
`--mod-button-ghost-color`); `gap`/`column-gap`/`row-gap` und
`inset`/`top`/`left`… gelten als eine Familie. Jede `.nc-`-Klasse eines
geänderten Selektors wählt die gleichnamige Komponente und jede Komponente, in
deren Bühnen-Quelle sie vorkommt (`ladeBuehnen`: Vorlage
`arena-templates/<id>.js` samt lokaler Imports und `data/<id>-recipe.json`;
jede Zeichenkette `nc-…`, gleich wie das Markup sie zusammensetzt; ein ganz
offenes `nc-${…}` wie in `fieldset.js` macht die Bühne zum Treffer für jede
Klasse). So zählt
`.nc-toaster` für Toast und `.nc-card-grid` auch für Content-Feed. Eine Klasse
ohne beides → alle (Behaviors können sie zur Laufzeit setzen). Ein Token, das
in mehreren Gruppen steht, wählt alle diese Gruppen. Rest-Risiko (fängt das
volle Gate vor dem Push): eine Klasse, die erst ein Behavior zur Laufzeit setzt
und zugleich als Text in einer anderen Bühne steht. `design-tokens.json` →
zusätzlich die Gruppen mit geänderten Vorgaben, Änderung außerhalb der
Komponenten → alle. Text, Tests, Prüfwerkzeuge und Exporte → keine. App-Quelltext,
`package-lock.json`, Recipes, Unbekanntes und SCSS ohne CSS-Vergleich → alle.
Proben: eine Zeile in Button 4, Story-Gallery 1, Card 1, Register-Zeile
`--nc-input-bg` 3 von 119, nur Kommentar 0. Das volle Gate misst immer alle.

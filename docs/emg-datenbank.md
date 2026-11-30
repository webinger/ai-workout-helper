# EMG-Datenbank (Stand 30.11.2026)

Quelle: Bret Contreras, Serie „Inside the Muscles“ (T Nation, Februar bis Mai 2010), fünf Artikel: Schultern/Trapez, Brust/Trizeps, Rücken/Bizeps, Beine/Glutes/Waden, Bauch. Martin hat die gespeicherten Seiten geliefert. Daten: [`data/emg.json`](../data/emg.json). Gebaut mit [`tools/build_emg.py`](../tools/build_emg.py) (Tabellen) und [`tools/emg_insights.py`](../tools/emg_insights.py) (Aussagen aus den Texten, von Hand). **Keine App-Änderung in diesem Schritt.**

## 1. Die Essenz in sieben Sätzen

1. Gemessen wurde ein einziger Proband (Contreras selbst), Oberflächen-EMG, vier Muskeln pro Satz. Das taugt für eine **Rangordnung innerhalb eines Muskels**, nicht für Absolutwerte und nicht für Unterschiede unter etwa 10 %.
2. **Glute max** (Prio für Martins Profil): Bridge, Hip Thrust und Cable Pull-Through liegen vorn (Mean 60–65 %), dahinter Sumo-/Kreuzheben, Reverse Hyper, Bird Dog, Rückenstrecker mit gebeugtem Knie. Kniebeugen erreichen nur ca. 30–45 % davon, Bulgarian Split Squat und Zercher ca. 70 %.
3. **Trapez knapp, Schultern definiert:** Band Face Pull (auseinanderziehen) und Seitheben liegen für seitliche Schulter vorn, Band Face Pull und Reverse Fly für hintere. Kabel-Seitheben aktiviert den oberen Trapez ähnlich stark wie Shrugs, Kurzhantel-Seitheben deutlich weniger.
4. **Rücken:** Klimmzüge und Kreuzheben/Rack Pull vorn für Lat und Bizeps, Kurzhantelrudern und Prone Trap Raise für mittleres und unteres Trapez.
5. **Brust/Trizeps:** Dips, Dumbbell-Bankdrücken, Fliegende und Kabel-Crossover für die Brust. Trizeps-Isolationen (Seil, Kabel) schlagen Compound-Übungen klar.
6. **Core:** Ab-Wheel/Bodysaw, Hängendes Beinheben, Landmine, Reverse Hyper. RKC-Plank schlägt den normalen Plank um Faktor 4.
7. **Messung und Text widersprechen sich teils** (sieben Fälle als `widerspricht`, vier als `teils`, siehe 4). Komplexübungen verlieren beim einzelnen Muskel oft gegen Isolation, gewinnen aber über mehrere Muskeln (siehe 5).

## 2. Schema (kurz)

`data/emg.json` ist ein Objekt mit:

| Feld | Inhalt |
|---|---|
| `source`, `scoring`, `counts` | Herkunft, Methode, Bewertungsregel, Zahlen vor/nach Bereinigung |
| `muscles.<id>` | 21 Muskeln: `name_de`, `group`, `ref_mean`, `essence` (Top-Liste), `alternatives`, `sources` |
| `exercises.<id>` | 173 Übungen: `name`, `name_de`, `family`, `app_category` (Kernsystem), `complexity` (komplex / einzelgelenk / core), `tier_hint` (T1/T2/T3), `tested`, `emg`, `efficiency`, `insights`, ggf. `special_equipment` |
| `exercises.<id>.emg.<muskel>` | `score` 0–3, `rel`, bei score ≥ 2 auch `mean` und `peak` |
| `insights` | 44 qualitative Aussagen: `kind` (methodik, bestaetigung, ueberraschung, praxis), `vs_data` (stuetzt, widerspricht, teils, ergaenzt), `text_de`, `data_check`, `app_hint` |
| `glute_med_secondary` | Glute medius aus Boren 2011 (nicht T Nation), eigene Normierung |
| `notes` | Rectus oben/unten, Spezialgerät, Tippfehler der Quelle |

Muskel-IDs: `glute_max, vastus_lateralis, adductor_longus, biceps_femoris, gastrocnemius, pec_upper/mid/lower, triceps_long, biceps, lat, trap_upper/mid/lower, delt_front/side/rear, rectus_lower, oblique_internal/external, erector_lumbar`.

Größe 190 KB (eingerückt). Vor dem Einbau in die App minifizieren oder nach `exercises` und `muscles` aufteilen.

## 3. Auswahlkriterien (was ist „Rauschen“?)

233 Tabellenzeilen wurden zu 173 Übungen. Nicht übernommen oder verdichtet:

1. **Lastvarianten zusammengelegt.** 225 lb und 275 lb Bankdrücken sind eine Übung, es zählt der höchste Mittelwert je Muskel. Gleiches gilt für Bodyweight-/Gewichts-Varianten, Cross-Artikel-Duplikate (Kniebeuge, Chin-up usw.) und gleiche Übung mit anderem Namen (Pullover).
2. **Werte unter 20 % des Muskel-Referenzwerts entfallen** (score 0), Werte von 20–45 % behalten nur den score, `mean` und `peak` nur ab score 2. Referenz je Muskel ist der Mittelwert der drei höchsten Mittelwerte, damit ein Ausreißer nicht alles drückt.
3. **Spezialgerät** (Skorcher, Pendulum, Blast Strap, JC-Band, Straddle Lift, Tornado Ball) bleibt gespeichert, geht aber nicht ins Ranking und nicht in die Empfehlung.
4. **Essenz je Muskel:** nur Tier A (Mean ≥ 75 % der Referenz oder Peak-Top-3), höchstens zwei pro Bewegungsfamilie, höchstens acht. Dazu bis zu vier Alternativen mit score 2.
5. **Zufällige Mitarbeit entfällt** (Curl für den Trapez, Kniebeuge für den Rückenstrecker): kein Grund, dafür eine Übung zu wählen.
6. **Zweite Ab-Tabelle (oberer/unterer Rectus)** hat andere Normierung (Werte über 1000 %) und liegt nur als Hinweis in `notes`.
7. **Tippfehler der Quelle** („77.1.0“ beim 115-lb-Langhantelcurl) als 77,1 gelesen.

Peak wird bewusst nicht für den Score verwendet (anfälliger für Ausreißer), aber gespeichert und im Ranking mitgeführt.

## 4. Wo Messung und Text auseinandergehen

Contreras beschreibt in den Texten mehr als die Tabellen hergeben. In `insights` sind sieben Aussagen als `widerspricht` und vier als `teils` markiert (Zahlen im Feld `data_check`). Die Tabelle nennt die wichtigsten, die übrigen (Dehnung vs. Kontraktion, schwere Wadenheber, Bodybuilder- vs. Powerlifter-Kniebeuge) stehen darunter und in den `insights`:

| Aussage im Text | Was die Tabelle zeigt |
|---|---|
| Kurzhantelrudern aktiviere den Lat mehr als Langhantelrudern (größerer Bewegungsweg) | Lat 63,0 vs. 76,8. Dafür Trapez mittig 123 vs. 67,5 und unten 99 vs. 52. |
| TRX-/Blast-Strap-Rudern schwächer als Langhantel-Varianten | Lat 62,4 vs. 48,6 (TRX vorn). Beim Trapez stimmt der Text. |
| Floor Press und Band-Liegestütz sind im Winner-Kreis, aber verkürzter Bewegungsumfang baue selten eine Brust | Beides zugleich im Text. EMG misst Kontraktion, nicht Dehnspannung. |
| Beidbeinig aktiviert mehr Glute als einbeinig, auch Squat vs. Lunge | Hüftstrecker ja (RDL 31,5 vs. Kreuzheben 52,6), aber Bulgarian 42,2 und Ausfallschritt 31,1 liegen über den Kniebeugen (18,9–28,3). Lasten sind verschieden. |
| Vierfüßler aktivieren oft mehr Glute als Brücken | Bridge 65,3 und Thrust 60,3 liegen vor Bird Dog 56,9 und Pendulum 55,3. |
| Standing Military Press ist Platz 3 im Trapez oben (Mean) | Sitzendes Nackendrücken 72,1, Face Pull 69,7 und sitzendes Schulterdrücken 67,2 liegen vor jedem Standing Press (max. 60,1). |
| Guillotine Press (225 lb) arbeitet mehr Brust als Bankdrücken (275 lb) | Mean Brust mitte praktisch gleich (176 vs. 177). Höher nur unten (169 vs. 130) und beim Peak. |
| Brustgestütztes Kurzhantel- und Band-Rudern seien unterlegen | Lat Rang 4 von 39, Trapez im Mittelfeld: nur teils richtig. |

**Praxisaussagen ohne Zahlen**, die den EMG-Wert relativieren (alle als `insights` gespeichert):
- *Stretch vs. Kontraktion:* Ausfallschritt und Good Morning machen wund (Dehnung unter Last), liegen aber im Mean tief. Thrust und Bridge machen Pump (Kontraktion). Beides gehört zur Hypertrophie.
- *Isolation schlägt bei Trizeps, Compound bei Bizeps.*
- *Maschinen:* Beinpresse, Beinstrecker, Beincurls, Butt Blaster, sitzende Abduktion schlagen die freien Basisübungen nicht (nur im Text, ohne Werte). Sitzende Adduktion und Hack Squat Maschine sind die Ausnahmen.
- *Formfehler senken die Zielaktivierung* (Rundrücken-Kreuzheben, vorgekippte Kniebeuge).
- *Methodische Verzerrungen:* Pausen (Box Squat, Step-up) senken den Mean, Pull-Through mit Fersenstütze und Klimmzug mit 3RM-Last waren im Vorteil, äußere Schräge bei Rotationen ist unterschätzt.

## 5. Komplex- vs. Einzelgelenkübung (Martins Punkt)

Jede Übung trägt `complexity` und `efficiency` (Zahl der getesteten Muskeln mit score ≥ 2). Beispiele:

| Übung | complexity | efficiency |
|---|---|---|
| Chin-up | komplex | 6 von 12 Muskeln stark |
| Kreuzheben | komplex | 5 von 8 |
| Kurzhantelrudern vorgebeugt | komplex | 3 von 4 |
| Hip Thrust | einzelgelenk (Hüfte) | 4 von 8 |
| Trizepsdrücken Seil | einzelgelenk | 1 von 4 |

Das stützt Martins Einwand: Die Isolation gewinnt den Einzelmuskel, die Komplexübung bündelt mehrere Muskeln. Einschränkung: Pro Übung wurden nur vier Muskeln pro Artikel gemessen, `efficiency` ist daher eine Untergrenze und zwischen Übungen nur grob vergleichbar. Aussagen zur Stabilisierung (Rumpf als Kraftübertragung, Gray Cook) stehen als Text-Insights, nicht in Zahlen.

## 6. Abgleich mit `recherche-volumen-emg.md`

| Punkt der Recherche | Befund mit den T-Nation-Daten |
|---|---|
| Hip Thrust gmax 3 | Bestätigt (rel 0,97). Bridge und Pull-Through gleichauf. |
| Kniebeuge gmax 2 | Eher **1 bis 2**: tiefe 0,39, parallel 0,30, halbe 0,45 der Referenz. Passt zu Contreras 2015 (Frauen, Squat ca. 42–52 % des Thrust). |
| Squat/Hinge zählt „gmax/3 ≈ 0,66“ (Vorschlag der Recherche) | Zu hoch. Die Daten sprechen für ca. 0,4–0,5. Die bestehende **Halb-Regel passt also schon**. Nachbesserung nur bei Deadlift/Sumo (nahe 1,0), Hyper/Rückenstrecker (0,7–0,9) und Step-up (ca. 0,4). |
| Einbein-Kniebeuge, Skater Squat, Step-up gmax 2 | Step-up und Einbein-Kniebeuge liegen bei 0,37–0,43, also **1**. Boren (Reha, andere Normierung) ordnet höher. Quellen nicht mischbar. |
| Einbein-Kreuzheben/RDL gmax 2 | Bestätigt (Einbein-RDL 0,51, RDL 0,45). |
| Ausfallschritt gmax 1–2 | Reverse Lunge 0,50, Bulgarian 0,68: eher **2**. |
| Abduktion gmed 2–3 | Nicht widerlegt, aber T Nation hat Glute medius nicht gemessen. Text: sitzende Abduktion schlägt Thrust nicht beim Glute (max). `glute_med_secondary` enthält Borens Werte. |
| Fehlt in der Recherche | Bird Dog, Reverse Hyper, Rückenstrecker (gmax 0,7–0,9), Cable Pull-Through (0,98), Sumo (0,93): sollten in den Kategorien auftauchen. |

Vorschlag, die Stufen zu verschieben: `score 3 → Gewicht 1,0`, `2 → 0,6`, `1 → 0,35`. Das ist nah an der gemessenen `rel` und fast identisch mit der Halb-Regel für Squat/RDL. Keine Verbesserung, die den Aufwand rechtfertigt, außer bei Deadlift, Hyper und Step-up.

## 7. Nutzungsvorschlag für die App (noch nichts gebaut)

Martins Einordnung: **T1 bleibt über Progression und Effizienz gesetzt, EMG steuert Auswahl und Rotation in T2 und T3.** Das passt zu den Daten: Die EMG-Unterschiede zwischen schweren Basislifts sind klein und rauschig, zwischen Carry-over-Varianten und Pumpern dagegen groß und nützlich.

**Rolle (`tier_hint`)**
- **T1 (Hauptlift):** Kniebeuge-, Kreuzheben-, Thrust-/Bridge-, Drück-, Zug-Muster. Auswahl nach Progressionssystem, Technik und `efficiency` (Komplexübung bevorzugt). EMG nur als Info („Glute max: hoch“).
- **T2 (Carry-over):** Wahl innerhalb eines Musters nach EMG-Score für den Prio-Muskel, Rotation unter den Top 2–3 der Familie. Beispiel Beine/Po: Bulgarian (0,68) vor Ausfallschritt (0,50) vor Step-up (0,37); Hinge: Sumo/Kreuzheben (≥ 0,85) vor RDL (0,45).
- **T3 (Pumper/Plugins):** Wahl nach höchstem Score für den Zielmuskel, ruhig Isolation. Beispiele: seitliche Schulter Seitheben (84,3), Band Face Pull; hintere Schulter Reverse Fly; Glute Cable Pull-Through, Bird Dog, Reverse Hyper, Rückenstrecker.

**Kategorisierung.** `app_category` ordnet Übungen ins Glute-Kernsystem (Thrust/Bridge, Squat/Lunge, Hinge). Abduktion hat keine EMG-Daten aus dieser Serie. Für alle anderen Muskeln dient `family` als Muster, `essence` als Liste der Favoriten.

**Gewichtete Satzzählung.** Satz zählt für den Muskel mit Gewicht nach score (1,0 / 0,6 / 0,35 / 0). Gilt für alle Muskeln, nicht nur Glute. Martin will keine automatische Deckelung: Gewichte nur für die Ampel, nie zum Kürzen.

**Profil „Bikini“ (Martins Ziel):** Glute: Bridge, Thrust, Pull-Through, Sumo/Deadlift, Bird Dog, Hyper, Bulgarian. Schulter: Seitheben und Band Face Pull. Trapez knapp: Kurzhantel-Seitheben statt Kabel, wenig Shrugs und Upright Row. Rücken (V-Form): Klimmzug, Kurzhantelrudern, Prone Trap Raise. Brust knapp: Dips/Fliegende nur als Erhalt.

**Anzeige.** Punkte oder Balken je Übung pro Muskel, Badge „Komplexübung“ bei `complexity = komplex`, Hinweistext aus den `insights` (z. B. „Band Face Pull: Hände 8 cm auseinander“ oder „Nackendrücken: nur mit guter Schulterbeweglichkeit“).

## 8. Lücken und Grenzen

- Ein Proband, Männer, 2010. Kein Hinweis auf Geschlechtsunterschiede, Martins Profil ist weiblich ausgerichtet (Contreras 2015 mit 13 Frauen liegt in der Recherche).
- **Glute medius/minimus nicht gemessen**, ebenso keine Abduktionsübungen. Einzige Ergänzung: Boren 2011 (andere Normierung).
- Nur je ein Muskel pro Funktion: nur Vastus lateralis (kein Rectus femoris), nur Adductor longus, nur langer Trizepskopf, kein Bizeps kurz, kein Brachialis/Unterarm, kein Hamstring medial.
- Maschinen kaum mit Werten (Beinpresse, Beinstrecker, Curls, Abduktoren stehen nur im Text). Kabel- und Maschinenvarianten fehlen.
- Unterschiedliche Lasten und Wiederholungszahlen (Klimmzüge 3RM, sonst 5+). EMG ≠ Muskelwachstum.
- Bereinigte Daten verlieren Rohdaten: nur score, rel und mean/peak ab score 2. Die Quell-Tabellen liegen in den gespeicherten HTML-Seiten (Projektordner, nicht im Repo).
- Zweite Abs-Tabelle (oberer vs. unterer Rectus) nur als Hinweis.
- Studie ist 16 Jahre alt; neuere Arbeiten (u. a. Contreras 2015, Boren 2011) bestätigen die Rangfolge für Glute, aber nicht alle Einzelaussagen.

## 9. Neu bauen

```
python3 -I tools/build_emg.py abs.html back-biceps.html chest-triceps.html shoulders-traps.html legs-glutes-calves.html data/emg.json
```
Reihenfolge der Argumente: Bauch, Rücken, Brust, Schultern, Beine. Die Insights in `tools/emg_insights.py` sind von Hand gepflegt und werden beim Bauen auf vorhandene Übungs- und Muskel-IDs geprüft.

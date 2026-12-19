# Design-Log: Ai Workout Helper

Dieses Log dokumentiert, wie die App aus Martins Feedback entstanden ist. Es ist die Grundlage für eine Portfolio-Case-Study.

Format pro Eintrag, neueste oben: Datum, Version, Problem/Auslöser (Martins Feedback), Entscheidung und Begründung, Ergebnis.

Zeitangaben sind UTC, wie in der Git-Historie. Commit-Hashes verweisen auf `main`, außer es steht etwas anderes dabei.

Hinweis: Die Problem- und Begründungstexte stammen aus dem Projekt-Chat und den Commit-Nachrichten. Wo etwas nur abgeleitet ist, sollte Martin es vor einer Veröffentlichung gegenlesen.

---

## 19.12. · v72 · Hinweisbereich schrumpft beim Scrollen, Liste dockt an

**Auslöser:** Franz: Beim Scrollen verschwand die Satzliste unter dem Hinweisbereich, und der Hinweisbereich klappte schlagartig ein. Die weiße Ausführungs-Blase war außerdem zu grell fürs dunkle Theme.

**Entscheidung:** Der Hinweisbereich (Ziel plus Ausführungs-Blase) wird Pixel für Pixel mit dem Scrollweg kleiner und blendet dabei aus, bis er ganz weg ist. Die Liste mit den Eingabefeldern wandert genau mit und dockt unter dem Kopf an. Die Blase ist jetzt ein dezenter, leicht aufgehellter Kasten mit feinem Rand statt Weiß.

---

## 19.12. · v71 · Nadja + Po-Basics: GHD an Oberkörper-Tagen, Glute-Pump dazu

**Auslöser:** Franz: Bei den Nadja-Varianten mit mehr als 2 Tagen gehört GHD-Sit-ups auf die Oberkörper-Tage und raus aus den Beine-Tagen, dort können auch Glute-Pumper stehen.

**Entscheidung:** In „4 Tage · Nadja + Po-Basics“ und „5 Tage · Nadja + Po-Basics“ liegen GHD-Sit-ups (2×10–15) und Kabel-Kickbacks als Pump (2 Sätze) an den Oberkörper-Tagen. Die Beine-&-Po-Tage haben kein GHD mehr. Der 2-Tage-Plan bleibt 1:1.

**Idee offen:** Tageweise Extras (Schwachstellen wie Waden, Glute extra) ähnlich der Zeit-Auswahl „nur Tier 1“.

---

## 18.12. · v69 · Nadjas Plan 1:1 als 2-Tage-Plan, 4- und 5-Tage-Varianten mit Po-Basics

**Auslöser:** Der freie 2-Tage-Plan aus v68 war falsch. Nadjas echter Plan steht in Franz' Screenshots (Onboarding der Referenz-App): zwei gleiche Einheiten.

**Entscheidung:** „2 Tage · Nadjas Plan“ ersetzt den Plan aus v68 1:1: Bulgarian Split Squats 3×8–12, Bankdrücken 3×6–10, RDLs 3×6–10, Glute-Hyperextension (gestreckte Beine) 3×10–15, Latzug 3×8–12, GHD-Sit-ups 2×10–15. Neue Übung GHD-Sit-ups. Hip Thrust fehlt im Original und bleibt dort so. Neu „4 Tage · Nadja + Po-Basics“ (2× Beine & Po, 2× Oberkörper) und „5 Tage · Nadja + Po-Basics“ (3× Beine & Po): Nadjas Übungen plus Hip Thrust und Abduktion, jeder Beine-&-Po-Tag mit allen vier Po-Mustern. Die Po-Fokus-Pläne aus v66 bleiben.

---

## 18.12. · v68 · Neuer 2-Tage-Plan „Po-Fokus“ nach Brets Basics

**Auslöser:** Franz meinte mit Nadjas Plan den 2-Tage-Plan, nicht die 3 Tage (v66 hatte den 3-Tage-Plan erweitert, das bleibt). Einen 2-Tage-Plan gab es in der App noch nicht.

**Entscheidung:** Neuer Bodybuilding-Plan „2 Tage · Po-Fokus“, aus dem 3-Tage-Aufbau auf zwei Tage verdichtet. Jeder Tag trägt alle vier Po-Muster. Pro Woche: Hip Thrust 6 Sätze (2×), Squat/Lunge 5, Hinge 5, Abduktion 5, Kickbacks 2. Tag 1 Po schwer mit Rücken, Tag 2 Beine & Po mit Brust und Schultern. Wdh.-Bereiche wie im 3-Tage-Plan, Satzzahlen fest. Die Varianten für 4 und 5 Tage (v66) bleiben, damit gibt es den Po-Fokus für 2 bis 5 Tage.

---

## 18.12. · v66 · Po-Fokus nach Brets Basics: neuer 4-Tage-Plan, 3 und 5 Tage ergänzt

**Auslöser:** Franz wollte den Po-Fokus-Plan (Nadjas Aufbau, 3 Tage) so erweitern, dass er Brets Basics abdeckt: Anzahl Po-Übungen pro Woche und Art der Bewegung. Dazu Varianten für 4 und 5 Tage.

**Entscheidung:** Jeder Beine-&-Po-Tag trägt alle vier Muster (Hip Thrust, Squat/Lunge, Hinge, Abduktion). Neuer Plan „4 Tage · Po-Fokus“ (2× Beine & Po, 2× Oberkörper, Hip Thrust 2× pro Woche). 3 Tage: Lower B bekommt eine Abduktion. 5 Tage: Abduktion an Tag 1 und 3, Hip Thrust an Tag 5 dazu, damit er 3× pro Woche läuft. Die Planbeschreibung nennt die Sätze pro Muster und Woche statt der früheren groben Po-Summe. Wdh.-Bereiche wie im 3-Tage-Plan, Satzzahlen fest (`keepN`).

**Folge:** Der 5-Tage-Plan hat mehr Po-Volumen als vorher (je Tag +2 Sätze, Tag 5 +2 Hip Thrust). Laufende Pläne mit eigenen Anpassungen bleiben unberührt.

---

## 18.12. · v64 · Neuer 3-Tage-Plan „Po-Fokus“

**Auslöser:** Franz wollte den 3-Tage-Split aus dem Screenshot (Lower A Po schwer, Upper Rücken & Schultern, Lower B Beine & Po) 1 zu 1 als eigenen Plan.

**Entscheidung:** Neuer Bodybuilding-Plan „3 Tage · Po-Fokus“, neutral benannt, P1/P2/P3 der Vorlage als T1/T2/T3. Übungen, Wdh.-Bereiche und Satzzahlen (2–3) wie im Screenshot, die Satzzahlen gelten auch in Woche 1 (Schema-Flag `keepN`, kein Wochenplan-Satzwert dafür). Statt Hackenschmidt steht Kniebeuge Multipresse. Neue Übungen: Beinbeuger sitzend, Schulterdrücken Maschine, Walking Lunges. Der Screenshot endet bei Lower B nach den Rückenstreckern, aus dem 5-Tage-Plan war nichts zu ergänzen.

**Folge:** Für diesen Plan gibt es kein +1 Satz ab Woche 6 und keine Wochenplan-RIR. Der Deload greift weiter.

---

## 18.12. · v62 · Neuer 5-Tage-Plan „Po-Fokus“

**Auslöser:** Franz hat nur einen 3-Tage-Split (Lower A Po schwer, Upper Rücken & Schultern, Lower B Beine & Po) und eine Grafik mit rund 14 direkten Po-Sätzen pro Woche bei 5 Tagen. Er wollte den 3-Tage-Aufbau zu 5 Tagen ausbauen.

**Entscheidung:** Neuer Bodybuilding-Plan „5 Tage · Po-Fokus“ (3× Beine & Po, 2× Oberkörper, nummeriert pro Typ), neutral benannt. Statt Hackenschmidt steht Kniebeuge Multipresse. Direkte Po-Sätze: Hip Thrust LH 3, Bulgarian Split Squats 3, Hip Thrust Maschine 2, Kickbacks 3, Abduktion 3 = 14. Wdh.-Bereiche pro Übung nach der Vorlage, sonst nach Übungstyp geschätzt. Der Plan erscheint nur unter Bodybuilding.

---

## 18.12. · v61 · Tagesnummern pro Typ im 4- und 5-Tage-Studioplan

**Auslöser:** Franz: Im 5-Tage-Plan hieß es Beine & Po 1, 3, 5. Jetzt zählt jeder Typ für sich: Beine & Po 1–3, Oberkörper 1–2 (4 Tage: Beine & Po 1–2, Oberkörper 1–2). Die anderen Pläne waren schon konsistent (Lower 1–3, Upper A/B). Tagesnamen sind keine Schlüssel, der laufende Plan bleibt unberührt.

## 18.12. · v60 · Info-Icon statt Text-Knopf in der Planwahl

**Auslöser:** Franz: Der Text „Übersicht ansehen“ unter jedem Plan ist sperrig.

**Entscheidung:** Der Auswahlkreis auf den Karten entfällt. Ausgewählt zeigt der rosa Rand. Rechts auf der Karte sitzt ein Info-Icon (i, Tippziel 44 px), das die Übersicht auf- und zuklappt und im offenen Zustand rosa gefüllt ist. Antippen der Karte wählt weiter.

---

## 18.12. · v59 · Planwahl mit aufklappbarer Übersicht

**Auslöser:** Franz: Vor dem Weitergehen soll man in „Wie oft trainierst du?“ alle Tage und Übungen eines Plans kurz ansehen können.

**Entscheidung:** Unter jedem Plan (und unter Tageskarten mit nur einem Plan) gibt es einen eigenen Auf-/Zuklapp-Knopf „Übersicht“. Er klappt nur auf und wählt nichts aus. Die Übersicht listet Tage und Übungen mit Tier und Sätzen × Wdh. aus Woche 1. Sie liest nur und ändert den aktiven Plan nicht.

---

## 18.12. · v58 · Planwahl nach Prinzip gefiltert

**Auslöser:** Franz wählte Bodybuilding und bekam bei 3 Tagen „3 Tage · Powerlifting“ angeboten.

**Ursache:** Die Tageswahl im Onboarding listete alle Pläne, unabhängig vom gewählten Prinzip. Mit v55 kamen die Powerlifting-Pläne dazu und tauchten überall auf. Beim Wählen eines solchen Plans setzt die App das Prinzip bewusst auf Powerlifting. Das gespeicherte Prinzip Bodybuilding war richtig.

**Entscheidung:** Powerlifting zeigt nur seine Pläne, Bodybuilding die Tagespläne und die 12-Wochen-Pläne, Powerbuilding nur die Tagespläne. Alte Daten bleiben unberührt, ein laufender Plan wird nicht geändert.

---

## 18.12. · v57 · Kniebeuge Multipresse statt Hackenschmidt

**Auslöser:** Franz: War nie Fan von Hackenschmidt, Multipresse bevorzugt.

**Entscheidung:** In Glute-Hybrid und Ausgewogen (jeweils normal und „Squat zuerst“) steht an den Squat-Plätzen jetzt „Kniebeuge Multipresse“. Schemata, Sätze, Wdh., RIR und Pausen bleiben gleich. Hackenschmidt und die Kombi-Übungen bleiben in der Datenbank und in der Tauschgruppe wählbar. Bereits angepasste Tage (`custom`) und der Verlauf behalten ihre alten Übungen.

---

## 18.12. · v56 · Heller Streifen unten im Dunkelmodus

**Auslöser:** Franz: Über dem festen Knopf unten war ein hellgrauer Streifen (Heute, Onboarding, Editor).

**Ursache:** Das Dunkel-Theme lag nur auf `body`. Der Hintergrund von `html` blieb hell und schien überall durch, wo der Inhalt kürzer als der Bildschirm ist oder der Browser seine Leiste ein- und ausblendet.

**Ergebnis:** `html` bekommt dieselbe Theme-Klasse und den dunklen Hintergrund, im hellen Theme bleibt alles hell. Gilt für alle Screens mit fester Knopfleiste.

---

## 18.12. · v55 · Powerlifting-Plan, 15 Wochen in 3 Blöcken

**Auslöser:** Franz: Powerlifting fehlte noch ein Plan mit passenden Wdh. Er hat den Entwurf als „gängige und gute Methode“ freigegeben, Varianten sammeln wir später.

**Entscheidung:** Neues Prinzip-Wochenmodell `kr` (15 Wochen): Aufbau W1–4, Deload W5, Intensivierung W6–9, Deload W10, Peaking W11–14, Max-Test W15. T1 hat pro Grundübung einen schweren Tag (`kr_s`, niedrige Wdh.) und einen Volumentag (`kr_v`, höhere Wdh.) in % vom geschätzten Max (e1RM). Kreuzheben bekommt je einen Satz weniger. T2 läuft in der Zone Hypertrophie 8–12, T3 in Ausdauer 12–20. Pläne: 4 Tage (Standard) und 3 Tage. Neue Übungen: Kniebeuge, Bankdrücken, Kreuzheben, Schrägbankdrücken (Langhantel). Name neutral: klassisches Block-Schema. **Die Zahlen sind ein Entwurf nach gängigen Mustern, nicht aus einer belegten Quelle.** Die alten Powerlifting-Raster bleiben für die Pläne mit Beine & Po erhalten, alte Daten laufen weiter. Weitere Varianten lassen sich als eigene Wochentabellen ergänzen.

---

## 18.12. · v54 · Kraft heißt Powerlifting

**Auslöser:** Franz: „Kraft“ sollte Powerlifting heißen.

**Entscheidung:** Prinzip und Schemata (T1–T3) heißen sichtbar Powerlifting, interne Schlüssel (`kr`) bleiben, alte Daten laufen weiter. Die Wdh.-Zone „Kraft 1–5“ bleibt, sie beschreibt einen Bereich. Der eigentliche Powerlifting-Plan (15 Wochen, 3 Blöcke) folgt nach Franz' Okay.

---

## 18.12. · v53 · Übung tauschen nur mit passendem Ersatz

**Auslöser:** Franz: Bei „Übung wechseln“ standen alle Übungen in der Liste, es sollen aber nur Ersatz-Übungen erscheinen.

**Entscheidung:** Jede Übung gehört zu einer Gruppe (Bewegungsmuster/Muskel, z. B. Kniebeuge & Presse, Hip Thrust, Abduktion, Horizontal rudern). Die Tausch-Liste zeigt nur die Gruppe der aktuellen Übung plus eigene Übungen. Schalter „Alle Übungen anzeigen“ hebt den Filter auf. „Übung hinzufügen“ bleibt ungefiltert. Die Gruppe wird nur zur Anzeige abgeleitet, gespeicherte Daten ändern sich nicht.

---

## 18.12. · v52 · Ein gemeinsamer Übungs-Editor

**Auslöser:** Franz: Onboarding („Passt das so?“) und Profil › Programm bearbeiten waren zwei verschiedene Bildschirme. Der erste hatte schön Platz für die Buttons, im zweiten war das T3-Badge weiß auf weiß.

**Entscheidung:** Beide nutzen jetzt dieselbe Komponente (`dayListHtml`, `wireDay`, `rowSheet`, `zoneSheet`). Kompakte Zeilen mit ⇄ ↑ ↓ ⋯. Tier, Sätze, Wdh.-Zone und Entfernen liegen im ⋯-Sheet.

**Ergebnis:** Ein Editor, gleiche Bedienung, T3-Badge-Problem weg.

---

## 17.12.2026 · v51 · Schema-Bibliothek: Wdh.-Zonen und Tier-Standards

- **Problem/Auslöser:** Franz: Die Bibliothek enthielt viele Doppelte (Plan-Schemata, die nur Bereiche pro Übung wiederholen). Wichtigkeit (Tier) und Wiederholungszone sind unabhängig: Eine Kniebeuge kann in Kraft, Hypertrophie oder Ausdauer laufen.
- **Entscheidung:** Die Bibliothek besteht aus Wdh.-Zonen (Kraft 1–5, Hypertrophie 6–10 und 8–12, Ausdauer 12–20 und 15–25, je mit Pause und RIR), Tier-Standards, Progressionsmodellen als Beispiele (Wochenkurve, Raster), Pump und eigenen Schemata. Die Schemata der Pläne (Glute-Hybrid, Ausgewogen, Tagespläne), die alten Ausdauer-Schemata sowie die doppelten Powerbuilding- und Kraft-T2/T3 sind ausgeblendet (`hid`), bleiben aber gültig, damit alte Daten und Pläne laufen. Eine Zone lässt sich pro Übung und Tag unter Programm bearbeiten › Zone setzen (4. Eintrag der Übung im Plan) und überschreibt Plan-Vorgabe und Tier-Standard. Eine Schema-Wahl für alle Tage hat weiter Vorrang.
- **Offen:** Tagabhängige T1-Wdh., Stufen- und Fehlschlag-Regel (GZCL), Wendler und Block warten auf die Daten.
- **Ergebnis:** Per Playwright geprüft (Bibliothek, Zone setzen und zurücksetzen, alter Stand mit Schema-Wahlen).

## 17.12.2026 · v50 · Neutrale Namen statt Personen- und Markennamen

- **Problem/Auslöser:** Franz: Personen- und Markennamen sollten aus der App verschwinden.
- **Entscheidung:** Sichtbare Namen umbenannt: Plan „Bennett“ heißt „Ausgewogen mit Glute-Fokus“ (Squat-zuerst-Variante „Ausgewogen, Squat zuerst“), Schemata „Bret T1 bis T3“ heißen „Bodybuilding T1 bis T3“, „GZCLP T1 bis T3“ heißen „Kraft T1 bis T3“, im Studioplan entfällt der Markenname. Interne IDs und Schlüssel (be5, be_*, hy_t1 …) bleiben, damit alte Daten und Backups weiter funktionieren. Frühere Verlaufseinträge behalten den alten Schemanamen als Text.
- **Ergebnis:** Reine Umbenennung ohne Logikänderung. Per Playwright geprüft (Planansicht, Bibliothek, Profil). Dieses Log nennt die alten Namen weiter, weil es die Historie beschreibt.

## 17.12.2026 · v49 · Powerbuilding: Gewichtsbereich, Topset, RIR-Bereich, Pause pro Übung

- **Problem/Auslöser:** Franz: Ideen aus der Referenz-App (Gewichtsbereich als Kurve, Topset, RIR, Satzpause) für den Powerbuilding-Modus nutzen, soweit sinnvoll. Bodybuilding bleibt sein Hauptmodus.
- **Entscheidung:** (1) T1 mit % vom Max zeigt eine kleine Glockenkurve: Ziel, untere und obere Grenze (±4 % vom Ziel), Marke für das aktuelle Gewicht. Nicht in Testwochen. (2) Topset + Back-off als Einstellung im Wochenplan (Powerbuilding, Standard aus): Satz 1 Topset, danach −8 % Gewicht und +2 Wdh. (3) RIR als Bereich (von/bis) pro Übung, Standard bleibt der Wert aus Plan oder Wochenplan. (4) Satzpause pro Übung wählbar, dazu Auto-Start nach dem Abhaken als Einstellung (Standard an, wie bisher). Varianten mit Faktor und GPP-Modus bewusst weggelassen, weil sie das Max-Modell ändern.
- **Ergebnis:** Defaults ändern nichts, Bodybuilding verhält sich wie vorher. Neue Felder `restO`, `rirO`, `pbTop`, `autoRest` sind optional, alte Daten laufen unverändert. Per Playwright geprüft (Powerbuilding mit und ohne Topset, Bodybuilding, Pause, RIR, Auto-Start aus).

## 17.12.2026 · v48 · Modus Frau/Mann vorerst entfernt

- **Problem/Auslöser:** Franz: Die App ist erstmal nur für das „Girly Ziel“, ein Männer-Modus wird später neu überlegt.
- **Entscheidung:** Die Moduswahl (v46) verschwindet aus Onboarding und Profil. Das Verhalten ist das der Frauen-Belegung wie bisher. Ein gespeichertes Feld `mode` in alten Daten oder Backups bleibt stehen und wird ignoriert.
- **Ergebnis:** Onboarding hat wieder 6 Schritte ohne Modusauswahl. Per Playwright geprüft, auch mit altem Stand mit `mode:'m'`.

## 17.12.2026 · v47 · Prinzip Ausdauer & Definition entfernt

- **Problem/Auslöser:** Franz: Ausdauer & Definition hat nur eine Variante (12 Wochen), ein eigenes Prinzip lohnt nicht.
- **Entscheidung:** Das Prinzip entfällt aus Prinzip-Wahl und Schema-Bibliothek. Die AD-Schemata bleiben intern im Code. Beim Laden fallen alte Daten und Backups mit Ausdauer auf Bodybuilding zurück, Schema-Wahlen aus Ausdauer werden verworfen.
- **Ergebnis:** Per Playwright geprüft (Onboarding, Bibliothek, Profil, alter Stand mit Ausdauer). Bodybuilding, Powerbuilding und Kraft unverändert.

## 17.12.2026 · v46 · Modus Frau / Mann

- **Problem/Auslöser:** Franz: Die Pläne sind für Frau und Mann im Gerüst ähnlich, der Unterschied ist vor allem die Übungsauswahl (z. B. mehr Po bei Frau).
- **Entscheidung:** Ein Modus `S.mode` (Frau Standard) statt zwei getrennter Plansätze. Wahl als erste Seite im Onboarding und im Profil änderbar. Frau entspricht dem bisherigen Stand, alte Daten ohne Feld laufen als Frau. Die Männer-Belegung folgt, bis dahin gilt die Standardbelegung (im Modus Mann steht ein Hinweis). Die vorhandenen Bennett-Schemata stammen laut Franz aus der Frauen-Version und sind keine Männer-Belegung.
- **Ergebnis:** Nur Auswahl und Speicherung, noch keine abweichende Übungsliste für Mann. Per Playwright geprüft (Onboarding, Profil, alter Stand ohne Modus).

## 17.12.2026 · v45 · Wdh.-Bereich pro Übung im Bodybuilding

- **Problem/Auslöser:** Franz: Feste Bereiche je Tier (T1 6–10, T2 8–12, T3 12–20) passen nicht zu jeder Übung. Manche Übungen brauchen mehr, manche weniger Wiederholungen.
- **Entscheidung:** Der Bereich steht pro Übung im Plan, der Tier-Standard bleibt Fallback. Glute-Hybrid und Bennett nutzen wieder ihre Originalbereiche pro Übung (Schemata gl_* und be_*), die der Wochenplan seit v40 überschrieben hat. Für die 3/4/5-Tage-Pläne gibt es neue Schemata `fb_<Übung>` (Kategorie „Bodybuilding · Tagespläne“) mit Zahlen nach der 3-Tage-Referenz, bei Übungen ohne Entsprechung nach Übungstyp geschätzt. Phasenlogik bleibt (3 Sätze Woche 1–5, +1 Satz T1/T2 ab Woche 6, Deload Woche 12). Die Satzzahl kommt weiter aus dem Wochenplan, nicht aus der Referenz (dort 2 oder 3 Sätze).
- **Ergebnis:** Übungskarte zeigt den Bereich pro Übung, der Wochen-Editor listet ihn pro Tag und Übung (Tier-Werte sind der Standard), die Schema-Bibliothek hat die neue Kategorie. Alte Daten und Backups bleiben gültig, weil der Bereich aus Plan und Übung abgeleitet wird und nichts Neues gespeichert wird. Per Playwright geprüft (Plan 3 und 5 Tage, Glute-Hybrid, Bennett, Wochen 1, 7, 12; Ausdauer und Powerbuilding unverändert).

## 17.12.2026 · v40 · Glute-Hybrid und Bennett laufen nach dem Bodybuilding-Prinzip

- **Problem/Auslöser:** Franz: Beide 5-Tage-Pläne (und ihre Squat-zuerst-Varianten) sollen 12 Wochen nach dem Bodybuilding-Prinzip laufen.
- **Entscheidung:** Sätze, RIR, Deload (Woche 12: 2 Sätze, RIR 4, gleiche Gewichtsregel) und Wdh.-Bereiche je Übungsart (T1 6–10, T2 8–12, T3 12–20) kommen aus dem Wochenplan und sind im Wochen-Editor änderbar. Pump-Übungen (Back-off, Frog Pumps, Pump-Abduktion, Kick-Pump) behalten ihre eigenen Sätze und Bereiche, Rumpfübungen (Planks) ihren Bereich. Die eigenen Phasen „Akkumulation/Intensivierung/Realisation“ entfallen.
- **Ergebnis:** Plan-eigene Bereiche (z. B. T1 6–8, Abduktion 15–20) sind durch die Bereiche der Übungsart ersetzt. Per Playwright geprüft (Woche 1, 6, 12 in beiden Plänen).

## 17.12.2026 · v39 · Prinzipien Bodybuilding und Powerbuilding mit Wochen-Editor

- **Problem/Auslöser:** Franz: Die im Design-Entwurf (Plan- und Wochen-Editor) festgelegten Prinzipien für Wochen und Übungsarten sollen in die App.
- **Entscheidung:** Bodybuilding (bisher „Hypertrophie“, 12 Wochen) und Powerbuilding (10 Wochen, 2 Blöcke) haben jetzt einen festen Wochenplan je Übungsart. Bodybuilding: Wdh. T1 6–10, T2 8–12, T3 12–20; 3 Sätze in Woche 1–5, ab Woche 6 +1 Satz bei T1 und T2, Woche 12 Deload mit 2 Sätzen und RIR 4. Powerbuilding: T1 folgt der Wochenkurve in % vom Trainings-Max (AMRAP-Test Woche 5, Deload Woche 9, Max-Test Woche 10), T2 und T3 in stabilen Bereichen. Neuer Wochen-Editor (Menü › Wochenplan): pro Woche und Übungsart Sätze und RIR ändern, Wdh. sind fest, „Zurück zum Vorschlag“ pro Woche. Die App erhöht das Gewicht nie von selbst: Vorbelegung ist das Gewicht vom letzten Mal, Auto Ja/Nein schlägt erst nach Gewicht, dann nach Wiederholungssumme vor, die Nutzerin entscheidet. Setback −10 % nur bei der Übung, die zwei Wochen nacheinander Nein hatte. Benennung: T1 bis T3 für die Übungsarten (kein P1 bis P3, weil die App schon T1 bis T3 nutzt), Tag 1, Tag 2 für Trainingstage.
- **Begründung:** Eine Quelle für Wochen und Sätze statt Zahlen pro Übung; die bestehenden Schemata (Bret T1 bis T3) hatten die Bereiche schon, deshalb keine zweite Bereichs-Logik. Glute-Hybrid und Bennett behalten ihren eigenen Plan. Platzhalter (Schätzung aus dem Entwurf, im Code markiert): alle RIR-Werte bei Bodybuilding, RIR und Sätze bei T2/T3 von Powerbuilding, Deload-Regel pro Tier, Deload-Gewicht −15 %. Powerlifting (15 Wochen) fehlt.
- **Ergebnis:** Per Playwright geprüft (Planwahl mit Wochenvorschau, Wochen-Editor, Woche 1/3/5/6/9/10/12, Setback, Deload, Testwoche, Auto Ja/Nein). Screenshots: [screens/neu-wochenplan-bodybuilding.png](screens/neu-wochenplan-bodybuilding.png), [screens/neu-powerbuilding-testwoche.png](screens/neu-powerbuilding-testwoche.png)

## 14.12.2026 · v36 · 14.12. 15:12 · Ja/Nein mit Rückmeldung, Rückfrage bei offenen Sätzen

- **Problem/Auslöser:** Martin: Die „Alle Sätze“-Frage hat kein Feedback und scheinbar keine Funktion. Hakt „Training beenden“ den offenen Satz automatisch ab?
- **Entscheidung:** Vorher: Ja/Nein wirkte nur still aufs nächste Training; beim Beenden wurden offene Sätze ohne Rückfrage verworfen (nur abgehakte gespeichert, kein automatisches Abhaken). Jetzt: Unter Ja/Nein steht sofort, was die Antwort bewirkt („Ja: Nächstes Mal 62,5 kg (+2,5 kg)“, „Nein: gleiches Gewicht …“, „Zweites Nein in Folge: −10 % und +1 Satz“, bei Raster das nächste Workout bzw. Max-Erhöhung, in Deload „zählt nicht“). Beenden mit offenen Sätzen öffnet „X Sätze offen“: offene abhaken und beenden (zählen dann für Volumen, Sätze und Ja/Nein-Automatik), ohne sie beenden, oder zurück zum Training. Danach bestätigt ein Toast, was gespeichert wurde, und nennt den nächsten Tag.
- **Ergebnis:** Per Playwright geprüft (Ja/Nein-Text, Dialog, Zurück, Beenden ohne offene: 5 Sätze gespeichert). Screenshot: [screens/neu-beenden-offene-saetze.png](screens/neu-beenden-offene-saetze.png)

## 14.12.2026 · v35 · 14.12. 15:07 · Gewichtsfeld beim Bearbeiten zweigeteilt

- **Problem/Auslöser:** Martin (Screenshot): Beim Bearbeiten überlappen „40“, „KG“, „,00“ und „+“. Wunsch: zwei Eingabefelder mit Komma dazwischen, rechts etwas schmaler, bis „Weiter“ oder das Wdh.-Feld getippt wird; danach wieder ein normales Feld.
- **Entscheidung:** Solange ein Gewicht (Langhantel/Maschine) bearbeitet wird, zeigt das Feld zwei Kästchen „40 , 25“: links Vorkomma (etwas breiter), rechts Nachkomma. ± und „KG“ sind in dieser Zeit ausgeblendet. Markiert ist der Teil, der gerade gesetzt wird: Ziffern → links, Schnellwahl ,00/,25/,50/,75 → rechts. Eine neu getippte Zahl setzt das Nachkomma auf ,00 zurück. Beim Wechsel ins Wdh.-Feld, mit „Weiter“, „Fertig“ oder Tipp außerhalb wird es wieder ein normales Feld mit ± und Einheit. Kurzhanteln bleiben einteilig (ganze kg).
- **Ergebnis:** Per Playwright geprüft (40 → ,25 → 40,25; Weiter; neue Zahl 5 ohne altes Nachkomma). Screenshot: [screens/neu-gewicht-zweigeteilt.png](screens/neu-gewicht-zweigeteilt.png)

## 14.12.2026 · v34 · 14.12. 15:00 · Keine aufblitzende Scrollbar

- **Problem/Auslöser:** Martin: Ab und zu blinkt rechts eine Scrollbar auf, obwohl der Inhalt nicht scrollen müsste.
- **Entscheidung:** Scrollbars für Seite, Sheets und Raster ausgeblendet (scrollbar-width: none, ::-webkit-scrollbar), Scroll-Anker der Seite abgeschaltet, damit die Kopf-Animation die Position nicht nachzieht. Scrollen per Finger funktioniert unverändert.
- **Ergebnis:** Per Playwright geprüft, keine Seitenfehler.

## 14.12.2026 · v33 · 14.12. 14:59 · Kopf-Stufen ohne Flackern

- **Problem/Auslöser:** Martin: Der erste Schrumpf-Schritt blockiert, dann ruckelt der Kopf hoch und runter, bis ein bestimmter Pixel überschritten ist.
- **Entscheidung:** Ursache war eine Rückkopplung: Der Kopf schrumpft, die Seite wird kürzer, die Scrollposition springt zurück, und das wurde als „hochscrollen“ gelesen. Die Stufen hängen jetzt nur noch an der Fingerbewegung (je 50 px Zug eine Stufe, Bezugspunkt wird nach jedem Schritt neu gesetzt) bzw. am Mausrad, nicht mehr an der Scrollposition. Ziehen zum Aktualisieren startet erst, wenn der Kopf ganz offen ist und die Seite oben steht.
- **Ergebnis:** Per Playwright mit langsamem Wischen in 5-px-Schritten bei gleichzeitigem Scrollen geprüft: Stufenfolge läuft streng in eine Richtung (0 → 1 → 2 → 3 und zurück), kein Hin und Her.

## 14.12.2026 · v32 · 14.12. 14:58 · Anfasser und mehrere Wege zum Schließen für alle Sheets

- **Problem/Auslöser:** Martin: Bei Eingabefeld und Menüs von unten fehlt der gewohnte Anfasser (wie bei aktuellem iOS/Android). Es muss immer mehrere Wege geben, wegen unterschiedlicher Gewohnheiten.
- **Entscheidung:** Eine gemeinsame Komponente für Nummernblock, Menü, Schema-Auswahl und alle Dialoge: Anfasser-Balken oben mittig plus ✕ rechts. Schließen geht auf fünf Wegen: Anfasser oder das ganze Sheet nach unten ziehen (folgt dem Finger, ab 70 px schließt es, sonst federt es zurück; bei gescrolltem Sheet nur am Anfasser), ✕ tippen, Tipp auf den Hintergrund, Zurück-Taste/Geste, sowie die vorhandenen Fertig/Schließen-Knöpfe. Werte sind dabei immer schon gespeichert.
- **Ergebnis:** Per Playwright mit Touch-Events geprüft (kurzer Zug bleibt offen, langer schließt, ✕, Ziehen aus dem Ziffernfeld), keine Seitenfehler. Screenshot: [screens/neu-sheet-anfasser.png](screens/neu-sheet-anfasser.png)

## 14.12.2026 · v30 · 14.12. 14:56 · Kopf-Stufen weich animiert

- **Problem/Auslöser:** Martin: Das Schrumpfen ruckelt mit jedem Schritt, es soll smooth gehen (pixelweise oder mit Ease).
- **Entscheidung:** Statt Ein-/Ausblenden per display:none klappen die Bereiche jetzt über Grid-Zeilen (1fr → 0fr) mit Ease-Kurve in 0,32 s zu, dazu Ausblenden der Deckkraft; Titel- und Tier-Größe, Abstände und die Stats-Einträge gleiten mit. Die alte Scroll-Korrektur, die bei jedem Schritt einen Sprung erzeugte, ist entfernt. Kleine Scrollhöhen (unter 80 px) zählen jetzt als „Ende erreicht“, damit Hochwischen dort auch wirkt. Das Menü bleibt in Stufe 3 an seinem Platz statt umzuspringen. Pixelgenaues Mitziehen mit dem Finger habe ich nicht gebaut: Mit drei Stufen und Ease wirkt es flüssig, und es bleibt robust beim schnellen Scrollen.
- **Ergebnis:** Per Playwright gemessen: Kopfhöhe gleitet je Stufe über ca. 300 ms (378 → 349 → 294 → 268 → 256 px usw.), auch zurück. Screenshot Stufe 3: [screens/neu-kopf-stufe3.png](screens/neu-kopf-stufe3.png)

## 14.12.2026 · v29 · 14.12. 14:53 · Stufen-Kollaps auch ohne Scrollhöhe

- **Problem/Auslöser:** Martin sieht das schrittweise Schrumpfen des Kopfs nicht. Ursache: Es hing am Scrollen; seit v28 scrollen kurze Seiten nicht mehr, also gab es nichts auszulösen.
- **Entscheidung:** Hochwischen schrumpft den Kopf jetzt auch dann Stufe für Stufe (je ca. 55 px Zug), wenn die Seite nicht scrollt oder ihr Ende erreicht ist; auf langen Seiten löst wie bisher das Scrollen aus. Runterziehen am oberen Rand klappt ihn stufenweise wieder auf, danach folgt das Ziehen zum Aktualisieren.
- **Ergebnis:** Per Playwright mit Touch-Events auf einer nicht scrollbaren Übung geprüft (3 Stufen hoch, 3 zurück).

## 14.12.2026 · v28 · 14.12. 14:47 · Kein Leerraum-Scrollen mehr am Seitenende

- **Problem/Auslöser:** Martin (2 Screenshots): Ein Screen, dessen Inhalt passt, ließ sich trotzdem ein Stück runterscrollen; das Scrollen soll am Inhaltsende mit dem Designabstand aufhören.
- **Entscheidung:** Der untere Innenabstand war größer als die feste Leiste unten (130 px gegen ca. 90 px). Jetzt 100 px, also Leiste plus 10 px Luft; nur wenn der Pausentimer sichtbar ist, wächst der Abstand um dessen Höhe, damit nichts verdeckt wird. Passt der Inhalt auf den Schirm, gibt es keine Scrollhöhe mehr, und damit auch kein Schrumpfen des Kopfs ohne Grund.
- **Ergebnis:** Per Playwright im Pixel-7-Format für alle Übungen von Tag 2 geprüft: 4 von 6 Übungen scrollen gar nicht mehr, der Rest nur so weit wie nötig.

## 14.12.2026 · v27 · 14.12. 14:46 · Kopf wächst stufenweise zurück, Ziehen zum Aktualisieren

- **Problem/Auslöser:** Martin: Beim Zurückwischen (ohne offenen Editor) soll der Kopf in denselben Schritten wieder wachsen, und am Ende ein weiterer Zug neu laden und auf Updates prüfen.
- **Entscheidung:** Hochscrollen und am oberen Anschlag nach unten ziehen klappen den Kopf Stufe für Stufe auf (je ca. 55 px Zug eine Stufe). Ist er ganz offen, zeigt ein weiterer Zug ein kleines Band „Weiter ziehen zum Aktualisieren“, ab 110 px „Loslassen: Update prüfen“. Loslassen speichert alles, fragt den Service Worker nach einer neuen Version und lädt neu. Danach landet man an derselben Stelle (Training läuft ohne Rückfrage weiter) und ein Toast sagt „Aktuell: vXX“ oder „Neu geladen: vXX“. Bei offenem Nummernblock oder Sheet ist das Ziehen aus.
- **Ergebnis:** Per Playwright mit Touch-Events geprüft (3 Stufen zurück, Ziehen, Neuladen, Eingabe 5 kg erhalten, Training direkt wieder offen).

## 14.12.2026 · v26 · 14.12. 14:43 · Nummernblock speichert live, Tipp außerhalb schließt

- **Problem/Auslöser:** Martin: Nur „Weiter“ übernimmt den Wert, das versteht man nicht. Wie vorher muss auch ein Tipp außerhalb des Editors speichern und schließen.
- **Entscheidung:** Jede Ziffer und jede Nachkomma-Wahl wird sofort gespeichert (live), „Fertig“ und „Weiter“ sind nur noch Navigation. Ein Tipp irgendwo außerhalb von Nummernblock und Zahlenfeldern schließt den Block; der Tipp selbst wirkt normal weiter (z. B. ✓ hakt den Satz ab).
- **Ergebnis:** Per Playwright geprüft (Ziffer → sofort im Speicher, Fertig, Tipp auf den Hinweistext schließt und behält 8 Wdh.).

## 14.12.2026 · v25 · 14.12. 14:41 · Fix: Eingabe ging verloren, doppeltes „kg“, Tasten unter der Systemleiste

- **Problem/Auslöser:** Martin (Screenshot aus dem Gym): „Speichern speichert derzeit nicht“ und im leeren Gewichtsfeld steht „kg“ groß und „KG“ klein.
- **Entscheidung:** Ursache 1: Eine getippte Zahl wurde nur mit „Fertig“/„Weiter“ übernommen; wer direkt ein anderes Feld, ✓ oder Zurück antippte, verlor sie. Jetzt wird die offene Eingabe bei jedem Verlassen übernommen (anderes Feld, ✓, +/−, Zurück, Wischen, Übungswechsel). Ursache 2: Im Vollbild liegt die Android-Navigationsleiste über den unteren Tasten („Fertig“/„Weiter“ im Screenshot überdeckt), Tipps gingen dort teils ans System. Nummernblock und untere Leiste haben jetzt mindestens 28 bzw. 24 px Abstand nach unten. Leeres Gewichtsfeld zeigt „–“ statt „kg“, die Einheit steht nur noch einmal.
- **Ergebnis:** Per Playwright geprüft (60 tippen → Wdh.-Feld antippen: gespeichert; 9 tippen → ✓: gespeichert; 70 tippen → Zurück: gespeichert). Nicht auf dem echten Handy geprüft.

## 14.12.2026 · v24 · 14.12. 14:39 · Kopf schrumpft beim Scrollen in Stufen

- **Problem/Auslöser:** Martin: Beim Scrollen (ohne offenen Editor) sollen Menü und Anzeigen oben schrittweise kleiner werden: erst Hint weg, dann Stats weg, dann Zeit kleiner, bis nur Balken, Minuten und die Überschrift der aktuellen Übung bleiben.
- **Entscheidung:** Drei Stufen, jeder Scroll-Schub nach unten schaltet eine weiter, der Inhalt springt dabei nicht (Höhenänderung wird ausgeglichen): Stufe 1 blendet die Ausführungs-Blase aus, Stufe 2 die Ziel-Box sowie Volumen und Sätze (Zeit bleibt), Stufe 3 zeigt nur noch Übungsname klein mit Tier, Menü rechts und den Sollzeit-Balken mit Zeit („⏱ 12:34 · Soll ~42 Min“). Hochscrollen bis oben klappt alles wieder auf. Der Nummernblock öffnet direkt in Stufe 3. Andere Ansichten nutzen weiter die einfache Kompakt-Stufe.
- **Ergebnis:** Per Playwright mit Mausrad geprüft (Höhe 373 → 219 → 148 → 64 px). Screenshot: [screens/neu-kopf-stufen.png](screens/neu-kopf-stufen.png)

## 14.12.2026 · v23 · 14.12. 14:36 · Android-Zurück schließt zuerst die oberste Ebene

- **Problem/Auslöser:** Martin: Zurück-Taste im Editor soll nur den Editor schließen, nicht zur Übersicht springen.
- **Entscheidung:** Die App hält einen History-Eintrag als Puffer. Zurück schließt der Reihe nach: Nummernblock, offenes Sheet (Menü, Schema-Wahl, Dialoge), Kopier-Band; erst dann eine Ansicht zurück (Training → Übersicht, Training bleibt offen; Schema-Editor → Bibliothek; sonst vorherige Ansicht). In der Übersicht verlässt erst ein zweites Zurück innerhalb von 2,5 s die App, mit Hinweis-Toast. Ein offenes Training wird durch Zurück nie beendet oder verworfen.
- **Ergebnis:** Per Playwright mit history.back() geprüft (Nummernblock, Menü, Training → Übersicht, Fortsetzen). Nicht auf dem echten Handy geprüft.

## 14.12.2026 · v22 · 14.12. 14:32 · Lade-Animation, Ursache altes blaues Splash-Logo

- **Problem/Auslöser:** Martin sieht beim App-Wechsel weiterhin das alte blaue Logo und wünscht sich eine Lade-Animation.
- **Entscheidung:** Geprüft: Manifest, Icons (192/512, any + maskable), theme- und background_color (#2B1424) sowie apple-touch-icon zeigen alle auf das neue Icon; das Archiv /alt/ nutzt eigene Dateien (icon-192/512.png). Ursache ist die auf Android installierte WebAPK: Splash und Icon werden bei der Installation eingebrannt und von Chrome nur selten (frühestens nach ca. einem Tag, oft gar nicht) aktualisiert. Lösung für Martin: App einmal deinstallieren und über Chrome neu installieren. Zusätzlich eigene Lade-Animation in der App: „SL“ mit Balken in Berry auf Plum, darunter ein laufender Ladebalken; beim Start 0,6 s, beim Zurückkehren nach mehr als 5 Min im Hintergrund 0,5 s, blendet weich aus und blockiert nichts.
- **Ergebnis:** Per Playwright geprüft. Screenshot: [screens/neu-ladeanimation.png](screens/neu-ladeanimation.png)

## 14.12.2026 · v21 · 14.12. 14:30 · Nummernblock: Kopf kompakt, Hintergrund fest, Systemgesten stören nicht

- **Problem/Auslöser:** Martin: Beim Bearbeiten soll der obere Bereich kleiner werden; der Hintergrund scrollt, während der Zahleneditor offen ist, das Feld muss fix bleiben; Wischen über das ganze Handy (Systemmenü holen) darf die Oberfläche nicht stören.
- **Entscheidung:** Öffnen des Nummernblocks schaltet den Kopf kompakt und schiebt das aktive Feld mittig zwischen Kopf und Block. Solange der Block offen ist, ist Scrollen gesperrt (Touch- und Mausrad-Bewegung außerhalb des Blocks werden abgefangen), der Kopf bleibt dabei sichtbar. Kein Overscroll/Pull-to-Refresh mehr (overscroll-behavior: none). Übungs-Wischen ignoriert Gesten, die am oberen/unteren Rand (48 px) oder seitlichen Rand (24 px) beginnen, also typische System- und Zurück-Gesten, und ist bei offenem Block aus. Versionszeile im kompakten Kopf ausgeblendet, damit nichts überlappt.
- **Ergebnis:** Per Playwright geprüft (Mausrad bei offenem Block ändert nichts, „Weiter“ hält das neue Feld sichtbar). Nicht auf dem echten Handy geprüft.

## 14.12.2026 · v19 · Sollzeit-Balken und Versionsanzeige

- **Problem/Auslöser:** Martin sagt Ja zum dezenten Fortschrittsbalken mit Sollzeit. Außerdem will er oben ganz klein Version und Uhrzeit des letzten Updates sehen, um im Gym zu erkennen, ob der neueste Stand geladen ist.
- **Entscheidung:** Schmale Leiste direkt unter der Statuszeile im Training: füllt sich grün bis zur Sollzeit, danach ruhiges Orange mit „+x Min über Soll“, kein Ton, kein Alarm. Sollzeit wird aus dem Training berechnet: pro Satz ca. 3,5 s je Wdh. (mind. 30 s), Pausen des Schemas zwischen den Sätzen, 60 s Wechsel pro Übung. Versionsanzeige mittig ganz oben im Kopf in 8 px („v19 · 14.12. 14:23“, Europe/Berlin). Neues Skript tools/stamp.py erhöht vor jedem Commit den Service-Worker-Cache und schreibt Version und Zeit in index.html; die Versionsnummer entspricht dem Cache-Namen, damit Anzeige und geladener Stand nie auseinanderlaufen.
- **Ergebnis:** Per Playwright geprüft (Start grün „Soll ~28 Min“, nach 70 Min orange „+41 Min über Soll“). Screenshot: [screens/neu-sollzeit-version.png](screens/neu-sollzeit-version.png)

## 14.12.2026 · Eigener Nummernblock, Kopieren per Lang-Drücken, Nachkomma-Schnellwahl, +/−-Schritt pro Übung

- **Problem/Auslöser:** Martin im Gym: Beim Tippen auf kg/Wdh. kommt trotz Markierung das native Auswahl-Werkzeug (Griffe, Lupe), er will nicht fummeln. Kopieren per langem Drücken, Einfügen per Tipp aufs nächste Feld, mit Toast-Hinweis. Nachkommastellen: Feld groß und zweigeteilt. +/− bei Langhantel und Steckmaschinen in 0,25-kg-Schritten, bei Kurzhanteln ganze Kilo.
- **Entscheidung:** Die Zahlenfelder im Training sind keine Textfelder mehr, sondern Tasten (kein Cursor, keine Auswahl, kein Kontextmenü). Tippen öffnet einen eigenen Nummernblock unten: große Anzeige, erste Ziffer ersetzt den Wert, ⌫, „Fertig“ und „Weiter ›“ (springt kg → Wdh. → nächster Satz). Gewicht zweigeteilt: ganze Kilo über die Ziffern, Nachkomma per Schnellwahl ,00/,25/,50/,75; bei Kurzhanteln nur ganze Kilo ohne Nachkomma-Reihe. Langes Drücken (0,5 s, kurze Vibration) kopiert den Wert, Toast erklärt das Einfügen, ein Band „📋 Wert · Tippe Feld zum Einfügen ✕“ bleibt, bis man es schließt oder zur nächsten Übung geht; jeder Tipp auf ein Feld derselben Art fügt sofort ein. Die +/−-Tasten haben einen eigenen Schritt pro Übung, getrennt vom Progressionsschritt: Standard 0,25 kg (Langhantel, Maschinen), Kurzhantel 1 kg; umschaltbar über „± Schritt … kg ›“ unter den Sätzen (0,25/0,5/1,25/2,5/5 bzw. 1/2).
- **Ergebnis:** Per Playwright geprüft (62 + ,25 → 62,25, Weiter-Kette, Kopieren/Einfügen, +0,25 und +2,5, Kurzhantel ganze kg), keine Seitenfehler. Screenshot: [screens/neu-nummernblock.png](screens/neu-nummernblock.png)

## 14.12.2026 · Statuszeile direkt unter den Übungsschritten

- **Problem/Auslöser:** Martin präzisiert: Gesamtzeit, Volumen und Sätze gehören direkt unter den Übungsschritt-Anzeiger, nicht unter die Vor-/Zurück-Tasten (Missverständnis im vorigen Schritt).
- **Entscheidung:** Statuszeile sitzt jetzt im Kopf direkt unter der Fortschrittsleiste der Übungen. Im kompakten Kopf beim Scrollen bleiben Schrittleiste und Statuszeile sichtbar, nur die Ziel-Box wird ausgeblendet. Unten stehen wieder nur „‹“ und „Nächste Übung“.
- **Ergebnis:** Per Playwright geprüft (groß und kompakt). Screenshot: [screens/neu-statuszeile-unter-schritten.png](screens/neu-statuszeile-unter-schritten.png)

## 14.12.2026 · Kopf wird beim Scrollen kompakt

- **Problem/Auslöser:** Martin: Beim Runterscrollen soll der Kopf mit Woche und Wochenart automatisch kompakt werden, beim Hochwischen wieder groß.
- **Entscheidung:** Der Kopf bleibt oben stehen (sticky). Beim Runterscrollen schrumpft er auf eine Zeile Tag/Woche/Phase, Übungsname klein und „Übung x/y“, Ziel-Box und Fortschrittsbalken werden ausgeblendet. Beim Hochscrollen wird er wieder groß. Die Höhenänderung wird per Scroll ausgeglichen, damit der Inhalt nicht springt; kompakt wird er nur, wenn die Seite lang genug ist, damit er nicht hängen bleibt.
- **Ergebnis:** Per Playwright mit Mausrad geprüft. Screenshot: [screens/neu-kopf-kompakt.png](screens/neu-kopf-kompakt.png)

## 14.12.2026 · Woche und Phase oben, Vorschau anderer Tage/Wochen im Training

- **Problem/Auslöser:** Martin: Wie bei Kilo oben Tag und Woche mit Periodisierungsphase (intensiv, Deload …). Während des Trainings andere Tage und Wochen ansehen können, ausgegraut, mit Button zurück zur aktuellen Übung.
- **Entscheidung:** Neues Wochenmodell: Block pro Prinzip, wiederholt sich (AD: 3× Aufbau, 2× Intensiv, Deload; Hypertrophie: 4× Akkumulation, Intensiv, Deload; Powerbuilding/Kraft: 2× Volumen, 2× Intensiv, Peak, Deload). Woche zählt ab Planstart, über „Woche · Phase“ in der Übersicht selbst festlegbar. Deload wirkt wirklich: ca. 60 % der Sätze, −10 % Gewicht (Raster −10 Prozentpunkte), kein AMRAP, Ja/Nein zählt nicht und das Ergebnis geht nicht in die Progression ein. Intensiv/Peak sind vorerst Anzeige. Im Training steht oben „Tag 1 · Woche 2 · Aufbau ›“; Antippen öffnet die Übersicht mit Wochen-Umschalter. Andere Tage oder Wochen erscheinen ausgegraut mit Hinweis „Nur Vorschau“ und dem großen Button „Zurück zur aktuellen Übung“ (Tag, Übung, Name, Dauer).
- **Ergebnis:** Per Playwright geprüft (Vorschau Tag 3 Woche 6, Deload-Training, Verlauf mit Deload-Kennzeichen, danach normale Progression). Screenshot: [screens/neu-woche-phase-vorschau.png](screens/neu-woche-phase-vorschau.png)

## 14.12.2026 · Statuszeile unter die Vor-/Zurück-Tasten

- **Problem/Auslöser:** Martin: Die Zeitleiste (Zeit, Volumen, Sätze) soll unter Vor/Zurück, dann stört sie nicht, wenn man oben das Handy-Menü herunterzieht.
- **Entscheidung:** Statuszeile sitzt jetzt mittig unter den Tasten „‹“ und „Nächste Übung“, oberhalb des sicheren Bereichs der Gestenleiste. Der Pausentimer rückt entsprechend etwas höher, der Inhalt bekommt unten mehr Platz.
- **Ergebnis:** Per Playwright geprüft. Screenshot entfernt, Stand gleich danach korrigiert (siehe nächster Eintrag).

## 14.12.2026 · Übungen im Training per Wischen wechseln

- **Problem/Auslöser:** Martin: Vor und zurück zwischen Übungen per Swipe wäre auch gut.
- **Entscheidung:** Im Training wechselt Wischen nach links zur nächsten, nach rechts zur vorherigen Übung, mit kurzer Schiebe-Animation. Schutz vor Versehen: mindestens 70 px waagerecht, eher waagerecht als senkrecht (Scrollen bleibt frei), unter 0,7 s, nicht in Eingabefeldern, Raster, Timer, Hinweis-Blase oder bei offenem Sheet. „Training beenden“ geht weiter nur per Taste, Wischen auf der letzten Übung tut nichts.
- **Ergebnis:** Per Playwright mit Touch-Events geprüft (links, rechts, Eingabefeld, kurzer Wisch, letzte Übung), keine Seitenfehler.

## 14.12.2026 · Satz-Tags als Badges (Paused, Speed, Negative, Forced) mit Tempo-Logik

- **Problem/Auslöser:** Martin: Zero to Hero hatte im Raster mehr Tags als AMRAP, z. B. Paused für die Pausenkniebeuge, dargestellt als Badges an den Zellen. Die Tags sollen mit dem Ausführungs-Hinweis zusammenlaufen.
- **Entscheidung:** Neue Satz-Tags Paused, Speed, Negative, Forced neben AMRAP, als farbige Badges in Raster-Editor, Raster-Vorschau und an jedem Satz im Training. Eine Logik: Jeder Tag trägt einen Tempo-Teil und einen Hinweistext und überschreibt das Tempo aus Prinzip, Übungsart und Schema (Paused = 2 s halten unten, Speed = explosiv hoch, Negative = 4 s ab); die Hinweis-Blase zeigt den Tag-Text zuerst. Tags pro Zelle im Raster (mit „für alle Sätze übernehmen“) oder für Wdh.-Bereich-Schemata für alle Sätze. Neues Bibliotheks-Schema „Pausenkniebeuge (Raster)“ (Powerbuilding, T2, 3 Workouts × 3 × 4 bei 65/67,5/70 % vom Kniebeuge-Max, alle Sätze Paused).
- **Ergebnis:** Per Playwright geprüft, keine Seitenfehler. Screenshot: [screens/neu-satz-tags-badges.png](screens/neu-satz-tags-badges.png)

## 14.12.2026 · Ausführungs-Hinweis (Hint-Blase) im Zielfeld

- **Problem/Auslöser:** Martin: Im Zielfeld eine Hinweis-Blase zur Ausführung für den besten Muskelreiz, später verfeinert nach Progressionsart, Übungstyp und Ausführungsgeschwindigkeit (AD, Hypertrophie, Powerlifting, Power).
- **Entscheidung:** Unter dem Ziel steht „💡 Ausführung“ mit dem Tempo in Kurzform (z. B. „2 s ab · zügig hoch“), darunter eine Blase mit zwei Zeilen: Tempo-Regel des Prinzips und ein Technik-Tipp zur Übung (sonst zur Übungsart). Antippen klappt die Blase für alle Übungen ein oder aus. Datenmodell in Schichten, das Spezifischere gewinnt: Prinzip › Übungsart › Schema (`tempo`, `cue`) › Übung (`cue`). Tempo ist strukturiert (Exzentrik s, Pause unten s, konzentrisch explosiv/zügig/kraftvoll, Halten oben s), damit später Geschwindigkeitsziele (VBT) pro Schema ergänzt werden können. Inhalte: Hypertrophie mit Betonung der gedehnten Position (aktuelle Forschung zu Training in Dehnung), Kraft/Powerbuilding mit maximaler Absicht in der konzentrischen Phase, Glute-Tipps nach Bret Contreras (z. B. Abduktion leicht vorgelehnt, Rückenstrecker mit rundem Rücken und ausgedrehten Füßen).
- **Ergebnis:** Per Playwright geprüft, keine Seitenfehler. Screenshot: [screens/neu-ausfuehrung-hint.png](screens/neu-ausfuehrung-hint.png)

## 14.12.2026 · Training im Studio: Statuszeile, Eingabe, 0,25-kg-Schritte, Fortsetzen-Button

- **Problem/Auslöser:** Martins Feedback aus dem Gym: Gesamtzeit, Volumen und Sätze dezent oben anzeigen. Beim Tippen ins Feld soll direkt die ganze Zahl markiert sein statt Cursor. Langhantel und Maschinen brauchen 0,25-kg-Schritte, Kurzhanteln nur ganze Zahlen. Zurück in der Übersicht soll der große Button „Training fortsetzen“ mit Position und Zeit zeigen statt „Start“.
- **Entscheidung:** Kleine Mono-Zeile unter dem Kopf im Training: laufende Zeit (sekündlich), Volumen (kg × Wdh. der abgehakten Sätze), Sätze erledigt/gesamt. Zahlenfelder markieren beim Antippen den ganzen Inhalt, Überschreiben geht sofort. Eingaben werden gerundet: Übungen mit „Kurzhantel“ im Namen auf ganze kg, alles andere auf 0,25 kg; Anzeige jetzt mit bis zu zwei Nachkommastellen. Die +/−-Tasten bleiben beim Gewichtsschritt des Geräts. Tagesübersicht: Ist das offene Training dieser Tag, heißt der Button „Training fortsetzen“ mit Übung x/y, Name und bisheriger Dauer und springt direkt zurück. Bei einem anderen Tag bleibt „Training starten“ mit der Frage Fortsetzen/Verwerfen.
- **Ergebnis:** Per Playwright geprüft (62,3 → 62,25 kg, Kurzhantel 17,6 → 18 kg, Markierung beim Antippen, Volumen 1494 kg nach 2 Sätzen). Screenshot: [screens/neu-training-statuszeile.png](screens/neu-training-statuszeile.png)

## 14.12.2026 · Schema-Auswahl zeigt nur passende Schemata

- **Problem/Auslöser:** Martin: Beim Schema wählen pro Übung sollen nur die passenden Schemata erscheinen, nicht alle. Dafür braucht die Schema-Datenbank eine Kategorisierung.
- **Entscheidung:** Jedes Schema trägt drei Merkmale: Prinzip (Kategorie), Tier und neu „Passt zu“ (Übungsart: Grundübung, Glute, Isolation, Rumpf, Pump). Die Übungsart einer Übung kommt aus ihrem Tag, sonst gilt sie als Grundübung. Die Auswahl zeigt Schemata aus dem gewählten Prinzip plus eigene, die zum Tier oder ausdrücklich zur Übungsart passen. Pump-Schemata erscheinen nur bei Pump-Übungen und leichten T3-Übungen. Vorauswahl und aktuelle Wahl sind immer sichtbar. „Alle Schemata anzeigen“ schaltet auf die ganze Bibliothek um. Im Schema-Editor lässt sich „Passt zu“ für eigene Schemata setzen (nichts gewählt = alle Übungen), Bibliothek und Detailansicht zeigen es an.
- **Ergebnis:** Statt 17 Schemata stehen pro Übung meist 1–3 zur Wahl. Per Playwright für alle Übungen von Tag 1 und 2 geprüft, keine Seitenfehler.

## 14.12.2026 · Schema-Editor mit Raster

- **Problem/Auslöser:** Martin nennt Zero to Hero als Vorbild: Progressionsschemata als eigene, wiederverwendbare Objekte mit Raster (Workouts × Sätze, Zelle = Wdh. × % Trainings-Max). „Schließ alles ab.“
- **Entscheidung:** Bibliothek ist jetzt eine eigene Ansicht (Menü › Schema-Bibliothek und Editor). Mitgelieferte Schemata lassen sich ansehen und kopieren, eigene auch bearbeiten und löschen. Zwei Arten: Wdh.-Bereich mit Ja/Nein (Kilo-Regel) oder Raster % vom Max. Raster-Editor: Spalten = Workouts nacheinander, Zeilen = Sätze, Zelle antippen für Wdh., %, AMRAP oder Entfernen; „+ Satz“ pro Spalte, „+ Workout“ übernimmt die letzte Spalte mit +2,5 %. Nach dem letzten Workout mit Ja steigt der Trainings-Max um den Gewichtsschritt, das Raster beginnt von vorn. GZCLP T1 ist jetzt selbst ein Raster (5×3 bei 85/87,5/90 %, letzter Satz AMRAP). Eigene Schemata landen in der Kategorie „Eigene“ und werden wie gewohnt per Antippen der Übung zugewiesen. Die Regeln liegen damit zentral im Schema, nicht in der Übung.
- **Ergebnis:** Per Playwright geprüft (neues Raster anlegen, Zelle ändern, Satz und Workout ergänzen, speichern, einer Übung zuweisen, Training zeigt % pro Satz), keine Seitenfehler. Screenshot: [screens/neu-schema-editor-raster.png](screens/neu-schema-editor-raster.png)

## 14.12.2026 · Hinweis bei unfertigem Training: Fortsetzen, Speichern oder Verwerfen

- **Problem/Auslöser:** Zero to Hero fragt bei einem offenen Workout nach (Remove/Continue). Bisher lief ein offenes Training still weiter.
- **Entscheidung:** Beim Öffnen der App und bei „Training starten“ erscheint ein Sheet „Unfertiges Training“ mit Tag, Startzeit und Zahl der erfassten Sätze: Fortsetzen, Beenden und Erfasstes speichern, Verwerfen (bzw. Verwerfen und neu starten). Im Menü gibt es zusätzlich „Zur Tagesübersicht (Training bleibt offen)“ und „Offenes Training fortsetzen“. Drei Optionen statt zwei, weil im Studio oft nur die letzte Übung fehlt und das Erfasste nicht verloren gehen soll.
- **Ergebnis:** Per Playwright geprüft (Neuladen mitten im Training, erneuter Start). Screenshot: [screens/neu-fortsetzen-verwerfen.png](screens/neu-fortsetzen-verwerfen.png)

## 14.12.2026 · Programm bearbeiten, auch während des Trainings

- **Problem/Auslöser:** Bei Zero to Hero lässt sich das Programm jederzeit ändern, auch im Training. Martin will Übungen tauschen, hinzufügen und umsortieren.
- **Entscheidung:** „Bearbeiten ›“ in der Tagesansicht und im Menü öffnet den Programm-Editor: Tag umbenennen, Tier antippen (T1 → T2 → T3), Name antippen zum Tauschen, Sätze ±, ↑ ↓ ✕, „+ Übung“ mit Suche und „Eigene Übung anlegen“ (Name + Gewichtsschritt). Änderungen werden pro Tage-Variante gespeichert, „Vorlage wiederherstellen“ setzt zurück. Im Training: + Satz, − Satz, Tauschen und „Übung hinzufügen (nur heute)“, ohne den Plan zu ändern. „Nächste Übung“ bleibt bewusst ungesperrt.
- **Ergebnis:** Per Playwright geprüft (umsortieren, Tier wechseln, Satz +, eigene Übung, tauschen, im Training tauschen und Satz ergänzen). Screenshot: [screens/neu-programm-bearbeiten.png](screens/neu-programm-bearbeiten.png)

## 14.12.2026 · Training Maxes direkt nach der Planwahl

- **Problem/Auslöser:** Martin: Training Maxes gehören wie bei Zero to Hero direkt nach die Planwahl; nur ein Max pro Hauptübung, T2/T3 daraus ableiten.
- **Entscheidung:** Ablauf jetzt Prinzip › Tage › Training Maxes. Abgefragt werden nur Hauptübungen (T1 oder Übungen mit Raster-Schema, ohne Körpergewicht), als „Gewicht × Wdh., die du aktuell sauber schaffst“. Daraus: geschätztes 1RM nach Epley, Trainings-Max = 90 % davon (GZCL/Wendler-Standard). Raster rechnen mit TM × %, Wdh.-Bereiche starten bei e1RM ÷ (1 + (obere Wdh. + 2) ÷ 30), also etwa 2 Wdh. Reserve, für T1, T2 und T3 gleich. Ab dem ersten Training übernimmt Ja/Nein. Leer lassen ist erlaubt. Später über Menü › Training Maxes änderbar.
- **Ergebnis:** Per Playwright geprüft (100 kg × 5 → 1RM 116,7, TM 105, Kniebeuge-Raster startet bei 90 kg). Screenshot: [screens/neu-training-maxes.png](screens/neu-training-maxes.png)

## 14.12.2026 · Neues App-Icon im Kilo-Stil

- **Problem/Auslöser:** Beim Installieren der neuen App zeigte das Handy noch das alte blaue Icon.
- **Entscheidung:** Neues Icon „SL“ in Oswald, auf Martins Wunsch Logotext und Balken komplett in der Berry-Signalfarbe (#C81E5B) auf dem dunklen Lila der Titelleiste (#2B1424); als 192 und 512 px, jeweils für „any“ und „maskable“ (Inhalt im sicheren Bereich). Neue Dateinamen (smartlift-v2-192/512.png), damit kein altes Icon aus dem Cache kommt; das Archiv unter /alt/ behält das blaue Icon. Theme- und Hintergrundfarbe im Manifest auf Plum.
- **Ergebnis:** Bereits installierte Apps behalten das alte Icon, bis sie einmal deinstalliert und neu installiert werden.

## 14.12.2026 · Glute-Pump an den Oberkörper-Tagen, Schema-Kategorie „Pump“

- **Problem/Auslöser:** Martin (Sprachanruf) will an den Oberkörper-Tagen am Ende zwei kurze Glute-Pump-Blöcke (Kabel-Kickbacks, Hip Thrust Maschine oder Abduktion, 15–20 Wdh., Kickbacks 20 pro Seite, leicht, 45–60 s Pause, letzter Satz nahe Versagen). Tag unter einer Stunde, Oberkörper definiert statt bullig, Bauch nur leicht/mittel ohne schwere Rotationen. Frage: Gibt es Pump als Kategorie?
- **Entscheidung:** Neue Kategorie „Pump“ in der Schema-Bibliothek mit „Glute-Pump“ (T3, 15–20, Pause 0:50) und „Kickback-Pump“ (T3, 20 pro Seite, Pause 0:45); gilt bei jedem Prinzip. Oberkörper Drücken zuerst: + Kickbacks 2 Sätze, + Abduktion (Pump) 3 Sätze. Oberkörper Ziehen zuerst: + Kickbacks 2 Sätze, + Hip Thrust Maschine (Pump) 3 Sätze. Oblique Crunch gestrichen (Rotation), Beinheben bleibt mit 2 Sätzen. Grundübungen unverändert. Gilt auch für die 3- und 4-Tage-Varianten. Pump-Übungen haben eigene Kennungen, damit ihr leichtes Gewicht nicht die schwere Progression von Hip Thrust und Abduktion verfälscht.
- **Ergebnis:** Geschätzt ca. 45–50 Min pro Oberkörper-Tag. Per Playwright geprüft, keine Seitenfehler. Nicht auf dem Handy geprüft.

## 14.12.2026 · Prinzip-Wahl und Schema-Bibliothek mit Kategorien

- **Problem/Auslöser:** Martin will wie bei Zero to Hero ein Prinzip wählen (z. B. Ausdauer & Definition), und die App soll pro Übung das passende Schema aus einer Progressions-Datenbank mit Kategorien nehmen.
- **Entscheidung:** Planwahl in zwei Schritten: Prinzip (Ausdauer & Definition, Hypertrophie, Powerbuilding, Kraft), dann 3/4/5 Tage. Schema-Bibliothek mit diesen vier Kategorien; jedes Schema hat Tier, Wdh.-Bereich und Pause. Vorauswahl pro Übung über Prinzip + Tier + Übungsart (Glute, Isolation, Rumpf, Oberkörper), z. B. Hip Thrust → „AD Glute“ 12–15, Abduktion → „AD Isolation“ 15–20, Kniebeuge → „AD Grundübung“ 12. Antippen einer Übung öffnet „Schema wählen“ (wie „Pick a progression“), eigene Wahl gilt für die Übung an allen Tagen und lässt sich zurücksetzen. Ja/Nein-Regel nach Pasqual in allen Schemata gleich.
- **Begründung:** Regel zentral im Schema, Übung verweist nur darauf; so muss Martin nicht jede Übung einzeln pflegen. Übungsauswahl bleibt vorerst der Studioplan, nur Wdh./Pausen ändern sich mit dem Prinzip.
- **Ergebnis:** Per Playwright geprüft: Prinzip-Wahl, Vorauswahl je Übung, Schema-Wechsel, Training übernimmt Wdh. und Pause. Nicht auf dem Handy geprüft.

## 14.12.2026 · SmartLift neu: benutzbar mit „Ausdauer Definition“ (3, 4 oder 5 Tage)

- **Problem/Auslöser:** Martin will den 5-Tage-Plan „Ausdauer Definition“ (Booty Bombshell) in der neuen App und damit direkt im Gym trainieren. Zusätzlich: am Anfang Vorschläge für 3, 4 und 5 Tage.
- **Entscheidung:** Die Haupt-Adresse ist jetzt eine echte, schlanke App im Kilo-Stil statt Klick-Screens. Start: Planwahl 3/4/5 Tage (5 = Studioplan, 3 und 4 als abgeleitete Vorschläge mit gleicher Übungsauswahl, Oberkörper Drücken/Ziehen im Wechsel). Heute-Ansicht mit Tag-Tabs und vorgeschlagenem nächsten Tag; Training pro Übung mit kg/Wdh.-Feldern (Plus/Minus), Häkchen pro Satz, Pausentimer (T1 2:00, T2 1:30, T3 1:00, +30 s, Ton und Vibration), „Letztes Mal“, danach Ja/Nein. Wiederholungen nach Martin: Kniebeuge und Kreuzheben 12, Hip Thrust 12–15, Abduktion und Kickbacks 15–20. Progression nach Pasquals Kilo-Prinzip: Ja → nächstes Mal + Gewichtsschritt des Geräts, Nein → gleiches Gewicht, zweimal Nein → −10 % und +1 Satz. Eigener Speicherschlüssel smartlift.v2. Der Klick-Prototyp aller Stile liegt unter /prototyp/ (Menü), die alte App unter /alt/.
- **Begründung:** Erst die kleinste Version, mit der Martin heute trainieren kann; Schema-Editor, Maxes und Stilwahl folgen, wenn der Ablauf im Gym bestätigt ist.
- **Ergebnis:** Per Playwright im Pixel-7-Format geprüft: Planwahl, Training mit 4 Sätzen, Ja automatisch bei oberer Wdh.-Grenze, Speichern, nächster Tag, Vorschlag +5 kg beim nächsten Mal, keine Seitenfehler. Nicht auf dem Handy geprüft.

## 14.12.2026 · Neue Haupt-App: Blank-Slate-Prototyp, alte App im Archiv unter /alt/

- **Problem/Auslöser:** Martin will den minimalistischen Neuanfang (Blank-Slate-Screens nach dem Zero-to-Hero-Ablauf, drei Stile) direkt im Gym auf dem Handy testen. Die alte App soll archiviert werden; ihre Trainingsdaten sind ihm nicht wichtig.
- **Entscheidung:** Die Haupt-Adresse zeigt jetzt einen installierbaren Klick-Prototyp aus den 18 Screens (Ziel, Training Maxes, Heute, Satz erfassen, Programm, Progression) in Kilo-Stil, iOS und Material. Start im Kilo-Stil; Stil und Schrift (57 freie facetypes-Schriften, getrennt für Titel, Text, Mono) lassen sich über den Knopf „Stil · Schrift“ oben umschalten. Die alte App (Version 52) liegt unverändert unter /alt/ mit eigenem Manifest „SmartLift Alt“ und eigenem Service-Worker-Cache. Nichts gelöscht; der Speicherschlüssel tagesform.v1 bleibt im Browser erhalten. /neu/ leitet auf die Haupt-Adresse um.
- **Begründung:** Gleiche Adresse und gleiche Manifest-ID, damit die installierte App sich selbst auf den Prototyp aktualisiert. Screens werden aus design/blank-slate/ per tools/build-app.py erzeugt, damit Design-Artefakt und App gleich bleiben.
- **Ergebnis:** Per Playwright im Pixel-7-Format geprüft: Klickpfad Ziel → Maxes → Heute, Stilwechsel, Schriftwechsel, keine Seitenfehler; alte App unter /alt/ lädt ohne Fehler. Nur Beispieldaten, noch keine echte Speicherung von Sätzen. Nicht auf dem Handy geprüft.

## 14.12.2026 · Version 52: Pläne wechseln mit „Fortsetzen“-Popup

- **Problem/Auslöser:** Martin will seinen „Ausdauer Definition“-Plan abwechselnd mit dem Powerbuilding-Kraftplan trainieren. Seine Idee: Beim Wechsel wird der Stand gespeichert, und beim erneuten Wählen kommt ein Popup mit „Fortsetzen“ (Woche und Tag) oder „Von vorne“ mit den aktuellen Gewichten.
- **Entscheidung:** „Plan ändern“ archiviert den laufenden Plan (Konfiguration, Durchgang, Woche, welcher Tag zuletzt dran war, Phasen) unter Typ und Split. Wählt Martin denselben Plan später wieder, fragt ein Popup: Fortsetzen stellt den Stand her, Von vorne startet bei Woche 1. Die Gewichte liegen ohnehin pro Übung im Verlauf, daher bleiben sie in beiden Fällen die aktuellen. Ein Plan, der nur einmal im Archiv liegt, wird beim Fortsetzen oder Neustart daraus entfernt. Keine neue Oberfläche für Planverwaltung, einfachste Lösung zuerst. Alte Daten bleiben unverändert (neues optionales Feld, Schlüssel tagesform.v1).
- **Ergebnis:** Per Playwright geprüft: Archivieren, Popup, Fortsetzen und Von vorne, keine Seitenfehler. Nicht auf dem Handy geprüft. Offen: Mehrere Pläne gleichzeitig sichtbar als Liste zum direkten Wechseln.

## 14.12.2026 · Version 51: Ausdauer Definition mit Martins Übungen und Sätzen

- **Problem/Auslöser:** Martin wollte den Plan exakt wie im Studio: Maschinen aus den Screenshots und seine Sätze. Die App hatte nur allgemeine Übungen und 3 Sätze pro Übung. Zusatz: Hammer Strength (Scheiben und Racks) und Matrix (Steckgewicht) sind im Studio fast alle vorhanden.
- **Entscheidung:** 20 neue Übungen in der Übungsdatenbank (Kennung bb_*, eigener Typ, damit bestehende Pläne nicht verändert werden). Jede Übung hat einen eigenen Slot mit festen Sätzen, die Übungsfolge kommt direkt aus den Screenshots. Die Maschinen laufen über den Typ „Maschine“, das Studio-Equipment deckt das bereits ab. Gewichtsschritt 5 kg für Scheiben und Steckgewicht. Laufband bleibt weg. Seitheben und Abduktion an Tag 5 sind nicht ergänzt, weil sie den Plan verändern würden. Empfehlung steht im Thread.
- **Begründung:** Feste Slots statt Zufallsauswahl, damit der Plan so bleibt, wie Martin ihn trainiert. Die Sätze stehen pro Slot, damit der Preset-Wert nicht überschreibt.
- **Ergebnis:** Per Playwright geprüft: alle fünf Tage stimmen mit den Screenshots überein, keine Seitenfehler. Wiederholungen kommen weiterhin aus dem Preset, die 12er bei Kniebeuge sind nicht erzwungen. Nicht auf dem Handy geprüft.

## 14.12.2026 · Version 50: Booty-Bombshell-Plan als Split „Ausdauer Definition“

- **Problem/Auslöser:** Martin trainiert gerade nach dem Studio-Plan „Booty Bombshell“ (fünf Einheiten pro Woche) und will ihn in der App haben. Sein Einwand: Im Originalplan sind Oberkörper-Tage getrennt, Tag 2 nur Ziehen, Tag 4 nur Drücken. Er wollte Drücken und Ziehen abwechselnd auf beide Tage, Tag 2 mit Drücken, Tag 4 mit Ziehen.
- **Entscheidung:** Neuer 5-Tage-Split „Booty Bombshell“ mit fünf Tagesvorlagen: drei Beine-&-Po-Tage (Legs and Ass) und zwei Oberkörper-Tage. Tag 2 startet mit Schrägbank (Drücken), dann Einarmrudern (Ziehen), Schulterdrücken (Drücken), Latzug (Ziehen). Tag 4 startet mit Ziehen: Iso-Lateral Low Row, Bankdrücken Multipresse, Iso-Lateral High Row, Schulterdrücken Multipresse. Die Summe der Sätze bleibt bei Ziehen 12 und Drücken etwa 13. Der Split läuft über die bestehenden Slots, also über dieselbe Übungswahl wie die anderen Splits. Laufband ist nicht enthalten.
- **Begründung:** Abwechselndes Drücken und Ziehen an einem Tag folgt Martins Wunsch und hält beide Oberkörper-Tage gleich belastend. Ich habe die vorhandenen Slots und die Übungsdatenbank genutzt statt ein eigenes Fixprogramm zu bauen. So bleiben Fortschritt, Ja/Nein-Steigerung und Plan-Wechsel unverändert.
- **Ergebnis:** Der Split erscheint bei 5 Tagen. Per Playwright geprüft: 5 Tage, keine Seitenfehler. Die App wählt die Übungen selbst; Multipresse, Iso-Lateral und Kabelturm-Maschinen tauchen nicht auf, solange die Übungsdatenbank sie nicht kennt. Die Sätze folgen dem Preset (3 pro Übung), die Plan-Sätze 4 und 2 sind noch nicht übernommen. Nicht auf dem Handy geprüft.

---

## 03.12.2026 · Planung: Übungs-Shortlist für den Blank-Slate-Entwurf (keine App-Änderung)

- **Problem/Auslöser:** Martin fand, dass Programmauswahl und Prinzipien in der App zu sehr vermischt sind. Er will einen minimalistischen Neustart auf einem Screen mit nur einem Ziel (Ästhetik / Bikini nach Bret Contreras). Vorher soll festgelegt werden, welche Übungen in welchen Tiers (T1, T2, T3) vorkommen dürfen, als Tabelle zum Durchsehen mit schlanker Übungsdatenbank.
- **Entscheidung:** 53 Übungen nach Körperbereich (Reihenfolge wie im Männchen). Statt jede Übung blind einem Tier zuzuordnen, hat jede ein Heimat-Tier plus erlaubte Tiers. Die erlaubten Tiers folgen aus vier Klassen (A freier Schwerlift T1–T2, B geführt T1–T3, C Isolation T2–T3, D nur Burnout T3). Die Tiers sind Rollen im Training, die Klasse sagt, welche Rollen eine Übung sicher und sinnvoll übernehmen kann. Der Po ist nach Brets vier Mustern gegliedert. Grundlage waren EMG-Daten, Glute-Lab-Notizen und das Studio-Equipment (Glute Builder, KAS, Smith, Abduktor/Adduktor).
- **Begründung:** Eine Regel pro Klasse vermeidet Einzel-Ausnahmen je Übung und lässt sich später direkt im Programm-Builder nutzen. Compounds und ihre Maschinenvarianten stehen zuerst, weil sie die Programme tragen.
- **Ergebnis:** Entwurf in [uebungs-shortlist-aesthetik.md](uebungs-shortlist-aesthetik.md) plus interaktive Fassung im Projekt (Gefällt / Gefällt nicht, kopierbares Ergebnis). Nach Martins Antworten ergänzt: Belt Squat, Matrix- und Smith-Hip-Thrust, Frontkniebeuge, sitzende Abduktion als Klasse C (T2 erlaubt), Beinstrecker mit Heimat T2. Nächster Schritt ist Martins Bewertung, danach das Blank-Slate-Programm für ein Ziel.

---

## 01.12.2026 · Version 49: Preset-Icons folgen dem Mann/Frau-Schalter

- **Problem/Auslöser:** Martin wollte, dass die Preset-Kacheln im Plan-Onboarding dem Schalter Mann/Frau folgen. Die Figuren für Powerlifting, Powerbuilding und Bodybuilding waren gleich, egal welcher Schalter aktiv war. Glute-Fokus war immer weiblich, weil das Preset fest auf Frau gesetzt war. Martin hat dazu einen Screenshot der gewünschten Frau-Figuren geschickt.
- **Entscheidung:** Alle Kacheln außer Bikini und Men's Physique nehmen das Geschlecht aus dem Schalter. Bikini bleibt weiblich und Men's Physique bleibt männlich, weil der Untertitel das Geschlecht schon festlegt. Für Frau bekommen Powerlifting, Powerbuilding und Bodybuilding einen Haarknoten und eine schmalere Schulter mit breiterer Hüfte. Die Männer-Figuren bleiben wie bisher. Der Stil bleibt der blaue Outline-Stil.
- **Begründung:** Ein Schalter, der nur einen Teil der Kacheln ändert, wirkt kaputt. Das Geschlecht der Ästhetik-Presets steckt im Untertitel, deshalb bleibt es dort fest.
- **Ergebnis:** Beim Umschalten wechseln die Icons sofort. Die Glute-Kachel folgt jetzt dem Schalter. Ein Klick auf Glute-Fokus setzt den Schalter weiter auf Frau, wie bisher. Screen: [Icons Mann und Frau](screens/plan-icons-v49.png). Die Frau-Figuren sind eine erste Fassung und müssen noch gegen Martins Screenshot geprüft werden. Per Playwright geprüft (Figuren gerendert, keine Seitenfehler), nicht auf dem Handy.

---

## 01.12.2026 · Version 48: Preset Glute-Fokus mit 3, 4 und 5 Tagen

- **Problem/Auslöser:** Martin wollte Brets 3- und 5-Tage-Pläne mit etwa 36 Glute-Sätzen pro Woche als Preset im Plan-Modus.
- **Entscheidung:** Neues Preset „Glute-Fokus“ mit drei Splits. 3 Tage: drei reine Glute-Tage (Thrust, Squat/Lunge, Hinge als Schwerpunkt), je vier Muster, Oberkörper nur als kleiner T3-Zusatz. 5 Tage: dieselben Glute-Tage, dazu zwei Oberkörper-Tage (Rücken/Schultern für V-Form), Glute-Tage nie direkt hintereinander. 4 Tage: drei Glute-Tage plus ein Oberkörper-Tag. Startwerte der Slider hängen an der Tageszahl (Po 36, Oberschenkel 12, Beinbeuger 10, Rücken/Schultern 6–14) und folgen einem Tageswechsel, solange du nichts selbst verstellt hast. Neue Übung Beinstrecker (Maschine) für den Abschluss; Beinbeuger kommen als T3 dazu. Wiederholungsschema für Po-Muster nach Bret: T1 3×5–12, T2 3×8–20, T3 3×30–50. Ab 30 Sätzen der übliche Hinweis, bei 36 im Glute-Fokus der Hinweis auf Brets Hochvolumen als bewusste Wahl. Keine Deckelung.
- **Begründung:** Last und Anstrengung kommen weiter aus den Tiers (Abduktion T3), die Rotation der Varianten aus dem bestehenden Muster-Check. Der Beinstrecker wird nur im Glute-Fokus automatisch gewählt, damit bestehende Pläne gleich bleiben.
- **Ergebnis:** Bikini, Physique, Bodybuilding, Powerbuilding, Powerlifting und Eigener Plan bauen für 3, 4, 5 Tage identische Pläne wie in v47 (per Skript verglichen). Screen: [Glute-Plan](screens/plan-glute-v48.png). Per Playwright geprüft, nicht auf dem Handy.

---

## 01.12.2026 · Version 47: Glute-Muster-Check und Rule of Thirds mit Last und Anstrengung

- **Problem/Auslöser:** Nach Contreras (Glute Lab) gehören an jeden Glute-Tag alle vier Muster: Thrust/Bridge, Squat/Lunge, Hinge, Abduktion. Thrust und Abduktion sollen über die Woche in verschiedenen Varianten laufen. Die Rule-of-Thirds-Anzeige kannte nur die Richtung der Last.
- **Entscheidung:** Der Planbau prüft jeden Bein-&-Po-Tag und ergänzt ein fehlendes Muster als T3. Der Hybrid-Tag bekommt zusätzlich eine Abduktion, damit es drei Abduktions-Reize pro Woche gibt. Bei der Übungswahl wird eine bisher noch nicht gewählte Variante (frontal/transversal, voller Weg/Lockout, beidbeinig/einbeinig, vertikal/horizontal) vorgezogen. Last und Anstrengung leitet die Anzeige aus dem Tier ab, ohne Einzel-Ausnahmen: T1 schwer und nahe am Versagen, T2 mittel und 1–2 davor, T3 leicht und weit weg (Abduktion ist immer T3). Zwei neue Dreier-Balken mit Hinweis unter 20 %, dazu der Hinweis „Abduktion fehlt diese Woche“ statt eines eigenen Medius-Balkens (das Buch ordnet keine Übung dem Medius zu).
- **Begründung:** Regel auf Muster-Ebene statt Ausnahmen je Übung hält die Logik einfach. Die Anstrengungs-Zuordnung ist eine grobe Näherung und so benannt, denn die echte Anstrengung steuert RIR. Die App greift nirgends ein, alles sind Hinweise.
- **Ergebnis:** Für Bikini mit 3, 4 und 5 Tagen enthält jeder Glute-Tag alle vier Muster, bei 4 und 5 Tagen laufen 3 Thrust- und 3 Abduktions-Varianten. Screen: [Rule of Thirds](screens/plan-thirds-v47.png). Per Skript geprüft, nicht auf dem Handy.

---

## 30.11.2026 · Version 46: Migration von Spezialisierung in Slider

- **Problem/Auslöser:** Mit den Presets entfällt „Spezialisierung“ als Schalter im Plan. Wer sie vorher für eine Partie gesetzt hatte, soll nichts verlieren.
- **Entscheidung:** Einmalige Migration beim Laden (`pm.migV`): Eine Partie mit Spezialisierung und ohne eigenen Slider-Wert bekommt einen Slider-Wert von etwa 130 % des bisherigen Auto-Volumens (mindestens +2 Sätze, bei Bikini-Po mindestens 14). Das gilt für den Plan in Bearbeitung und den gewählten Plan. Schon gesetzte Slider bleiben unangetastet.
- **Begründung:** Derselbe Wunsch bleibt erhalten, nur als sichtbare Zahl statt versteckter Schalter. Das Spezialisierungs-Chip im Profil-Männchen gehört zum Freestyle und bleibt dort.
- **Schwachstelle:** Die Schwachstellen-Auswahl wirkte nur im Freestyle, nicht im Plan. Dort ist nichts zu migrieren.
- **Ergebnis:** Geprüft mit einem nachgestellten Alt-Profil (Spezialisierung, gewählter Plan, 3 Einheiten): Werte migriert, Fortschritt und Zähler unverändert, zweites Laden ändert nichts.

---

## 30.11.2026 · Version 45: Eigener Plan mit Männchen und Prinzip pro Bereich

- **Problem/Auslöser:** Martin wollte neben den Presets einen Eigenen Plan, in dem das Männchen der Hauptbildschirm ist und jede Partie ihr eigenes Prinzip (Kraft, Ästhetik, Definition) plus Volumen bekommt.
- **Entscheidung:** Siebte Kachel „Eigener Plan“. Oben steht das Männchen (vorne und hinten, eigene Farben je Prinzip), Antippen wählt die Partie, darunter die drei Prinzip-Chips und „Alle Partien“. Die Slider-Liste zeigt die gewählte Partie als echten Slider, die anderen als kompakte Zeilen mit Prinzip und Sätzen, Antippen wechselt die Auswahl. Das Prinzip setzt Sätze, Wiederholungen und Reserve der Tiers dieser Partie (Kraft T1 4–5×3–6, Ästhetik T1 3×6–10, Definition T3 3–5×15–25). Die vier Hauptlifts (Kniebeuge, Kreuzheben, Bankdrücken, Schulterdrücken) laufen als T1 immer im Kraft-Schema. Keine Phasen und keine Max-Tests im Eigenen Plan. Der Definitions-Schalter bleibt zusätzlich.
- **Begründung:** Die Entscheidung „was will ich pro Körperbereich“ gehört in die Körperansicht, nicht in Einstellungen. Die Schemata sind Richtwerte, teils Schätzung. Die Gewichts-Progression läuft wie überall über den Vergleich mit dem letzten Mal.
- **Ergebnis:** Alte Pläne und Fortschritt unverändert (`pp` und `preset` sind zusätzliche Felder). Das Profil-Männchen für den Freestyle bleibt unberührt, der Eigene Plan hat eigene Werte. Screens: [Männchen](screens/plan-eigener-v45.png), [Slider](screens/plan-eigener-slider-v45.png). Per Playwright geprüft inkl. Trainingsstart, nicht auf dem Handy.

---

## 30.11.2026 · Version 44: Plan-Modus mit Presets und Abschnitten im Volumen

- **Problem/Auslöser:** Martin wollte den Plan-Modus als Presets mit Typ (Powerlifting, Powerbuilding, Bodybuilding, Ästhetik mit Bikini und Men's Physique, Kraft + Definition), deren Startwerte die Volumen-Slider setzen. Schwachstelle und Spezialisierung sollten als eigene Schalter entfallen, weil ein höherer Slider dasselbe sagt.
- **Entscheidung:** Sechs Preset-Kacheln. Ein Preset setzt Typ, Reserve, Progression und Phasen wie bisher und zusätzlich alle neun Slider auf Richtwerte (zum Beispiel Bikini: Po 30, Rücken 14, Schultern 14). Die Slider bleiben frei, der Plan baut sich live neu. „Alles auf Richtwerte“ und „zurück auf Richtwert“ pro Partie ersetzen „Auto“. Slider stehen in zwei Abschnitten mit Summe, Unterkörper (Po, Oberschenkel, Beinbeuger, Waden) und Oberkörper (Rücken, Brust, Schultern, Arme, Bauch/Rumpf), „Rumpf“ heißt jetzt „Bauch/Rumpf“. Der Po-Fokus-Schalter im Plan entfällt. Kraft + Definition ist Powerbuilding mit eingeschaltetem Definitions-Schalter.
- **Begründung:** Ein Preset ist nur ein Startpunkt, keine Grenze. Die Zahlen sind Richtwerte und teils meine Schätzung und im UI so benannt. Hintere Schulter bleibt Teil von Schultern, weil sie klein ist.
- **Ergebnis:** Bestehende gewählte Pläne laufen unverändert weiter (neues Feld `preset` nur zusätzlich, bei alten Plänen wird es aus Typ und Geschlecht abgeleitet). Bekannte Grenze: T1 und T2 bleiben immer, deshalb liegt der Po bei Powerlifting und Powerbuilding etwas über dem Richtwert, die App zeigt „weniger geht hier nicht“. Geprüft per Playwright-Skript über alle Presets und 2–5 Tage, nicht auf dem Handy.

---

## 30.11.2026 · Version 43: Slider steuern Plan und Dauer, Tagesfilter im Training

- **Problem/Auslöser:** Martin bemerkte, dass die Slider noch nicht mit dem Plan darunter verbunden waren und die Zeitwahl damit überflüssig wird. Er will einmal im Slider festlegen, was er will, und die Zeit steht dran. Bei wenig Zeit am Trainingstag soll er heute nur T1 oder T1 und T2 machen können.
- **Entscheidung:** Die Zeitwahl im Onboarding entfällt. Der Planbau kennt keine Zeitgrenze mehr, die Dauer pro Einheit ergibt sich aus dem Volumen und steht als Ø-Dauer an der neuen Karte „Dein Wochenplan“ direkt unter den Slidern. Die Karte und die Zeilen „Plan: X Sätze“ aktualisieren sich live beim Ziehen, der Rest der Seite beim Loslassen. Im Training steht oben die neue Karte „Heute“ mit „Alles“, „Heute T1 + T2“ und „Heute nur T1“ samt Minuten. Der Filter gilt nur für den laufenden Tag und springt am nächsten Tag auf „Alles“.
- **Begründung:** Die Slider sind die einzige Stellgröße für Umfang. Dass Übungen bei knapper Zeit entfallen, ist eine Tagesentscheidung und keine Planentscheidung, deshalb ändert sie den Plan nicht.
- **Zeit-Chips:** Die alte Zeit-Karte (45 bis Voll) ist aus dem Onboarding entfernt. Der alte Zeit-Trimm in `buildPlan` ist abgeschaltet. Bestehende gewählte Pläne bekommen dadurch ihre zuvor gekürzten Übungen zurück. Der Wert `minutes` bleibt im Zustand, wirkt aber nicht mehr.

## 30.11.2026 · Version 42: Rule of Thirds am Po-Slider

- **Problem/Auslöser:** Martin sah, dass der Slider das Tool vom Statistik- zum Eingabetool macht. Der Po-Slider sollte sich als Spezial aufklappen lassen und die Rule of Thirds zeigen.
- **Entscheidung:** Unter dem Po-Slider im Plan-Modus ein Aufklapp-Chip „Aufteilung: Rule of Thirds“. Er zeigt oberen und unteren Glute max als Sätze pro Woche mit den Volumen-Zonen und einen Dreier-Balken horizontal, vertikal und lateral mit Markierungen bei einem Drittel. Darunter steht je Glute-Übung die Zuordnung. Die Zuordnung folgt dem Designentwurf (Contreras, Glute Lab, Kap. 10): vertikal belastete Übungen fordern mehr den unteren Glute max, horizontale oberen und unteren, frontale Abduktion den oberen, transversale beide.
- **Begründung:** Das Volumen allein sagt nicht, welche Anteile des Glutes trainiert werden. Die Darstellung bleibt reine Anzeige mit Hinweis, wenn eine Richtung unter 20 % liegt. Die App greift nicht ein.
- **Ergebnis:** Ein-/Ausklappen per Tipp, Standard zugeklappt. Die Gewichte sind eine grobe Annahme, vertikale Übungen zählen halb.

## 30.11.2026 · Version 41: Volumen-Slider im Plan-Modus und Reparatur des Service Workers

- **Problem/Auslöser:** Martin wollte den Slider aus dem Volumen-Designentwurf als Eingabe nehmen. Das Bewegen soll das Volumen festlegen und den Plan mit Sätzen und Übungen füllen. Deshalb gehört er im Ablauf nach oben, vor die Plan-Erzeugung.
- **Entscheidung:** Im Plan-Modus, Schritt 1, steht direkt nach den Trainingstagen die Karte „Dein Volumen pro Woche“. Pro Partie ein Slider für Sätze pro Woche (0–36) mit den Forschungszonen als Hintergrund (Zu wenig unter 4, Erhalt 4–10, Aufbau 10–20, Viel 20–30, Junk-Gefahr über 30). Beim Loslassen baut `buildPlan` den Plan neu: Fehlende Sätze kommen zuerst auf vorhandene Übungen der Partie (T3 vor T2), danach als Zusatzübung. Sinkt das Ziel, entfallen zuerst Sätze, dann T3-Übungen, T1 und T2 bleiben immer. Ohne eigenes Ziel gilt „Auto“ (Standard des Typs, Po-Ziel aus der Priorität). Die Ziele werden mit „Plan wählen“ in den Plan übernommen. Die alte Wochenvolumen-Karte ist darin aufgegangen.
- **Begründung:** Eine Stellgröße für Volumen statt fester Satzschemata. Es gibt keine automatische Deckelung, nur Hinweise (über 30 Sätze, mit deiner Zeit nicht erreichbar, T1 und T2 bleiben). Die Zeitgrenze gilt weiter, gekürzt wird zuerst bei Partien ohne eigenes Ziel.
- **Nicht enthalten:** Der Auto-Modus (Freestyle) nutzt die Slider noch nicht.
- **Reparatur:** Der Service Worker `sw.js` war seit Version 20 leer, weil mein Skript die Datei beim Schreiben vor dem Lesen leerte. Damit gab es keinen Offline-Cache und keinen Update-Hinweis. Wiederhergestellt aus Version 19, Cache-Name `smartlift-v41`.

## 30.11.2026 · Version 40: Sprünge ins Warm-up

- **Problem/Auslöser:** Beim Nachdenken über das Athletik-Ziel meinte Martin, Sprünge seien eher etwas fürs Warm-up, zum Beispiel TRX Squat Jumps oder Box Jumps.
- **Entscheidung:** Zwei neue Warm-up-Übungen, TRX Squat Jumps und Box Jumps, als Favoriten voreingestellt, auch für bestehende Profile. Sie erscheinen an Beintagen, Hybrid- und Ganzkörpertagen als letzte Warm-up-Übung vor den Aufwärmsätzen und wechseln täglich. Bei Easy, Krankheit und Wiedereinstieg entfallen sie.
- **Begründung:** Explosive Sprünge aktivieren das Nervensystem vor den schweren Sätzen, ohne Training zu belasten. Dort sind sie nützlicher als ein eigener Sprung-Block im Plan.
- **Ergebnis:** Der Sprung-Block des alten Athletik-Ziels bleibt ungenutzt im Code und kann entfallen.

## 30.11.2026 · Version 39: Phasen und Periodisierung (Plan Schritt 4)

- **Problem/Auslöser:** Martin: Powerlifter und Powerbuilder arbeiten beide an den Max-Lifts und teilen dasselbe Phasenschema (sein 10-Wochen-Template); Bodybuilder läuft 12 Wochen, anpassbar, mit Deload. Die Ja/Nein-Frage nach jeder Übung war ihm zu viel Handarbeit.
- **Entscheidung:** Phasen als Anteile der Gesamtdauer ([Recherche](recherche-periodisierung.md)): Einstieg, AMRAP-Test, Deload und Max-Test je 1 Woche fix, nur Aufbau, Intensivierung, Peak und Top Singles wachsen oder schrumpfen. 10 Wochen ergibt exakt Martins Vorlage; wählbar sind 6, 8, 10, 12 Wochen. Hauptlifts (T1) laufen in Prozent vom Max, AMRAP und Max-Test entscheiden, ob das Max steigt (nur nach oben, manuell korrigierbar). Bodybuilder und Ästhetik: 12 Wochen (6–16), Deload alle 4–6 Wochen, optional voller Mesozyklus (RIR 3–4 Richtung 0–1, +1 Satz alle zwei Wochen). Deload überspringbar, Vorschlag für früheren Deload bei Stagnation. Vergleich mit dem letzten Mal läuft automatisch („Super, gesteigert“ mit nächster Stufe, z. B. 70 → 72,5 kg); nach der zweiten Einheit ohne Steigerung fragt die App nur noch, ob der Setback (−10 %, +1 Satz) gemacht werden soll. Beim Powerlifter/Powerbuilder gilt der Vergleich nur fürs Zubehör. Deload-Einheiten fließen nicht in den Vergleich ein. Zahlen im UI als Richtwerte und teils Schätzung gekennzeichnet.
- **Begründung:** Periodisierung hilft nachweisbar der Maximalkraft, bei Hypertrophie nicht; deshalb Prozent-Schema nur für Power-Typen, einfache Blöcke mit Deload für den Rest. Eine Woche = ein Durchgang, passend zum bestehenden Modell ohne Kalenderwochen.
- **Ergebnis:** Version 39. Migration verlustfrei: neues Feld `pm.ph`, bestehende Pläne starten in Woche 1 beim aktuellen Durchgang, Verlauf und Gewichte bleiben. Geprüft im Browser (Chromium, Skript-gesteuert) über einen vollen 10-Wochen-Zyklus und einen Bodybuilder-Block inkl. Setback-Bestätigung; Screens: [Onboarding](screens/phasen-onboarding-v39.png), [AMRAP-Woche](screens/phasen-amrap-v39.png). Nicht auf echtem Handy getestet.

---

## 30.11.2026 · Recherche Periodisierung (keine App-Änderung)

- **Problem/Auslöser:** Martin: Powerlifting und Powerbuilding arbeiten beide mit denselben Phasen, weil es um die Max-Lifts geht; Powerlifting hat nur weniger Zusatzübungen als Default. Der Bodybuilding-Plan läuft 12 Wochen und soll in der Wochenzahl anpassbar sein, wenn das wissenschaftlich sinnvoll ist.
- **Entscheidung:** Recherche vor dem Bau von Schritt 4. Ergebnis in [docs/recherche-periodisierung.md](recherche-periodisierung.md), mit Kennzeichnung belegt, Praxis und Schätzung. Kernpunkte: Periodisierung hilft Maximalkraft, bei Hypertrophie nicht nachweisbar; Deload alle 4–6 Wochen und 5–7 Tage ist Praxis, nicht bewiesen; Taper 7–10 Tage. Vorschlag: Phasen als Anteile, Einstieg, Tests und Deload fix, nur Aufbau streckbar; Bodybuilder 12 Wochen mit Deload alle 5–6 Wochen, 6–16 Wochen anpassbar.
- **Begründung:** Martins Einschätzung (gleiches Schema für Powerlifter und Powerbuilder) deckt sich mit der Evidenz zu Maximalkraft. Wochenzahl ist beim Wachstum zweitrangig, deshalb darf sie flexibel sein.
- **Ergebnis:** Dokument im Repo. Zwei Primärquellen waren nicht lesbar und sind als offen markiert.

---

## 30.11.2026 · Version 38: Ziele nur noch im Männchen

- **Problem/Auslöser:** Martin: Unter „Ziele & Profil“ gab es ein Grundziel (Muskelaufbau, Maximalkraft, Definition) für den ganzen Körper und darunter „Ziele nach Region und Partie“, wo „Ganzer Körper“ dasselbe nochmal setzt. Das war doppelt und verwirrend.
- **Entscheidung:** Die separate Grundziel-Chipreihe entfällt. Das Männchen ist der einzige Ort für Ziele; „Ganzer Körper“ ist das Grundziel, Regionen und Partien erben davon. Stufen vereinheitlicht: Kraft, Kraft + Hypertrophie (neu: Haupt 4×4–6, T2 3×6–10, Zubehör 3×8–12, RIR 1–2), Hypertrophie. Definition ist kein Ziel mehr, sondern der bestehende Schalter im Plan-Onboarding. Der Typ im Plan setzt das Grundziel (Powerlifter = Kraft, Powerbuilder = Kraft + Hypertrophie, Bodybuilder und Ästhetik = Hypertrophie), im Männchen weiter änderbar, also nur ein gemeinsamer Wert.
- **Begründung:** Eine Quelle der Wahrheit statt zwei Wahlmöglichkeiten, die sich widersprechen können. Definition ist eine Phase, kein Ziel, und gehört deshalb zum Schalter.
- **Ergebnis:** Version 38. Migration beim Laden (`profile.goalV`): gespeichertes Definition-Grundziel wird Hypertrophie und schaltet den Definitions-Schalter ein, Definition bei Regionen und Partien wird Hypertrophie, alles andere bleibt unverändert. Im Browser mit einem alten Profil getestet. T2 3×6–10 steht als Dosierung im Text, die Auto-Generierung kennt nur Haupt und Zubehör und nutzt sie noch nicht getrennt.

---

## 30.11.2026 · Version 37: Umbenennung in SmartLift

- **Problem/Auslöser:** Martin: Die App heißt bisher „Tagesform“, aber der Name passt nicht zur Funktion. Es gibt noch keine aktive KI im Einsatz, deshalb wollte er zuerst „Ai Lifting“ vermeiden und sich für einen ehrlichen Namen entscheiden. Gewählt wurde SmartLift mit dem Untertitel „Smart Workout Planner“.
- **Entscheidung:** Sichtbare Namen geändert: Header-Logo, Seitentitel, Titel für Home-Bildschirm (iOS), manifest.json (name und short_name) und der Dateiname des Backups. „Tagesform“ bleibt als Begriff für den täglichen Check, weil er die Funktion beschreibt. Interne IDs und der localStorage-Schlüssel (`tagesform.v1`) bleiben gleich, damit keine Daten verloren gehen.
- **Begründung:** Der Name soll zur tatsächlichen Funktion passen. Eine Umbenennung der Schlüssel hätte bestehende Daten im Browser unlesbar gemacht.
- **Ergebnis:** Version 37. Nicht im Browser gegengeprüft. Die Daten bleiben über den unveränderten Schlüssel erhalten. Auf dem Handy erscheint der neue Name nach einer Neuinstallation der App auf dem Startbildschirm.

---

## 30.11.2026 · Version 36: Dauer-Stufen im Onboarding, Definition umgedreht

- **Problem/Auslöser:** Martin nach dem Test von v35: Der Definitions-Schalter ist unklar und kürzt nur Volumen, fachlich ist es umgekehrt. Wichtiger: Die Zeitwahl soll direkt unter die Tageswahl, je Tagezahl vorgewählt, und die Zeit soll die Anzahl der Zusatzübungen bestimmen.
- **Entscheidung:** Die Dauer steht jetzt als Chips (45 / 60 / 75 / 90 / 105 Min / Voll) direkt unter den Tagen. Die Empfehlung ist je Tagezahl vorgewählt (2 Tage 105, 3 Tage 90, 4 Tage 75, 5 Tage 60) und als „empfohlen“ markiert. Bei weniger Zeit entfallen schrittweise zuerst T3, dann T2 (jeweils erst ohne Priorität), T1 bleibt immer. Statt Sätze zu kürzen wird also die Übungszahl gesenkt. Die Karte zeigt die Wirkung: Ø Dauer und Übungen pro Tag voll gegen mit gewählter Zeit, dazu „Dadurch entfallen: …“ je Tag. Die Definitionsphase steht ans Ende, heißt klar erklärt „leichter, mehr Sätze und Wiederholungen bei T3, T1 bleibt schwer“ und ist jetzt umgekehrt: T3 bekommt +1 (bei bis zu 3 Tagen) oder +2 Sätze und höhere Wiederholungen (z. B. 12–25 statt 10–20), T1 bleibt unverändert.
- **Ergebnis:** Beispiel Bodybuilder 2 Tage: Voll ca. 105/107 Min, bei 90 Min 87/89 Min mit je zwei T3 weniger, bei 60 Min nur noch die T1. Screen: [Dauer-Stufen](screens/plan-zeit-v36.png).

---

## 30.11.2026 · Version 35: Plan-Modus Schritt 3 (Durchgänge, Zeit, Signal, Volumen, Backup, Erklärung)

- **Problem/Auslöser:** Martin: „Okay, los.“ für den dritten Block des Plan-Modus.
- **Entscheidung:** (1) Der Fortschritt hängt an der Übung (Gewicht, Setback-Zähler) und an der Einheitenzählung, nicht am Kalender. Ein Planwechsel behält Gewichte und Zähler und startet einen neuen Durchgang, einen neuen Durchgang gibt es auch auf Knopfdruck. Der Wochenzähler zählt Trainingswochen planübergreifend. (2) Jede Einheit hat Startzeit, Ende, Gesamtdauer, Volumen, Sätze und Wiederholungen, im Verlauf gespeichert und nach dem Abschluss als Zusammenfassung angezeigt. Die Satzzeit ist mit 3,5 s pro Wiederholung geschätzt, der Rest zählt als Pause. Das ist ehrlich als „geschätzt“ markiert, weil die App Satzanfang und -ende nicht misst. (3) Pausenende: kurzer Doppel-Ton über Web Audio (Audio-Sitzung auf „ambient“, damit Musik weiterlaufen kann) und Vibration, beides in den Ziele-Einstellungen schaltbar. In einer PWA gehen Vibration nur auf Android und Signale nur bei offener App, Uhr oder Push brauchen eine native App. (4) Tabelle „Sätze pro Muskel und Woche“ je Tag mit Glute-Ampel (unter 8 / 8–13 / 13–22 / 22–30 / über 30), nur als Hinweis ohne Deckelung, dazu die tatsächlichen Po-Sätze der letzten 7 Tage. (5) Backup als Datei (Download) und Laden aus Datei, dazu „Noch kein Backup gemacht“ im Plan-Tab und in den Daten. (6) Aufklappbare Kurz-Erklärung zu Tiers, RIR, Intro, Steigern, Setback, Umfang und Durchgang.
- **Ergebnis:** Im Browser-Test durchgespielt (Einheit mit Summary, Planwechsel mit erhaltenem Fortschritt, Backup-Download, Signal ohne Fehler). Ton und Vibration selbst sind nur auf einem echten Gerät prüfbar. Offen: Auswertung und Graphen (Schritt 3b). Screens: [Zusammenfassung](screens/plan-summary-v35.png), [Volumen](screens/plan-volumen-v35.png), [Signal und Backup](screens/ziele-signal-backup-v35.png).

---

## 30.11.2026 · Version 34: Typ-Verhalten der Tiers und Gegenprobe der Dauer

- **Problem/Auslöser:** Martin legte die Referenz-Screenshots der Vorbild-App für 2 und 3 Tage nochmals vor: pro Tag 8–11 Übungen, davon beim Bodybuilding mehrere Hauptübungen (P1), beim Powerbuilding eher nur eine. Die Dauer sollte damit gegengeprüft und für 4 und 5 Tage heruntergebrochen werden.
- **Entscheidung:** Nur Struktur und Zahlen, keine Inhalte übernommen. Gegenprobe der Formel (6 Min + Sätze × 4,0 / 3,0 / 2,2 je Tier): 4 P1 à 3 Sätze, 3 P2, 4 P3 ergeben rechnerisch etwa 100 Min, passend zu „ca. 95–110“ bei 2 Tagen; 3 Tage mit etwa 8 Übungen ergeben etwa 85, passend zu „ca. 80–90“. Typ-Verhalten im Generator: Bodybuilder hebt pro Tag bis zu drei Mehrgelenk-Übungen von T2 auf T1 (also bis zu vier T1), Powerbuilder bleibt bei einem T1 plus T2/T3, Powerlifter bekommt zwei T1 und höchstens je zwei T2 und T3.
- **Ergebnis:** Berechnet: Bodybuilder 2 Tage 10 Übungen ca. 105 Min, 3 Tage 7–8 Übungen ca. 80–90, 4 Tage 6 Übungen ca. 62–67, 5 Tage 5–6 Übungen ca. 55–67. Powerbuilder 2 Tage ca. 90, 3 Tage 70–78, 4 Tage 60–62. Powerlifter 2 Tage 77–86, 4 Tage 56–65. Obere Tage im 4-Tage-Split liegen mit ca. 67 Min leicht unter der Referenz (ca. 75).

---

## 30.11.2026 · Version 33: Dauer aus Übungszahl berechnet

- **Problem/Auslöser:** Martin: Bei weniger Trainingstagen sind die Einheiten länger, bei mehr kürzer, das Wochenvolumen soll etwa gleich bleiben. Die Dauer soll nicht als Tabelle vorgegeben, sondern aus der Übungszahl abgeleitet werden. Aus der Vorbild-App ist grob bekannt: 2 Tage etwa 95–110 Min bei 10–11 Übungen, 3 Tage etwa 70–90 Min bei 8–10 Übungen.
- **Entscheidung:** Schätzformel pro Einheit: 6 Min Aufwärmen plus Sätze × Minuten je Tier inkl. Pause (T1 4,0, T2 3,0, T3 2,2). Die Konstanten sind so gewählt, dass unsere 2- und 3-Tage-Pläne in den bekannten Spannen landen; 4 und 5 Tage ergeben sich daraus ohne eigene Werte. Bei 2 und 3 Tagen bekommt jeder Tag Zusatzübungen und mehr Sätze, damit das Volumen pro Muskel nicht einbricht. Das Zeitlimit im Onboarding ist standardmäßig „Kein Limit“, die Dauer wird berechnet und angezeigt; ein selbst gesetztes Limit kürzt zuerst Ergänzungen. Der Prio-Filter bleibt der Regler bei zu wenig Zeit.
- **Ergebnis:** Plausibilitätscheck gegen die Spannen bestanden, 4 und 5 Tage liegen bei etwa 50–70 Min je Einheit.

---

## 30.11.2026 · Version 32: Plan-Modus Schritt 2, Training im Plan

- **Problem/Auslöser:** Martin: „Jetzt an den Punkt umsetzen“. Der gewählte Plan sollte nicht nur angezeigt, sondern trainiert werden können, mit Fortschritt je Übung statt je Kalenderwoche.
- **Entscheidung:** Plan-Tab mit Kopf „Durchgang X · Einheit N“. Der Durchgang zählt flexibel (kleinste Einheitenzahl über alle Tage), vorgeschlagen wird der Tag, der am längsten her ist. Prio-Filter „Alle / T1 + T2 / Nur T1“ zeigt die geschätzte Dauer. In der Einheit gibt es Tier-Tabs T1/T2/T3 mit Satzzähler. Die Übungskarte zeigt Art und Muskelgruppe, „Letztes Mal“ (gemeinsamer Verlauf mit Freestyle), vorbefülltes Gewicht, Aufwärmsätze bei T1, Tauschen (bleibt gespeichert), Notiz und Pausentimer je Tier. Beim ersten Mal einer Übung gilt Intro: Arbeitsgewicht frei wählen, Ziel-RIR 3/2/2 bei gleichem Gewicht, danach Basis. Danach fragt die App „Konntest du dich steigern?“ (Ja = mehr kg oder Wdh. als letztes Mal, die App zeigt den Vergleich). Ja und alle Sätze am oberen Wdh.-Ende: nächstes Mal mehr Gewicht. Zweimal Nein in Folge: Setback, Gewicht −10 % und +1 Satz, je Übung. Der Po-Schalter im Onboarding erscheint nur bei Frau und ist derselbe Zustand wie „Po: Spezialisierung“ im Männchen. Wiederholungen müssen eingetragen werden, damit Vergleich und Progression nicht auf Annahmen beruhen.
- **Ergebnis:** [Plan-Start](screens/plan-home2-v32.png), [Einheit](screens/plan-session-v32.png), [nach Setback](screens/plan-session2-v32.png). Im Browser-Test durchgespielt: Intro, Vorbefüllung, 2× Nein mit Setback (60 → 55 kg, 4 Sätze), Tauschen. Offen: Powerlifter-Phasenschema (Schritt 4), Videos, Erklärung.

---

## 30.11.2026 · Version 31: Plan-Modus Schritt 1 (Onboarding) und RIR als Standard

- **Problem/Auslöser:** Martin: „Hauptmenü Punkt 2 dann umzusetzen nach Plan“. Die App sollte neben dem Auto-/Freestyle-Modus einen Plan-Modus bekommen, der mit wenig Fragen einen Wochenplan liefert. Struktur-Inspiration kam aus einer anderen App; Inhalte, Texte, Bilder und Namen werden bewusst nicht übernommen.
- **Entscheidung:** Der bisherige Tab „Heute“ heißt jetzt „Freestyle“, neu dazu kommt der Tab „Plan“. Onboarding in drei Fragen: Typ (Powerlifter, Powerbuilder, Bodybuilder, Ästhetik mit Mann/Frau-Schalter, eigene SVG-Platzhalterfiguren), Trainingstage (2–5) und Split mit Info-Symbol, das je Tag die Übungen mit Tier (T1–T3) aufklappt, dazu „Eigener Split“, Zeitlimit und ein Definitions-Schalter. Pläne sind Regeln, keine festen Listen: Der Typ setzt Sätze×Wdh. je Tier (z. B. Powerlifter T1 4–5×2–5, Bodybuilder T3 3–4×10–20), Geschlecht, Ästhetik-Typ und die Spezialisierungen im Männchen verschieben die Partien. Frau/Bikini: Schrägbank statt Flachbank, Brust knapp, Schultern und Rücken betont, Glutes werden auf ca. 14 gewichtete Sätze pro Woche aufgefüllt (Squat/Hinge zählen halb). Die Übungswahl für T2/T3 nutzt EMG-Rangwerte aus data/emg.json, wo gemessen, und beachtet das Equipment des gewählten Ortes. „Plan wählen“ ist erst nach Typ, Tagen und Split aktiv; danach zeigt der Plan-Tab die Woche als Platzhalter, die Trainingsansicht folgt in Schritt 2. Zusätzlich: Anstrengung wird standardmäßig als RIR angezeigt, Umschalter auf RPE unter Ziele.
- **Ergebnis:** Neue Screens: [Onboarding](screens/plan-onboarding-v31.png), [Split mit Übungen](screens/plan-split-info-v31.png), [Plan-Übersicht](screens/plan-home-v31.png), [Eigener Split](screens/plan-custom-v31.png). Freestyle bleibt unverändert funktionsfähig. Offen: Training mit Gewichten im Plan, Progression, Erklärung, Videos, Durchgänge und Phasen.

---

## 30.11.2026 · Datenbasis (keine App-Version): EMG-Datenbank aus T Nation

- **Problem/Auslöser:** Martin lieferte fünf gespeicherte T-Nation-Seiten („Inside the Muscles“, Contreras) mit gemessenen EMG-Werten pro Übung und fragte, ob das als Datenbank taugt. Er wollte erst Essenz und Rauschen trennen, bevor etwas angelegt wird. Weiter: Die Beschreibungstexte widersprechen den Messungen teils, und Komplexübungen haben weniger EMG pro Muskel, sind aber ganzkörperlich effizienter. Außerdem sei das eher für T2 und T3 interessant.
- **Entscheidung:** Nicht die Rohwerte übernehmen. 233 Tabellenzeilen werden zu 173 Übungen (Lastvarianten und Duplikate zusammengelegt), Werte unter 20 % des Muskel-Referenzwerts entfallen, Spezialgerät steht außerhalb des Rankings. Je Muskel gibt es eine Essenz-Liste. Die Texte sind als 44 `insights` erfasst, sieben davon widersprechen den Zahlen (z. B. Kurzhantel- vs. Langhantelrudern, Bridge vs. Vierfüßler). Jede Übung trägt `complexity` und `efficiency`, damit Komplexübungen fair verglichen werden. EMG steuert Auswahl und Rotation in T2/T3, T1 bleibt bei Progression und Effizienz.
- **Ergebnis:** [docs/emg-datenbank.md](emg-datenbank.md), `data/emg.json`, Bauskript `tools/build_emg.py`. Abgleich mit der Recherche: Die Halb-Regel für Squat/Hinge passt zu den Daten, der vorgeschlagene Faktor gmax/3 (0,66) wäre zu hoch. Noch nichts in die App eingebaut.

---

## 30.11.2026 · Recherche (keine App-Version): Volumen und EMG

- **Problem/Auslöser:** Martin wollte die Zahlen der Glute-Volumen-Ampel prüfen lassen und für die Übungs-Kategorisierung die gemessene Muskelaktivität (EMG) nutzen, wie in Tabellen von Bret Contreras und T-Nation.
- **Entscheidung:** Erst recherchieren und dokumentieren, nichts an der App ändern. Belegte Zahlen und Schätzungen sind im Dokument getrennt gekennzeichnet, weil PubMed und PMC zum Teil den Abruf blockierten.
- **Ergebnis:** [docs/recherche-volumen-emg.md](recherche-volumen-emg.md). Vorschlag: Ampel in fünf Stufen (<8 / 8–13 / 13–22 / 22–30 / >30 „sehr viel“) und ein Aktivierungs-Score `gmax`/`gmed` pro Übung, der Kategorisierung und gewichtete Satzzählung trägt. Offen: Contreras-Tabellen aus T-Nation, die nicht abrufbar waren.

---

## 28.11.2026 · Version 30: Warm-up unter dem Tagesplan

- **Problem/Auslöser:** Martin: Der Warm-up-Schalter steht im Auswahlbereich oben. Die Warm-up-Einträge sollen direkt unter der Überschrift des Tagesplans erscheinen, und zwar sanft, wenn man den Schalter einschaltet, und nicht als Sprung.
- **Entscheidung:** Der Schalter wandert von der Heute-Karte unter die Planüberschrift, direkt vor die Warm-up-Karte. Beim Einschalten klappt die Karte sanft auf (Höhe und Einblenden, 0,3 s). Die Animation läuft nur beim Einschalten, nicht bei jedem Neuaufbau. Bei reduzierter Bewegung entfällt sie.
- **Begründung:** Der Warm-up gehört zum Plan. Wer ihn einschaltet, sieht sofort, was dazukommt. Die Höhenanimation hält die Übungsliste sichtbar in Bewegung und springt nicht.
- **Ergebnis:** Headless-Test (390 px): Schalter steht unter der Planüberschrift, Warm-up-Karte erscheint, keine JavaScript-Fehler. Version 30.

## 28.11.2026 · Version 29: Tagesform direkt unter „Wie geht's dir heute?“

- **Problem/Auslöser:** Martin: Der Tagesform-Bereich (Quick-Slider bzw. Detail mit Energie/Schlaf/Muskelkater/Stress und Quick/Detail-Umschalter) steht zu weit unten, nach Worauf-hast-du-Lust, Wo-trainierst-du und den anderen Auswahlen. Er will ihn direkt unter der Überschrift.
- **Entscheidung:** Der Block wird unverändert an den Anfang der Karte verschoben, direkt unter die Überschrift. Danach folgen Worauf hast du Lust, Wo trainierst du, Heute bevorzugt, Warm-up, Plan zeigt, Zeit und Gesundheit. Funktion, Texte und Design bleiben gleich.
- **Begründung:** Die Tagesform ist die erste Eingabe, die man am Morgen macht. Weiter oben steht sie, bevor man sich über Trainingsziel und Ort Gedanken macht.
- **Ergebnis:** Headless-Test (390 px): Reihenfolge stimmt, keine JavaScript-Fehler. Screenshot unter docs/screens/tagesform-oben-v29.png. Version 29.

## 28.11.2026 · Version 28: Tausch ohne Springen, Zurück-Verlauf

- **Problem/Auslöser:** Martin: Beim Tippen auf ↻ springt die Seite, am stärksten beim ersten Eintrag (mehrere Pixel), bei den folgenden subtiler. Er will, dass die Scrollposition exakt gleich bleibt, und dass ↶ so lange da ist, bis man wieder bei der Anfangsübung des ersten Vorschlags angekommen ist.
- **Messung (Headless, 390 px Breite):** Beim ersten Tausch rutschte die gesamte Liste um 56,6 px, weil über der Liste die Hinweisbox „Training läuft“ erschien. Danach wanderten Zeilen je nach Namenslänge um 4,9 bis 28 px.
- **Entscheidung:** Nur die getauschte Zeile wird ersetzt statt der ganzen Ansicht. Die Hinweisbox sitzt unter der Liste. Jede Zeile hat eine feste Mindesthöhe, Namen und Hinweise sind auf 2 Zeilen begrenzt. ↶ nutzt pro Zeile einen Verlauf (Stack) und verschwindet erst, wenn die Ausgangsübung wieder erreicht ist.
- **Ergebnis:** Nach dem Fix 0,0 px Verschiebung von scrollY, der getauschten Zeile und aller Zeilen in 12 Tauschvorgängen. Verlauf getestet: 3 Tausche, 3 Rückschritte bis zur Anfangsübung, dann verschwindet ↶. Version 28.

## 28.11.2026 · Version 27: T2-Erklärung präzisiert

- **Problem/Auslöser:** Martin: In der Erklärung unter dem Plan stand, T2 sei eine Variante von T1. Das stimmt nur meistens. T2 ist eine unterstützende Übung mit Carry-over zu T1. Das kann eine Variante sein, aber auch eine andere Übung.
- **Entscheidung:** Die Erklärung in den Tier-Hinweisen und in der Legende sagt jetzt „unterstützende Übung mit Carry-over zu T1 (meist Variante, kann auch eine andere Übung sein)“. Sonst wurde nichts geändert.
- **Begründung:** Die Formulierung deckt beide Fälle ab. Sie bleibt so kurz, dass sie in die bestehende Hinweisbox passt.
- **Ergebnis:** Reine Textkorrektur, keine Logikänderung. Version 27.

## 28.11.2026 · Version 26: Übung tauschen statt „Besetzt“

- **Problem/Auslöser:** Martin: Der Button „Besetzt“ passt nicht zu dem, was er tut. Der Wechsel wirkt abrupt, die Liste springt, und der Toast oben lenkt ab. Er wünscht sich ein Zurück. Zusätzlich: Übergänge zwischen Auto und den Tagestyp-Chips auf der Heute-Seite wirken hakelig.
- **Entscheidung:** Kreispfeil-Icon mit Tooltip und aria-label „Übung tauschen“. Kein Toast mehr beim Tausch, stattdessen ein kurzes Highlight am Listenelement. Scrollposition bleibt beim Neuaufbau erhalten. Nach jedem Tausch erscheint ein ↶ „Tausch rückgängig“ am Element, bis zum nächsten Tausch. Es stellt die vorherige Übung und ihre Gewichte wieder her. Gilt für Planliste und Trainingsansicht. Chips, Segmente und Hinweisboxen bekommen kurze Übergänge (0,2 s). Der Karten-Einblendeffekt bei jedem Neuaufbau ist entfernt, weil er bei jedem Tippen ruckelte.
- **Begründung:** Das Icon sagt, was passiert. Das Highlight an der Zeile zeigt, was sich geändert hat, ohne die Aufmerksamkeit auf den Kopf der Seite zu ziehen. Das Undo macht den Tausch gefahrlos.
- **Offen:** Die Zeilenhöhe ändert sich weiter, wenn ein Ersatzname länger oder kürzer ist. Die Scrollposition bleibt aber stabil.
- **Ergebnis:** Im Browsertest: Tausch wechselt die Übung (z. B. Hip Thrust (Langhantel) → Hip-Thrust-Maschine), kein Toast, Undo stellt die alte Übung wieder her, keine Fehler in der Konsole.

## 28.11.2026 · Version 25: Abgleich von Repo und Artifact

- **Problem/Auslöser:** Nach dem Merge von Version 24 (Studio-Equipment, PR #3) meldete ein anderer Thread, auf `main` fehlten Nur-Muster-Ansicht, Blättern bei Auto, Update-Hinweis und das Bein-&-Po-Profil.
- **Befund:** `main` war vollständig. Die Historie ist linear, Version 24 setzt auf Version 23 auf und ändert nur die Studio-Ausrüstung und die Warm-up-Geräte. Nur-Muster-Ansicht, Blättern, Update-Hinweis und alle Tagesprofile sind vorhanden. Wahrscheinlich hat der Thread einen veralteten Stand gelesen.
- **Entscheidung:** `main` bleibt die Quelle. Das Artifact wird künftig aus der `index.html` von `main` erzeugt (ohne Service Worker und ohne Head), damit beide Stände identisch sind. Version 25 bringt beides auf denselben Stand.
- **Ergebnis:** Keine Funktionen verloren. Repo und Artifact zeigen Version 25.

## 28.11.2026 · Version 24: Studio-Equipment nach echtem Studio

- **Problem/Auslöser:** Martin beschrieb sein Studio: Hammer-Strength-Racks, Matrix-Steckgeräte inklusive Smith-Maschine, Hammer-Strength-Scheibengeräte, alle Lang- und Kurzhanteln, ein Freibereich mit Turm (Klimmzug, Dip, Bänder), ein Stretching-Raum, Power Plate und Faszienrolle. Im Profil gab es nur Maschinen/Kabel, Langhantel, Kurzhantel und Eigengewicht.
- **Entscheidung:** Zwei neue Gerätekategorien für Übungen: Scheibengeräte (plate-loaded) und Smith-Maschine. Smith-Übungen zählen nicht mehr als Maschine. Scheibengeräte sind Hack Squat, Beinpresse, Brustpresse und Schulterpresse. Die Zuordnung läuft über den Übungsnamen und ist eine Annahme, die Martin gegenlesen sollte. Zusätzlich gibt es Faszienrolle und Power Plate als Orts-Option. Sie stehen als Warm-up-Favoriten zur Verfügung und erscheinen nur, wenn der Ort sie hat.
- **Entscheidung (Freihantel/Geräte):** Der Schalter „Heute bevorzugt“ trennt jetzt sauber: Freihantel nur Langhantel und Kurzhantel, Geräte umfasst Steckgeräte, Scheibengeräte und Smith.
- **Entscheidung (Klimmzug und Dip):** Sie bleiben Eigengewicht und sind an jedem Ort verfügbar. Ein eigener Turm-Schalter hätte nichts verändert und wurde deshalb nicht eingeführt.
- **Begründung:** Die Kategorien folgen dem, was Martin beim Training tatsächlich vor sich hat. Dadurch landen Übungen wie Smith-Hip-Thrust, Hack Squat oder Klimmzüge nur dort, wo sie wirklich gehen.
- **Migration:** Das gespeicherte Studio-Profil bekommt die neuen Geräte einmalig gesetzt (Feld `eqV`). Andere Orte bleiben unverändert.
- **Ergebnis:** Der Ort Studio hat Maschinen/Kabel, Scheibengeräte, Smith, Langhantel, Kurzhantel, Faszienrolle und Power Plate. Eigengewicht geht immer.

## 28.11.2026 · Version 23: Bikini-Ziel und Glute-Satzvolumen statt „X von 3 Tagen“

- **Problem/Auslöser:** Martin wollte für das Bikini-Model-Ziel optimieren (Glutes Priorität, V-Form, Schulter-Cap, wenig Brust und Trapez). Außerdem fand er feste „X von 3 Glute-Tagen“ unpassend: Glute-Einheiten werden über die Zeit gewählt, und die Info soll sich ändern, wenn er mehr Zeit wählt und dadurch Übungen dazukommen.
- **Entscheidung (Bikini):** Der Hybrid-Tag beginnt mit Schrägbank oder Überkopfdrücken (im Wechsel) statt Flachbank und enthält Rudern, Latzug und Seitheben. Der Pump-Tag lässt Flachbank und Überkopfdrücken weg und nimmt Seitheben auf. Neues Bewegungsmuster Seitheben mit Kabel, Maschine und Kurzhantel, 12–20 Wdh.
- **Entscheidung (Volumen):** Die Auto-Infozeile zeigt die harten Glute-Sätze der letzten 7 Tage inklusive heutigem Plan, mit Einordnung wenig, moderat, gut oder viel. Zählweise: Thrust, Abduktion und Glute-Isolation zählen voll, Squat, Lunge und Hinge halb. Richtwerte: unter 10 wenig, 10–14 moderat, 14–25 gut, über 25 viel. Bei der Spezialisierung Glutes werden die Schwellen mit 1,25 multipliziert.
- **Begründung:** Das Volumen ist die eigentliche Steuergröße, nicht die Anzahl der Tage, damit 5–6 Trainingstage sauber funktionieren. Die Zahl wird bei jedem Neuaufbau des Plans neu berechnet und reagiert deshalb live auf die Zeitwahl. Der Auto-Vorschlag bevorzugt Glute-Tage, solange die bisherigen Sätze unter der Marke „gut“ liegen, und meidet sie über der Obergrenze.
- **Ergebnis:** Die Richtwerte sind Annahmen und sollten nach Martins Erfahrung angepasst werden.

## 28.11.2026 · Version 22: Tagesprofile korrigiert: Bein & Po, Hybrid, Pump

- **Problem/Auslöser:** Martin korrigierte die Profile aus Version 21. Tag 1 ist ein klassischer Bein-Po-Tag mit „von allem etwas“, kein reiner Kraft-Tag. Tag 2 ist ein klassischer Hybrid-Tag wie bei Cody, kein reiner Oberkörper-Tag. Tag 3 bleibt der Definitions- bzw. Pump-Tag.
- **Entscheidung:** Rotation Glute & Beine, Hybrid, Ganzkörper Glute. Tag 1 (Bein & Po): T1 4×5–8, T2 3×8–12, T3 3×12–20 Wdh. Tag 2 (Hybrid, GZCL): T1 ist der schwere Oberkörper-Lift (Bankdrücken oder Schulterdrücken, 4×3–6), T2 die Carry-over-Variante eines Unterkörper- oder Glute-Lifts (Squat-Variante, 3×6–10), dazu Rudern und Vertikalzug sowie Thrust und Abduktion als T3. Tag 3 (Pump): kein T1, T2 mit 10–15, T3 mit 15–25 Wdh.
- **Begründung:** Das Profil steuert den Tier-Mix des ganzen Tages. Der Hybrid-Tag verbindet Oberkörper-Kraft mit unterkörperbezogenem Carry-over, wie in GZCL-Hybridtagen üblich. Der manuelle Chip „Upper“ bleibt ein reiner Oberkörper-Tag, nur Auto und Rotation nutzen bei aktivem Glute-System den Hybrid.
- **Ergebnis:** Hinweise im Plan benennen das Profil, der Pump-Tag steht zusätzlich im Titel.

## 28.11.2026 · Version 21: Tagesprofile in der Glute-Rotation (Kraft und Pump)

- **Problem/Auslöser:** Martin vermutete, dass Brets dritter Tag ein Definitions- bzw. Pump-Tag war, während Glute & Beine und Oberkörper Kraft-Tage mit schweren Hauptübungen sind. Er betonte, dass das Tier-Prinzip für den ganzen Tag gilt, also dass an Tag 3 entweder die T1-Übung mehr Wiederholungen hat oder es nur T2 und T3 beziehungsweise nur T3 gibt.
- **Entscheidung:** Bei aktivem Glute-System bekommt jeder Tag der Rotation ein Profil. Glute & Beine und Oberkörper sind Kraft-Tage: T1 mit 4×3–6 Wdh., T2 mit 3×6–10 Wdh. Ganzkörper Glute ist der Pump-Tag ohne T1: T2 mit 3×10–15 Wdh., T3 mit 3×15–25 Wdh. und kurzen Pausen. Das Profil steht im Titel, zum Beispiel „Ganzkörper Glute · Pump-Tag“, und als Hinweis unter dem Plan.
- **Begründung:** Das Profil steuert den Tier-Mix des ganzen Tages, nicht nur die Wiederholungen. T1 ist nach GZCL per Definition schwer, deshalb entfällt es am Pump-Tag. Tagesform, Easy, Krankheit und Wiedereinstieg wirken darüber und reduzieren Sätze und Intensität wie bisher. Ist das Ziel für die Partie bereits Kraft, bleibt dessen schwerere Vorgabe für T1.
- **Ergebnis:** Eine Daily-Undulating-Rotation Kraft, Kraft, Pump. Die Schwellen sind Annahmen aus Brets Idee und sollten an Martins Erfahrung angepasst werden.

## 28.11.2026 · Version 20: „(Vorschlag)“ statt „(übersprungen)“ beim Durchblättern

- **Problem/Auslöser:** Martin fand „(übersprungen)“ in der Auto-Zeile überflüssig, und der Hinweis stand offenbar doppelt da. Er wollte stattdessen sehen, welcher Tag der heutige Vorschlag ist.
- **Entscheidung:** Beim Blättern trägt nur der Tag, den Auto heute vorschlägt, den Zusatz „(Vorschlag)“. Er ist per Default gewählt. Der Vorschlag leitet sich aus der letzten abgeschlossenen Einheit ab, die mit dem tatsächlich trainierten Tagestyp im Verlauf steht. Trainiert Martin heute einen anderen Tag als vorgeschlagen, zählt die Rotation morgen von diesem Tag weiter.
- **Begründung:** Eine Markierung am Vorschlag ist klarer als ein Hinweis auf Abweichung. Die Rotation hängt nur an abgeschlossenen Einheiten, nicht an der Auswahl im Blätter-Schalter.
- **Ergebnis:** Zeile zeigt „Glute & Beine (Vorschlag)“, beim Blättern ohne Zusatz.

## 28.11.2026 · Version 19: Warm-up-Schalter

- **Problem/Auslöser:** Martin wollte vor dem Training passende Mobility- und Aufwärmübungen, zum Beispiel Overhead Pause Squat, Butcher Block Stretch und World's Greatest Stretch.
- **Entscheidung:** Ein Schalter auf der Heute-Seite. Bei An erscheint über der Übungsliste und im Training ein Warm-up mit 2–3 Übungen aus einer Favoritenliste, passend zum Tagestyp (Unterkörper und Glute: Hüfte und Glute-Aktivierung, Oberkörper: Brust, Schulter, Brustwirbelsäule, Ganzkörper: von beidem). Dazu Aufwärmsätze der ersten Hauptübung bei 40, 60 und 80 % des Arbeitsgewichts. Die Favoriten pflegt Martin im Profil.
- **Begründung:** Kurz halten (maximal etwa 8 Minuten) und passend zum Tag, ohne den Plan zu verändern. Das Warm-up fließt nicht in die Zeitplanung ein.
- **Ergebnis:** Zehn Übungen in der Bibliothek, sechs davon als Startfavoriten. Standardmäßig aus.

## 28.11.2026 · Version 18: Vorschlag bei Auto vor- und zurückblättern

- **Problem/Auslöser:** Martin wollte den Auto-Vorschlag vor- und zurückskippen können.
- **Entscheidung:** Kleine Pfeile links und rechts der Info-Zeile bei Auto. Sie blättern durch die Rotation (Glute & Beine, Oberkörper, Ganzkörper Glute, bei ausgeschaltetem Glute-System Unterkörper, Oberkörper, Ganzkörper). Gilt nur für heute und wird am nächsten Tag zurückgesetzt.
- **Begründung:** Man bleibt bei Auto und muss keinen festen Tagestyp wählen. Die Rotation zählt vom tatsächlich trainierten Tag weiter, weil sie sich aus dem Verlauf ableitet.
- **Ergebnis:** Auto-Zeile mit ‹ › und Hinweis „übersprungen“.

## 28.11.2026 · Version 17: Glute-System-Hinweis bei Auto

- **Problem/Auslöser:** Martin wollte bei Auto sehen, dass das Glute-System an ist und wo man in der Rotation steht.
- **Entscheidung:** Über den Chips steht bei Auto und aktivem Glute-System eine dezente Infozeile mit Glute-Einheiten der letzten 7 Tage und dem Tagesvorschlag. Kein neues Bedienelement.
- **Begründung:** Information, ohne den ersten Bildschirm zu überladen.
- **Ergebnis:** Zeile erscheint nur bei Auto und aktivem Glute-System.

## 28.11.2026 · Version 16: Glute-Zähler als rollendes 7-Tage-Fenster benannt

- **Problem/Auslöser:** Martin fragte, ob „Glute-Tag X von 3 diese Woche“ ab Montag zählt oder die vergangenen Tage. Rollend fand er besser.
- **Entscheidung:** Die Zählung war schon rollend (letzte 7 mal 24 Stunden). Nur der Hinweistext heißt jetzt „in den letzten 7 Tagen“.
- **Begründung:** Der Text soll zur tatsächlichen Logik passen, die auch der Smart-Vorschlag nutzt.
- **Ergebnis:** Nur Textänderung, keine Logikänderung.

## 28.11.2026 · Version 15: „Letztes Mal“-Block in der Trainingsansicht

- **Commit:** `d192736` (Branch `claude/project-thread-c292w6`, 16:14 UTC, noch nicht auf `main`)
- **Problem/Auslöser:** Im Training fehlte der Vergleich mit der letzten Einheit.
- **Entscheidung:** Pro Übung ein Block mit Datum, Sätzen × Wdh × kg und Gesamtvolumen. Dazu ein Indikator, ob das heutige Volumen bisher über oder unter dem letzten Mal liegt. Ohne Historie wird nichts angezeigt.
- **Begründung:** Der letzte abgeschlossene Stand dient als direkter Maßstab im Training. Der Block ist rein informativ und ändert die Planlogik nicht.
- **Ergebnis:** Ausgeliefert als Version 15.

## 28.11.2026 · Version 14: Ziele-Drill-down am Männchen, Schwachstellen als eigenes Plugin

- **Commit:** `c251f66` (15:47 UTC)
- **Problem/Auslöser:** Ziele waren nicht nach Körperregion aufgeschlüsselt. Schwachstellen sollten separat berücksichtigt werden können.
- **Entscheidung:** Ziele werden nach Region und Partie am Körper-Männchen gesetzt, mit Drill-down. Schwachstellen laufen als separates Plugin.
- **Begründung:** Getrennt bleiben Ziele (Priorität über Körperregionen) und Schwachstellen (Zusatz) unabhängig voneinander.
- **Ergebnis:** Ziele sind nach Region und Partie einstellbar. Schwachstellen sind ein optionaler Zusatz.

## 28.11.2026 · Kopfzeile mit Version, Build-Zeit und Neu-laden (ohne eigene Versionsnummer)

- **Commits:** `fcca0b9` und `35bae4b` (beide 15:36 UTC)
- **Problem/Auslöser:** Der Vollbild-Schalter sollte weg. Es war nicht erkennbar, welcher Stand läuft.
- **Entscheidung:** Vollbild-Schalter entfernt. Die Kopfzeile zeigt Version und Build-Zeit sowie einen Neu-laden-Button. Ein Update-Hinweis erscheint bei neuer Version.
- **Begründung:** Sichtbare Version und Neu-laden geben Kontrolle über den installierten Stand.
- **Ergebnis:** Versionsstand ist sichtbar, Updates lassen sich direkt holen.

## 28.11.2026 · Muster-Ansicht, Tagesfilter Freihantel/Geräte, Besetzt-Button (ohne eigene Versionsnummer)

- **Commit:** `5c2d105` (15:33 UTC)
- **Problem/Auslöser:** Die Übungsauswahl passte nicht zu Ausrüstung und Verfügbarkeit im Studio.
- **Entscheidung:** Muster-Ansicht, Tagesfilter Freihantel oder Geräte, Equipment-Umschalter. Besetzt-Button pro Übung.
- **Begründung:** Filter nach Ausrüstung und ein Besetzt-Markierung halten die Auswahl im Studio praktikabel.
- **Ergebnis:** Die Tagesauswahl berücksichtigt die verfügbare Ausrüstung.

## 28.11.2026 · Orte: Studio, Zu Hause, Unterwegs (ohne eigene Versionsnummer)

- **Commit:** `6f63608` (15:29 UTC)
- **Problem/Auslöser:** Nicht jede Übung ist an jedem Ort machbar.
- **Entscheidung:** Drei Orte mit eigenen Equipment-Profilen.
- **Begründung:** Ein Ort-Profil filtert vorab, was an dem Ort machbar ist.
- **Ergebnis:** Ort und Equipment sind Teil der Planlogik.

## 28.11.2026 · Übungsdatenbank 60 → 146, Brets Basic-Ganzkörpertag, Tiers T1 bis T3 (ohne eigene Versionsnummer)

- **Commit:** `71c2a69` (15:26 UTC)
- **Problem/Auslöser:** Die Übungsdatenbank war zu klein. Martin wollte Brets Basic-Template abbilden.
- **Entscheidung:** Datenbank auf 146 Übungen erweitert, darunter Brets Basic-Template und GZCL-Tiers. Tiers T1 bis T3 werden als Rollen eingeführt.
- **Begründung:** Die Rolle einer Übung im Tag (Hauptlift, Carry-over, Plugin) ist wichtiger als ihr Wiederholungsbereich.
- **Ergebnis:** Mehr Übungen und ein Ganzkörpertag nach Bret Contreras.

## 28.11.2026 · „Neu würfeln“-Fehler behoben (ohne eigene Versionsnummer)

- **Commit:** `932fd6d` (15:22 UTC)
- **Problem/Auslöser:** Beim Neu-Würfeln passierte sichtbar nichts. Das wirkte wie ein Bug.
- **Entscheidung:** Die Auswahl bleibt erhalten und wechselt sichtbar.
- **Begründung:** Der Fehler war, dass der Klick ohne sichtbare Wirkung blieb.
- **Ergebnis:** Der Button reagiert sichtbar.

## 28.11.2026 · Smart-Vorschlag aus der letzten Einheit (ohne eigene Versionsnummer)

- **Commit:** `13c0756` (14:06 UTC)
- **Problem/Auslöser:** Der Auto-Modus wählte den Tag ohne Blick auf die letzte Belastung.
- **Entscheidung:** Der Auto-Modus wählt den Tag nach der Restbelastung pro Körperpartie der letzten Einheit.
- **Begründung:** Der Auto-Modus soll ohne viel Nachdenken funktionieren, die Auswahl muss deshalb automatisch sein.
- **Ergebnis:** Der Vorschlag richtet sich nach der letzten Belastung.

## 28.11.2026 · Hinweistext unter dem Plan (ohne eigene Versionsnummer)

- **Commit:** `eaf7b45` (13:23 UTC)
- **Problem/Auslöser:** Beim Umschalten sprang die Übungsliste.
- **Entscheidung:** Hinweistext unter den Plan verschoben.
- **Begründung:** Die Liste bleibt beim Umschalten stabil.
- **Ergebnis:** Die Liste springt nicht mehr.

## 28.11.2026 · Readiness-Slider im Quick-Modus (ohne eigene Versionsnummer)

- **Commit:** `d99e359` (12:42 UTC)
- **Problem/Auslöser:** Der Tagescheck war zu aufwendig.
- **Entscheidung:** Readiness-Slider von 0 bis 100 im Quick-Modus.
- **Begründung:** Ein Wert ist schneller als eine Reihe von Fragen.
- **Ergebnis:** Der Check besteht aus einem Schieber.

## 28.11.2026 · Wiedereinstieg wirksam, Lust-Auswahl, Körper-Ziele, Meilenstein, Wochenvolumen (ohne eigene Versionsnummer)

- **Commit:** `9dfc10a` (12:41 UTC)
- **Problem/Auslöser:** Der Wiedereinstieg wirkte nicht. Die Ursache war ein Zahlenfeld.
- **Entscheidung:** Zahlenfeld korrigiert. Lust-Auswahl Upper, Lower, Ganzkörper oder Hybrid. Ziele am Körper-Männchen. Kurz- und Langzeitziel getrennt.
- **Begründung:** Ein Wiedereinstieg, der nicht greift, macht die Krankheitsfunktion wertlos.
- **Ergebnis:** Wiedereinstieg wirkt, Ziele sind getrennt und am Körper sichtbar.

## 28.11.2026 · Quick/Detail-Schalter, Zeit steuert Übungsanzahl (ohne eigene Versionsnummer)

- **Commit:** `d515624` (12:28 UTC)
- **Problem/Auslöser:** Der Tagescheck war zu aufwendig.
- **Entscheidung:** Schalter zwischen Quick und Detail. Der Zeit-Picker auf der Startseite steuert die Übungsanzahl.
- **Begründung:** Wer wenig Zeit hat, bekommt weniger Übungen.
- **Ergebnis:** Der Check passt sich der Zeit an.

## 28.11.2026 · Glute-System nach Bret Contreras (ohne eigene Versionsnummer)

- **Commit:** `736473f` (12:13 UTC)
- **Problem/Auslöser:** Martin wollte Glutes dreimal pro Woche nach Bret Contreras trainieren.
- **Entscheidung:** Pro Tag je eine Übung aus vier Kategorien: Thrust oder Bridge, Squat oder Lunge, Hinge oder Pull, Abduction. Die Variante wechselt, die Auswahl richtet sich nach der Tagesform.
- **Begründung:** Vier Kategorien decken die Glute-Funktionen ab.
- **Ergebnis:** Der Tagesplan erzeugt Glute-Einheiten aus den vier Kategorien.

## 28.11.2026 · Version 1: Mini-Beta als installierbare PWA

- **Commit:** `5b4eba4` (11:48 UTC), früheste Commit-Nachricht in der Historie
- **Problem/Auslöser:** Die Idee: ein Tagesplan nach Zielen und Tagesform, mit Easy-Modus, Krankheit und Wiedereinstieg sowie Satz-Tracking.
- **Entscheidung:** Mini-Beta mit Tagesplan, Tagesform-Check, Krankheit und Wiedereinstieg sowie Satz-Tracking. Danach als installierbare PWA mit Vollbild.
- **Begründung:** Eine installierbare PWA ist der direkte Weg zum Tracking am Handy.
- **Ergebnis:** Installierbare PWA als Basis für alle weiteren Schritte.

---

## Geplante Richtung

Stand 28.11.2026, noch nicht gebaut.

- **Tiers als Rollen mit Wochen-Rotation:** T1 ist der schwere Hauptlift, T2 die Carry-over-Variante eines Hauptmusters, T3 Plugins und Pumper. Tiers rotieren über die Woche, zum Beispiel Mo Squat T1 und Bench T2, Di Bench T1 und Pause-Squat T2. Männchen-Ziele setzen Priorität und Gewichtung, nicht die Wiederholungen. Die Dosierung kommt aus dem Progressionssystem.
- **Progression pro Übung wählbar:** lp, dp, GZCLP, P-Zero, 5/3/1 oder Blockplan. Martins 10-Wochen-Blockplan im Liftoscript-artigen Format soll importierbar werden.
- **Editor nach Vorbild der alten App:** Drei Ebenen. Erstens das Programm als Tagesliste mit Drag and Drop. Zweitens der Tag mit Übungen per Drag and Drop und der Progression als antippbarem Label. Drittens der Progressions-Raster-Editor mit Workouts als Spalten, Sätzen als Zeilen und Wdh × % TM, plus AMRAP als „+“. Anders als in der alten App darf die Tagesform feste Schemata anpassen.
- **Freestyle und Plan ohne Fortschrittsverlust:** Auto- und Easy-Modus bleiben Standard. Jederzeit wechselbar, der Plan pausiert nur. Im gemeinsamen Verlauf steht ein geschätztes 1RM aus Gewicht, Wiederholungen und RIR. Beim Zurückwechseln in den Plan gleicht die App das Schätz-1RM mit dem Training Max ab, entweder als Anhebung oder als Re-Entry-Woche.
- **RIR als Standard statt RPE:** Umschalter RIR und RPE in den Einstellungen.
- **T1-Kraftmessung:** Kommt mit dem Progressionssystem, zum Beispiel über AMRAP oder Tests.

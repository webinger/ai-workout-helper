# Recherche: Wochenvolumen und EMG-Aktivierung (Stand 30.11.2026)

Zweck: Grundlage, um die Glute-Volumen-Ampel und die Übungs-Kategorisierung in der App zu begründen. **Keine App-Änderung in diesem Schritt**, nur Vorschläge.

**Kennzeichnung der Belegstärke**
- **[GELESEN]** In dieser Recherche direkt auf der Quellseite gelesen, Zahlen übernommen.
- **[GEDÄCHTNIS]** Aus meinem Fachwissen, in dieser Sitzung nicht erneut geprüft (PubMed und PMC blockierten den Abruf teils). Vor einer Veröffentlichung gegenprüfen.
- **[SCHÄTZUNG]** Mein Vorschlag, nicht direkt belegt.

---

## 1. Wochenvolumen

### 1.1 Quellen

| Quelle | Aussage | Status |
|---|---|---|
| Schoenfeld, Ogborn, Krieger 2017, J Sports Sci 35(11) ([PubMed 27433992](https://pubmed.ncbi.nlm.nih.gov/27433992/)) | Dosis-Wirkungs-Meta-Analyse: mehr harte Sätze pro Muskel und Woche, mehr Muskelzuwachs. Grobe Stufen: <5 Sätze ≈ 5 %, 5–9 ≈ 6–7 %, 10+ ≈ 10 % Zuwachs. | [GEDÄCHTNIS] |
| Schoenfeld et al. 2019, Int J Sports Physiol Perform 14(3):360–368 ([PubMed 30160627](https://pubmed.ncbi.nlm.nih.gov/30160627/)) | 49 trainierte Männer, 6 Wochen, Bizeps. 9 Sätze/Woche: +4,3 % Dicke, 18 Sätze: +9,5 %, 27 Sätze: +5,4 %. Keine signifikanten Gruppenunterschiede. 18–27 Sätze brachten eher mehr Kraft. Fazit: mehr ist nicht linear besser. | [GELESEN] |
| Enes et al. 2024, Med Sci Sports Exerc 56(3):553–563 ([PubMed 37796222](https://pubmed.ncbi.nlm.nih.gov/37796222/)) | 31 trainierte Männer, 12 Wochen, Beine 2×/Woche. Satzsteigerung um 4 oder 6 Sätze pro Woche alle 2 Wochen brachte mehr Kniebeugenkraft, bei Muskelquerschnitt kein klarer Unterschied (p≈0,07). Hinweis: Autorenliste auf der Seite nicht gezeigt. | [GELESEN] |
| Swinton, Schoenfeld, Murphy 2024, Sports Med 54:1579–1594 ([DOI 10.1007/s40279-024-02006-3](https://link.springer.com/content/pdf/10.1007/s40279-024-02006-3.pdf)) | Meta-Analyse über 295 Studien. Sätze pro Einheit hatten nur kleinen Effekt (SMD 0,05 pro Satz), Volumen als Kategorie verbesserte das Modell nicht. Heißt: oberhalb eines Grundvolumens flache Kurve (abnehmender Grenznutzen). | [GELESEN] (Abstract) |
| Pelland et al. 2024/25, Preprint SportRxiv ([Link](https://sportrxiv.org/index.php/server/preprint/view/460)) | Meta-Regression: abnehmender Grenznutzen, größter Zuwachs bei den ersten Sätzen, weiterer Gewinn bis in den Bereich von ca. 20 Sätzen flach. | [GEDÄCHTNIS], Seite nicht gelesen |
| Baz-Valle et al. 2022, J Hum Kinet | Systematischer Review: 12–20 Sätze/Muskel/Woche für Hypertrophie bei Trainierten. | [GEDÄCHTNIS] |
| Israetel / Renaissance Periodization, Volume Landmarks (MV, MEV, MAV, MRV) | Rahmen: MEV (kleinster wirksamer Reiz), MAV (produktiver Bereich), MRV (Erholungsgrenze). Für Glutes ca. MEV 0–4, MAV 4–12, MRV ab ca. 16 direkte Sätze, weil Squat/Hinge mitzählen. Praxisheuristik, keine Studie. | [GEDÄCHTNIS] |
| Contreras / Glute Lab (Bret Contreras, u. a. „Glute Lab“, Coaching-Artikel) | Hohe Frequenz (2–4×/Woche), jeder Glute-Tag mit je einer Übung aus Thrust/Bridge, Squat/Lunge, Hinge, Abduktion. Genaue Satzzahlen pro Woche nicht belegt, in der Praxis oft 15–25 harte Sätze inkl. Compound-Übungen. | [GEDÄCHTNIS], Praxis, kein Studienbeleg |
| Nähe zum Versagen / RIR: Refalo et al. 2023 (Sports Med), Robinson et al. 2024 (Sports Med) | Hypertrophie ähnlich, wenn Sätze nahe am Versagen enden (grob 0–3 RIR). Weit vom Versagen (>4–5 RIR) weniger Reiz je Satz. | [GEDÄCHTNIS] |
| Wiederholungsbereiche: Schoenfeld et al. 2017 (Loading Recommendations, JSCR), 2021 Update | Hypertrophie ähnlich von ca. 5 bis 30 Wiederholungen, solange nahe am Versagen. Schwere Sätze für Kraft, leichtere Sätze für Isolation sinnvoll. | [GEDÄCHTNIS] |

### 1.2 Abgleich mit der App

Aktuell in `index.html`:
- `GOALS`: Hauptübung 3 Sätze × 6–10 Wdh. bei RPE 8, Zubehör 3 × 10–15 bei RPE 8–8,5 (Hypertrophie), Definition 3/2 Sätze. Passt zu den Wiederholungsbereichen, RPE 8 entspricht ca. 2 RIR. Das ist innerhalb des belegten Bereichs.
- Glute-Ampel (harte Glute-Sätze, rollend 7 Tage): <10 wenig, 10–14 moderat, 14–25 gut, >25 viel.

Befund:
- Die Untergrenzen sind plausibel: 10 Sätze ist laut Meta-Analyse die Schwelle, ab der der größte Zuwachs sichtbar wird.
- „Gut“ von 14 bis 25 ist breit. Studien zeigen flachen Grenznutzen ab ca. 12–20 Sätzen, die Praxis (Contreras, RP) toleriert bei Priorität-Muskeln mehr, solange die Erholung stimmt.
- Es fehlt eine Stufe oberhalb von 25, die vor Überlastung warnt. Martin will keine automatische Deckelung, also nur als Hinweis, nicht als Eingriff.

### 1.3 Vorschlag (alles [SCHÄTZUNG], abgeleitet aus den Quellen oben)

| Stufe | Alt | Neu (Vorschlag) | Begründung |
|---|---|---|---|
| wenig | <10 | <8 | Unter ca. 8 Sätzen bleibt der Reiz klein, 8–9 reicht laut Schoenfeld 2019 für Zuwachs. |
| moderat | 10–14 | 8–13 | Solider Reiz, Erhalt und langsamer Aufbau. |
| gut | 14–25 | 13–22 | Deckt das Maximum des abnehmenden Grenznutzens (ca. 12–20) und Priorität-Muskel-Praxis ab. |
| viel | >25 | 22–30 | Für Spezialisierungsphasen, Erholung (Schlaf, Kalorien) beachten. |
| **sehr viel (neu)** | – | >30 | Kaum Zusatznutzen laut Studien (Schoenfeld 2019: 27 Sätze nicht besser als 18), erhöhtes Risiko für Ermüdung. Nur Hinweistext, keine Kürzung. |

Hinweis: Squat/Hinge zählen in der App schon halb. Das ist eine Näherung, EMG (Abschnitt 2) stützt sie: Squat aktiviert den Glute max deutlich weniger als Hip Thrust.

Weitere Vorschläge:
- RIR-Anzeige statt RPE (steht ohnehin auf der Liste), Standardziel 1–3 RIR bei Zubehör und 2–3 RIR bei schweren Hauptlifts.
- Volumen pro Muskelgruppe später auch für Rücken, Schultern und Beine zeigen, jeweils mit eigener Stufentabelle (Ziel „Bikini“: Schultern und Rücken Aufbau, Brust und Trapez halten, also dort „moderat“ als Zielstufe).

---

## 2. EMG-Daten (Muskelaktivität)

Wichtig vorab: EMG sagt, wie stark ein Muskel in einer Bewegung aktiviert ist, **nicht** direkt, wie viel er wächst. Studien mit Trainingsfolgen (z. B. Hip Thrust vs. Squat über Wochen) sind dünn. Trotzdem taugt EMG gut als Ordnung für „welche Übung trifft welchen Muskel“.

### 2.1 Hip Thrust vs. Back Squat (Frauen)

Quelle: *A Comparison of Gluteus Maximus, Biceps Femoris, and Vastus Lateralis Electromyographic Activity in the Back Squat and Barbell Hip Thrust Exercises*, J Appl Biomech 2015;31(6):452–458, [PubMed 26214739](https://pubmed.ncbi.nlm.nih.gov/26214739/). Autoren laut Fachwissen Contreras, Vigotsky, Schoenfeld, Beardsley, Cronin [GEDÄCHTNIS], auf der Seite nicht angezeigt. **[GELESEN]**: 13 trainierte Frauen, geschätztes 10RM.

| Muskel | Hip Thrust (Mittel / Spitze) | Back Squat (Mittel / Spitze) |
|---|---|---|
| Glute max oben | 69,5 % / 172 % | 29,4 % / 84,9 % |
| Glute max unten | 86,8 % / 216 % | 45,4 % / 130 % |
| Biceps femoris | 40,8 % / 86,9 % | 14,9 % / 37,5 % |
| Vastus lateralis | 99,5 % / 216 % (kein signifikanter Unterschied) | 110 % / 244 % |

Einschränkungen: kleine Stichprobe, eine Einheit, Normalisierung auf der Seite nicht genannt, Werte über 100 % zeigen, dass die Referenzkontraktion nicht maximal war.

### 2.2 Reha- und Funktionsübungen, Glute med/max

Quelle: Boren et al. 2011, Int J Sports Phys Ther 6(3):206–223 ([PubMed 22034614](https://pubmed.ncbi.nlm.nih.gov/22034614/)), 24 Gesunde, normalisiert auf %MVIC, Geschlecht nicht genannt. **[GELESEN]**

| Übung | Glute max %MVIC | Glute med %MVIC |
|---|---|---|
| Front Plank mit Hüftstreckung | 106 | 75 |
| Glute Squeeze | 81 | 44 |
| Side Plank Abduktion (Bein oben) | 73 | 89 |
| Side Plank Abduktion (Bein unten) | 71 | 103 |
| Einbein-Kniebeuge | 71 | 82 |
| Skater Squat | 66 | 60 |
| Lateral Step-up | 64 | 60 |
| Vierfüßler Hüftstreckung | 60 | 47 |
| Einbein-Kreuzheben | 59 | 56 |
| Forward Step-up | 55 | 55 |
| Einbein-Brücke (stabil) | 54 | 55 |
| Seitliegende Abduktion | 51 | 63 |
| Clamshell (Varianten) | 12–53 | 47–77 |

Zusätzlich aus dem Vergleichsteil dieser Arbeit (Distefano 2009, J Orthop Sports Phys Ther, [DOI 10.2519/jospt.2009.2796](https://doi.org/10.2519/jospt.2009.2796), Werte über [Mike Reinold](https://mikereinold.com/best-exercises-for-gluteus-maximus-and/) und die Tabelle in Boren bestätigt) **[GELESEN]**:

| Übung | Glute max | Glute med |
|---|---|---|
| Einbein-Kniebeuge | 59 | 64 |
| Einbein-Kreuzheben | 59 | 58 |
| Seitliegende Abduktion | 39 | 81 |
| Lateral Band Walk | 27 | 61 |
| Ausfallschritte vor/seitlich/diagonal | 41–49 | 39–48 |
| Clamshell | 34–39 | 38–40 |

Einschränkungen: Normalisierung und Methodik unterscheiden sich zwischen Studien, Absolutwerte nicht direkt vergleichbar, nur die Rangfolge ist belastbar. Reha-Übungen ohne schwere Last, die Werte gelten nicht für schwere Hip Thrusts.

### 2.3 Nicht erreichbar, nachholen
- Bret Contreras' Übersichtstabellen (T-Nation „Glute Lab“-Artikel, Bandwalk/Hip-Thrust-Varianten) und PMC4582950 sowie PMC10593473 lagen hinter einer Captcha-Sperre. Martin, wenn du die Tabellen aus dem T-Nation-Artikel als Text oder Screenshot einfügst, trage ich sie ein.
- Aus dem Gedächtnis (nicht geprüft): weitere Studien zu Hip Thrust Varianten, Bulgarian Split Squat, Kreuzheben, Rückenstrecker. Keine Zahlen hier, um nichts zu erfinden.

### 2.4 Vorschlag für die App: Aktivierungs-Score pro Übung

Idee **[SCHÄTZUNG]**: Jede Glute-Übung bekommt zwei Zahlen von 0 bis 3:
- `gmax`: Glute max Aktivierung (0 kaum, 1 gering, 2 mittel, 3 hoch)
- `gmed`: Glute med/min Aktivierung

Einordnung auf Basis der Daten oben:

| Übung | gmax | gmed | Beleg |
|---|---|---|---|
| Hip Thrust (Langhantel) | 3 | 1 | 2.1 (Contreras 2015) |
| Glute Bridge, Einbein-Brücke | 2 | 2 | 2.2 |
| Back Squat / Kniebeuge | 2 | 1 | 2.1 (deutlich unter Hip Thrust) |
| Einbein-Kniebeuge, Skater Squat, Step-up | 2 | 2 | 2.2 |
| Einbein-Kreuzheben / RDL | 2 | 2 | 2.2 (Rückseite zusätzlich stark, Hamstrings) |
| Ausfallschritte | 1–2 | 1–2 | 2.2 |
| Seitliegende Abduktion, Side Plank | 2 | 3 | 2.2 |
| Band Walk, Abduktionsmaschine | 1 | 2–3 | 2.2 (Band Walk: gmed 61 %) |
| Clamshell | 1 | 2 | 2.2 (geringe Last, nur Aktivierung) |

Nutzen in der App:
1. **Kernsystem nach Bret:** Pro Glute-Tag je 1 Übung aus Thrust/Bridge, Squat/Lunge, Hinge, Abduktion, wählbar nach höchstem `gmax`/`gmed` in der Kategorie, Varianten im Wechsel.
2. **Volumen-Ampel genauer:** Statt „Squat/Hinge zählt halb“ zählt ein Satz mit Gewicht `gmax/3`: Hip Thrust 1,0, Squat/Hinge ca. 0,66, Lunge ca. 0,5–0,66, Abduktion zählt für `gmed` separat (Glute-med-Ampel).
3. **Austauschvorschläge:** Beim Tausch (↻) Übungen mit ähnlichem Score zuerst anbieten.
4. **Anzeige:** Kleine Balken oder Punkte pro Übung („Glute max ●●●, med ●○○“).

Offene Fragen vor dem Bau: Soll die Ampel Glute max und Glute med getrennt zeigen? Und soll ich die Gewichtung `gmax/3` anbieten oder die bisherige Halb-Regel behalten?

---

## 3. Zusammenfassung der Empfehlungen
1. Ampel-Stufen anpassen und „sehr viel“ (>30) als reinen Hinweis ergänzen.
2. RIR als Standard, 1–3 RIR als Ziel.
3. Aktivierungs-Score `gmax`/`gmed` je Übung einführen und für Kategorisierung und gewichtete Volumenzählung nutzen.
4. Fehlende Quellen nachziehen (Contreras-Tabellen, Pelland, Schoenfeld 2017 im Original lesen).

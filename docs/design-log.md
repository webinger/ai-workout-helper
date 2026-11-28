# Design-Log: Ai Workout Helper

Dieses Log dokumentiert, wie die App aus Martins Feedback entstanden ist. Es ist die Grundlage für eine Portfolio-Case-Study.

Format pro Eintrag, neueste oben: Datum, Version, Problem/Auslöser (Martins Feedback), Entscheidung und Begründung, Ergebnis.

Zeitangaben in den Einträgen sind UTC, wie in der Git-Historie. Commit-Hashes verweisen auf `main`, außer es steht etwas anderes dabei.

---

## 28.11.2026 · Version 15: „Letztes Mal“-Block in der Trainingsansicht

- **Commit:** `d192736` (Branch `claude/project-thread-c292w6`, Stand 16:14 UTC, noch nicht auf `main`)
- **Problem/Auslöser:** Im Training fehlte der Bezug zur letzten Einheit. Martin wollte pro Übung sehen, was beim letzten Mal lief.
- **Entscheidung:** Pro Übung ein Block mit Datum, Sätzen × Wdh × kg und Gesamtvolumen. Dazu ein Indikator, ob das heutige Volumen bisher über oder unter dem letzten Mal liegt. Ohne Historie wird nichts angezeigt.
- **Begründung:** Der letzte abgeschlossene Stand ist der schnellste Maßstab beim Training. Die Plan-Logik bleibt unverändert, der Block ist rein informativ.
- **Ergebnis:** Ausgeliefert als Version 15.

## 28.11.2026 · Version 14: Ziele-Drill-down am Männchen, Schwachstellen als eigenes Plugin

- **Commit:** `c251f66` (15:47 UTC)
- **Problem/Auslöser:** Die Ziele waren zu grob. Kurz- und Langzeitziel standen nebeneinander, ohne dass klar war, welche Körperpartie sie betreffen. Schwachstellen vermischten sich mit den Zielen.
- **Entscheidung:** Ziele werden nach Region und Partie am Körper-Männchen gesetzt, mit Drill-down. Schwachstellen laufen als separates Plugin, das zusätzlich wirkt.
- **Begründung:** Ein Ziel ist eine Priorität über Körperregionen. Eine Schwachstelle ist eine Zusatzübung. Getrennt bleibt beides verständlich und kann unabhängig an- und ausgeschaltet werden.
- **Ergebnis:** Ziele sind nach Region und Partie filterbar. Schwachstellen sind ein optionaler Zusatz.

## 28.11.2026 · Version nicht separat gezählt: Kopfzeile mit Version, Build-Zeit und Neu-laden

- **Commits:** `fcca0b9` (15:36 UTC), `35bae4b` (15:36 UTC)
- **Problem/Auslöser:** Der Vollbild-Schalter war unnötig, und es war nicht erkennbar, welche Version gerade läuft. Nach Updates lud die PWA alte Stände aus dem Cache.
- **Entscheidung:** Vollbild-Schalter entfernt. Die Kopfzeile zeigt Version und Build-Zeit sowie einen Neu-laden-Button. Ein Update-Hinweis erscheint, wenn es eine neue Version gibt.
- **Begründung:** Eine installierte PWA hat keine Browser-Leiste. Sichtbare Version und Neu-laden geben Kontrolle, ohne einen Schalter für einen Modus, den die App nicht braucht.
- **Ergebnis:** Versionsstand ist sichtbar, Updates lassen sich ohne Neuinstallation holen.

## 28.11.2026 · Version nicht separat gezählt: Muster-Ansicht, Tagesfilter und Besetzt-Button

- **Commit:** `5c2d105` (15:33 UTC)
- **Problem/Auslöser:** Die Übungsliste war für den Tag zu lang. Gerätewahl und Freihantel-Auswahl mussten an einer Stelle zusammenkommen. Wenn eine Übung an der Station besetzt war, half nur das Weiterblättern.
- **Entscheidung:** Muster-Ansicht, die nach den vier Glute-Kategorien und Mustern gruppiert. Tagesfilter Freihantel oder Geräte, Equipment-Umschalter. Besetzt-Button pro Übung, der auf eine Alternative derselben Kategorie wechselt.
- **Begründung:** Die Filter halten die Auswahl im Studio realistisch. Der Besetzt-Button spart die Suche in der Liste.
- **Ergebnis:** Die Tagesauswahl passt zur verfügbaren Ausrüstung.

## 28.11.2026 · Orte: Studio, Zu Hause, Unterwegs

- **Commit:** `6f63608` (15:29 UTC)
- **Problem/Auslöser:** Dieselbe Übungsauswahl passt nicht überall. Zu Hause fehlen Geräte, unterwegs fehlt fast alles.
- **Entscheidung:** Drei Orte mit eigenen Equipment-Profilen. Der Ort bestimmt, welche Übungen der Tagesplan anbieten darf.
- **Begründung:** Ein Plan, der Geräte voraussetzt, die gerade nicht da sind, wird im Training verworfen. Der Ort verhindert das vorab.
- **Ergebnis:** Ort und Equipment sind Teil der Planlogik.

## 28.11.2026 · Übungsdatenbank 60 → 146, Brets Basic-Ganzkörpertag, Tiers T1 bis T3

- **Commits:** `71c2a69` (15:26 UTC)
- **Problem/Auslöser:** Mit 60 Übungen waren die Tagespläne schnell gleich. Martin wollte Brets Glute-Logik und einen Ganzkörpertag mit klaren Rollen.
- **Entscheidung:** Datenbank auf 146 Übungen erweitert, darunter Bret Contreras' Basic-Template und GZCL-Tiers. Die Tiers T1 bis T3 sind Rollen: Hauptlift, Carry-over-Variante, Plugin oder Pumper. Ein Tag rotiert die Tiers.
- **Begründung:** Die Rolle einer Übung bestimmt, wie viel Ermüdung sie erzeugt. Wiederholungsbereiche allein erklären das nicht.
- **Ergebnis:** Ein Tag kann Hauptlift und Zusatz sinnvoll kombinieren.

## 28.11.2026 · „Neu würfeln“-Bug behoben

- **Commit:** `932fd6d` (15:22 UTC)
- **Problem/Auslöser:** Beim Neu-Würfeln blieb die alte Auswahl stehen. Der Button wirkte wie kaputt.
- **Entscheidung:** Die Auswahl bleibt erhalten und wechselt sichtbar, wenn neu gewürfelt wird.
- **Begründung:** Eine sichtbare Änderung zeigt, dass der Klick gewirkt hat. Wenn sich nichts ändert, wirkt das wie ein Fehler.
- **Ergebnis:** Der Button reagiert sichtbar.

## 28.11.2026 · Smart-Vorschlag aus der letzten Einheit

- **Commit:** `13c0756` (14:06 UTC)
- **Problem/Auslöser:** Der Auto-Modus wählte den Tag ohne Blick auf die letzte Einheit. Ein Tag mit schon belasteten Partien war dann die falsche Wahl.
- **Entscheidung:** Der Auto-Modus wählt den Tag nach der Restbelastung pro Körperpartie der letzten Einheit.
- **Begründung:** Der Auto-Modus soll wenig Nachdenken verlangen. Die Regel muss deshalb automatisch sein und nachvollziehbar bleiben.
- **Ergebnis:** Der Vorschlag orientiert sich an der letzten Belastung.

## 28.11.2026 · Hinweistext unter dem Plan

- **Commit:** `eaf7b45` (13:23 UTC)
- **Problem/Auslöser:** Die Modus-Hinweise standen über dem Plan. Beim Umschalten sprang die Übungsliste nach unten.
- **Entscheidung:** Hinweistext unter den Plan verschoben.
- **Begründung:** Die Liste soll beim Umschalten stabil bleiben. Der Hinweis braucht keinen festen Platz über den Übungen.
- **Ergebnis:** Die Liste springt nicht mehr.

## 28.11.2026 · Readiness-Slider im Quick-Modus

- **Commit:** `d99e359` (12:42 UTC)
- **Problem/Auslöser:** Die Tagesform war als Check zu aufwendig. Martin wollte schnell angeben, wie fit er ist.
- **Entscheidung:** Ein Slider von 0 bis 100 im Quick-Modus.
- **Begründung:** Ein Wert ist schneller als mehrere Fragen und reicht, um Intensität und Umfang zu steuern.
- **Ergebnis:** Der Tagescheck dauert nur einen Schieber.

## 28.11.2026 · Wiedereinstieg wirksam, Lust-Auswahl, Körper-Ziele, Meilenstein, Wochenvolumen

- **Commit:** `9dfc10a` (12:41 UTC)
- **Problem/Auslöser:** Der Wiedereinstieg wirkte nicht. Die Ursache war ein Zahlenfeld. Außerdem fehlten eine Lust-Auswahl und Ziele, die nicht nur zwischen kurz und lang unterscheiden.
- **Entscheidung:** Das Zahlenfeld ist gefixt, sodass der Wiedereinstieg greift. Lust-Auswahl Upper, Lower, Ganzkörper oder Hybrid. Ziele am Körper-Männchen. Kurz- und Langzeitziel getrennt. Meilenstein und Wochenvolumen sichtbar.
- **Begründung:** Ein Wiedereinstieg, der nicht greift, zerstört das Vertrauen in die App. Ziele am Körper sind konkreter als eine Liste.
- **Ergebnis:** Wiedereinstieg funktioniert, Ziele sind am Körper ablesbar.

## 28.11.2026 · Quick/Detail-Schalter und Zeit-Picker

- **Commit:** `d515624` (12:28 UTC)
- **Problem/Auslöser:** Der Tagescheck war zu aufwendig, um jeden Tag gemacht zu werden.
- **Entscheidung:** Schalter zwischen Quick und Detail. Der Zeit-Picker auf der Startseite steuert die Anzahl der Übungen.
- **Begründung:** Wer wenig Zeit hat, bekommt weniger Übungen, ohne den Check zu überspringen. Der Detail-Modus bleibt für Tage mit Zeit.
- **Ergebnis:** Der Check passt sich der Zeit an.

## 28.11.2026 · Glute-System nach Bret Contreras

- **Commit:** `736473f` (12:13 UTC)
- **Problem/Auslöser:** Martin wollte Glutes dreimal pro Woche trainieren, mit einer klaren Struktur nach Bret Contreras.
- **Entscheidung:** Pro Tag je eine Übung aus vier Kategorien: Thrust oder Bridge (Full Range und Lockout wechseln), Squat oder Lunge (beidbeinig und einbeinig), Hinge oder Pull (vertikal und horizontal), Abduction (frontal und transversal). Die Auswahl richtet sich nach der Tagesform.
- **Begründung:** Vier Kategorien decken die Glute-Funktionen ab. Die Variantenwechsel verhindern, dass dieselbe Übung jede Woche läuft.
- **Ergebnis:** Der Tagesplan erzeugt die Glute-Einheiten aus den vier Kategorien.

## 28.11.2026 · Version 1: Mini-Beta als installierbare PWA

- **Commit:** `5b4eba4` (11:48 UTC), die früheste Commit-Nachricht in der Historie
- **Problem/Auslöser:** Die Idee war eine App, die den Tagesplan nach Zielen und Tagesform zusammenstellt. Dazu kommen ein Easy-Modus, Krankheit mit Wiedereinstieg und Satz-Tracking.
- **Entscheidung:** Mini-Beta mit Tagesplan, Tagesform-Check, Krankheit und Wiedereinstieg sowie Satz-Tracking. Danach als installierbare PWA mit Vollbild.
- **Begründung:** Eine Web-App, die sich aufs Handy installieren lässt, ist der schnellste Weg zum Tracking im Studio. Ein Browser-Frontend für die Verwaltung bleibt eine spätere Stufe.
- **Ergebnis:** Installierbare PWA als Basis für alle folgenden Schritte.

---

## Geplante Richtung

Stand 28.11.2026, noch nicht gebaut. Das sind Entscheidungen für die nächsten Versionen.

- **Tiers als Rollen mit Wochen-Rotation:** Ein Tier beschreibt, welche Rolle eine Übung im Tag spielt, nicht den Wiederholungsbereich. T1 ist der schwere Hauptlift, T2 die Carry-over-Variante eines Hauptmusters, T3 Plugins und Pumper. Tiers rotieren über die Woche, zum Beispiel Mo Squat T1 und Bench T2, Di Bench T1 und Pause-Squat T2. Männchen-Ziele setzen Priorität und Gewichtung der Tier-Anteile. Die Dosierung kommt aus dem Progressionssystem.
- **Progression pro Übung wählbar:** lp, dp, GZCLP, P-Zero, 5/3/1 oder Blockplan. Martins 10-Wochen-Blockplan im Liftoscript-artigen Format soll importierbar werden.
- **Editor nach Vorbild der alten App:** Drei Ebenen. Erstens das Programm als Tagesliste mit Drag and Drop. Zweitens der Tag mit Übungen per Drag and Drop und der Progression als antippbarem Label. Drittens der Progressions-Raster-Editor mit Workouts als Spalten, Sätzen als Zeilen und Wdh × % TM, plus AMRAP als „+“. Anders als in der alten App darf die Tagesform feste Schemata anpassen.
- **Freestyle und Plan ohne Fortschrittsverlust:** Auto- und Easy-Modus bleiben Standard. Jederzeit wechselbar, der Plan pausiert nur. Im gemeinsamen Verlauf steht ein geschätztes 1RM aus Gewicht, Wiederholungen und RIR. Beim Zurückwechseln in den Plan gleicht die App das Schätz-1RM mit dem Training Max ab, entweder als Anhebung oder als Re-Entry-Woche.
- **RIR als Standard statt RPE:** Umschalter RIR und RPE in den Einstellungen.
- **Sicherheit bei T1:** Die Kraftmessung über das Progressionssystem, zum Beispiel AMRAP oder Tests, kommt erst mit dem Progressionssystem.
- **Dokumentierte Wochenziele:** Der Plan speichert Woche, Stufe und Gewichte, damit beim Wechsel nichts verloren geht.

#!/usr/bin/env python3
"""Baut data/emg.json aus den fünf gespeicherten T-Nation-Seiten
("Inside the Muscles", Bret Contreras, 2010).

Aufruf:  python3 -I tools/build_emg.py abs.html back.html chest.html shoulders.html legs.html data/emg.json
Die HTML-Dateien werden nur als Daten gelesen (Tabellen), nie ausgeführt.
Rohwerte bleiben nicht erhalten: dedupliziert, normalisiert, bewertet. Siehe docs/emg-datenbank.md.
"""
import sys, re, json
from html.parser import HTMLParser
from collections import defaultdict

SRC = ['abs', 'back', 'chest', 'shoulders', 'legs']
ARTICLE = {
 'abs': ('Best Ab Exercises', '2010-05-17', 'https://t-nation.com/t/inside-the-muscles-best-ab-exercises/284623'),
 'back': ('Best Back and Biceps Exercises', '2010-03-15', 'https://t-nation.com/t/inside-the-muscles-best-back-and-biceps-exercises/284621'),
 'chest': ('Best Chest and Triceps Exercises', '2010-02-22', 'https://t-nation.com/t/inside-the-muscles-best-chest-and-triceps-exercises/284620'),
 'shoulders': ('Best Shoulders and Trap Exercises', '2010-02-16', 'https://t-nation.com/t/inside-the-muscles-best-shoulders-and-trap-exercises/284619'),
 'legs': ('Best Leg, Glute, and Calf Exercises', '2010-04-19', 'https://t-nation.com/t/inside-the-muscles-best-leg-glute-and-calf-exercises/284622'),
}
MUS = {  # Spaltenkopf -> (id, deutsch, Gruppe)
 'Glute Max (Glutes)': ('glute_max', 'Gluteus maximus', 'beine'),
 'Vastus Lateralis (Quadriceps)': ('vastus_lateralis', 'Quadrizeps (Vastus lateralis)', 'beine'),
 'Adductor Longis (Adductors)': ('adductor_longus', 'Adduktoren (Longus)', 'beine'),
 'Biceps Femoris (Hamstrings)': ('biceps_femoris', 'Beinbeuger (Biceps femoris)', 'beine'),
 'Gastroc': ('gastrocnemius', 'Wade (Gastrocnemius)', 'beine'),
 'Upper Pec': ('pec_upper', 'Brust oben', 'brust'), 'Mid Pec': ('pec_mid', 'Brust mitte', 'brust'),
 'Lower Pec': ('pec_lower', 'Brust unten', 'brust'), 'Tri Long Head': ('triceps_long', 'Trizeps (langer Kopf)', 'arme'),
 'Biceps*': ('biceps', 'Bizeps (langer Kopf)', 'arme'), 'Lat': ('lat', 'Latissimus', 'ruecken'),
 'Mid Trap': ('trap_mid', 'Trapez mittig', 'ruecken'), 'Lower Trap': ('trap_lower', 'Trapez unten', 'ruecken'),
 'Upper Trap': ('trap_upper', 'Trapez oben', 'schultern'), 'Anterior Delt': ('delt_front', 'Schulter vorn', 'schultern'),
 'Lateral Delt': ('delt_side', 'Schulter seitlich', 'schultern'), 'Posterior Delt': ('delt_rear', 'Schulter hinten', 'schultern'),
 'Lower Rectus Abdominis': ('rectus_lower', 'Gerader Bauchmuskel (unten)', 'core'),
 'Internal Oblique': ('oblique_internal', 'Innerer schräger Bauchmuskel', 'core'),
 'External Oblique': ('oblique_external', 'Äußerer schräger Bauchmuskel', 'core'),
 'Lumbar Erector': ('erector_lumbar', 'Rückenstrecker (lumbal)', 'core'),
}
SPECIAL = ['Skorcher', 'Pendulum', 'Blast Strap', 'JC Band', 'Straddle', 'Tornado']  # Spezialgerät, nicht empfehlbar
FAMILY = [  # (Regex, Familie) – erste Treffer gewinnt; Familien werden im Ranking gedeckelt
 (r'Bulgarian|Reverse Lunge', 'ausfallschritt'), (r'Step Up', 'stepup'), (r'Single Leg Squat', 'einbein_beuge'),
 (r'Squat|Belt|Hack Lift', 'kniebeuge'), (r'Romanian|Good Morning|Single Leg RDL', 'hinge'),
 (r'Deadlift|Rack Pull', 'kreuzheben'), (r'Hip Thrust|Glute Bridge|Straight Leg Bridge', 'thrust_bridge'),
 (r'Pull Through', 'pull_through'), (r'Reverse Hyper', 'reverse_hyper'), (r'Hyper|Back Extension|Lumbar Extension', 'rueckenstrecker'),
 (r'Bird Dog|Quadruped|Donkey', 'vierfuessler'), (r'Leg Curl|Glute Ham', 'beinbeuger_curl'), (r'Calf', 'wade'),
 (r'Curl', 'curl'), (r'Extension|Skull', 'trizeps_iso'), (r'Pullover|Straight Arm', 'pullover'),
 (r'Pull Up|Chin Up', 'klimmzug'), (r'Pulldown', 'latzug'),
 (r'Row|Seated Row', 'rudern'), (r'Face Pull|Scarecrow|Rear Delt|Trap Raise', 'hintere_schulter'),
 (r'Lateral Raise|Upright', 'seitheben'), (r'Front Raise', 'frontheben'), (r'Shrug', 'shrug'),
 (r'Military|Shoulder Press|Behind Neck', 'schulterdruecken'), (r'Incline|Dumbbell Incline', 'schraegbank'),
 (r'Fly|Crossover', 'fly'), (r'Dip', 'dip'), (r'Push Up', 'liegestuetz'), (r'Press|Bench', 'bankdruecken'),
 (r'Plank|Wheel|Bodysaw|Dragon|Hand Walk', 'anti_extension'), (r'Crunch|Sit Up|Leg Raise|Leg Throw', 'rumpfbeugung'),
 (r'Turkish', 'ganzkoerper'), (r'Pallof|Chop|Lift|Rotation|Landmine|Sledge|Side Bend|Carry|Walk|Tornado', 'rotation_carry'),
]
CATEGORY = {'thrust_bridge': 'thrust_bridge', 'pull_through': 'thrust_bridge', 'kniebeuge': 'squat_lunge', 'ausfallschritt': 'squat_lunge',
            'stepup': 'squat_lunge', 'einbein_beuge': 'squat_lunge', 'hinge': 'hinge', 'kreuzheben': 'hinge', 'rueckenstrecker': 'hinge',
            'reverse_hyper': 'hinge', 'vierfuessler': 'hinge', 'beinbeuger_curl': 'hinge'}   # Contreras-Kernsystem der App; Abduktion wurde nicht getestet
NAMES_DE = {
 '10-Second Pause Lever Calf Raise': 'Wadenheben an der Maschine mit 10 s Pause', '45 Degree Hyper': 'Hyperextension 45°', 'Ab Wheel from Feet': 'Ab-Wheel aus dem Stand (Füße)',
 'Ab Wheel from Knees': 'Ab-Wheel von den Knien', 'Back Extension': 'Rückenstrecker (Back Extension)', 'Band Face Pull': 'Face Pull mit Band (auseinanderziehen)',
 'Band Seated Row': 'Rudern sitzend mit Band', 'Barbell Cheat Curl': 'Langhantel-Curl mit Schwung', 'Barbell Curl': 'Langhantel-Curl', 'Barbell Front Raise': 'Frontheben Langhantel',
 'Barbell Push Sit Up': 'Sit-up mit Langhantelstoß', 'Barbell Shrug': 'Shrugs Langhantel', 'Barbell Upright Row': 'Aufrechtes Rudern Langhantel', 'Bench Press': 'Bankdrücken',
 'Bent Leg Back Extension': 'Rückenstrecker mit gebeugtem Knie', 'Bird Dog': 'Bird Dog mit Gewicht', 'Bodysaw': 'Bodysaw', 'Bulgarian Squat': 'Bulgarian Split Squat',
 'Cable Extension': 'Trizepsdrücken Kabel', 'Cable Lateral Raise': 'Seitheben am Kabel', 'Cable Overhead Extension': 'Trizeps-Überkopfstrecken Kabel',
 'Cable Pull Through': 'Cable Pull-Through', 'Cable Scarecrow': 'Scarecrow am Kabel (hintere Schulter)', 'Cable Upright Row': 'Aufrechtes Rudern Kabel', 'Chin Up': 'Klimmzug im Untergriff',
 'Close Grip Press': 'Enges Bankdrücken', 'Close Parallel Grip Pull Up': 'Klimmzug enger Parallelgriff', 'Concentration Curl': 'Konzentrationscurl', 'Deadlift': 'Kreuzheben',
 'Dip': 'Dips', 'Dumbbell Bench Press': 'Kurzhantel-Bankdrücken', 'Dumbbell Bent Over Row': 'Kurzhantel-Rudern vorgebeugt', 'Dumbbell Bent Over Rear Delt Raise': 'Reverse Fly vorgebeugt (Kurzhantel)',
 'Dumbbell Chest Supported Row': 'Rudern brustgestützt (Kurzhantel)', 'Dumbbell Elbows Out Chest Supported Row': 'Rudern brustgestützt, Ellbogen außen', 'Dumbbell Front Raise': 'Frontheben Kurzhantel',
 'Dumbbell Incline Press': 'Kurzhantel-Schrägbankdrücken', 'Dumbbell Prone Rear Delt Raise': 'Reverse Fly bäuchlings (Kurzhantel)', 'Dumbbell Standing Military Press': 'Kurzhantel-Schulterdrücken stehend',
 'Dumbbell Upright Row': 'Aufrechtes Rudern Kurzhantel', 'Dumbbell Pullover': 'Kurzhantel-Pullover', 'Easy Bar Curl': 'SZ-Stangen-Curl', 'Explosive Lever Calf Raise': 'Wadenheben Maschine, explosiv',
 'Face Pull': 'Face Pull am Kabel', 'Floor Press': 'Floor Press', 'Fly': 'Fliegende (Kurzhantel)', 'Front Squat': 'Frontkniebeuge', 'Glute Bridge': 'Glute Bridge (Langhantel)',
 'Glute Ham Raise': 'Glute Ham Raise', 'Green Band Push Up': 'Liegestütz mit Band', 'Guillotine Press': 'Guillotine Press (Nacken)', 'Hack Lift': 'Hack Lift',
 'Half-Kneeling Cable Lift': 'Cable Lift im Halbkniestand', 'Hanging Leg Raise': 'Hängendes Beinheben', 'Hanging Row': 'Rudern hängend (Körpergewicht)',
 'Hanging Single Leg Straight Leg Bridge': 'Einbein-Bridge, Füße erhöht', 'High Bar Full Squat': 'Kniebeuge tief (Highbar)', 'High Bar Half Squat': 'Halbe Kniebeuge (Highbar)',
 'High Bar Parallel Squat': 'Kniebeuge parallel (Highbar)', 'High Bar Quarter Squat': 'Viertel-Kniebeuge (Highbar)', 'High Pulley Crossover': 'Kabelzug Crossover von oben', 'High Step Up': 'Hoher Step-up',
 'Hip Thrust': 'Hip Thrust (Langhantel)', 'Incline Fly': 'Fliegende Schrägbank', 'Incline Press': 'Schrägbankdrücken', 'Landmine': 'Landmine-Rotation', 'Lateral Raise': 'Seitheben Kurzhantel',
 'Lever Calf Raise': 'Wadenheben an der Maschine (schwer)', 'Low Bar Low Box Squat': 'Boxkniebeuge tief (Lowbar)', 'Low Bar High Box Squat': 'Boxkniebeuge hoch (Lowbar)',
 'Low Pulley Crossover': 'Kabelzug Crossover von unten', 'Lumbar Extension': 'Lendenstrecker (Maschine)', 'Lying Leg Throw': 'Lying Leg Throw', 'Mid Pulley Crossover': 'Kabelzug Crossover mittig',
 'One Arm Preacher Curl': 'Einarmiger Scottcurl', 'One Arm Row': 'Einarmiges Kurzhantelrudern', 'Overhand Grip Bent Over Row': 'Langhantelrudern Obergriff', 'Parallel Squat': 'Kniebeuge parallel',
 'Prone Trap Raise': 'Prone Trap Raise (Y-Heben)', 'Purple Band Extension': 'Trizepsdrücken mit Band', 'Purple Band Push Up': 'Liegestütz mit Band (leicht)', 'RKC Plank': 'RKC-Plank',
 'Rack Pull': 'Rack Pull', 'Red Band 45 Degree Hyper': 'Hyperextension 45° mit Band', 'Red Band Single Leg Hip Thrust': 'Einbein-Hip-Thrust mit Band', 'Reverse Hyper': 'Reverse Hyper',
 'Reverse Lunge': 'Ausfallschritt rückwärts', 'Romanian Deadlift': 'Rumänisches Kreuzheben', 'Rope Extension': 'Trizepsdrücken Seil', 'Russian Leg Curl': 'Russian Leg Curl',
 'Seated Behind Neck Press': 'Nackendrücken sitzend', 'Seated Dumbbell Shoulder Press': 'Kurzhantel-Schulterdrücken sitzend', 'Seated Shoulder Press': 'Schulterdrücken sitzend (Langhantel)',
 'Side Bend': 'Seitbeugen mit Gewicht', 'Side Plank': 'Seitstütz', 'Single Leg 45 Degree Hyper': 'Einbein-Hyperextension 45°', 'Single Leg Back Extension': 'Einbein-Rückenstrecker',
 'Single Leg Calf Raise': 'Einbeiniges Wadenheben', 'Single Leg Gliding Leg Curl': 'Einbein-Gleit-Beincurl', 'Single Leg Reverse Hyper': 'Einbein-Reverse-Hyper', 'Single Leg Squat': 'Einbein-Kniebeuge',
 'Skull Crusher': 'Skull Crusher', 'Slideboard Leg Curl': 'Slideboard-Beincurl', 'Standing Behind Neck Press': 'Nackendrücken stehend', 'Standing Military Press': 'Schulterdrücken stehend (Langhantel)',
 'Straight Leg Sit Up': 'Sit-up mit gestreckten Beinen', 'Suitcase Carry': 'Suitcase Carry', 'Sumo Deadlift': 'Sumo-Kreuzheben', 'Swiss Ball Crunch': 'Crunch auf dem Gymnastikball',
 'Tight Rotation': 'Enge Rotation (Kabel/Band)', 'Turkish Get Up': 'Turkish Get-up', 'Underhand Grip Bent Over Row': 'Langhantelrudern Untergriff',
 'Wide Parallel Grip Pull Up': 'Klimmzug weiter Parallelgriff', 'Wide Pronated Grip Pull Up': 'Klimmzug weiter Obergriff', 'Zercher Squat': 'Zercher-Kniebeuge',
}
COMPLEXITY = {  # komplex = mehrere Gelenke/Muskelketten; einzelgelenk = ein Gelenk, ein Zielmuskel (Hüftstreckung zählt als Einzelgelenk); core = Rumpf
 'kniebeuge': 'komplex', 'ausfallschritt': 'komplex', 'stepup': 'komplex', 'einbein_beuge': 'komplex', 'hinge': 'komplex', 'kreuzheben': 'komplex',
 'bankdruecken': 'komplex', 'schraegbank': 'komplex', 'schulterdruecken': 'komplex', 'dip': 'komplex', 'liegestuetz': 'komplex', 'klimmzug': 'komplex',
 'latzug': 'komplex', 'rudern': 'komplex', 'thrust_bridge': 'einzelgelenk', 'pull_through': 'einzelgelenk', 'rueckenstrecker': 'einzelgelenk',
 'reverse_hyper': 'einzelgelenk', 'vierfuessler': 'einzelgelenk', 'beinbeuger_curl': 'einzelgelenk', 'wade': 'einzelgelenk', 'curl': 'einzelgelenk',
 'trizeps_iso': 'einzelgelenk', 'pullover': 'einzelgelenk', 'fly': 'einzelgelenk', 'seitheben': 'einzelgelenk', 'frontheben': 'einzelgelenk',
 'hintere_schulter': 'einzelgelenk', 'shrug': 'einzelgelenk', 'anti_extension': 'core', 'rumpfbeugung': 'core', 'rotation_carry': 'core', 'ganzkoerper': 'komplex'}
# Rollenvorschlag (Martin: EMG steuert T2/T3, T1 läuft über Progression und Effizienz). Heuristik nach Muster, nicht aus dem EMG abgeleitet.
TIER_HINT = {'kniebeuge': 'T1', 'kreuzheben': 'T1', 'thrust_bridge': 'T1', 'bankdruecken': 'T1', 'schraegbank': 'T1', 'schulterdruecken': 'T1', 'klimmzug': 'T1', 'rudern': 'T1',
 'dip': 'T2', 'hinge': 'T2', 'ausfallschritt': 'T2', 'stepup': 'T2', 'einbein_beuge': 'T2', 'latzug': 'T2', 'liegestuetz': 'T2', 'pull_through': 'T2', 'rueckenstrecker': 'T2',
 'reverse_hyper': 'T2', 'vierfuessler': 'T3', 'beinbeuger_curl': 'T3', 'wade': 'T3', 'curl': 'T3', 'trizeps_iso': 'T3', 'pullover': 'T3', 'fly': 'T3', 'seitheben': 'T3',
 'frontheben': 'T3', 'hintere_schulter': 'T3', 'shrug': 'T3', 'anti_extension': 'T3', 'rumpfbeugung': 'T3', 'rotation_carry': 'T3', 'ganzkoerper': 'T3'}
def family(n):
    for rx, f in FAMILY:
        if re.search(rx, n): return f
    return 'sonstige'
class T(HTMLParser):
    def __init__(s): super().__init__(); s.t=[]; s.r=None; s.c=None; s.k=0
    def handle_starttag(s, tag, a):
        if tag in ('script', 'style'): s.k += 1
        elif tag == 'table': s.t.append([])
        elif tag == 'tr' and s.t: s.r = []; s.t[-1].append(s.r)
        elif tag in ('td', 'th') and s.r is not None: s.c = []
        elif tag == 'br' and s.c is not None: s.c.append('|')
    def handle_endtag(s, tag):
        if tag in ('script', 'style'): s.k -= 1
        elif tag in ('td', 'th') and s.c is not None and s.r is not None:
            s.r.append(' '.join(''.join(s.c).split())); s.c = None
    def handle_data(s, d):
        if s.c is not None and not s.k: s.c.append(d)
def num(x):
    x = x.replace('%', '').replace('mean', '').replace('peak', '').strip()
    if re.fullmatch(r'\d+\.\d\.0', x): x = x[:-2]   # Tippfehler der Quelle '77.1.0' -> 77.1
    return float(x)
def canon(n):
    n = re.sub(r'^(\d+(\.\d+)?\s*lb\s+|BW\s+|Bodyweight\s+)', '', n).replace('DB ', 'Dumbbell ').replace('Weighted ', '')
    return {'Pullover': 'Dumbbell Pullover', '225 Parallel Squat': 'High Bar Parallel Squat', 'Bench Press (with arch)': 'Bench Press',
            'Wide Grip Guillotine Press': 'Guillotine Press', '2 Red Band Back Extension': 'Red Band Back Extension',
            '3 Red Band 45 Degree Hyper': 'Red Band 45 Degree Hyper', 'Blue Band Seated Row': 'Band Seated Row'}.get(n, n)
def incidental(c, k):   # reine Mitarbeit eines Muskels in einer Fremdübung (Curl -> Trapez, Kniebeuge -> Rückenstrecker): kein Empfehlungsgrund
    return (family(c) == 'curl' and k != 'biceps') or (family(c) == 'kniebeuge' and k == 'erector_lumbar')
def slug(n): return re.sub(r'[^a-z0-9]+', '_', n.lower()).strip('_')

# Zweitquelle (nicht aus T Nation): Glute med/max in %MVIC, Boren et al. 2011, Int J Sports Phys Ther 6(3):206-223 (PubMed 22034614);
# Werte aus docs/recherche-volumen-emg.md, dort als [GELESEN] markiert. Andere Normierung -> nie mit den T-Nation-Werten mischen.
BOREN = {'Side Plank Abduktion (Bein unten)': (71, 103), 'Side Plank Abduktion (Bein oben)': (73, 89), 'Einbein-Kniebeuge': (71, 82),
         'Seitliegende Abduktion': (51, 63), 'Front Plank mit Hüftstreckung': (106, 75), 'Skater Squat': (66, 60), 'Lateral Step-up': (64, 60),
         'Einbein-Brücke (stabil)': (54, 55), 'Einbein-Kreuzheben': (59, 56), 'Forward Step-up': (55, 55), 'Vierfüßler Hüftstreckung': (60, 47), 'Glute Squeeze': (81, 44)}
def glute_med_block():
    ref = sum(sorted((v[1] for v in BOREN.values()), reverse=True)[:3]) / 3
    sc = lambda r: 3 if r >= .75 else 2 if r >= .45 else 1 if r >= .2 else 0
    return {'source': 'Boren et al. 2011, Int J Sports Phys Ther 6(3):206-223', 'unit': '%MVIC, 24 Gesunde', 'ref_med': round(ref, 1),
            'note': 'T Nation hat Glute medius/minimus nicht gemessen. Dies ist die einzige Lücken-Ergänzung, eigene Normierung.',
            'items': [{'name_de': n, 'gmax_pct': a, 'gmed_pct': b, 'gmed_score': sc(b / ref), 'gmax_rel_boren': round(a / 106, 2)} for n, (a, b) in sorted(BOREN.items(), key=lambda x: -x[1][1])]}
def main(a):
    files, out = a[:5], a[5]
    ex = {}; nraw = 0
    for src, f in zip(SRC, files):
        p = T(); p.feed(open(f, encoding='utf-8', errors='replace').read())
        tbs = p.t[:1] if src == 'abs' else p.t   # zweite Abs-Tabelle ist anders normiert (siehe Doku); Beine: 2. Tabelle = Wade
        for tb in tbs:
          hdr = tb[0][1:]
          for r in tb[1:]:
                c = canon(r[0]); e = ex.setdefault(c, {'src': set(), 'm': {}}); e['src'].add(src); nraw += 1
                for h, cell in zip(hdr, r[1:]):
                    mean, peak = [num(x) for x in cell.split('|')]
                    k = MUS[h][0]
                    if k not in e['m'] or mean > e['m'][k][0]: e['m'][k] = (mean, peak)   # beste getestete Last
    # Referenz je Muskel: Mittel der drei höchsten Mittelwerte (ohne Spezialgerät), robust gegen Ausreißer
    mus = defaultdict(list)
    for c, e in ex.items():
        for k, (m, p) in e['m'].items():
            if not any(s in c for s in SPECIAL): mus[k].append(m)
    ref = {k: sum(sorted(v, reverse=True)[:3]) / 3 for k, v in mus.items()}
    sc = lambda r: 3 if r >= .75 else 2 if r >= .45 else 1 if r >= .2 else 0
    exercises, ranks = {}, defaultdict(list)
    for c, e in sorted(ex.items()):
        d = {'name': c, 'name_de': NAMES_DE.get(c), 'family': family(c), 'app_category': CATEGORY.get(family(c)), 'complexity': COMPLEXITY.get(family(c)), 'tier_hint': TIER_HINT.get(family(c)), 'tested': sorted(e['m']), 'emg': {}}
        if any(s in c for s in SPECIAL): d['special_equipment'] = True
        for k, (m, p) in e['m'].items():
            r = min(m / ref[k], 1.5); s = sc(r)
            if s >= 2: d['emg'][k] = {'score': s, 'rel': round(r, 2), 'mean': m, 'peak': p}
            elif s == 1: d['emg'][k] = {'score': 1, 'rel': round(r, 2)}
            if not d.get('special_equipment'): ranks[k].append((m, p, c))
        d['efficiency'] = {'strong_muscles': sum(1 for v in d['emg'].values() if v['score'] >= 2), 'tested_muscles': len(d['tested'])}
        exercises[slug(c)] = d
    muscles = {}
    for h, (k, de, grp) in MUS.items():
        l = ranks[k]; byM = sorted(l, reverse=True); byP = sorted(l, key=lambda x: -x[1])
        mr = {c: i + 1 for i, (m, p, c) in enumerate(byM)}; pr = {c: i + 1 for i, (m, p, c) in enumerate(byP)}
        ess, cnt = [], defaultdict(int)
        for m, p, c in byM:   # Essenz: Tier A, höchstens 2 pro Familie, höchstens 8
            f = family(c)
            if (m / ref[k] >= .75 or pr[c] <= 3) and cnt[f] < 2 and len(ess) < 8 and not incidental(c, k):
                ess.append({'id': slug(c), 'name': c, 'mean_rank': mr[c], 'peak_rank': pr[c], 'mean': m, 'peak': p, 'rel': round(min(m / ref[k], 1.5), 2)}); cnt[f] += 1
        used = {e['id'] for e in ess}; alt = []
        for m, p, c in byM:   # Alternativen: ebenfalls gut (score >= 2), noch nicht in der Essenz, höchstens 4
            if slug(c) not in used and m / ref[k] >= .45 and len(alt) < 4 and not incidental(c, k):
                alt.append({'id': slug(c), 'name': c, 'mean_rank': mr[c], 'mean': m, 'rel': round(min(m / ref[k], 1.5), 2)})
        muscles[k] = {'name_de': de, 'group': grp, 'ref_mean': round(ref[k], 1), 'n_exercises_tested': len(l), 'essence': ess, 'alternatives': alt}
    for k in muscles: muscles[k]['sources'] = sorted({s for e in ex.values() if k in e['m'] for s in e['src']})
    sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
    from emg_insights import I as insights
    for i in insights:   # Verweise prüfen und an die Übungen hängen
        for e in i['exercises']:
            assert e in exercises, (i['id'], e)
            exercises[e].setdefault('insights', []).append(i['id'])
        for u in i['muscles']: assert u in muscles, (i['id'], u)
    doc = {'schema': 1, 'built': '2026-11-30', 'language': 'de',
           'source': {'author': 'Bret Contreras', 'series': 'Inside the Muscles (T Nation, 2010)', 'articles': {s: {'title': ARTICLE[s][0], 'date': ARTICLE[s][1], 'url': ARTICLE[s][2]} for s in SRC},
                      'method': 'Oberflächen-EMG, ein Proband (Contreras), vier Kanäle je Satz, Last für mind. 5 Wdh., %MVC (Mittel/Spitze). Werte nur innerhalb eines Muskels vergleichbar.'},
           'scoring': {'rel': 'Mittelwert / Referenz des Muskels (Referenz = Mittel der 3 höchsten Mittelwerte ohne Spezialgerät), gedeckelt bei 1,5', 'score': '3: rel >= 0,75; 2: >= 0,45; 1: >= 0,20; sonst 0 (nicht gespeichert)', 'mean_peak': 'nur bei score >= 2 gespeichert'},
           'counts': {'rows_raw': nraw, 'exercises_deduplicated': len(exercises)},
           'muscles': muscles, 'exercises': exercises, 'glute_med_secondary': glute_med_block(), 'insights': insights,
           'notes': {'rectus_upper_vs_lower': {'unit': '%MVC (andere Normierung, Vorjahresstudie, Werte >100 %)', 'swiss_ball_crunch_50lb': {'upper': [438.0, 1205.0], 'lower': [136.0, 248.0]},
                     'lying_leg_throw': {'upper': [224.0, 474.0], 'lower': [273.0, 595.0]}, 'takeaway': 'Crunch-Muster (Schulter zur Hüfte) trifft oberen, Beinheben-Muster (Hüfte zur Schulter) unteren Rectus stärker.'},
                     'special_equipment': 'Skorcher, Pendulum, Blast Strap, JC Band, Straddle Lift, Tornado Ball: gespeichert, aber nicht im Ranking und nicht empfehlbar.',
                     'source_typo': "Barbell Curl 115 lb, Bizeps-Mittelwert in der Quelle als '77.1.0' gedruckt, als 77.1 gelesen."}}
    json.dump(doc, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(nraw, '->', len(exercises))
if __name__ == '__main__': main(sys.argv[1:])

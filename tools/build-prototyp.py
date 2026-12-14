#!/usr/bin/env python3
"""Baut den Klick-Prototyp prototyp/index.html aus den Blank-Slate-Screens.

Quelle: design/blank-slate/*.dc.html (Artboards aus dem Design-Artefakt)
        design/blank-slate/fonts.json (freie facetypes-Schriften, gruppiert)
Aufruf: python3 tools/build-prototyp.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'design' / 'blank-slate'
OUT = ROOT / 'prototyp' / 'index.html'

STYLES = [('kfk', 'Kilo', 'K', 390, 844, '#2B1424'),
          ('ios', 'iOS', '', 390, 844, '#F2F2F7'),
          ('m3', 'Material', 'M3', 412, 915, '#FAF8FF')]
NAMES = ['Ziel', 'Max', 'Main', 'Training', 'Programm', 'Schema']

screens = []
for sid, _, pre, w, h, bg in STYLES:
    for n in NAMES:
        s = (SRC / f'{pre}{n}.dc.html').read_text()
        body = s[s.index('</helmet>') + 9:s.index('</x-dc>')].strip()
        body = re.sub(r'href="([A-Za-z0-9]+)\.dc\.html"', r'href="#\1"', body)
        # Hintergrund des Screens für den Rand übernehmen
        m = re.search(r'background:(#[0-9A-Fa-f]{6})', body)
        sbg = m.group(1) if m else bg
        screens.append(f'<section class="scr" id="{pre}{n}" data-s="{sid}" data-n="{n}" data-w="{w}" data-h="{h}" data-bg="{sbg}" hidden>{body}</section>')

fc = json.loads((SRC / 'fonts.json').read_text())
styles_js = json.dumps([[a, b, c] for a, b, c, *_ in STYLES], ensure_ascii=False)
tpl = (ROOT / 'tools' / 'prototyp-template.html').read_text()
html = (tpl.replace('<!--FONTLINKS-->', '\n'.join(fc['links']))
           .replace('/*GROUPS*/[]', json.dumps(fc['G'], ensure_ascii=False))
           .replace('/*STYLES*/[]', styles_js)
           .replace('<!--SCREENS-->', '\n'.join(screens)))
OUT.write_text(html)
print('ok', OUT, len(html), 'bytes')

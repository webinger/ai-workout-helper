#!/usr/bin/env python3
"""Vor jedem Commit ausführen: erhöht den Cache-Namen in sw.js (smartlift-neu-vN) und schreibt
Version + Zeit (Europe/Berlin) in index.html (const VER), damit die App oben klein anzeigt, welcher Stand geladen ist."""
import re, datetime, zoneinfo, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
sw = (root/'sw.js').read_text()
n = int(re.search(r'smartlift-neu-v(\d+)', sw).group(1)) + 1
(root/'sw.js').write_text(re.sub(r'smartlift-neu-v\d+', f'smartlift-neu-v{n}', sw))
t = datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Berlin')).strftime('%d.%m. %H:%M')
ix = (root/'index.html').read_text()
ix = re.sub(r"const VER='[^']*';", f"const VER='v{n} · {t}';", ix)
(root/'index.html').write_text(ix)
print(f'v{n} · {t}')

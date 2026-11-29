#!/usr/bin/env python3
"""Erzeugt js/catering-gerichte.js aus speisekarte.html.

Die Speisekarte bleibt die einzige Quelle für die Gerichte. Nach jeder
Änderung an speisekarte.html einmal ausführen:  python3 tools/gerichte-export.py
"""
import html, json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'speisekarte.html').read_text(encoding='utf-8')
# Für Catering wählbare Hauptgerichte (Vorspeise und Dessert laufen über eigene Häkchen)
kategorien = [('currys', 'Currys'), ('nudeln', 'Nudelgerichte'), ('wok', 'Aus dem Wok'), ('reis', 'Reisgerichte')]
out = []
for sid, titel in kategorien:
    m = re.search(r'<section id="%s"[^>]*>(.*?)</section>' % sid, s, re.S)
    if not m:
        continue
    for art in re.findall(r'<article class="dish">(.*?)</article>', m.group(1), re.S):
        name = html.unescape(re.search(r'<h3>(.*?)</h3>', art, re.S).group(1).strip())
        tags = [html.unescape(t) for t in re.findall(r'<span class="tag">(.*?)</span>', art)]
        veggie = 'vegan' if any(t.startswith('vegan') for t in tags) else ('vegetarisch' if any(t.startswith('vegetarisch') for t in tags) else '')
        out.append({'name': name, 'kategorie': titel, 'veggie': veggie})
js = ('/* Automatisch erzeugt aus speisekarte.html von tools/gerichte-export.py – nicht von Hand bearbeiten. */\n'
      'window.RL_GERICHTE = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
(root / 'js' / 'catering-gerichte.js').write_text(js, encoding='utf-8')
print(len(out), 'Gerichte geschrieben')

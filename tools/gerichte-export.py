#!/usr/bin/env python3
"""Erzeugt js/catering-gerichte.js aus speisekarte.html.

Die Speisekarte bleibt die einzige Quelle für die Gerichte. Nach jeder
Änderung an speisekarte.html einmal ausführen:  python3 tools/gerichte-export.py
"""
import html, json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'speisekarte.html').read_text(encoding='utf-8')
# Für Catering wählbare Hauptgerichte (Vorspeise und Dessert laufen über eigene Häkchen)
# art: 'schoepf' = Schöpfgericht (Currys und Reisgerichte wie Adobo und Cajun), 'gebraten' = frisch im Wok/in der Pfanne (Felix, 29.11.2026, bestätigt)
kategorien = [('currys', 'Currys', 'schoepf'), ('nudeln', 'Nudelgerichte', 'gebraten'), ('wok', 'Aus dem Wok', 'gebraten'), ('reis', 'Reisgerichte', 'schoepf'), ('streetfood', 'Streetfood', None), ('salate', 'Suppen & Salate', 'schoepf'), ('suppe', 'Suppen & Salate', 'schoepf')]
# Salate und Suppe: als Hauptgericht oder als Vorspeise für alle Gäste wählbar (Felix, 19.12.2026)
# Streetfood-Abschnitt gemischt: Art pro Gericht. Gerichte ohne Eintrag erscheinen (noch) nicht im Preisrechner.
ART_PRO_GERICHT = {'Pineapple Fried Rice': 'gebraten', 'Korean Loaded Fries': 'spezial', 'Veggie Bowl Hanoi': 'spezial'}
# Eigenes Gericht, beim Foodtruck immer mit dem großen Truck (Felix, 29.11.2026)
IMMER_GROSS = ('Korean Loaded Fries', 'Veggie Bowl Hanoi')
# Veggie-Variante im selben Topf (nur anderes Topping, kein eigenes Gericht) – Felix, 29.11.2026.
# Bei allen anderen ist die vegane Variante ein eigenes Gericht (eigener Topf/eigene Pfanne).
VEGGIE_IM_TOPF = ('Java Curry', 'Creamy Cajun Chicken', 'Nepalesisches Pilzcurry', 'Japanisches Curry')
# Gerichte mit data-nur-karte (nur am Truck, nicht im Catering) passen nicht auf das Muster unten und bleiben draußen (Felix, 20.12.2026).
out = []
for sid, titel, art in kategorien:
    m = re.search(r'<section id="%s"[^>]*>(.*?)</section>' % sid, s, re.S)
    if not m:
        continue
    for attr, block in re.findall(r'<article class="dish"(?: data-varianten="([^"]*)")?>(.*?)</article>', m.group(1), re.S):
        name = html.unescape(re.search(r'<h3>(.*?)</h3>', block, re.S).group(1).strip())
        if art is None and name not in ART_PRO_GERICHT:
            continue
        tags = [html.unescape(t) for t in re.findall(r'<span class="tag">(.*?)</span>', block)]
        veggie = 'vegan' if any(t.startswith('vegan') for t in tags) else ('vegetarisch' if any(t.startswith('vegetarisch') for t in tags) else '')
        # data-varianten="Hähnchen;Crispy Tofu=vegetarisch" – Varianten laut Speisekarten-Text
        varianten = [dict(zip(('name', 'veggie'), (v.split('=') + [''])[:2])) for v in html.unescape(attr).split(';') if v] if attr else []
        out.append({'name': name, 'varianten': varianten, 'kategorie': titel, 'art': art or ART_PRO_GERICHT[name], 'veggie': veggie, 'veggieImTopf': bool(veggie) and name in VEGGIE_IM_TOPF,
                    'immerGross': name in IMMER_GROSS,
                    # ganz vegan/vegetarisch (nicht nur „möglich“): zählt ohne Variante als Veggie-Option
                    'ganzVeggie': next((t for t in tags if t in ('vegan', 'vegetarisch')), '')})
js = ('/* Automatisch erzeugt aus speisekarte.html von tools/gerichte-export.py – nicht von Hand bearbeiten. */\n'
      'window.RL_GERICHTE = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
(root / 'js' / 'catering-gerichte.js').write_text(js, encoding='utf-8')
print(len(out), 'Gerichte geschrieben')

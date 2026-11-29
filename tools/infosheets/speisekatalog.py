#!/usr/bin/env python3
"""Erzeugt tools/infosheets/speisekatalog.html aus speisekarte.html.

Die Speisekarte bleibt die einzige Quelle: Name, Beschreibung, Foto, Tags und
Varianten (data-varianten) kommen von dort. Keine Preise (Entscheidung Felix
29.11.2026: Catering-Preise nur über den Preisrechner).

Wird von build.py automatisch aufgerufen; das PDF landet öffentlich unter
downloads/red-lotus-speisekatalog.pdf.
"""
import datetime, html, pathlib, re
from PIL import Image

HIER = pathlib.Path(__file__).resolve().parent
ROOT = HIER.parent.parent
ABSCHNITTE = ['vorspeisen', 'currys', 'nudeln', 'wok', 'reis', 'streetfood', 'salate', 'suppe', 'dessert']
MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']


def gerichte():
    s = (ROOT / 'speisekarte.html').read_text(encoding='utf-8')
    out = []
    for sid in ABSCHNITTE:
        m = re.search(r'<section id="%s"[^>]*>(.*?)</section>' % sid, s, re.S)
        if not m:
            continue
        teil = m.group(1)
        titel = re.search(r'<h2>(.*?)</h2>', teil, re.S).group(1).strip()
        intro = re.search(r'<div class="section-head">.*?<p>(.*?)</p>', teil, re.S)
        liste = []
        for attr, block in re.findall(r'<article class="dish"(?: data-varianten="([^"]*)")?>(.*?)</article>', teil, re.S):
            img = re.search(r'<img src="([^"]+)"[^>]*alt="([^"]*)"', block)
            name = re.search(r'<h3>(.*?)</h3>', block, re.S).group(1).strip()
            text = re.search(r'<p>(.*?)</p>', block, re.S)
            tags = re.findall(r'<span class="tag">(.*?)</span>', block)
            varianten = [(v.split('=') + [''])[:2] for v in html.unescape(attr).split(';') if v] if attr else []
            liste.append({'name': name, 'text': text.group(1).strip() if text else '', 'tags': tags,
                          'bild': img.group(1) if img else '', 'alt': img.group(2) if img else '', 'varianten': varianten})
        out.append({'titel': titel, 'intro': intro.group(1).strip() if intro else '', 'gerichte': liste})
    return out


def jpg(rel):
    """Kleine JPEG-Kopie fürs PDF (Cache in bilder/gerichte/, wird bei Änderung neu erzeugt)."""
    quelle = ROOT / rel
    ziel = HIER / 'bilder' / 'gerichte' / (quelle.stem + '.jpg')
    if not ziel.exists() or ziel.stat().st_mtime < quelle.stat().st_mtime:
        ziel.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(quelle).convert('RGB')
        im.thumbnail((420, 420))
        im.save(ziel, 'JPEG', quality=78, optimize=True, progressive=True)
    return 'bilder/gerichte/' + ziel.name


def karte(g):
    var = ''
    if g['varianten']:
        chips = ''.join('<span>%s%s</span>' % (html.escape(n), ' <i>%s</i>' % html.escape(v) if v and v != n else '') for n, v in g['varianten'])
        var = '<div class="var"><b>Wählbar:</b> %s</div>' % chips
    tags = ''.join('<span>%s</span>' % t for t in g['tags'])
    bild = '<img src="%s" alt="%s">' % (jpg(g['bild']), g['alt']) if g['bild'] else ''
    return ('<article class="dish">%s<div class="body"><h3>%s</h3><p>%s</p>%s<div class="tags">%s</div></div></article>'
            % (bild, g['name'], g['text'], var, tags))


def schreiben():
    heute = datetime.date.today()
    stand = '%s %d' % (MONATE[heute.month - 1], heute.year)
    teile = []
    for a in gerichte():
        k = [karte(g) for g in a['gerichte']]
        kopf = '<div class="kat-head"><h2>%s</h2>%s</div>' % (a['titel'], '<p>%s</p>' % a['intro'] if a['intro'] else '')
        # Überschrift und erste Reihe bleiben zusammen, damit keine Überschrift allein am Seitenende steht
        teile.append('<section class="kat"><div class="kat-start">%s<div class="grid">%s</div></div>%s</section>'
                     % (kopf, ''.join(k[:2]), '<div class="grid weiter">%s</div>' % ''.join(k[2:]) if len(k) > 2 else ''))
    seite = VORLAGE.replace('{{INHALT}}', '\n'.join(teile)).replace('{{STAND}}', stand)
    ziel = HIER / 'speisekatalog.html'
    ziel.write_text(seite, encoding='utf-8')
    return ziel


VORLAGE = """<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Red Lotus Asian Food – Speisekatalog</title>
<!-- AUTOMATISCH ERZEUGT von tools/infosheets/speisekatalog.py aus speisekarte.html – nicht von Hand bearbeiten. -->
<link rel="stylesheet" href="infosheet.css">
<style>
  @page{size:A4;margin:13mm 0 15mm;}
  @page :first{margin:0;}
  html,body{height:auto;}
  body{background:#fff;}
  .cover{width:210mm;height:297mm;display:flex;flex-direction:column;background:var(--paper);break-after:page;}
  .cover header{padding:10mm 14mm 8mm;}
  .cover header h1{font-size:30pt;}
  .cover .hero{flex:0 0 128mm;height:128mm;overflow:hidden;display:grid;grid-template-columns:2fr 1fr;grid-template-rows:63.4mm 63.4mm;gap:1.2mm;background:var(--ink);}
  .cover .hero img{width:100%;height:100%;object-fit:cover;display:block;min-height:0;}
  .cover .hero img:first-child{grid-row:1/3;}
  .cover main{display:grid;grid-template-columns:1.25fr 1fr;gap:6mm 10mm;padding:8mm 14mm 0;font-size:8.8pt;}
  .cover main h2{font-size:15pt;}
  .cover footer{margin-top:auto;}
  .kat{padding:0 14mm;}
  .kat + .kat{margin-top:7mm;}
  .kat-start{break-inside:avoid;}
  .grid.weiter{margin-top:5mm;}
  .kat-head{border-bottom:1px solid var(--line);padding-bottom:2.5mm;margin-bottom:4mm;break-after:avoid;}
  .kat-head h2{font-size:19pt;margin:0;}
  .kat-head p{color:var(--dim);font-size:8.6pt;margin-top:1mm;}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:5mm 7mm;}
  .dish{display:grid;grid-template-columns:30mm 1fr;gap:4mm;break-inside:avoid;align-items:start;}
  .dish img{width:30mm;height:30mm;object-fit:cover;border-radius:2mm;display:block;}
  .dish h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:12.5pt;line-height:1.1;margin-bottom:1mm;}
  .dish p{font-size:8pt;color:var(--text);}
  .dish .var{margin-top:1.6mm;font-size:7.4pt;display:flex;flex-wrap:wrap;gap:1.2mm;align-items:center;}
  .dish .var b{font-weight:600;color:var(--gold-d);font-size:6.6pt;letter-spacing:.12em;text-transform:uppercase;}
  .dish .var span{border:1px solid var(--line);border-radius:10mm;padding:.4mm 2.2mm;}
  .dish .var i{font-style:normal;color:var(--red-t);}
  .dish .tags{margin-top:1.4mm;display:flex;flex-wrap:wrap;gap:1.2mm;}
  .dish .tags span{font-size:6.6pt;letter-spacing:.08em;text-transform:uppercase;color:var(--dim);}
  .dish .tags span + span::before{content:'·';margin-right:1.2mm;}
  .schluss{margin:8mm 14mm 0;break-inside:avoid;}
</style>
</head>
<body>
<div class="cover">
  <header>
    <div>
      <div class="kicker">Speisekatalog · Stand {{STAND}}</div>
      <h1>Unsere Gerichte<br>für <em>euer</em> Catering.</h1>
      <p class="sub">Alles frisch gekocht von Pearl – für Foodtruck, Live-Cooking, Buffet und Abholung. Wählt eure Lieblingsgerichte, wir beraten euch gern.</p>
    </div>
    <img class="logo" src="../../img/logo-wordmark-400.png" alt="Red Lotus Asian Food">
  </header>
  <div class="hero">
    <img src="bilder/hero-buffet.jpg" alt="">
    <img src="bilder/foodtruck-pad-thai-plate.jpg" alt="">
    <img src="bilder/summer-rolls-lantern.jpg" alt="">
  </div>
  <main>
    <section>
      <span class="label">So wählt ihr</span>
      <h2>Gerichte, Toppings, Veggie</h2>
      <ul>
        <li>Viele Gerichte gibt es mit Fleisch oder als vegetarische bzw. vegane Variante – im Katalog steht bei jedem Gericht, was wählbar ist.</li>
        <li>Von einem Gericht könnt ihr auch mehrere Varianten nehmen, z. B. Pad Thai mit Hähnchen und mit Crispy Tofu.</li>
        <li>Alle Currys und Reisgerichte servieren wir mit Jasminreis.</li>
      </ul>
    </section>
    <section>
      <span class="label">Preise</span>
      <h2>Euer Preis in zwei Minuten</h2>
      <p>Die Kosten hängen von Format, Gästezahl, Datum und Gerichten ab. Im Preisrechner auf unserer Website seht ihr sofort euren Richtpreis und könnt direkt anfragen.</p>
      <p class="note">Die Beschreibungen nennen die Hauptzutaten, sind aber keine vollständige Allergenauskunft. Sprecht uns bei Allergien einfach an.</p>
    </section>
  </main>
  <footer>
    <div><div class="cta">Lust bekommen?<br><em>Fragt euren Termin an.</em></div></div>
    <div class="contact">
      <b>WhatsApp &amp; Telefon</b> +49 151 55460254<br>
      <b>E-Mail</b> info@redlotus-asianfood.com<br>
      <b>Web</b> redlotus-asianfood.com<br>
      <b>Instagram</b> @red_lotus_asianfood
    </div>
    <div class="qrwrap"><div class="qr"><img src="qr-preisrechner.png" alt=""></div>Zum Preisrechner</div>
  </footer>
</div>
{{INHALT}}
</body>
</html>
"""

if __name__ == '__main__':
    print('geschrieben:', schreiben())

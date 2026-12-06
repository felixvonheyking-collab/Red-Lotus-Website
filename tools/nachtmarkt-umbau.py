"""Stellt eine alte Unterseite (Graphit-Look) auf das Nachtmarkt-System um.

Aufruf aus dem Repo-Hauptordner:  python3 tools/nachtmarkt-umbau.py seite.html [weitere.html …]
- ersetzt den alten <style>-Block durch css/nachtmarkt.css + css/unterseiten.css
- ersetzt Kopf (Markise, Handy-Menü, Lichterkette) und Footer durch die Fassung aus foodtruck-mieten.html
- übernimmt das Hero-Foto der alten Seite als --hero
- entfernt Kicker-Zeilen (eyebrow) über Überschriften
- passt das Menü-Skript an (kein ☰-Text, keine alte Kopfzeile)
Inhalte, Formulare, Skripte und Marker (z. B. <!--referenzen-->) bleiben unverändert.
"""
import re, sys, pathlib

VORLAGE = pathlib.Path("foodtruck-mieten.html").read_text(encoding="utf-8")

def teil(src, a, b, mit_ende=True):
    i = src.index(a); j = src.index(b, i) + (len(b) if mit_ende else 0); return src[i:j]

NAV = teil(VORLAGE, '<nav class="awning"', '</nav>\n\n<nav id="mobileNav"', False).replace(' aria-current="page"', '') + '</nav>\n\n'
MOB = teil(VORLAGE, '<nav id="mobileNav"', '</nav>').replace(' aria-current="page"', '')
LICHT = teil(VORLAGE, '<div class="lights"', '</svg>\n</div>')
FUSS = teil(VORLAGE, '<footer>', '</footer>')
KOPF_CSS = ('<link rel="preload" href="fonts/bricolage-grotesque-latin-var.woff2" as="font" type="font/woff2" crossorigin>\n'
            '<link rel="preload" href="fonts/inter-tight-latin-var.woff2" as="font" type="font/woff2" crossorigin>\n'
            '<link rel="stylesheet" href="css/nachtmarkt.css?v=2">\n<link rel="stylesheet" href="css/unterseiten.css?v=2">\n<link rel="stylesheet" href="css/unterseiten-alt.css?v=1">')

def umbauen(pfad):
    p = pathlib.Path(pfad); s = p.read_text(encoding="utf-8")
    if 'css/unterseiten.css' in s:
        print("schon umgebaut:", pfad); return
    a = s.index('<style>'); b = s.index('</style>') + len('</style>')
    alt_css = s[a:b]
    hero = re.search(r"\.page-hero\{[^}]*url\('(img/[^']+)'\)", alt_css)
    s = s[:a] + KOPF_CSS + s[b:]
    s = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#0e0807">', s)
    a = s.index('<header>'); b = s.index('</header>') + len('</header>')
    mob = MOB.replace(f'<a href="{p.name}">', f'<a href="{p.name}" aria-current="page">')
    s = s[:a] + NAV + mob + '\n\n' + LICHT + s[b:]
    if hero:
        bild = hero.group(1)
        gross = re.sub(r'-(800|1400)\.webp$', '-1400.webp', bild)
        if not pathlib.Path(gross).exists():
            jpg = re.sub(r'-(800|1400)\.webp$', '.jpg', bild)
            gross = jpg if pathlib.Path(jpg).exists() else bild
        # absoluter Pfad: die Variable wird in css/unterseiten.css ausgewertet
        s = s.replace('<section id="inhalt" class="page-hero">', f'<section id="inhalt" class="page-hero" style="--hero:url(\'/{gross}\')">', 1)
    s = re.sub(r'\n[ \t]*<span class="eyebrow">[^<]*</span>(?=\s*(?:<!--.*?-->\s*)*<h2)', '', s, flags=re.S)
    a = s.index('<footer>'); b = s.index('</footer>') + len('</footer>')
    s = s[:a] + FUSS + s[b:]
    s = s.replace("    navToggle.textContent = isOpen ? '✕' : '☰';\n",
                  "    navToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');\n")
    s = re.sub(r"\n  // Kopfzeile: transparent oben.*?window\.addEventListener\('scroll', onScroll, \{ passive: true \}\);\n",
               "\n  mobileNav.addEventListener('click', (e) => { if (e.target.closest('a')) { mobileNav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); } });\n",
               s, flags=re.S)
    if "querySelector('header')" in s:
        raise SystemExit(f"{pfad}: altes Kopfzeilen-Skript nicht gefunden – bitte von Hand prüfen")
    # Seitenkennung für die gekapselten Alt-Bausteine (css/unterseiten-alt.css)
    s = re.sub(r'<body([^>]*)>', lambda m: m.group(0) if 'data-seite' in m.group(0) else f'<body{m.group(1)} data-seite="{p.stem}">', s, count=1)
    if p.name == '404.html':
        # Die Fehlerseite wird unter beliebigen Pfaden ausgeliefert: alle eigenen Verweise absolut
        s = re.sub(r'(href|src|action)="(?!https?:|/|#|mailto:|tel:|data:)([^"]+)"', r'\1="/\2"', s)
        s = re.sub(r'(srcset="[^"]*)', lambda m: re.sub(r'(^|, )(?!/)(img/)', r'\1/\2', m.group(1).replace('srcset="', 'srcset="', 1)), s)
        s = s.replace('srcset="img/', 'srcset="/img/')
    p.write_text(s, encoding="utf-8"); print("umgebaut:", pfad)

if __name__ == "__main__":
    for f in sys.argv[1:]: umbauen(f)

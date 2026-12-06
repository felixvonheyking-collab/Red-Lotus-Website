#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Meldet geänderte Seiten per IndexNow an Bing (und Yandex, Seznam, Naver).

IndexNow ist der offizielle Meldeweg von Bing: Statt zu warten, bis der
Crawler vorbeikommt, sagen wir Bing direkt, welche Adressen neu oder
geändert sind. ChatGPT und Copilot suchen über den Bing-Index, deshalb
landen Änderungen (Preise, Speiseplan, Streetfood-Karte) so schneller in
KI-Antworten.

Der Schlüssel liegt als Textdatei im Wurzelverzeichnis (<schlüssel>.txt),
damit Bing prüfen kann, dass die Meldung wirklich von dieser Domain kommt.

Aufruf:
  python3 tools/indexnow.py index.html aktuelles.html   # bestimmte Dateien
  python3 tools/indexnow.py --git <alt> <neu>             # Dateien aus einem Commit-Bereich
"""

import glob
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = "redlotus-asianfood.com"
NIE_MELDEN = {"404.html"}


def schluessel() -> str:
    for pfad in glob.glob(os.path.join(WURZEL, "*.txt")):
        name = os.path.basename(pfad)[:-4]
        if len(name) == 32 and all(c in "0123456789abcdef" for c in name):
            with open(pfad, encoding="utf-8") as f:
                if f.read().strip() == name:
                    return name
    raise SystemExit("Kein IndexNow-Schlüssel im Wurzelverzeichnis gefunden.")


def adresse(datei: str):
    datei = datei.strip().lstrip("./")
    if "/" in datei or not datei.endswith(".html") or datei in NIE_MELDEN:
        return None
    if datei.startswith("google") or not os.path.exists(os.path.join(WURZEL, datei)):
        return None
    return f"https://{HOST}/" if datei == "index.html" else f"https://{HOST}/{datei}"


def aus_git(alt: str, neu: str) -> list:
    if not alt or set(alt) == {"0"}:
        alt = f"{neu}~1"
    aus = subprocess.run(["git", "diff", "--name-only", alt, neu], cwd=WURZEL,
                         capture_output=True, text=True, check=False).stdout
    return aus.split()


def main() -> int:
    args = sys.argv[1:]
    dateien = aus_git(args[1], args[2]) if args[:1] == ["--git"] and len(args) == 3 else args
    urls = sorted({u for u in map(adresse, dateien) if u})
    if not urls:
        print("IndexNow: keine öffentlichen Seiten geändert, nichts zu melden.")
        return 0
    key = schluessel()
    daten = json.dumps({"host": HOST, "key": key,
                        "keyLocation": f"https://{HOST}/{key}.txt",
                        "urlList": urls}).encode()
    anfrage = urllib.request.Request("https://api.indexnow.org/indexnow", data=daten,
                                     headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(anfrage, timeout=20) as antwort:
            print(f"IndexNow: HTTP {antwort.status}, gemeldet: {', '.join(urls)}")
    except urllib.error.HTTPError as fehler:
        # 202 = angenommen, Schlüssel wird noch geprüft; alles andere nur melden, nie den Lauf abbrechen
        print(f"IndexNow: HTTP {fehler.code} für {', '.join(urls)}")
    except Exception as fehler:
        print(f"IndexNow nicht erreichbar: {fehler}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

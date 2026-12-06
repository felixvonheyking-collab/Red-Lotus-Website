#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Schreibt die Streetfood-Wochenkarte als statisches HTML in red-lotus-streetfood.html.

Die Seite lädt die Karte per JavaScript aus Firestore (website/streetfood_karte,
gepflegt über streetfood-karte.html im Eventkalender). Crawler von ChatGPT,
Perplexity und Claude führen kein JavaScript aus; ohne diesen Lauf sähen sie
nur den Platzhalter. Das Skript trägt dieselben Daten zwischen die Marker
<!--sfkarte:X--> und <!--/sfkarte:X--> ein. Das JavaScript überschreibt den
Inhalt im Browser weiterhin mit dem Live-Stand.

Das Markup entspricht dem Skript am Ende von red-lotus-streetfood.html.
Ändert sich das eine, muss das andere mit.

Aufruf: python3 tools/streetfood-karte-statisch.py [--pruefen]
  ohne Argument  schreibt die Seite
  --pruefen      meldet nur, ob sich etwas ändern würde (Exit 1 = Änderung)
"""

import datetime as dt
import html
import json
import os
import re
import sys
import urllib.error
import urllib.request

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEITE = os.path.join(WURZEL, "red-lotus-streetfood.html")
PROJEKT = "red-lotus-eventkalender"
DATENBANK = "default"        # benannte Datenbank, nicht "(default)"
DOKUMENT = "streetfood_karte"
ALT_NACH_TAGEN = 6           # wie im Browser-Skript

STAEDTE = {"BKK": "Bangkok", "SEL": "Seoul", "TYO": "Tokyo", "HAN": "Hanoi", "HKG": "Hongkong"}

TICKER_ALLGEMEIN = ["Loaded Fries", "Bowls", "Asia-Klassiker", "Samstags 10–14 Uhr", "Wochenmarkt Biberach"]
STAND_FRISCH = "Alles frisch am Truck gekocht, solange der Vorrat reicht."


def esc(text: str) -> str:
    return html.escape(text or "", quote=False)


def sv(feld) -> str:
    return (feld or {}).get("stringValue", "").strip()


def bv(feld) -> bool:
    return bool((feld or {}).get("booleanValue"))


def api_schluessel(quelle: str) -> str:
    treffer = re.search(r'SCHLUESSEL = "\?key=([A-Za-z0-9_\-]+)"', quelle)
    if not treffer:
        raise SystemExit("Kein Firestore-Schlüssel in red-lotus-streetfood.html gefunden.")
    return treffer.group(1)


def karte_holen(schluessel: str) -> dict:
    url = (f"https://firestore.googleapis.com/v1/projects/{PROJEKT}/databases/{DATENBANK}"
           f"/documents/website/{DOKUMENT}?key={schluessel}")
    try:
        with urllib.request.urlopen(url, timeout=20) as antwort:
            return json.load(antwort)
    except urllib.error.HTTPError as fehler:
        if fehler.code == 404:
            return {}
        raise SystemExit(f"Firestore antwortete mit HTTP {fehler.code} — Seite bleibt unverändert.")
    except Exception as fehler:
        raise SystemExit(f"Firestore nicht erreichbar ({fehler}) — Seite bleibt unverändert.")


def datum_aus(titel: str):
    m = re.search(r"(\d{1,2})\.(\d{1,2})\.(\d{2,4})", titel)
    if not m:
        return None
    jahr = int(m.group(3))
    if jahr < 100:
        jahr += 2000
    try:
        return dt.date(jahr, int(m.group(2)), int(m.group(1)))
    except ValueError:
        return None


def veraltet(titel: str) -> bool:
    d = datum_aus(titel)
    return bool(d) and (dt.date.today() - d).days > ALT_NACH_TAGEN


def gerichte_lesen(felder: dict) -> list:
    liste = []
    for eintrag in felder.get("gerichte", {}).get("arrayValue", {}).get("values", []):
        g = eintrag.get("mapValue", {}).get("fields", {})
        name = sv(g.get("name"))
        if not name:
            continue
        liste.append({
            "name": name, "stempel": sv(g.get("stempel")),
            "beschreibung": sv(g.get("beschreibung")) or sv(g.get("zusatz")),
            "preis": sv(g.get("preis")),
            "vegan": bv(g.get("vegan")), "vegetarisch": bv(g.get("vegetarisch")),
            "glutenfrei": bv(g.get("glutenfrei")), "scharf": bv(g.get("scharf")),
            "db": bv(g.get("dauerbrenner")),
        })
    liste.sort(key=lambda g: 0 if g["db"] else 1)
    return liste


def zeile(g: dict) -> str:
    if g["db"]:
        kuerzel = "Immer"
    elif g["stempel"] in STAEDTE:
        kuerzel = f'<abbr title="{STAEDTE[g["stempel"]]}">{esc(g["stempel"])}</abbr>'
    else:
        kuerzel = ""
    tags = []
    if g["vegan"]:
        tags.append("vegan")
    elif g["vegetarisch"]:
        tags.append("vegetarisch")
    if g["glutenfrei"]:
        tags.append("glutenfrei")
    if g["scharf"]:
        tags.append("scharf")
    preis = esc(g["preis"])
    if preis and "€" not in preis:
        preis += "&nbsp;€"
    return ('<tr><td>' + kuerzel + '</td><td><span class="gname" translate="no">' + esc(g["name"]) + '</span>'
            + (f'<small>{esc(g["beschreibung"])}</small>' if g["beschreibung"] else '')
            + (f'<span class="gtags">{" · ".join(tags)}</span>' if tags else '')
            + '</td><td>' + preis + '</td></tr>')


def ticker(namen: list) -> str:
    return ("".join(f"<span>{n}</span>" for n in namen)
            + "".join(f'<span aria-hidden="true">{n}</span>' for n in namen))


def ersetzen(quelle: str, marke: str, inhalt: str) -> str:
    muster = re.compile(f"(<!--sfkarte:{marke}-->).*?(<!--/sfkarte:{marke}-->)", re.S)
    if not muster.search(quelle):
        raise SystemExit(f"Marker sfkarte:{marke} fehlt in red-lotus-streetfood.html.")
    return muster.sub(lambda m: m.group(1) + inhalt + m.group(2), quelle, count=1)


def main() -> int:
    pruefen = "--pruefen" in sys.argv
    with open(SEITE, encoding="utf-8") as f:
        quelle = f.read()
    felder = karte_holen(api_schluessel(quelle)).get("fields", {})
    titel = sv(felder.get("titel")) or sv(felder.get("monat"))
    gerichte = gerichte_lesen(felder)
    if not titel or not gerichte:
        print("Keine Karte in Firestore — Seite bleibt unverändert.")
        return 0

    alt = veraltet(titel)
    neu = ersetzen(quelle, "titel", "Zuletzt auf der Karte" if alt else esc(titel))
    neu = ersetzen(neu, "gerichte", "".join(zeile(g) for g in gerichte))
    neu = ersetzen(neu, "stand", (f"Stand: {esc(titel)}. Die Karte wechselt jede Woche, "
                                  "was es diesen Samstag gibt, seht ihr am Truck.") if alt else STAND_FRISCH)
    namen = TICKER_ALLGEMEIN if alt or len(gerichte) < 2 else [esc(g["name"]) for g in gerichte]
    neu = ersetzen(neu, "ticker", ticker(namen))

    if neu == quelle:
        print("Streetfood-Karte unverändert.")
        return 0
    if pruefen:
        print("Streetfood-Karte würde sich ändern.")
        return 1
    with open(SEITE, "w", encoding="utf-8") as f:
        f.write(neu)
    print(f"Streetfood-Karte eingetragen: {titel}{' (veraltet)' if alt else ''}, {len(gerichte)} Gerichte.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

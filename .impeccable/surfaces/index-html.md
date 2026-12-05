---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Startseite (index.html)

Scope: Startseite von redlotus-asianfood.com. Visitor mode: Persuade.
Audience: Firmen, Brautpaare und private Gastgeber im Umkreis von ca. 150 km um Biberach/Ulm, die Catering oder den Foodtruck buchen; Stammgäste, die wissen wollen, wo der Truck diese Woche steht.
Action: Bestellzettel im Hero (Anlass, Gäste, Datum) führt vorausgefüllt in den Preisrechner; zweite Aktion „Anfragen“ (Kontakt).
Proof: echte Fotos (Galerie der Live-Seite), echte Google-Bewertungen (5,0 / 28), Live-Speiseplan aus der Kalender-App, Preisbeispiele aus dem Live-Preisrechner.
Constraints: Marker <!--speiseplan:…--> und <!--stand:…--> sowie der Firestore-apiKey bleiben (tools/speiseplan-statisch.py); Unterseiten behalten vorerst das Graphit-System.

## Direction contract

THESIS: Die Seite ist die Seitenwand des Trucks am Abend – ein Foodtruck, der Catering kann. Sie verweigert das übliche Catering-Hero (Buffetfoto, Headline, zwei Buttons) und zeigt stattdessen Truck, Tourplan und Bestellzettel.
OWN-WORLD: Nachtmarkt: warmes Fast-Schwarz #170e0c/#2c1513, Creme #f6ecdc, Bernstein #ffc66d als Licht, Rot #c84148 für Aktionen, Rosé #f2c4bc als Hell-Moment. Lichterkette, Steckbuchstaben-Tafeln, Bestellzettel mit Perforation, Polaroids mit Klebestreifen, Anton für Tafeln, Bricolage für Überschriften.
STORY: Besucher verstehen in Sekunden, dass Red Lotus ein Foodtruck mit zwei Trucks ist, der auf Märkten steht und zu Festen kommt; sie glauben es durch echte Fotos, Bewertungen und konkrete Preisbeispiele; sie füllen den Bestellzettel aus oder schauen, wo der Truck diese Woche steht.
FIRST VIEWPORT: Dunkle Markise mit Navigation, darunter durchhängende Lichterkette über die volle Breite. Links große zweizeilige Headline (Teil 2 in Bernstein), Lead, Tourplan-Tafel, Bewertung. Rechts gekipptes Polaroid vom Abendmarkt, davor der Bestellzettel mit „Preis berechnen“ als Primäraktion. Darunter startet das rote Laufband.
FORM: Variante B „Nachtmarkt mit Spaß“ aus drei vom Nutzer benannten Richtungen, vom Nutzer gewählt; seed: none (pinned) – „Nachtmarkt mit Spaß (meine Empfehlung)“ / „B ist insgesamt besser“.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

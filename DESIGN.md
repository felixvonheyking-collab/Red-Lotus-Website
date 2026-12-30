---
name: Red Lotus Asian Food
description: Foodtruck, Catering & Kochkurse aus Biberach – „Nachtmarkt mit Spaß" (Startseite) plus Graphit-Altsystem (noch nicht migrierte Unterseiten)
colors:
  # ── Primärsystem „Nachtmarkt mit Spaß" (index.html, seit 05.12.2026) ──
  night: "#170e0c"
  glut: "#2c1513"
  glut-2: "#3b1a17"
  awning: "#0e0807"
  cream: "#f6ecdc"
  muted: "#cdbfae"
  amber: "#ffc66d"
  amber-hover: "#ffd48e"
  bulb: "#ffe3ad"
  red: "#c84148"
  red-hi: "#a92f37"
  blush: "#f2c4bc"
  wine: "#3b1116"
  wine-red: "#9a232b"
  wine-mute: "#5e2a2e"
  plan-paper: "#fff8f2"
  paper: "#f7f0e3"
  paper-ink: "#1d1512"
  paper-mute: "#5b4d44"
  polaroid: "#fbf6ee"
  chalk-dark: "#0b0908"
  chalk-line: "#141110"
  chalk-frame: "#2e211c"
  line: "rgba(246,236,220,0.12)"
  tape: "rgba(242,196,188,0.75)"
  # ── Altsystem „Graphit & Lotusrot" (Unterseiten, nur bis zur Migration) ──
  legacy-bg: "#141414"
  legacy-bg-2: "#1f1f1f"
  legacy-bg-3: "#272727"
  legacy-red: "#d23a2e"
  legacy-red-bright: "#e5493c"
  legacy-red-text: "#ef6b5f"
  legacy-coral: "#f2a48f"
  legacy-coral-soft: "#d9927f"
  legacy-cream: "#f4f1ee"
  legacy-cream-dim: "#c9c3be"
  legacy-line: "rgba(244,241,238,0.10)"
  legacy-glass: "rgba(244,241,238,0.06)"
  legacy-glass-line: "rgba(244,241,238,0.14)"
typography:
  display:
    fontFamily: "Bricolage, sans-serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "\"opsz\" 96"
  headline:
    fontFamily: "Bricolage, sans-serif"
    fontSize: "clamp(2.2rem, 4.2vw, 3.8rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "\"opsz\" 96"
  title:
    fontFamily: "Bricolage, sans-serif"
    fontSize: "24px–38px"
    fontWeight: 700
    letterSpacing: "-0.03em"
  board:
    fontFamily: "Anton, sans-serif"
    fontSize: "17px–26px"
    fontWeight: 400
    letterSpacing: "0.02em–0.06em"
  numeral:
    fontFamily: "Anton, sans-serif"
    fontSize: "34px–72px"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "12.5px–15px"
    fontWeight: 600
rounded:
  polaroid: "3px"
  focus: "4px"
  review: "6px"
  field: "8px"
  slip-button: "10px"
  board: "12px"
  faq: "14px"
  price-board: "16px"
  format: "18px"
  plan-card: "20px"
  kurs: "22px"
  pill: "999px"
spacing:
  page-pad: "clamp(20px, 5.5vw, 80px)"
  gap-sm: "12px"
  gap-md: "22px"
  gap-lg: "48px"
  gap-xl: "56px"
  section: "112px"
  section-mobile: "80px"
  final: "120px"
components:
  button-red:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "52px"
  button-red-hover:
    backgroundColor: "{colors.red-hi}"
  button-amber:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "52px"
  button-amber-hover:
    backgroundColor: "{colors.amber-hover}"
  button-ghost:
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "52px"
  order-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    padding: "24px 24px 18px"
  slip-field:
    backgroundColor: "#fffaf1"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.field}"
    height: "46px"
  tour-board:
    backgroundColor: "{colors.chalk-dark}"
    textColor: "#f4efe8"
    rounded: "{rounded.board}"
    padding: "18px 22px 16px"
  ticker:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    padding: "14px 0"
  plan-card:
    backgroundColor: "{colors.plan-paper}"
    textColor: "{colors.wine}"
    rounded: "{rounded.plan-card}"
    padding: "22px 24px 18px"
  plan-card-sister:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.cream}"
    rounded: "{rounded.plan-card}"
    padding: "22px 24px 18px"
  format-row:
    backgroundColor: "{colors.glut-2}"
    textColor: "{colors.cream}"
    rounded: "{rounded.format}"
    height: "320px"
  legacy-button-primary:
    backgroundColor: "{colors.legacy-red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  legacy-chip:
    backgroundColor: "{colors.legacy-glass}"
    textColor: "{colors.legacy-coral}"
    rounded: "{rounded.pill}"
---

# Design System: Red Lotus Asian Food

> **Stand 05.12.2026 – zwei Systeme nebeneinander.**
> **Primär (ab jetzt maßgeblich): „Nachtmarkt mit Spaß"** – umgesetzt auf der Startseite `index.html`. Alle neuen Flächen und jede Migration einer Unterseite folgen diesem System.
> **Legacy: „Der private Vorführraum" / Graphit & Lotusrot** – gilt nur noch für Unterseiten, die noch nicht migriert sind (u. a. `catering.html`, `catering-*.html`, `foodtruck.html`, `speisekarte.html`, `catering-preisrechner.html`, `aktuelles.html`, `kochkurse.html`, `ueber-uns.html`, `kontakt.html`, `faq.html`, `galerie.html`, Rechtliches, `404.html`). Dokumentiert im Abschnitt **„Legacy: Graphit-System (Unterseiten)"** am Ende. Nicht für Neues verwenden.
> **Ausnahme unverändert:** Die Druck-Infosheets in `tools/infosheets/` behalten ihr helles Drucklayout mit Cormorant Garamond und Bricolage Grotesque.

## Overview

**Creative North Star: „Nachtmarkt mit Spaß" – die Seitenwand des Trucks am Abend**

Die Seite ist ein Foodtruck nach Einbruch der Dunkelheit, der auch Catering kann. Statt des üblichen Catering-Heros (Buffetfoto, Headline, zwei Buttons) zeigt sie die Dinge, die man an einem echten Nachtmarkt sieht: eine dunkle Markise mit Navigation, eine durchhängende Lichterkette, eine Kreidetafel mit dem Tourplan, ein gekipptes Polaroid mit Klebestreifen und einen perforierten Bestellzettel, der direkt in den Preisrechner führt. Darunter läuft ein rotes Band mit der Wochenkarte.

Der Saal ist ein warmes Fast-Schwarz mit rötlichem Glutton, nicht neutrales Graphit. Bernstein ist das Licht: Glühbirnen, Akzentzeilen, Tafelschrift, Ziffern. Rot ist für Handlungen reserviert (Primär-Button, Laufband). Rosé ist der eine helle Moment der Seite, der Marktblock mit den Speiseplan-Karten. Papierdinge (Bestellzettel, Polaroids, Bewertungszettel) sind leicht gedreht und werfen weiche Schatten; alles Digitale (Buttons, Chips, FAQ) bleibt gerade.

**Key Characteristics:**
- Gegenstände statt Kacheln: Polaroid, Zettel, Tafel, Laufband – jede Komponente hat ein Vorbild am Markt.
- Bernstein-Licht auf Warmschwarz; Rot nur für Aktionen; Rosé genau einmal als heller Block.
- Drei Schriften mit klaren Rollen: Anton = Tafel und Ziffern, Bricolage = Überschriften, Inter Tight = Text und Bedienung.
- Leichte Drehungen (±1–2,4°) nur bei Papierobjekten, nie bei Text auf dem Canvas oder bei Buttons.
- Echte Fotos und echte Daten (Live-Speiseplan, Google-Bewertungen, Preisbeispiele aus dem Preisrechner).

## Colors

Warmes Nacht-Schwarz als Saal, Bernstein als Licht, Rot als Handlung, Rosé als Tageslicht-Moment.

### Primary
- **Marktstand-Rot** (`red`): Primär-Button „Preis berechnen", das Laufband, `accent-color` und Caret im Bestellzettel. Hover dunkelt zu **Tiefes Markisenrot** (`red-hi`). Weißer Text auf Rot liegt bei 4,88:1, auf Hover-Rot bei 6,67:1.

### Secondary
- **Glühbirnen-Bernstein** (`amber`): das Licht der Welt – zweite Headline-Zeile bzw. `<em>`-Akzent in h2, Tafelschrift, Schritt- und Zeitachsen-Ziffern, Bewertungszahl, Nav-Key, Footer-Spaltentitel, Fokusring, Textauswahl, Punkt-Trenner im Laufband. Als Fläche nur im Bernstein-Button (Hover `amber-hover`), im „heute"-Etikett der Tafel und dem Heute-Tag der Schwesterkarte. Auf `night` 12,27:1.
- **Glühfaden** (`bulb`): nur die Birnen der Lichterkette (mit SVG-Glow-Filter).

### Tertiary
- **Rosé-Marktlicht** (`blush`): Hintergrund des Marktblocks „Diese Woche am Markt" und Farbe des Klebestreifens (`tape`, 75 % Deckkraft). Auf Rosé schreibt **Weinrot** (`wine`) die Headlines und Kartenränder, **Kirschrot** (`wine-red`) den `<em>`-Akzent und Links, **Weinrot gedämpft** (`wine-mute`) Fließtext (7,26:1).

### Neutral
- **Nachtmarkt** (`night`): Canvas und Basis aller Verläufe.
- **Glut** (`glut`): Sektionsfläche `.sec--glut` im Wechsel mit `night`.
- **Glut hell** (`glut-2`): Formatzeilen, Kochkurs-Block, Final-Verlauf.
- **Markise** (`awning`): Navigation, Mobilmenü, Footer – die dunkelste Stufe.
- **Creme** (`cream`): Headlines und starker Text. **Creme gedämpft** (`muted`): Fließtext, Nav-Links (10,56:1 auf `night`).
- **Bestellpapier** (`paper`) mit **Tinte** (`paper-ink`) und **Bleistift** (`paper-mute`, 7,15:1): Bestellzettel und Bewertungszettel. **Fotopapier** (`polaroid`): Polaroid-Rahmen. **Kartenpapier** (`plan-paper`): Speiseplan-Karten.
- **Kreide** (`chalk-dark` / `chalk-line` / `chalk-frame`): Streifen und Holzrahmen von Tourplan- und Preistafel.
- **Haarlinie** (`line`, Creme 12 %): Trennlinien, FAQ-Rahmen, Chips.

### Named Rules
**The Lamp Rule.** Bernstein ist Licht, nicht Farbe: Es markiert, was leuchten soll (Akzentzeile, Ziffern, Tafel, Fokus) und füllt höchstens Buttons und kleine Etiketten – nie eine Sektion.

**The Action Red Rule.** Rot heißt „hier passiert etwas": Primär-Button und Laufband. Keine roten Headlines, keine roten Sektionsflächen außer dem Laufband.

**The One Daylight Rule.** Rosé erscheint pro Seite genau einmal als Fläche – der Marktblock. Alles andere bleibt in der Nacht.

## Typography

**Display Font:** Bricolage Grotesque (variabel 400–700, `opsz` 96), Familienname im CSS „Bricolage"
**Tafel-/Ziffern-Font:** Anton (400)
**Body Font:** Inter Tight (variabel), Fallback `system-ui, sans-serif`

Alle drei selbst gehostet in `fonts/` (Latein-Subset, `font-display: swap`).

**Character:** Anton ist die Steckbuchstaben- und Kreidetafel-Stimme: schmal, laut, immer Versalien. Bricolage trägt die Überschriften fett und eng, mit leichtem Eigensinn. Inter Tight hält Text und Formulare ruhig und lesbar.

### Hierarchy
- **Display** (Bricolage 700, clamp(2.6rem, 4.6vw, 4.4rem), lh 0.98, −0.03em): nur h1 im Hero; zweite Zeile als `<span>` in Bernstein.
- **Headline** (Bricolage 700, clamp(2.2rem, 4.2vw, 3.8rem), lh 1): Sektions-h2 (`.big`); ein `<em>`-Teil gerade (nicht kursiv) in Bernstein, auf Rosé in Kirschrot. Final-h2 bis clamp(2.4rem, 5vw, 4.6rem).
- **Title** (Bricolage 700, 24–38px): Truck-Namen, Formattitel (34px), Schritte (24px), Zettel-Titel (23px), Gerichte (19px).
- **Tafel** (Anton 400, Versalien, 0.02–0.06em): Tafel- und Preistafel-Titel (17–24px), Preistafel-Zeilenköpfe (20px), Laufband (26px, mobil 20px), Polaroid-Beschriftung (14px), Wochentag der Speiseplan-Karte (30px).
- **Ziffer** (Anton 400, lh 1): Schrittnummern 64px, Jahreszahlen 34px, Bewertungszahl 72px – alle Bernstein.
- **Body** (Inter Tight 400, 17px / 16px mobil, lh 1.55): Lead 1.05–1.2rem bis 52ch, Fließtext bis 56ch.
- **Label** (Inter Tight 600, 12.5–15px): Formular-Labels, Tafelzeilen (Versalien, 0.06em, tabellarische Ziffern), Footer-Spaltentitel (13px, Versalien, 0.08em, Bernstein).

### Named Rules
**The Chalkboard Voice Rule.** Anton nur dort, wo am echten Markt gemalt oder gesteckt würde: Tafeln, Laufband, Zettel-Beschriftungen, große Ziffern. Nie für Fließtext, nie für h1/h2.

**The Straight Accent Rule.** Der Akzentteil einer Headline ist gerade gesetzt und farbig (Bernstein), nie kursiv.

## Layout

Inhaltsbreite 1280px (`.wrap`), Hero bis 1440px. Seitenrand `page-pad` fließend von 20 bis 80px. Sektionen 112px vertikal (mobil 80px), Final-Block 120px. Hero-Grid 1.05fr / 0.95fr mit 56px Lücke und 120px Oberkante (Platz für die Lichterkette). Sektionseinstiege sind zweispaltig (`.intro`: Headline links, Text rechts, unten bündig, 56px Abstand nach unten).

Rhythmus kommt aus Versatz statt Raster: Der zweite Truck sitzt 140px tiefer, Formatzeilen wechseln Bild links/rechts, Galerie-Polaroids springen abwechselnd 18px. Sektionen wechseln zwischen `night`, `glut` und dem einen Rosé-Block.

Breakpoints: **1100px** (Navigation wird Menü-Button, alle Grids einspaltig, Hero-Foto und Zettel stapeln, Preistafel als zweispaltige Zeilen) und **560px** (kleinere Schrift, engere Ränder, Laufband 20px, Zettel nur −1,2° gedreht). Die Galerie scrollt horizontal mit Scroll-Snap.

## Elevation & Depth

Tiefe entsteht aus zwei Quellen: tonale Stufen der Nacht (`awning` → `night` → `glut` → `glut-2`) und radiale Glut-Verläufe hinter Hero und Final. Schatten tragen nur **Papierobjekte**, die auf dem Tisch liegen – weich, nach unten versetzt, mit negativer Streuung.

### Shadow Vocabulary
- **Polaroid** (`0 30px 50px -24px rgba(0,0,0,.85)`): Polaroids im Hero, bei den Trucks, in der Story und Galerie.
- **Zettel** (`0 24px 40px -18px rgba(0,0,0,.8)`): Bestellzettel.
- **Tafel** (`0 18px 40px -18px rgba(0,0,0,.8)`): Tourplan-Tafel.
- **Bewertungszettel** (`0 20px 36px -22px rgba(0,0,0,.8)`).
- **Heute-Karte** (`0 18px 30px -18px rgba(59,17,22,.55)`): hebt die Speiseplan-Karte des aktuellen Tages auf Rosé.
- **Glühen** (SVG `feGaussianBlur` 7): nur Lichterkette.

### Named Rules
**The Paper-Only Shadow Rule.** Nur was aus Papier oder Holz ist, wirft Schatten. Buttons, Chips, Formatzeilen, FAQ und Karten auf dem Canvas bleiben flach.

## Shapes

Zwei Formfamilien. **Digital** = Pillen (999px) für alle Buttons, Chips und Etiketten. **Gegenstände** = je nach Material: Polaroid fast eckig (3px), Bewertungszettel 6px, Bestellzettel 4px oben / 10px unten mit Perforation, Tafeln 12–16px mit 6px Holzrahmen, Speiseplan-Karten 20px mit 2,5px Weinrand, Formatzeilen 18px, Kochkurs-Block 22px, FAQ 14px. Felder im Zettel 8px, Zettel-Button 10px.

Drehungen gehören zur Form: Hero-Polaroid +2,2°, Bestellzettel −2,4° (mobil −1,2°), Truck-Polaroids −1,6° / +1,8°, Story −2°, Galerie ±2°, Bewertungszettel −1,2° / +1°. Die Mitte jeder Gruppe bleibt gerade.

**The Torn Edge Rule.** Die Perforation (Maske aus 6px-Kreisen, 18px Raster) markiert ausschließlich den Bestellzettel – das Objekt, das man ausfüllt.

## Components

### Buttons
Handfest und rund – Marktbuden-Schilder, keine App-Chips.
- **Shape:** Pille (999px), Mindesthöhe 52px (Markise 46px), Inter Tight 700, 16px.
- **Rot (Primär):** `button-red`, Hover `red-hi`. Eine Primäraktion pro Ansicht: „Preis berechnen".
- **Bernstein:** `button-amber` – „Anfragen" in der Markise und Sekundär-CTAs. Hover `amber-hover`.
- **Ghost:** 1,5px Creme-35%-Rand, Creme-Text; Hover färbt Rand und Text Bernstein.
- **Fokus:** 2px Bernstein-Outline, 3px Abstand, 4px Radius – global.
- **Übergang:** Hintergrund/Farbe 0,2s.

### Markise (Navigation)
- Volle Breite, `awning`-Fläche, 1px Haarlinie unten, Logo 52px (mobil 42px).
- Links Inter Tight 500, 15px, `muted`; Hover `cream`. **Nav-Key:** „Foodtruck mieten" steht als erster Link in Bernstein (Hover Creme) – die Hauptleistung leuchtet, ohne Button zu sein. `aria-current` nutzt dieselbe Bernstein-Farbe.
- Unter 1100px: runder 48px-Menü-Button mit Stroke-SVG; Mobilmenü als `awning`-Liste mit Haarlinien, Nav-Key dort Bernstein und 700.

### Lichterkette
Volle Breite direkt unter der Markise, `aria-hidden`, ohne Pointer-Events. SVG-Bogen (Kabel `#5a4a3e`, 2px) mit 20 Birnen (r 7) in `bulb`, Glow-Filter. Birnen schalten beim Laden nacheinander ein (siehe Motion). Rein dekorativ, trägt keine Information.

### Tourplan-Tafel
Kreidetafel mit 6px `chalk-frame`-Rahmen, 12px Radius, Streifen aus `repeating-linear-gradient` (13px `chalk-dark`, 1px `chalk-line`). Titel Anton in Bernstein, Zeilen in Versalien mit tabellarischen Ziffern, Wochentag Bernstein. Der heutige Markttag wird per JS Bernstein und bekommt ein „heute"-Pillenetikett. Gleicher Aufbau als **Preistafel** (16px Radius, gestrichelte Zeilen, Preis pro Person in Bricolage 700 24px Bernstein, direkt darunter der Gesamtpreis in Inter Tight 600 16px Creme, rechtsbündig, bis 560px linksbündig unter der Beschreibung; beide Preise immer zusammen mit Gästezahl und Bedingungen).

### Polaroid mit Klebestreifen
`polaroid`-Papier, 12px Rand, 44px unten für die Anton-Beschriftung in Weinrot; 3px Radius; Klebestreifen als `::before` (92×26px, `tape`, −3°) oben mittig. Bild füllt den Rahmen (`object-fit: cover`). Verwendet im Hero, bei den Trucks (4:3), Story (4:5) und Galerie (1:1).

### Bestellzettel
Das Primärformular. `order-slip`: Papier, Tinte, perforierte Oberkante, −2,4° gedreht, überlappt das Hero-Polaroid. Titel Bricolage 700 23px, Labels 12,5px 600 `paper-mute`. Felder 46px, 1,5px Rand `#d8ccba` mit dunklerer Unterkante `#b9a88f` (Formular-Linie), Hintergrund `#fffaf1`, 16px Schrift. Voll breiter roter Button mit 10px Radius. Fußzeile mit 1,5px gestrichelter Trennlinie. Schickt Anlass/Gäste/Datum per GET an den Preisrechner.

### Laufband
Rotes Band (`ticker`) unter dem Hero mit 1px `#e36b70`-Kante oben/unten. Anton-Versalien 26px in Weiß, Einträge getrennt durch 10px-Bernsteinpunkte. Inhalt aus dem Live-Speiseplan plus Markttage. Läuft 38s linear endlos, pausiert bei Hover, steht bei reduced-motion.

### Marktblock (Rosé) mit Speiseplan-Karten
Die eine helle Sektion: `blush`-Fläche, Headline in `wine`, Akzent `wine-red`. Drei **Plan-Karten** (`plan-card`): Kartenpapier, 2,5px Weinrand, 20px Radius. Kopf mit Anton-Wochentag 30px in `red-hi`, Ort fett, Zeit tabellarisch, 2,5px Trennlinie. Gerichte in Bricolage 700 19px, getrennt durch 2px gepunktete Linien; Fußzeile gestrichelt. **Heute-Tag** als Wein-Pille mit Rosé-Text; die Karte des Tages bekommt den Heute-Schatten.
- **Schwesterkarte** (`plan-card-sister`): Samstag „Red Lotus Streetfood" invertiert – Weinfläche, Creme-Text, Wochentag und Links in Rosé, Linien Creme 25 %, Heute-Tag in Bernstein. Markiert die Schwestermarke innerhalb derselben Reihe.

### Formatzeilen
Bild-Text-Zeilen auf `glut-2`, 18px Radius, 320px hoch, Spalten 0.9/1.1 im Wechsel gespiegelt. Ganze Zeile ist der Link; Hover färbt den Titel Bernstein, „→ weiter"-Text Bernstein 700. Darunter **Chips**: Pillen mit `line`-Rand, 14,5px, `muted` – reine Etiketten, nicht klickbar.

### Galerie-Streifen
Horizontaler Scroll-Streifen mit Scroll-Snap, Polaroids 280px breit, quadratisch, abwechselnd −2° und +1,8° mit 18px Versatz.

### Bewertungen
Drei Bewertungszettel auf `paper` (6px, Zettel-Schatten, äußere leicht gedreht), dazu die Bewertungszahl in Anton 72px Bernstein.

### FAQ
`<details>`-Liste, max. 760px, 14px Radius, `line`-Rahmen, Fläche Schwarz 18 %. Frage Inter Tight 600 17px, Auf/Zu-Zeichen „+"/„–" in Bernstein rechts, Antworten `muted`.

### Signature: Schritte & Zeitachse
Nummerierte Schritte mit 2px Bernstein-Oberlinie und Anton-Ziffer 64px; Story-Zeitachse mit Anton-Jahreszahlen 34px in einer 92px-Spalte.

## Do's and Don'ts

### Do:
- **Do** jede neue Komponente von einem Gegenstand am Nachtmarkt ableiten (Tafel, Zettel, Polaroid, Schild, Band) und Papierobjekte leicht drehen (±1–2,4°).
- **Do** Bernstein als Licht einsetzen: Akzentzeile, Ziffern, Tafelschrift, Fokus; Rot nur für Aktionen.
- **Do** Anton nur für Tafeln, Laufband, Beschriftungen und große Ziffern; Bricolage 700 für Überschriften; Inter Tight für alles Lesbare.
- **Do** alle Bewegung über `prefers-reduced-motion: reduce` abschalten (globale Regel: `animation: none; transition: none`) – Inhalte müssen statisch vollständig sein.
- **Do** Marker-Kommentare (`<!--speiseplan:…-->`, `<!--stand:…-->`), die Wochenkarten-Klassen und den Firestore-`apiKey` unverändert lassen (`tools/speiseplan-statisch.py` liest sie).
- **Do** Icons als Stroke-SVGs zeichnen (Menü, Sterne, Social).
- **Do** Kontrast für Fließtext ≥ 4,5:1 halten – geprüft: `muted` auf allen Nachtstufen ≥ 8,6:1, `wine-mute` auf Rosé 7,26:1, Weiß auf Rot 4,88:1.

### Don't:
- **Don't** Rosé als zweite Sektionsfläche wiederholen oder Rot als Sektionsfläche jenseits des Laufbands einsetzen.
- **Don't** Schatten an Buttons, Chips, Formatzeilen oder FAQ; Schatten gehören Papier und Holz.
- **Don't** Akzentwörter kursiv setzen; der Akzent ist gerade und farbig.
- **Don't** die Perforation, das Klebeband oder die Kreidestreifen auf beliebige Container übertragen – jedes Material behält seine Rolle.
- **Don't** Graphit-Werte (`legacy-*`), Glas-Chips oder Lotus-Koralle in Flächen dieses Systems mischen.
- **Don't** Stock- oder KI-Bilder für Menschen, Trucks oder Events (unverändert aus dem Altsystem).

### Bewusste Detektor-Ausnahmen (index.html)
- **Laufband (`marquee`)**: in `.impeccable/config.json` freigegeben. Greift das Band von Red Lotus Streetfood auf, trägt echte Information (Wochenkarte), pausiert bei Hover, steht bei reduced-motion. Ausnahme gilt nur für dieses eine Band.
- **Randloses Laufband / FAQ-Innenabstand (`cramped-padding`)**: in `config.json` freigegeben; Band ist bewusst randlos, FAQ-Abstand liegt in `summary`/`p`.
- **Kreidestreifen**: `repeating-linear-gradient` auf Tourplan- und Preistafel ist bewusst die Tafeloberfläche, kein Dekorstreifen. Noch **kein** Eintrag in `config.json` – falls der Detektor anschlägt, dort mit dieser Begründung ergänzen.

### Motion
- **Lichterkette:** Birnen glimmen nacheinander auf (`on`, 0,9s, `cubic-bezier(.16,1,.3,1)`, Start 250ms, +70ms pro Birne, von `#4a3a2c` zu `bulb`). Einmalig.
- **Laufband:** `roll`, 38s linear, endlos, Pause bei Hover. Einzige Endlos-Animation.
- **Zustände:** Buttons 0,2s Hintergrund/Farbe; Formatzeilen färben nur den Titel.
- **Reduced motion:** alle Animationen und Übergänge aus; Birnen stehen sofort hell, Laufband steht.

---

## Legacy: Graphit-System (Unterseiten)

> Stand 06.12.2026: Alle Seiten sind auf das Nachtmarkt-System umgestellt (css/nachtmarkt.css, css/unterseiten.css, css/unterseiten-alt.css, css/preisrechner.css). Dieser Abschnitt ist nur noch Referenz; neue Arbeit folgt ausschließlich dem Nachtmarkt-System. Weitere Seiten mit tools/nachtmarkt-umbau.py umstellen.

> **Status: Legacy.** Gilt ausschließlich für Unterseiten, die noch nicht auf „Nachtmarkt mit Spaß" migriert sind (siehe Hinweis oben). Nicht für neue Flächen verwenden; bei einer Migration wird die Seite vollständig auf das Primärsystem umgestellt, nicht gemischt. Die normativen Farbwerte stehen im Frontmatter unter `legacy-*`. Wo der Text unten ältere Werte nennt (Cormorant, Champagner-Gold, Warmschwarz `#0f0e0d`, Lotus Red `#d4392c`), sind das Stände vor dem 29.11.2026 und gelten nur noch sinngemäß – maßgeblich sind die `legacy-*`-Tokens.

### Stand 29.11.2026 (Abend): „Graphit & Lotusrot"
Neutrales Graphit (`legacy-bg` / `legacy-bg-2` / `legacy-bg-3`) statt Warmschwarz, Lotus-Koralle (`legacy-coral`, im CSS historisch `--gold`) statt Champagner-Gold, fette Grotesk („RL Display" = Bricolage Grotesque 700, size-adjust 84 %) statt Cormorant-Serif, Inter Tight für Text, 18px-Karten. Das Akzentwort in Headlines ist **gerade** und rot (`legacy-red-bright`). Durchgehend dunkel; `class="light"` ist nur eine hellere Graphitstufe (bg `#1b1b1b`, bg-2 `#252525`, bg-3 `#2c2c2c`). Pro Seite höchstens **ein** rotes Band. Scrims über Fotos: `rgba(20,20,20,ALPHA)`.

Typografie Legacy: Display RL Display 700, clamp(2.9rem, 6.4vw, 5.6rem), lh 1.0, −0.035em; Headline clamp(2.1rem, 3.9vw, 3rem), −0.03em; Labels 0.6–0.78rem, 600, 0.16em; Body Inter Tight 0.88–1.08rem, lh 1.6. Radien: Fokus 4px, Karte 18px, Bild 14px, Menü 14px, Pille 999px. Abstände 18 / 32 / 64 / 120px.

### Creative North Star (Legacy): „Der private Vorführraum" (The Private Screening)

Redesign vom 22.08.2026 (Referenz: Sequel „Private screening after dark", styles.refero.design; von Felix gewählt). Die Seite liest sich wie ein privater Vorführraum nach Einbruch der Dunkelheit: Das Foto ist die Bühne — der Hero füllt den kompletten ersten Bildschirm und wird nur so weit abgedunkelt, wie der Text es braucht. Eine einzige ruhige Flächen-Stufe darüber trägt Karten und Panels. Lotus-Rot bleibt der einzige gefüllte Akzent (CTA-Pille, Akzentwort, Heute-Markierung), die Akzentfarbe ist die Meta-Ebene (Chips, Labels, Hairlines, Icons).

**Key Characteristics (Legacy):**
- Fotografie zuerst: Vollbild-Hero und Vollbild-Referenzband („Kinoband") mit Text **im** Bild, unten links, über einem Verlaufs-Scrim.
- Ein rotes Akzentwort pro wichtiger Headline (`<em>` in h1/h2).
- Frosted-Glass-Chips (Pille, Blur, Akzent-Text) für alle kleinen Info-Etiketten.
- Karten sind stille Flächen: bg-2 auf bg, kein Rand, kein Schatten; Hover hebt minimal (translateY −3/−4px) und hellt zur bg-3 auf.
- Orchestrierte, abschaltbare Bewegung: Hero-Auftritt, Ken-Burns-Zoom, Scroll-Reveal gestaffelt, Parallax-Drift, Zähl-Chip und Sternen-Sweep.

**Farbregeln (Legacy):** The One Accent Rule – Rot nie als Fläche jenseits von Buttons, kleinen Marken und dem einen roten Band. The Photo Rule – Scrims nur so stark, wie Lesbarkeit es verlangt (4,5:1).

**Layout & Tiefe (Legacy):** Container 1180px (`.wrap`) / 1440px (`.wrap-wide`), Sektionen 120px (Desktop) / 80px (Mobil, Breakpoint 960px). Karten-Grids mit 18px-Lücken, kein 1px-Hairline-Grid. Tiefe durch Flächen-Stufen und Glas (backdrop-blur), nicht durch Schatten; Ausnahmen: CTA-Pille (0 4px 20px), Dropdown/Mobile-Nav, Chip-Innenkante (inset 1px Highlight).

**Komponenten (Legacy):**
- **Buttons:** Pillen (999px). Primär rot gefüllt, Outline mit Cream-35%-Rand (Hover: Akzent), Ghost = Akzent-Text mit wanderndem Pfeil (`.arr`).
- **Chips:** Glas-Pille mit Akzent-Text.
- **Header:** fixiert, transparent über dem Hero, ab 40px Scroll Milchglas (blur 18px) mit Hairline; mobil immer Milchglas. Dropdowns als Glas-Panels (14px Radius).
- **Icon-Buttons:** Kreise mit Glas-Füllung; Icons sind Stroke-SVGs – nie Unicode-Glyphen.
- **Karten:** bg-2, randlos; Bewertungs-Grid mit versetzter Mittelkarte (Desktop +48px).
- **Bilder:** Radius in Grids/Splits, Vollbild (0px) für Hero und Kinoband; innen 1px Cream-8%-Ring via `::after`.
- **Rotes Band:** `legacy-red`-Fläche, weißer Text, Button als `legacy-bg`-Pille mit `legacy-cream`-Text.

**Motion (Legacy):** Gated über `html.js` und `prefers-reduced-motion`. Hero-Rise (0,9s, gestaffelt), Ken-Burns (12s, einmalig), Scroll-Reveal (translateY 26px, Stagger via `--d`), Parallax-Drift (nur transform, Faktor 0,05/0,07, Basis-Scale 1,12–1,14), Count-up (1,2s), Sternen-Sweep (clip-path). Kurve `cubic-bezier(.16,.84,.28,1)`. Endlos-Animation nur für die Hero-Diashow (Crossfade, 30s, bei reduced-motion aus).

**Do / Don't (Legacy):**
- Fotos die Bühne geben; jedes kleine Etikett als Glas-Chip; Karten flach auf bg-2; Bewegung hinter `.js` + reduced-motion; Inhalte ohne JavaScript vollständig sichtbar.
- Keine 2px-Kanten-Buttons, kein 1px-Hairline-Grid, keine nackten Eyebrow-Zeilen; keine Unicode-Icons; Akzent-Koralle nicht als Fließtextfarbe; keine Schatten als Karten-Schmuck; kein Parallax auf Text.

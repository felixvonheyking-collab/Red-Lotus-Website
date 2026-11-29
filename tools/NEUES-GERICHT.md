# Neues Gericht hinzufügen

Die Speisekarte (`speisekarte.html`) ist die einzige Quelle. Preisrechner und
Speisekatalog-PDF werden daraus erzeugt.

1. Foto als quadratisches WebP (700 × 700 px) nach `img/gerichte/` legen.
2. In `speisekarte.html` im passenden Abschnitt (Currys, Nudelgerichte, Aus dem Wok,
   Reisgerichte, Salate, Suppe, Dessert) einen `<article class="dish">`-Block nach dem
   Muster der anderen anlegen: Name, Beschreibung, Tags.
   Varianten als Attribut: `data-varianten="Hähnchen;Crispy Tofu=vegetarisch"`
   (Name, optional `=vegan` oder `=vegetarisch`).
3. Gilt Veggie/Fleisch nur als Topping im selben Topf (wie Java Curry), den Namen in
   `VEGGIE_IM_TOPF` in `tools/gerichte-export.py` ergänzen. Schöpf- oder gebratenes
   Gericht ergibt sich aus dem Abschnitt.
4. Ausführen:
   `python3 tools/gerichte-export.py` (Preisrechner)
   `python3 tools/infosheets/build.py` (PDFs inkl. Speisekatalog)
5. Strukturierte Daten (JSON-LD oben in `speisekarte.html`) und `llms.txt` mit ergänzen.

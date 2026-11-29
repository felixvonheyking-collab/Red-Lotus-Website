/* =====================================================================
   Red Lotus Asian Food – Catering-Preise
   EINZIGE Stelle für alle Preise des Catering-Preisrechners
   (catering-preisrechner.html). Preise in Euro, inklusive MwSt.

   ⚠ ENTWURF (29.11.2026): Felix hat die bisherige Staffel 20/19/18 € als
   zu niedrig bezeichnet, neue Werte und die Pauschale fehlen noch.
   Alle mit "PLATZHALTER" markierten Werte sind NICHT freigegeben.
   Solange entwurf: true gesetzt ist, zeigt die Seite einen Hinweis.
   Nach Freigabe: Werte eintragen, entwurf auf false setzen.
   ===================================================================== */
window.RL_PREISE = {
  entwurf: true,
  stand: "November 2026",

  mindestGaeste: 30,          // Felix, 29.11.2026
  maxGaeste: 300,             // darüber: individuelle Anfrage
  mindestumsatzSpeisen: 1500, // Felix, 08.11.2026
  anzahlungProzent: 25,       // Felix, 08.11.2026

  // Pauschale pro Event (Aufbau, Abbau, Personal, Nebenkosten).
  pauschale: 750,             // PLATZHALTER – Wiki-Notiz Juni 2026 "Nebenkostenpauschale 750 €", aktuell unbestätigt

  anfahrt: {
    inklusiveKm: 50,          // Felix, 08.11.2026: Anfahrt ab 50 km
    euroProKm: 1.5,           // Felix, 08.11.2026: 1,50 €/km einfache Strecke
    // "alle": ab 51 km wird jeder Kilometer berechnet; "ueber": nur die Kilometer über 50
    modus: "alle"             // PLATZHALTER – noch zu klären
  },

  hauptsaison: {
    monate: [5, 6, 7, 8, 9],  // Felix, 08.11.2026: Mai–September
    zuschlagProzent: 0        // PLATZHALTER – Felix will höhere Preise in der Hauptsaison, Höhe offen
  },

  // Preis pro Person nach Gästezahl: [ab Gäste, Euro pro Person]
  formate: {
    anhaenger: {
      name: "Foodtruck-Catering",
      kurz: "Mit unserer Knutschkugel oder dem großen Truck vor Ort, 3 Stunden Ausgabe – eure Gäste essen, so viel sie möchten.",
      hauptgerichte: true,
      staffel: [[30, 20], [150, 19], [250, 18]]   // PLATZHALTER – alte Staffel, laut Felix zu niedrig
    },
    livecooking: {
      name: "Live-Cooking-Station",
      kurz: "Wir kochen vor den Augen eurer Gäste an einer Wok-Station in eurer Location.",
      hauptgerichte: true,
      staffel: [[30, 20], [150, 19], [250, 18]]   // PLATZHALTER
    },
    buffet: {
      name: "Buffet",
      kurz: "Warmes Buffet, von uns aufgebaut, betreut und am Ende wieder abgeräumt.",
      hauptgerichte: true,
      staffel: [[30, 20], [150, 19], [250, 18]]   // PLATZHALTER
    },
    fingerfood: {
      name: "Fingerfood",
      kurz: "Fein angerichtete Häppchen für Empfang, Meeting oder als Ergänzung.",
      hauptgerichte: false,
      stueckOptionen: [6, 8, 10],                 // Stück pro Gast zur Auswahl – PLATZHALTER
      preisProStueck: 2.5                         // PLATZHALTER
    }
  },

  extras: {
    inklusiveHauptgerichte: 2,   // Felix, 08.11.2026: 2 Hauptgerichte inklusive (mit Jasminreis)
    maxHauptgerichte: 4,
    zusatzGerichtProPerson: 4,   // PLATZHALTER – "weitere gegen Aufpreis", Höhe offen
    rindSeafoodProPerson: 3,     // Felix, 08.11.2026: +3 € pro Person je Gericht
    vorspeiseProPerson: 4,       // PLATZHALTER – "pro Stück nach Karte"
    dessertProPerson: 4,         // PLATZHALTER – "pro Stück nach Karte"
    porzellanProPerson: 3        // PLATZHALTER – "Porzellan gegen Aufpreis", Höhe offen
  }
};

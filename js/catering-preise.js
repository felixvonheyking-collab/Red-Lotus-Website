/* =====================================================================
   Red Lotus Asian Food – Catering-Preise
   EINZIGE Stelle für alle Preise des Catering-Preisrechners
   (catering-preisrechner.html) und des Catering-Infosheets
   (tools/infosheets/catering.html). Preise in Euro, inklusive MwSt.

   Preismodell (Felix, 29.11.2026):
   - Service-Formate (Anhänger, Live-Cooking, Buffet, Fingerfood):
     Preis pro Kopf + Pauschale. Die Pauschale hängt von Format und
     Gästezahl ab (kleiner Anhänger / wenige Gäste = weniger Aufwand
     und Personal = niedrigere Pauschale) und enthält Geschirr & Besteck.
     Im Ergebnis wird die Pauschale auf die Gäste umgelegt.
   - Unterhalb von "schwelleService" Gästen nur Abholung & Rückgabe
     (Essen und Equipment), dafür ohne Pauschale.
   - Mittagstisch nach Absprache (kein Preis im Rechner).

   ⚠ ENTWURF: Alle mit "PLATZHALTER" markierten Zahlen sind NICHT
   freigegeben. Solange entwurf: true gesetzt ist, zeigen Rechner und
   Infosheet einen Hinweis. Nach Freigabe: Werte eintragen, entwurf: false.
   ===================================================================== */
window.RL_PREISE = {
  entwurf: true,
  stand: "November 2026",

  mindestGaeste: 30,            // Felix, 29.11.2026
  schwelleService: 50,          // PLATZHALTER – darunter nur Abholung (Felix: "bei weniger Gästen")
  maxGaeste: 300,               // darüber: individuelle Anfrage
  mindestumsatzSpeisen: 1500,   // Felix, 08.11.2026 – gilt für Service-Formate
  // Höherer Mindestumsatz an bestimmten Tagen. Gilt der höchste passende Wert.
  // wochentage: 0 = Sonntag … 3 = Mittwoch, 4 = Donnerstag, 5 = Freitag, 6 = Samstag
  mindestumsatzTage: [
    {
      // Felix, 29.11.2026: Mi/Do stehen wir auf den Wochenmärkten Biberach und Laupheim –
      // dort fast gleicher Umsatz, Stammkunden nicht im Stich lassen. Nur Großveranstaltungen,
      // unter 2.000 € keine Annahme.
      name: "Markttag",
      wochentage: [3, 4], monate: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      betrag: 2000,
      abholung: true,           // Felix, 29.11.2026: Abholung am Markt oder nachmittags/abends möglich
      abholText: "Am Markttag könnt ihr direkt am Truck abholen (Mittwoch Biberach, Donnerstag Laupheim) oder nachmittags/abends bei uns in Warthausen. Sagt uns bitte rechtzeitig Bescheid, damit wir mehr vorkochen können.",
      text: "Mittwochs und donnerstags stehen wir auf den Wochenmärkten in Biberach und Laupheim. An diesen Tagen übernehmen wir nur Großveranstaltungen ab {betrag} Speisenumsatz."
    },
    {
      // Felix, 29.11.2026: Sommer-Wochenenden sind begrenzt – ein kleines Event blockiert den
      // Tag für ein großes; Arbeitszeit, Logistik und Nebenkosten bei 50 etwa wie bei 100 Gästen.
      name: "Sommer-Wochenende",
      wochentage: [5, 6], monate: [5, 6, 7, 8, 9],
      betrag: 2000,             // Felix, 29.11.2026
      abholung: true,
      text: "Freitags und samstags von Mai bis September gilt ein Mindestumsatz von {betrag} für Speisen."
    }
  ],
  anzahlungProzent: 25,         // Felix, 08.11.2026

  anfahrt: {
    inklusiveKm: 50,            // Felix, 08.11.2026: Anfahrt ab 50 km
    euroProKm: 1.5,             // Felix, 08.11.2026: 1,50 €/km einfache Strecke
    modus: "alle"               // PLATZHALTER – "alle": ab 51 km jeder km; "ueber": nur km über 50
  },

  hauptsaison: {
    monate: [5, 6, 7, 8, 9],    // Felix, 08.11.2026: Mai–September
    zuschlagProzent: 0          // PLATZHALTER – Höhe offen
  },

  // staffel:    [ab Gäste, Euro pro Person für die Speisen]
  // pauschale:  [ab Gäste, Euro pro Event] – enthält Auf-/Abbau, Personal, Geschirr & Besteck
  formate: {
    anhaenger: {
      name: "Foodtruck-Catering",
      kurz: "Mit unserer Knutschkugel oder dem großen Truck vor Ort, 3 Stunden Ausgabe – eure Gäste essen, so viel sie möchten.",
      service: true, hauptgerichte: true,
      staffel:   [[50, 24], [150, 23], [250, 22]],           // PLATZHALTER – "Preis pro Kopf höher"
      pauschale: [[50, 350], [100, 550], [150, 750]],         // PLATZHALTER – bis 99 Gäste Knutschkugel, darüber großer Truck?
      pauschaleHinweis: "bis 99 Gäste mit der Knutschkugel, darüber mit dem großen Truck" // PLATZHALTER
    },
    livecooking: {
      name: "Live-Cooking-Station",
      kurz: "Wir kochen vor den Augen eurer Gäste an einer Wok-Station in eurer Location.",
      service: true, hauptgerichte: true,
      staffel:   [[50, 26], [150, 25], [250, 24]],           // PLATZHALTER
      pauschale: [[50, 450], [100, 650], [150, 850]]          // PLATZHALTER
    },
    buffet: {
      name: "Buffet",
      kurz: "Warmes Buffet, von uns aufgebaut, betreut und am Ende wieder abgeräumt.",
      service: true, hauptgerichte: true,
      staffel:   [[50, 24], [150, 23], [250, 22]],           // PLATZHALTER
      pauschale: [[50, 350], [100, 550], [150, 750]]          // PLATZHALTER
    },
    fingerfood: {
      name: "Fingerfood",
      kurz: "Fein angerichtete Häppchen für Empfang, Meeting oder als Ergänzung.",
      service: true, hauptgerichte: false,
      stueckOptionen: [6, 8, 10],                             // PLATZHALTER
      preisProStueck: 2.8,                                    // PLATZHALTER
      pauschale: [[50, 250], [100, 400], [150, 550]]          // PLATZHALTER
    },
    abholung: {
      name: "Abholung & Rückgabe",
      kurz: "Ihr holt Essen und Warmhalte-Equipment in Warthausen ab – an Markttagen auch direkt am Markt – und bringt das Equipment zurück. Ohne Pauschale.",
      service: false, hauptgerichte: true,
      staffel:   [[30, 18], [80, 17], [150, 16]],            // PLATZHALTER
      einwegProPerson: 1.5                                    // PLATZHALTER – Einweggeschirr & Besteck optional
    }
  },

  mittagstisch: {
    name: "Mittagstisch",
    kurz: "Regelmäßiger Mittagstisch für euer Team – Umfang, Lieferung und Preis nach Absprache."
  },

  extras: {
    inklusiveHauptgerichte: 2,   // Felix, 08.11.2026: 2 Hauptgerichte inklusive (mit Jasminreis)
    maxHauptgerichte: 4,
    zusatzGerichtProPerson: 4,   // PLATZHALTER
    rindSeafoodProPerson: 3,     // Felix, 08.11.2026: +3 € pro Person je Gericht
    vorspeiseProPerson: 4,       // PLATZHALTER
    dessertProPerson: 4          // PLATZHALTER
  }
};

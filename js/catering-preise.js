/* =====================================================================
   Red Lotus Asian Food – Catering-Preise
   EINZIGE Stelle für alle Preise des Catering-Preisrechners
   (catering-preisrechner.html) und des Catering-Infosheets
   (tools/infosheets/catering.html). Preise in Euro, inklusive MwSt.

   Preismodell (Felix, 29.11.2026):
   - Service-Formate ab 60 Gästen: Speisen pro Kopf + Pauschale.
     Die Pauschale enthält Auf-/Abbau, Personal und Mehrweggeschirr &
     Besteck und wird im Ergebnis auf die Gäste umgelegt.
   - Kopfpreis sinkt gleitend in 0,50-€-Schritten (Gästeregler in
     5er-Schritten) zwischen den Ankerpunkten. Zusätzlich gilt: mehr
     Gäste kosten nie weniger als weniger Gäste.
   - Unter 60 Gästen Abholung & Rückgabe ohne Pauschale; Truck/Buffet
     unter 60 auf Anfrage.
   - Mittagstisch nach Absprache.

   Werte mit "VORSCHLAG" stammen von Claude und sind von Felix noch
   nicht ausdrücklich bestätigt. Solange entwurf: true gesetzt ist,
   zeigen Rechner und Infosheet einen Entwurfs-Hinweis.
   ===================================================================== */
window.RL_PREISE = {
  entwurf: false,                // Felix, 29.11.2026: Vorschläge freigegeben („gehe mit allem mit“, „ja mach das“)
  stand: "November 2026",

  mindestGaeste: 30,            // Felix, 29.11.2026 (Abholung)
  schwelleService: 60,          // Felix, 29.11.2026: Truck/Buffet/Live-Cooking/Fingerfood ab 60 Gästen
  maxGaeste: 300,
  gaesteSchritt: 5,             // Felix, 29.11.2026: Regler im 5-Personen-Takt
  preisRundung: 0.5,            // Felix, 29.11.2026: Kopfpreis in 0,50-€-Schritten
  mindestumsatzSpeisen: 1500,   // Felix, 08.11.2026 – gilt für Service-Formate
  anzahlungProzent: 25,         // Felix, 08.11.2026

  // Höherer Mindestumsatz an bestimmten Tagen. Es gilt der höchste passende Wert.
  // wochentage: 0 = Sonntag … 3 = Mittwoch, 4 = Donnerstag, 5 = Freitag, 6 = Samstag
  mindestumsatzTage: [
    {
      // Felix, 29.11.2026: Mi/Do Wochenmärkte Biberach und Laupheim – nur Großveranstaltungen
      name: "Markttag",
      wochentage: [3, 4], monate: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      betrag: 2000,
      abholung: true,
      abholText: "Am Markttag könnt ihr direkt am Truck abholen (Mittwoch Biberach, Donnerstag Laupheim) oder nachmittags/abends bei uns in Warthausen. Sagt uns bitte rechtzeitig Bescheid, damit wir mehr vorkochen können.",
      text: "Mittwochs und donnerstags stehen wir auf den Wochenmärkten in Biberach und Laupheim. An diesen Tagen übernehmen wir nur Großveranstaltungen ab {betrag} Speisenumsatz."
    },
    {
      // Felix, 29.11.2026: Sommer-Wochenenden sind begrenzt
      name: "Sommer-Wochenende",
      wochentage: [5, 6], monate: [5, 6, 7, 8, 9],
      betrag: 2000,
      abholung: true,
      text: "Freitags und samstags von Mai bis September gilt ein Mindestumsatz von {betrag} für Speisen."
    }
  ],

  anfahrt: {
    inklusiveKm: 10,            // Felix, 29.11.2026: Umkreis 10 km inklusive
    euroProKm: 1.5,             // Felix, 08.11.2026: 1,50 €/km einfache Strecke
    modus: "ueber"              // VORSCHLAG: berechnet werden nur die km über 10 (kein Sprung bei 11 km)
  },

  hauptsaison: { monate: [5, 6, 7, 8, 9], zuschlagProzent: 0 },

  // Rabatte auf die Speisen (nach Mindestumsatz). VORSCHLAG – Höhe und Bedingungen
  rabatte: {
    fruehbucher: {
      abMonatenVorher: 6,       // Buchung mindestens 6 Monate vor dem Event
      prozent: 5,
      abGaeste: 100,            // nur für große Events – kleine sollen Top-Termine nicht früh blockieren
      text: "Frühbucher: {prozent} % auf die Speisen bei Buchung mindestens {monate} Monate vorher (ab {gaeste} Gästen)."
    },
    lastMinute: {
      innerhalbTage: 30,        // Event in weniger als 30 Tagen und der Tag ist noch frei
      prozent: 10,
      text: "Last Minute: {prozent} % auf die Speisen, wenn euer Termin in weniger als {tage} Tagen liegt und der Tag noch frei ist."
    }
  },

  // Anker für den gleitenden Kopfpreis: [Gäste, Euro pro Person für die Speisen]
  // Zwischen den Ankern wird linear verlaufen und auf 0,50 € gerundet.
  formate: {
    anhaenger: {
      name: "Foodtruck-Catering",
      kurz: "Mit unserer Knutschkugel oder dem großen Truck vor Ort, 3 Stunden Ausgabe – eure Gäste essen, so viel sie möchten.",
      service: true, inklusiveHauptgerichte: 2,
      anker: [[60, 27], [100, 24], [150, 21], [250, 20]],   // Felix, 29.11.2026
      // Felix, 29.11.2026: Knutschkugel 350 €, großer Truck 550 € (ab 100 Gästen oder vielen Gerichten)
      pauschaleKlein: 350, pauschaleGross: 550,
      grossAbGaeste: 100,
      grossAbGerichten: 3,                                    // VORSCHLAG – "viele Gerichte"
      kleinName: "Knutschkugel", grossName: "großer Truck"
    },
    livecooking: {
      name: "Live-Cooking-Station",
      kurz: "Wir kochen vor den Augen eurer Gäste an einer Wok-Station in eurer Location (Starkstrom nötig).",
      service: true, inklusiveHauptgerichte: 2,
      anker: [[60, 27], [100, 24], [150, 21], [250, 20]],   // wie Anhänger-Catering
      // Felix, 29.11.2026: ohne Anhänger 200 € weniger Pauschale
      pauschaleKlein: 150, pauschaleGross: 350,
      grossAbGaeste: 100, grossAbGerichten: 3,
      kleinName: "kleine Station", grossName: "große Station"
    },
    buffet: {
      name: "Buffet",
      kurz: "Warmes Buffet mit drei Hauptgerichten, von uns aufgebaut, betreut und am Ende wieder abgeräumt.",
      service: true, inklusiveHauptgerichte: 3,              // Felix bestätigt Vorschlag, 29.11.2026
      anker: [[60, 30], [100, 27], [150, 24], [250, 23]],   // Felix bestätigt Vorschlag, 29.11.2026
      pauschaleKlein: 550, pauschaleGross: 550
    },
    fingerfood: {
      name: "Fingerfood",
      kurz: "Handgemachte Häppchen wie Sommerrollen, Dumplings und Miang Kham – für Empfang, Meeting oder als Ergänzung.",
      service: true, fingerfood: true,
      stueckOptionen: [[6, "6 Stück – Sektempfang"], [10, "10 Stück – Stehempfang"], [14, "14 Stück – als Hauptmahlzeit"]],
      preisProStueck: 3,                                      // Felix bestätigt Vorschlag, 29.11.2026
      pauschaleKlein: 350, pauschaleGross: 350
    },
    abholung: {
      name: "Abholung & Rückgabe",
      kurz: "Gerichte von unserer Marktkarte: Ihr holt Essen und Warmhalte-Equipment in Warthausen ab – an Markttagen auch direkt am Markt – und bringt das Equipment zurück – ohne Servicekosten.",
      service: false, inklusiveHauptgerichte: 1,
      anker: [[30, 12]],                                      // Felix, 29.11.2026: ab 12 € mit einem Gericht
      zusatzGerichtProPerson: 2,                              // Felix, 29.11.2026: +2 € je weiteres Marktgericht
      maxHauptgerichte: 3,
      einwegProPerson: 0.5                                    // Felix, 29.11.2026: Einweg 0,50 € pro Teller & Besteck
    }
  },

  // Felix, 29.11.2026: statt „Bio“ (dafür wäre eine Bio-AHVV-Zertifizierung nötig)
  premium: {
    name: "Premium-Zutaten",
    text: "z. B. besondere Fleischqualitäten oder Zutaten aus der Region",
    preis: "Aufpreis nach Angebot"
  },

  mittagstisch: {
    name: "Mittagstisch",
    kurz: "Regelmäßiger Mittagstisch für euer Team – Umfang, Lieferung und Preis nach Absprache."
  },

  extras: {
    maxHauptgerichte: 4,
    zusatzGerichtProPerson: 4,   // VORSCHLAG – weiteres Hauptgericht bei Service-Formaten
    rindSeafoodProPerson: 3,     // Felix, 08.11.2026: +3 € pro Person je Gericht
    vorspeiseProPerson: 4,       // VORSCHLAG
    dessertProPerson: 4          // VORSCHLAG
  }
};

// Gleitender Kopfpreis: linear zwischen den Ankern, gerundet auf preisRundung.
window.RL_KOPFPREIS = function (format, gaeste) {
  const P = window.RL_PREISE, a = format.anker;
  if (!a) return null;
  let roh = a[a.length - 1][1];
  if (gaeste <= a[0][0]) roh = a[0][1];
  else for (let i = 0; i < a.length - 1; i++) {
    const [g1, p1] = a[i], [g2, p2] = a[i + 1];
    if (gaeste >= g1 && gaeste <= g2) { roh = p1 + (p2 - p1) * (gaeste - g1) / (g2 - g1); break; }
  }
  const r = P.preisRundung || 0.5;
  return Math.round(roh / r) * r;
};

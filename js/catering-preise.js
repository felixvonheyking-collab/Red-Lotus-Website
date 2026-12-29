/* =====================================================================
   Red Lotus Asian Food – Catering-Preise
   EINZIGE Stelle für alle Preise des Catering-Preisrechners
   (catering-preisrechner.html) und des Catering-Infosheets
   (tools/infosheets/catering.html). Preise in Euro, inklusive MwSt.

   Preismodell (Felix, 29.11.2026):
   - Service-Formate ab 50 Gästen (Felix, 29.11.2026 13:00): Speisen pro Kopf + Pauschale.
     Die Pauschale enthält Auf-/Abbau, Personal und Einweggeschirr &
     Besteck (Mehrweggeschirr zubuchbar, Felix 29.11.2026 13:39) und wird im Ergebnis auf die Gäste umgelegt.
   - Kopfpreis sinkt gleitend in 0,50-€-Schritten (Gästeregler in
     5er-Schritten) zwischen den Ankerpunkten. Zusätzlich gilt: mehr
     Gäste kosten nie weniger als weniger Gäste.
   - Abholung & Rückgabe und Mittagstisch ab 10 Personen, ohne Pauschale;
     Truck/Buffet unter 50 auf Anfrage.
   - Zielwerte Felix (29.11.2026): Foodtruck 65 Gäste 25 €/P. + Pauschale, 100 Gäste ca. 2.300 € gesamt
     (Grundpreis); seit 05.12.2026: Oktober–April −10 %, Mai +5 %, Juni–September +10 %, Dezember nach Buchungsdatum.
   - Pauschale steigt ab grossAbGaeste gleitend bis gleitBisGaeste (kein Preissprung).
   - Mittagstisch nach Absprache.

   Werte mit "VORSCHLAG" stammen von Claude und sind von Felix noch
   nicht ausdrücklich bestätigt. Solange entwurf: true gesetzt ist,
   zeigen Rechner und Infosheet einen Entwurfs-Hinweis.
   ===================================================================== */
window.RL_PREISE = {
  entwurf: false,                // Felix, 29.11.2026: Vorschläge freigegeben („gehe mit allem mit“, „ja mach das“)
  stand: "Dezember 2026",

  mindestGaeste: 10,            // Felix, 29.11.2026 13:00: Abholung und Mittagstisch ab 10 Personen
  schwelleService: 50,          // Felix, 29.11.2026 13:00: Buffet und Foodtruck ab 50 (gilt für alle Service-Formate)
  maxGaeste: 800,               // Felix, 29.11.2026 13:37: mit Vorlauf machbar
  gaesteSchritt: 5,             // Felix, 29.11.2026: Regler im 5-Personen-Takt
  preisRundung: 0.5,            // Felix, 29.11.2026: Kopfpreis in 0,50-€-Schritten
  mindestumsatzSpeisen: 1150,   // Felix, 29.11.2026 13:05: 50 Gäste Foodtruck mit Pauschale = 1.500 € (vorher 1.500 € nur Speisen)
  anzahlungProzent: 25,         // Felix, 08.11.2026
  speisenFaktor: 0.95,          // Felix, 05.12.2026: alle Catering-Speisenpreise 5 % günstiger (Pauschale, Anfahrt, Mindestumsatz, Abholung unverändert)

  // Höherer Mindestumsatz an bestimmten Tagen. Es gilt der höchste passende Wert.
  // wochentage: 0 = Sonntag … 3 = Mittwoch, 4 = Donnerstag, 5 = Freitag, 6 = Samstag
  mindestumsatzTage: [
    {
      // Felix, 29.11.2026: Mi/Do Wochenmärkte Biberach und Laupheim – nur größere Veranstaltungen (ab 2.500 €, Felix 29.11.2026 13:37)
      name: "Markttag",
      wochentage: [3, 4], monate: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      betrag: 2500,                // Felix, 29.11.2026 13:37: Markttage nur größere Veranstaltungen ab 2.500 €
      abholung: true,
      abholText: "Am Markttag könnt ihr direkt am Truck abholen (Mittwoch Biberach, Donnerstag Laupheim) oder nachmittags/abends bei uns in Warthausen. Sagt uns bitte rechtzeitig Bescheid, damit wir mehr vorkochen können.",
      text: "Mittwochs und donnerstags stehen wir auf den Wochenmärkten in Biberach und Laupheim. An diesen Tagen übernehmen wir nur größere Veranstaltungen ab {betrag} Speisenumsatz."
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

  // Saison-Zu-/Abschlag auf die Speisen, Pauschale bleibt gleich.
  // Felix, 05.12.2026: Nebensaison Oktober–April −10 %, Mai +5 %, Juni–September +10 %.
  // Dezember: Frühbucher sollen sich lohnen, kurzfristig wird es teurer – Stufen nach Buchungsdatum
  // (Felix bestätigt 05.12.2026).
  // Im Dezember gelten weder der allgemeine Frühbucher- noch der Last-Minute-Rabatt.
  saisons: [
    { name: "Nebensaison", monate: [1, 2, 3, 4, 10, 11], prozent: -10, text: "Oktober bis April" },
    { name: "Saisonstart", monate: [5], prozent: 5, text: "Mai" },
    { name: "Hauptsaison", monate: [6, 7, 8, 9], prozent: 10, text: "Juni bis September" },
    {
      name: "Weihnachtszeit", monate: [12], text: "Dezember", eigeneBuchungsstufen: true,
      // Stufen nach Buchungsdatum: bisMonat/bisTag = gebucht bis zu diesem Tag im Jahr des Termins
      stufen: [
        { bisMonat: 8, bisTag: 31, prozent: 0, name: "Weihnachts-Frühbucher", text: "bei Buchung bis 31. August" },   // Felix 05.12.2026
        { bisMonat: 10, bisTag: 31, prozent: 5, name: "Weihnachtszeit", text: "bei Buchung bis 31. Oktober" },        // Felix 05.12.2026: Dezember 5 % günstiger als Juli
        { prozent: 15, name: "Weihnachtszeit kurzfristig", text: "bei Buchung ab 1. November" }                        // Felix 05.12.2026
      ]
    }
  ],

  // Felix, 05.12.2026: Nachfrage beachten, aber vorsichtig – mehr Caterings sind das Ziel.
  // Stärkster Monat bisher: 6 Caterings (Juli). Zuschlag nur, wenn der Monat laut Eventkalender
  // fast voll ist; Kunden sehen ihn nicht als eigene Zeile, nur im Gesamtpreis.
  nachfrage: { monate: [6, 7, 8, 9, 12], abGebuchtImMonat: 5, prozent: 5, name: "Nachfrage-Zuschlag" },

  // Felix, 05.12.2026: Große Feste am Wochenende sollen sich lohnen – ein Wochenendtag
  // ist mit einem großen Event am besten genutzt. Rabatt auf die Speisen, nie unter den Mindestumsatz.
  grossevent: {
    name: "Großevent-Rabatt", wochentage: [5, 6, 0],   // Freitag, Samstag, Sonntag
    stufen: [ { abGaeste: 200, prozent: 5 }, { abGaeste: 300, prozent: 10 } ],   // Felix 05.12.2026
    gleitGaeste: 50,                                                               // Rabatt wächst gleitend über 50 Gäste bis zur Stufe (kein Preissprung)
    hinweisAbGaeste: 130                                                           // ab hier auf den Rabatt hinweisen
  },

  // Rabatte auf die Speisen, automatisch mit Datum (Felix, 29.11.2026 13:34).
  // Gilt nicht an Markttagen (Mi/Do) und Feiertagen (BW), nicht für Mittagstisch und Abholung,
  // nicht wenn der Mindestumsatz für Speisen erst erreicht werden muss; nie unter den Mindestumsatz.
  // Last Minute nicht zusätzlich zum Nebensaison-Rabatt.
  rabatte: {
    fruehbucher: { abMonatenVorher: 9, prozent: 5 },
    lastMinute: { stufen: [ { innerhalbTage: 30, prozent: 5 }, { innerhalbTage: 14, prozent: 10 } ] }
  },

  // Anker für den gleitenden Kopfpreis: [Gäste, Euro pro Person für die Speisen]
  // Zwischen den Ankern wird linear verlaufen und auf 0,50 € gerundet.
  formate: {
    anhaenger: {
      name: "Foodtruck-Catering",
      kurz: "Mit unserer Knutschkugel oder dem großen Truck vor Ort, 3 Stunden Ausgabe – eure Gäste essen, so viel sie möchten.",
      service: true, inklusiveHauptgerichte: 2, veggieInklusive: true,   // Felix, 29.11.2026 13:29: 2 Hauptgerichte + Veggie-Option inklusive
      anker: [[50, 26], [65, 25], [100, 19.5], [150, 17], [250, 16]],   // Felix 29.11.2026: 65 Gäste 25 €/P., 100 Gäste ≈ 2.300 € gesamt (Normalsaison)
      // Felix, 29.11.2026: Knutschkugel 350 €, großer Truck 550 € (ab 100 Gästen)
      pauschaleKlein: 350, pauschaleGross: 550,
      grossAbGaeste: 100,
      // Felix, 29.12.2026: Kein Zuschlag mehr wegen der Gerichte (vorher: großer Truck ab 3 Hauptgerichten oder
      // ab dem 2. gebratenen Gericht). Die Pauschale steigt nur noch mit der Gästezahl. Ausnahme: Gerichte mit immerGross.
      gleitBisGaeste: 150,                                    // VORSCHLAG: Pauschale 100→150 Gäste gleitend 350→550 €
      // Felix, 29.11.2026 13:53: Curry + 1 gebratenes Gericht (+ Veggie) geht immer in der Knutschkugel,
      // ein zweites gebratenes Gericht passt nur sicher in den großen Truck (seit 29.12.2026 nur noch für den Text,
      // nicht für den Preis). Schöpfgerichte sind als Zusatz günstiger.
      gebratenMaxKlein: 1,
      zusatzSchoepfProPerson: 2,                              // Felix 29.11.2026 bestätigt (gebratenes Zusatzgericht: extras.zusatzGerichtProPerson)
      kleinName: "Knutschkugel", grossName: "großer Truck",
      // Felix, 05.12.2026: Einstiegsangebot 1 Schöpfgericht + vegane Alternative, nur Knutschkugel,
      // 70–100 Gäste, nur Nebensaison, rund 15 € pro Person. Anker sind Grundpreise (vor dem
      // Nebensaison-Rabatt): 100 Gäste 16,50 € → 14,85 € in der Nebensaison.
      einstieg: {
        name: "Einstiegsangebot",
        text: "1–2 Schöpfgerichte (z. B. Currys) + vegane Alternative", maxGerichte: 2,   // Felix, 19.12.2026: auch 2 Schöpfgerichte zum Einstiegspreis
        abGaeste: 70, bisGaeste: 100, nurSaison: "Nebensaison",
        anker: [[70, 18.5], [100, 16.5]]
      }
    },
    livecooking: {
      name: "Live-Cooking-Station",
      kurz: "Wir kochen vor den Augen eurer Gäste an einer Wok-Station in eurer Location. Ideal ist Starkstrom. Mit normalen Steckdosen geht es auch, dann dauert die Ausgabe etwas länger.",
      nurAnfrage: true, service: true, inklusiveHauptgerichte: 2, veggieInklusive: true,   // wie Foodtruck-Catering
      anker: [[50, 26], [65, 25], [100, 19.5], [150, 17], [250, 16]],   // wie Foodtruck-Catering
      // Felix, 29.11.2026: ohne Anhänger 200 € weniger Pauschale
      pauschaleKlein: 150, pauschaleGross: 350,
      grossAbGaeste: 100, grossAbGerichten: 3, gleitBisGaeste: 150,
      kleinName: "kleine Station", grossName: "große Station"
    },
    buffet: {
      name: "Buffet",
      kurz: "Warmes Buffet mit drei Hauptgerichten, von uns aufgebaut, betreut und am Ende wieder abgeräumt.",
      nurAnfrage: true, service: true, inklusiveHauptgerichte: 3,              // Felix bestätigt Vorschlag, 29.11.2026
      anker: [[50, 24], [100, 20], [150, 18], [250, 17]],   // VORSCHLAG, im gleichen Verhältnis gesenkt wie Foodtruck (29.11.2026)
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
      anker: [[10, 12]],                                      // Felix, 29.11.2026: ab 12 € mit einem Gericht, ab 10 Personen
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
    kurz: "Regelmäßiger Mittagstisch für euer Team ab 10 Personen – Umfang, Lieferung und Preis nach Absprache."
  },

  extras: {
    mehrwegProPerson: 2.5,        // Felix, 29.11.2026 13:39: Mehrweggeschirr zubuchbar (Messer, Gabel, 1 Teller, 1 Schälchen); Einweg inklusive
    maxHauptgerichte: 4,
    zusatzGerichtProPerson: 3,   // Felix, 05.12.2026: +3 € (vorher Vorschlag +4 €) – 200 Gäste großer Truck bleiben günstiger als 100 Knutschkugel
    rindSeafoodProPerson: 3,     // Felix, 08.11.2026: +3 € pro Person je Gericht
    vorspeiseProPerson: 4,       // VORSCHLAG
    dessertProPerson: 4          // VORSCHLAG
  }
};

// Gleitender Kopfpreis: linear zwischen den Ankern, gerundet auf preisRundung.
window.RL_KOPFPREIS = function (format, gaeste) {
  const P = window.RL_PREISE, a = format.anker;
  if (!a) return null;
  const faktor = format.service ? (P.speisenFaktor || 1) : 1;   // Felix 05.12.2026: Catering-Speisen −5 %
  let roh = a[a.length - 1][1];
  if (gaeste <= a[0][0]) roh = a[0][1];
  else for (let i = 0; i < a.length - 1; i++) {
    const [g1, p1] = a[i], [g2, p2] = a[i + 1];
    if (gaeste >= g1 && gaeste <= g2) { roh = p1 + (p2 - p1) * (gaeste - g1) / (g2 - g1); break; }
  }
  const r = P.preisRundung || 0.5;
  return Math.round(roh * faktor / r) * r;
};

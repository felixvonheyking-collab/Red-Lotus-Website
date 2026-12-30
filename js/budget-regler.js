/* Red Lotus – Budget-Regler im Preisrechner (Idee Felix, 29.12.2026).
   Rechnet NICHT selbst: jedes Paket läuft durch rechne() des Preisrechners,
   Preise stehen also weiterhin nur in js/catering-preise.js. */
(function () {
  'use strict';
  const wurzel = document.documentElement, box = $('budget');
  if (!box) return;

  const WEGE = {
    anhaenger: {
      name: 'Foodtruck', kurz: 'Wir kommen mit der Knutschkugel oder dem großen Truck.',
      tipp: 'Unsere Empfehlung',
      dabei: ['Foodtruck vor Ort, 3 Stunden Ausgabe', 'Personal, Auf- und Abbau', 'Einweggeschirr und Besteck']
    },
    abholung: {
      name: 'Abholung', kurz: 'Ihr holt Essen und Warmhalte-Equipment in Warthausen ab.',
      dabei: ['Warmhalte-Equipment zum Ausleihen', 'Abholung und Rückgabe in Warthausen']
    }
  };
  const PAKETE = {
    // Namen nach Felix, 29.12.2026: Veggie-Option nennen, Vorspeise ODER Dessert klar trennen
    service: [
      { id: 'a', name: 'Zwei Hauptgerichte + Veggie-Option', text: 'Mit Jasminreis. Veggie ohne Aufpreis, z. B. Grünes Curry mit Süßkartoffel oder Pad Thai mit Tofu.', gerichte: 2 },
      { id: 'b', name: 'Dazu Vorspeise oder Dessert', text: 'Zwei Hauptgerichte + Veggie-Option und eins von beiden für alle Gäste.', gerichte: 2, oder: true },
      { id: 'c', name: 'Dazu Vorspeise und Dessert', text: 'Zwei Hauptgerichte + Veggie-Option und beides für alle Gäste.', gerichte: 2, vorspeise: true, dessert: true }
    ],
    abholung: [
      { id: 'a', name: 'Ein Hauptgericht', text: '1 Hauptgericht von unserer Marktkarte', gerichte: 1 },
      { id: 'b', name: 'Zwei Hauptgerichte', text: '2 Hauptgerichte von unserer Marktkarte', gerichte: 2 },
      { id: 'c', name: 'Drei Hauptgerichte', text: '3 Hauptgerichte von unserer Marktkarte', gerichte: 3 }
    ]
  };
  const STROM = {
    ja: { kurz: 'Starkstrom vorhanden', hinweis: 'Perfekt. Dazu brauchen wir mindestens 3,20 m × 2 m Platz für den Truck.' },
    nein: { kurz: 'kein Starkstrom', hinweis: 'Der Truck braucht Starkstrom. Schreibt uns, dann besprechen wir, was bei euch möglich ist.' },
    unklar: { kurz: 'Strom noch unklar', hinweis: 'Starkstrom ist die runde rote Steckdose mit fünf Löchern, oft in Keller, Garage oder Halle.' }
  };

  const euro = (n) => eur(Math.round(n));
  const st = { weg: 'anhaenger', wunsch: 'anhaenger', dazu: 'dessert', gaeste: 80, datum: '', km: P.anfahrt.inklusiveKm, strom: '', budget: 2400, budgetSelbst: false, gewaehlt: null, liste: {}, spar: null };

  // ---- Paketpreis über den echten Rechner: Zustand merken, rechnen, zurückstellen
  const FELDER = ['calcGaeste', 'calcGaesteRange', 'calcDatum', 'calcKm', 'calcPremium', 'calcStueck', 'anlass'];
  const HAKEN = ['calcVorspeise', 'calcDessert', 'calcPremiumZutaten', 'calcMehrweg', 'calcEinweg', 'calcAndere'];
  function einstellen(weg, p, datum) {
    zustand.format = weg; zustand.wahl = []; zustand.wahlQuelle = weg === 'abholung' ? 'woche' : 'karte';
    gSel.value = ''; fillGerichte();
    gSel.value = p.gerichte; fillPremium(); $('calcPremium').value = 0;
    $('calcGaeste').value = st.gaeste; $('calcGaesteRange').value = st.gaeste;
    $('calcDatum').value = datum; $('calcKm').value = st.km;
    HAKEN.forEach((id) => { $(id).checked = false; });
    $('calcVorspeise').checked = !!p.vorspeise; $('calcDessert').checked = !!p.dessert;
  }
  function mitRechner(arbeit) {
    const alt = { format: zustand.format, wahl: zustand.wahl, quelle: zustand.wahlQuelle, gerichte: gSel.value,
      felder: FELDER.map((id) => $(id).value), haken: HAKEN.map((id) => $(id).checked) };
    try { return arbeit((weg, p, datum) => { einstellen(weg, p, datum); rechne(); return zustand.ergebnis.gesamt; }); }
    finally {
      zustand.format = alt.format; zustand.wahl = alt.wahl; zustand.wahlQuelle = alt.quelle;
      fillGerichte(); gSel.value = alt.gerichte; fillPremium();
      FELDER.forEach((id, i) => { $(id).value = alt.felder[i]; });
      HAKEN.forEach((id, i) => { $(id).checked = alt.haken[i]; });
      ansicht();
      $('anlass').value = alt.felder[FELDER.indexOf('anlass')];
    }
  }
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const lang = (s) => new Date(s + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  // Nächster freier Dienstag in der günstigen Saison, frühestens in acht Wochen
  function sparTermin() {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 56);
    while (d.getDay() !== 2) d.setDate(d.getDate() + 1);
    for (let i = 0; i < 60; i++, d.setDate(d.getDate() + 7)) {
      const s = saisonFuer(d);
      if (s && s.prozent < 0 && !feiertagBW(d) && !(zustand.belegt && zustand.belegt.has(iso(d)))) return iso(d);
    }
    return '';
  }
  // Paket b: Vorspeise oder Dessert, je nach Wahl des Kunden
  const mitWahl = (p) => p.oder ? Object.assign({}, p, { [st.dazu]: true }) : Object.assign({}, p);
  const extras = (p) => [p.vorspeise && 'Vorspeise', p.dessert && 'Dessert'].filter(Boolean);
  const satz = (p) => extras(p).length ? `Zwei Hauptgerichte + Veggie-Option, dazu ${extras(p).join(' und ')}` : p.name;
  const klein = () => st.gaeste < P.schwelleService;
  function preiseHolen() {
    st.spar = null;
    mitRechner((preis) => {
      Object.keys(WEGE).forEach((weg) => {
        if (weg !== 'abholung' && klein()) { st.liste[weg] = []; return; }
        const pakete = (weg === 'abholung' ? PAKETE.abholung : PAKETE.service).map(mitWahl).map((p) => Object.assign(p, { preis: preis(weg, p, st.datum) }));
        // Einstiegsangebot des Foodtrucks nur zeigen, wenn seine Bedingungen erfüllt sind
        const f = P.formate[weg];
        if (f.einstieg) {
          const e = { id: 'e', name: f.einstieg.name, text: f.einstieg.text, gerichte: 1 };
          e.preis = preis(weg, e, st.datum);
          const tag = st.datum ? new Date(st.datum + 'T12:00:00') : null, ok = einstiegPruefen(f, st.gaeste, tag);
          if (ok && ok.ok) pakete.unshift(e);
        }
        st.liste[weg] = pakete;
      });
      const termin = sparTermin();
      if (termin && !klein() && termin !== st.datum) {
        st.spar = { datum: termin, preis: {} };
        st.spar.preis.anhaenger = preis('anhaenger', PAKETE.service[0], termin);
      }
    });
  }

  const passt = (p) => p.preis !== null && p.preis <= st.budget;
  // Vorspeise und Dessert nie automatisch vorauswählen, nur auf Klick (Felix, 30.12.2026: Desserts sind bei unseren Kunden unüblich)
  const bestes = (liste) => liste.filter((p) => passt(p) && !extras(p).length).sort((a, b) => a.preis - b.preis).pop() || null;
  function aktuelles() {
    const l = st.liste[st.weg] || [];
    return l.find((p) => p.id === st.gewaehlt) || bestes(l) || l.find((p) => p.preis !== null) || null;
  }
  const markttag = () => { const l = st.liste[st.weg] || []; return l.length > 0 && l.every((p) => p.preis === null); };

  function regler() {
    const alle = Object.values(st.liste).flat().map((p) => p.preis).filter((x) => x !== null);
    const r = $('bdgRange');
    r.min = Math.max(100, Math.floor(Math.min(...alle) * 0.8 / 50) * 50);
    r.max = Math.ceil(Math.max(...alle) * 1.2 / 100) * 100;
    r.value = st.budget;
    r.setAttribute('aria-valuetext', euro(st.budget));
    $('bdgMin').textContent = euro(+r.min); $('bdgMax').textContent = euro(+r.max);
    if (document.activeElement !== $('bdgZahl')) $('bdgZahl').value = st.budget;
  }

  function rendern() {
    const liste = st.liste[st.weg] || [], w = WEGE[st.weg], akt = aktuelles(), aufAnfrage = markttag();
    regler();
    document.querySelectorAll('input[name="bdgWeg"]').forEach((i) => {
      const zu = klein() && i.value !== 'abholung';
      i.disabled = zu; i.checked = i.value === st.weg; i.closest('.calc-format').classList.toggle('is-off', zu);
    });
    $('bdgGaesteHint').textContent = klein() ? `Unter ${P.schwelleService} Gästen gibt es bei uns Abholung. Für kleinere Runden vor Ort fragt uns gern an.` : '';
    $('bdgKmFeld').hidden = st.weg === 'abholung';
    $('bdgStrom').hidden = st.weg !== 'anhaenger';
    $('bdgStromHint').textContent = st.strom ? STROM[st.strom].hinweis : 'Der Truck braucht einen Starkstromanschluss und mindestens 3,20 m × 2 m Platz.';
    const belegt = st.datum && zustand.belegt && zustand.belegt.has(st.datum);
    $('bdgDatumHint').textContent = belegt ? 'Dieser Tag ist laut unserem Kalender leider schon vergeben. Fragt gern nach einem anderen Termin.' : '';
    $('bdgDatumHint').hidden = !belegt;

    $('bdgPakete').innerHTML = liste.map((p, i) => {
      const vorher = liste[i - 1], gratis = vorher && p.preis !== null && p.preis === vorher.preis;
      const stand = p.preis === null ? '' : passt(p) ? (gratis ? 'passt, ohne Aufpreis' : 'passt') : `${euro(p.preis - st.budget)} mehr`;
      return `<label class="bdg-paket${passt(p) || p.preis === null ? '' : ' ist-drueber'}"><input type="radio" name="bdgPaket" value="${p.id}"${akt && p.id === akt.id ? ' checked' : ''}>
        <span class="bdg-paket-body"><span class="bdg-paket-txt"><b>${esc(p.name)}</b><small>${esc(p.text)}</small></span>
        <span class="bdg-paket-preis"><b>${p.preis === null ? 'auf Anfrage' : 'ca. ' + euro(p.preis)}</b><small>${stand}</small></span></span></label>`;
    }).join('');

    $('bdgDazu').hidden = !(akt && akt.oder);

    // Wenn nichts passt: günstigerer Termin oder anderer Weg statt „geht nicht“
    const tipps = [];
    if (!aufAnfrage && !liste.some(passt)) {
      if (st.spar && st.spar.preis[st.weg] != null && st.spar.preis[st.weg] <= st.budget) tipps.push(`<button type="button" class="bdg-tipp" data-datum="${st.spar.datum}">Am ${lang(st.spar.datum)} passt es: zwei Hauptgerichte + Veggie-Option für ca. ${euro(st.spar.preis[st.weg])}</button>`);
      Object.keys(WEGE).filter((k) => k !== st.weg).forEach((k) => {
        const b = bestes(st.liste[k] || []);
        if (b) tipps.push(`<button type="button" class="bdg-tipp" data-weg="${k}">${esc(WEGE[k].name)}: ${esc(satz(b))} für ca. ${euro(b.preis)}</button>`);
      });
    }
    $('bdgTipps').hidden = !tipps.length;
    $('bdgTipps').innerHTML = tipps.length ? '<p>Für euer Budget möglich:</p>' + tipps.join('') : '';

    $('bdgLabel').textContent = w.name;
    if (aufAnfrage) {
      const wt = new Date(st.datum + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long' });
      $('bdgPreis').textContent = 'Auf Anfrage';
      $('bdgStatus').textContent = `${wt}s stehen wir auf dem Wochenmarkt. An einem anderen Wochentag seht ihr hier sofort euren Richtpreis.`;
    } else if (akt) {
      const rest = st.budget - akt.preis;
      $('bdgPreis').textContent = 'ca. ' + euro(akt.preis);
      $('bdgStatus').innerHTML = `<b>${eur(proPerson(akt.preis, st.gaeste))} pro Person</b>` + esc(rest >= 0
        ? `${satz(akt)}, für ${st.gaeste} Gäste. ${rest > 0 ? `${euro(rest)} von eurem Budget bleiben übrig.` : 'Passt genau in euer Budget.'}`
        : `${satz(akt)}, für ${st.gaeste} Gäste. Das sind ${euro(-rest)} mehr als euer Budget.`);
    }
    $('bdgDabei').innerHTML = akt || aufAnfrage ? `<b>Enthalten</b><ul>${inhalt(akt || liste[0]).concat(w.dabei, st.weg === 'abholung' ? [] : [st.km > P.anfahrt.inklusiveKm ? `Anfahrt (${st.km} km)` : `Anfahrt bis ${P.anfahrt.inklusiveKm} km`]).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    $('bdgAnfragen').textContent = aufAnfrage ? 'Für diesen Tag anfragen' : 'Mit diesem Paket anfragen';
  }

  const inhalt = (p) => st.weg === 'abholung' || p.id === 'e' ? [p.text] : ['Zwei Hauptgerichte mit Jasminreis', 'Eine Veggie-Option ohne Aufpreis'].concat(extras(p).map((x) => x + ' für alle Gäste'));

  let warten = 0;
  function neuRechnen(sofort) {
    clearTimeout(warten);
    const los = () => {
      st.weg = klein() ? 'abholung' : st.wunsch;
      if (!st.budgetSelbst) st.budget = Math.max(100, Math.round(st.gaeste * 30 / 50) * 50);
      preiseHolen(); rendern();
    };
    if (sofort) los(); else warten = setTimeout(los, 120);
  }

  function uebernehmen() {
    const p = aktuelles() || (st.liste[st.weg] || [])[0]; if (!p) return;
    const anlass = document.querySelector('input[name="calcAnlass"]:checked');
    if (anlass && (anlass.value === 'Hochzeit' || anlass.value === 'Fest / Großveranstaltung')) document.querySelector('input[name="calcAnlass"][value="Firmenevent"]').checked = true;
    einstellen(st.weg, p, st.datum);
    zustand.gerichteManuell = p.gerichte;
    document.querySelector(`input[name="format"][value="${st.weg}"]`).checked = true;
    formateFreigeben(); ansicht();
    $('anlass').value = '';   // im Budget-Modus nicht abgefragt, also nichts vorgeben
    // Budget und Strom gehen mit der Anfrage mit und sind für den Kunden sichtbar
    zustand.budgetInfo = `Paket: ${satz(p)}; Budget ca. ${euro(st.budget)}` + (st.weg === 'anhaenger' ? `; Strom: ${st.strom ? STROM[st.strom].kurz : 'nicht angegeben'}` : '');
    $('calcRecapBudget').textContent = zustand.budgetInfo.replace(/; /g, ' · ');
  }
  function zeige(modus) {
    const budget = modus === 'budget';
    wurzel.classList.toggle('modus-budget', budget);
    box.hidden = !budget; $('calcGenau').hidden = budget;
    document.querySelectorAll('.bdg-modus button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modus === modus)));
    wurzel.classList.toggle('budget-offen', budget);
    if (!budget) window.dispatchEvent(new Event('resize'));   // Karussell neu ausmessen
  }
  const gehZu = (el) => el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

  // ---- Bedienung
  $('bdgWege').innerHTML = Object.entries(WEGE).map(([k, w]) => `<label class="calc-format"><input type="radio" name="bdgWeg" value="${k}"><span class="calc-format-body">${w.tipp ? `<em class="bdg-empfehlung">${w.tipp}</em>` : ''}<b>${w.name}</b><span>${w.kurz}</span></span></label>`).join('');
  document.querySelector('.bdg-modus').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.modus === 'budget') { st.gaeste = gaesteLesen().gaeste; st.datum = $('calcDatum').value; st.km = Math.max(0, Math.round(+$('calcKm').value || 0)); felderFuellen(); neuRechnen(true); }
    zeige(b.dataset.modus);
  });
  function felderFuellen() { $('bdgGaeste').value = st.gaeste; $('bdgDatum').value = st.datum; $('bdgKm').value = st.km; }
  $('bdgForm').addEventListener('submit', (e) => e.preventDefault());
  $('bdgForm').addEventListener('input', (e) => {
    const t = e.target;
    if (t.name === 'bdgPaket') { st.gewaehlt = t.value; const v = t.value; rendern(); const n = document.querySelector(`input[name="bdgPaket"][value="${v}"]`); if (n) n.focus({ preventScroll: true }); return; }
    if (t.name === 'bdgWeg') { st.weg = st.wunsch = t.value; st.gewaehlt = null; return rendern(); }
    if (t.name === 'bdgDazu') { st.dazu = t.value; st.gewaehlt = 'b'; preiseHolen(); return rendern(); }
    if (t.name === 'bdgStrom') { st.strom = t.value; return rendern(); }
    if (t.id === 'bdgRange' || t.id === 'bdgZahl') { st.budget = Math.max(0, Math.round(+t.value || 0)); st.budgetSelbst = true; st.gewaehlt = null; return rendern(); }
    if (t.id === 'bdgGaeste') st.gaeste = Math.min(Math.max(Math.round(+t.value || 0), P.mindestGaeste), P.maxGaeste);
    if (t.id === 'bdgDatum') st.datum = t.value;
    if (t.id === 'bdgKm') st.km = Math.max(0, Math.round(+t.value || 0));
    st.gewaehlt = null; neuRechnen();
  });
  $('bdgGaeste').addEventListener('change', () => { $('bdgGaeste').value = st.gaeste; });
  $('bdgTipps').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    st.gewaehlt = null;
    if (b.dataset.weg) { st.weg = st.wunsch = b.dataset.weg; rendern(); }
    if (b.dataset.datum) { st.datum = b.dataset.datum; felderFuellen(); neuRechnen(true); }
  });
  $('bdgAnfragen').addEventListener('click', () => { uebernehmen(); wurzel.classList.remove('budget-offen'); gehZu($('anfrage')); });
  $('bdgAnpassen').addEventListener('click', () => { uebernehmen(); zeige('genau'); gehZu($('rechner')); });
  document.addEventListener('rl:kalender', () => neuRechnen(true));

  // Wer mit fertigen Angaben kommt (Beispiele, Startseite), landet direkt im genauen Rechner
  st.gaeste = gaesteLesen().gaeste; st.km = Math.max(0, Math.round(+$('calcKm').value || 0));
  felderFuellen(); neuRechnen(true);
  zeige(/[?&](gaeste|datum|anlass|gerichte)=/.test(location.search) ? 'genau' : 'budget');
})();

/* Red Lotus – Food-Karussell (Gerichte zum Durchwischen, Zutaten schwirren drumherum)
   Eingebunden über <section class="fk" data-fk data-img-base="img/gerichte/"> … </section>
   Keine Abhängigkeiten. Bei „Bewegung reduzieren“ liegen die Zutaten still um den Teller. */
(function(){
  "use strict";

  /* ---------- Zutaten: echte Foto-Ausschnitte aus unseren Gerichtfotos (img/gerichte/zutaten/) ---------- */
  /* Zweite Schnittform je Zutat: das Karussell mischt Ganzes, Streifen, Scheiben und Blätter */
  const FORMEN = {"brokkoli":["brokkoli-schnitt"],"cashew":["cashew-bruch"],"chili":["chili-ring-1","chili-ring-2","chili-ringe"],"edamame":["edamame-schote"],"erdnuss":["erdnuss-offen","erdnuss-schale-1","erdnuss-schale-2","erdnuss-kern-1","erdnuss-kern-2","erdnuss-kern-3"],"fruehlingszwiebel":["fruehlingszwiebel-ring-1","fruehlingszwiebel-ring-2","fruehlingszwiebel-ring-3","fruehlingszwiebel-ring-4","fruehlingszwiebel-stueck-1","fruehlingszwiebel-stueck-2","fruehlingszwiebel-stueck-3"],"gurke":["gurke-schnitt"],"ingwer":["ingwer-stifte"],"karotte":["karotte-schnitt","karotte-streifen"],"kartoffel":["kartoffel-schnitt"],"knoblauch":["knoblauch-zehen","knoblauch-scheibe"],"kokos":["kokos-raspeln","kokos-flocken"],"koriander":["koriander-blaetter"],"limette":["limette-scheibe","limette-haelfte"],"limette-spalte":["limette-scheibe","limette-haelfte"],"mango":["mango-wuerfel"],"minze":["minze-blaetter"],"paprika":["paprika-schnitt","paprika-streifen"],"rotkohl":["rotkohl-schnitt"],"spitzkohl":["spitzkohl-schnitt"],"tomate":["tomate-schnitt"],"zwiebel":["zwiebel-schnitt","zwiebel-ringe"],"zitronengras":["zitronengras-ring-1"],"kaffir":["kaffir-blaetter"],"sesam":["sesam-streu"],"suesskartoffel":["suesskartoffel-schnitt"],"zucchini":["zucchini-schnitt"],"bohnen":["bohnen-schnitt"],"champignon":["champignon-schnitt"]};
  /* Felix, 19.12.2026: keine Häufchen. Haufen-Bilder fliegen nicht mehr mit; Bilder mit mehreren
     getrennten Stücken werden in Einzelteile zerlegt (TEILE, mit relativer Größe). */
  /* Felix, 20.12.2026: ganze oder nur halbierte Stücke raus, sobald es frisch geschnittene Einzelstücke gibt (…-schnitt) */
  const HAEUFCHEN = new Set(["karotte","suesskartoffel","zwiebel","paprika","zucchini","erdnuss","erdnuss-gehackt","chili-ringe","karotte-streifen","zwiebel-ringe","rotkohl-streifen","spitzkohl-streifen","ingwer-stifte","kokos-raspeln","fruehlingszwiebel","edamame","kartoffel","brokkoli","bohnen","gurke","champignon","tomate","rotkohl","spitzkohl"]);
  const form = k => { let v = [k, ...(FORMEN[k] || [])].filter(x => !HAEUFCHEN.has(x)); if (v.length > 1 && FORMEN[k] && FORMEN[k].some(x => /-(ring|stueck|scheibe|flocken|haelfte|blaetter)/.test(x))) v = v.filter(x => x !== k || Math.random() < 0.35); if (!v.length) v = [k]; return v[Math.floor(Math.random()*v.length)]; };
  const TEILE = {"brokkoli-roeschen":[["brokkoli-roeschen-teil1",0.59],["brokkoli-roeschen-teil2",0.58],["brokkoli-roeschen-teil3",0.56]],"cashew-bruch":[["cashew-bruch-teil1",0.47],["cashew-bruch-teil2",0.7],["cashew-bruch-teil3",0.42]],"cashew":[["cashew-teil1",0.51],["cashew-teil2",0.7],["cashew-teil3",0.49]],"chili":[["chili-teil1",0.72],["chili-teil2",0.7]],"kichererbsen":[["kichererbsen-teil1",0.38],["kichererbsen-teil2",0.38],["kichererbsen-teil3",0.39],["kichererbsen-teil4",0.53],["kichererbsen-teil5",0.37],["kichererbsen-teil6",0.37]],"knoblauch-zehen":[["knoblauch-zehen-teil1",0.62],["knoblauch-zehen-teil2",0.64],["knoblauch-zehen-teil3",0.46]],"knoblauch":[["knoblauch-teil1",0.84],["knoblauch-teil2",0.39],["knoblauch-teil3",0.38]],"koriander-blaetter":[["koriander-blaetter-teil1",0.58],["koriander-blaetter-teil2",0.57],["koriander-blaetter-teil3",0.58]],"minze-blaetter":[["minze-blaetter-teil1",0.7],["minze-blaetter-teil2",0.72]],"paprika-streifen":[["paprika-streifen-teil1",0.46],["paprika-streifen-teil2",0.55],["paprika-streifen-teil3",0.45],["paprika-streifen-teil4",0.54]],"radieschen":[["radieschen-teil1",0.73],["radieschen-teil2",0.68]],"galgant":[["galgant-teil1",0.83],["galgant-teil2",0.39],["galgant-teil3",0.4]],"erdbeere":[["erdbeere-teil1",0.61],["erdbeere-teil2",0.55],["erdbeere-teil3",0.57]],"banane":[["banane-teil1",0.56],["banane-teil2",0.62],["banane-teil3",0.55]],"korianderwurzel":[["korianderwurzel-teil1",0.72],["korianderwurzel-teil2",0.69]],"zitronengras":[["zitronengras-teil1",0.8],["zitronengras-teil2",0.43],["zitronengras-teil3",0.42]],"apfel":[["apfel-teil1",0.48],["apfel-teil2",0.88]],"karotte-schnitt":[["karotte-schnitt-1",0.36],["karotte-schnitt-2",0.43],["karotte-schnitt-3",0.34],["karotte-schnitt-4",0.42],["karotte-schnitt-5",0.38],["karotte-schnitt-6",0.32],["karotte-schnitt-7",0.38]],"suesskartoffel-schnitt":[["suesskartoffel-schnitt-1",0.31],["suesskartoffel-schnitt-2",0.46],["suesskartoffel-schnitt-3",0.33],["suesskartoffel-schnitt-4",0.31],["suesskartoffel-schnitt-5",0.49],["suesskartoffel-schnitt-6",0.49]],"zwiebel-schnitt":[["zwiebel-schnitt-1",0.31],["zwiebel-schnitt-2",0.48],["zwiebel-schnitt-3",0.31],["zwiebel-schnitt-4",0.36],["zwiebel-schnitt-5",0.45],["zwiebel-schnitt-6",0.38],["zwiebel-schnitt-7",0.32]],"paprika-schnitt":[["paprika-schnitt-1",0.39],["paprika-schnitt-2",0.36],["paprika-schnitt-3",0.39],["paprika-schnitt-4",0.39],["paprika-schnitt-5",0.38],["paprika-schnitt-6",0.39],["paprika-schnitt-7",0.34]],"zucchini-schnitt":[["zucchini-schnitt-1",0.38],["zucchini-schnitt-2",0.34],["zucchini-schnitt-3",0.44],["zucchini-schnitt-4",0.44],["zucchini-schnitt-5",0.4],["zucchini-schnitt-6",0.44]],"kartoffel-schnitt":[["kartoffel-schnitt-1",0.44],["kartoffel-schnitt-2",0.38],["kartoffel-schnitt-3",0.4],["kartoffel-schnitt-4",0.45],["kartoffel-schnitt-5",0.41],["kartoffel-schnitt-6",0.36]],"brokkoli-schnitt":[["brokkoli-schnitt-1",0.46],["brokkoli-schnitt-2",0.47],["brokkoli-schnitt-3",0.25],["brokkoli-schnitt-4",0.33],["brokkoli-schnitt-5",0.47],["brokkoli-schnitt-6",0.42]],"bohnen-schnitt":[["bohnen-schnitt-1",0.35],["bohnen-schnitt-2",0.44],["bohnen-schnitt-3",0.44],["bohnen-schnitt-4",0.37],["bohnen-schnitt-5",0.45],["bohnen-schnitt-6",0.38]],"gurke-schnitt":[["gurke-schnitt-1",0.35],["gurke-schnitt-2",0.36],["gurke-schnitt-3",0.39],["gurke-schnitt-4",0.36],["gurke-schnitt-5",0.39],["gurke-schnitt-6",0.38],["gurke-schnitt-7",0.4]],"champignon-schnitt":[["champignon-schnitt-1",0.55],["champignon-schnitt-2",0.39],["champignon-schnitt-3",0.34],["champignon-schnitt-4",0.37],["champignon-schnitt-5",0.37],["champignon-schnitt-6",0.33]],"tomate-schnitt":[["tomate-schnitt-1",0.35],["tomate-schnitt-2",0.32],["tomate-schnitt-3",0.33],["tomate-schnitt-4",0.33],["tomate-schnitt-5",0.34],["tomate-schnitt-6",0.3],["tomate-schnitt-7",0.34],["tomate-schnitt-8",0.33],["tomate-schnitt-9",0.37]],"rotkohl-schnitt":[["rotkohl-schnitt-1",0.25],["rotkohl-schnitt-2",0.32],["rotkohl-schnitt-3",0.31],["rotkohl-schnitt-4",0.37],["rotkohl-schnitt-5",0.27],["rotkohl-schnitt-6",0.3],["rotkohl-schnitt-7",0.3],["rotkohl-schnitt-8",0.27],["rotkohl-schnitt-9",0.21]],"spitzkohl-schnitt":[["spitzkohl-schnitt-1",0.2],["spitzkohl-schnitt-2",0.28],["spitzkohl-schnitt-3",0.36],["spitzkohl-schnitt-4",0.38],["spitzkohl-schnitt-5",0.33],["spitzkohl-schnitt-6",0.38],["spitzkohl-schnitt-7",0.37],["spitzkohl-schnitt-8",0.35]]};
  const SKALA = {"chili-ring-1":0.5,"chili-ring-2":0.5,"fruehlingszwiebel-ring-1":0.42,"fruehlingszwiebel-ring-2":0.42,"fruehlingszwiebel-ring-3":0.42,"fruehlingszwiebel-ring-4":0.42,"fruehlingszwiebel-stueck-1":0.45,"fruehlingszwiebel-stueck-2":0.45,"fruehlingszwiebel-stueck-3":0.45,"knoblauch-scheibe":0.55,"zitronengras-ring-1":0.6,"kokos-flocken":0.9,"sesam-streu":1.1,"erdnuss-kern-1":0.55,"erdnuss-kern-2":0.55,"erdnuss-kern-3":0.55,"erdnuss-offen":0.85,"erdnuss-schale-1":0.8,"erdnuss-schale-2":0.8};
  const OHNE_GRUNDBILD = new Set(["sesam"]);
  /* Felix, 20.12.2026: eine ganze Karotte sieht albern aus → wuchtige ganze Stücke nur klein und eher im Hintergrund */
  const WUCHTIG = new Set(["karotte","zucchini","gurke","suesskartoffel","kartoffel","zwiebel","korianderwurzel","zitronengras-teil1","orange","ananas"]);
  const waehle = k => { let d = ING_FILES.includes(k) ? form(k) : "koriander", sk = SKALA[d] || 1;
    if (OHNE_GRUNDBILD.has(d)) d = FORMEN[d][0], sk = SKALA[d] || 1;
    if (TEILE[d]) { const t = TEILE[d][Math.floor(Math.random()*TEILE[d].length)]; d = t[0]; sk = /-schnitt-/.test(d) ? 0.72 + t[1]*0.6 : Math.max(0.5, t[1] * 1.3); }
    return [d, sk]; };
  const ING_FILES = ["kartoffel-schnitt","brokkoli-schnitt","bohnen-schnitt","gurke-schnitt","champignon-schnitt","tomate-schnitt","rotkohl-schnitt","spitzkohl-schnitt","karotte-schnitt","suesskartoffel-schnitt","zwiebel-schnitt","paprika-schnitt","zucchini-schnitt","sesam","chili-ring-1","chili-ring-2","fruehlingszwiebel-ring-1","fruehlingszwiebel-ring-2","fruehlingszwiebel-ring-3","fruehlingszwiebel-ring-4","fruehlingszwiebel-stueck-1","fruehlingszwiebel-stueck-2","fruehlingszwiebel-stueck-3","knoblauch-scheibe","zitronengras-ring-1","kaffir-blaetter","limette-haelfte","kokos-flocken","sesam-streu","korianderwurzel","zitronengras","apfel","galgant","erdbeere","banane","erdnuss-offen","erdnuss-schale-1","erdnuss-schale-2","erdnuss-kern-1","erdnuss-kern-2","erdnuss-kern-3","brokkoli-roeschen","cashew-bruch","chili-ringe","edamame-schote","erdnuss-gehackt","fruehlingszwiebel-ganz","gurke-stifte","ingwer-stifte","karotte-streifen","kartoffel-wuerfel","knoblauch-zehen","kokos-raspeln","koriander-blaetter","limette-scheibe","mango-wuerfel","minze-blaetter","paprika-streifen","rotkohl-streifen","spitzkohl-streifen","tomate-halb","zwiebel-ringe","ananas","blumenkohl","bohnen","brokkoli","cashew","champignon","chili","edamame","ei","erbsen","erdnuss","fruehlingszwiebel","gurke","ingwer","kaffir","karotte","kartoffel","kichererbsen","knoblauch","kokos","koriander","limette","limette-spalte","mango","minze","nori","orange","paprika","radieschen","rotkohl","spinat","spitzkohl","suesskartoffel","tomate","zucchini","zwiebel"];

  /* ---------- Gerichte (Texte von der Speisekarte) ---------- */
  const DISHES = {
    reis: [
      {name:"Orange Chicken", img:"orange-chicken.webp", tags:["vegetarisch möglich"], desc:"In fruchtig süß-saurer Orangensoße gebratenes Wokgemüse aus Brokkoli, Paprika und Karotten. Dazu knuspriges Hähnchen oder Crispy Tofu.", ing:["orange","brokkoli","paprika","karotte","orange","brokkoli"]},
      {name:"Hoisin Chicken", img:"hoisin-chicken.webp", tags:["vegan möglich","enthält Cashewnüsse"], desc:"Knackiges Wokgemüse aus Brokkoli, Paprika und Zwiebeln mit gerösteten Cashewnüssen in aromatischer Hoisinsauce. Mit knusprigem Hähnchen oder Crispy Tofu.", ing:["brokkoli","paprika","zwiebel","cashew","brokkoli","paprika"]},
      {name:"Chicken Manchurian", img:"chicken-manchurian.webp", tags:["vegetarisch möglich","mild würzig"], desc:"Würziges Fried Chicken mit knackiger Paprika in süß-säuerlicher Soße. Vegetarisch mit frittierten Blumenkohlröschen.", ing:["paprika","blumenkohl","paprika","blumenkohl"]},
      {name:"Pineapple Fried Rice", img:"pineapple-fried-rice.webp", tags:["vegan möglich"], desc:"Jasmin-Curryreis mit Karotte, Frühlingszwiebeln, Ananas und Gurke, dazu ein Spritzer Limette. Mit Hähnchen oder Crispy Tofu.", ing:["ananas","karotte","fruehlingszwiebel","gurke","limette-spalte","ananas"]},
      {name:"Veggie Bowl Hanoi", img:"veggie-bowl-hanoi.webp", tags:["vegan","enthält Erdnüsse"], desc:"Jasminreis mit veganen 5-Spice-Hackbällchen, frischen Kräutern, Erdnuss-Sesamsoße, Hoisinsoße, Karotte, Edamame, Radieschen, Gurke und Pickles.", ing:["sesam","edamame","karotte","gurke","radieschen","erdnuss","koriander"]},
      {name:"Creamy Cajun Chicken", img:"creamy-cajun-chicken.webp", tags:["vegetarisch möglich","feurig scharf"], desc:"Hähnchen in Kokosmilch mit Cajun-Gewürzen, Kaffirlimettenblättern, Spinat und Cherrytomaten. Dazu Jasminreis.", ing:["kokos","kaffir","spinat","tomate","kokos","kaffir"]},
      {name:"Pork Adobo", img:"pork-adobo.webp", tags:["würzig aromatisch"], desc:"Philippinischer Klassiker: in Sojasoße und Essig geschmorter Schweinenacken mit Kartoffeln und Zwiebeln. Dazu Jasminreis.", ing:["kartoffel","zwiebel","kartoffel","zwiebel"]}
    ],
    curry: [
      {name:"Grünes Thai Curry", img:"gruenes-thai-curry.webp", tags:["vegan möglich","feurig"], desc:"Feuriges Thai Curry mit Zucchini, grünen Bohnen und Karotten. Mit Hähnchen oder vegan mit Süßkartoffeln.", ing:["zucchini","bohnen","karotte","suesskartoffel","zucchini","bohnen"]},
      {name:"Gelbes Thai Curry", img:"gelbes-thai-curry.webp", tags:["vegan möglich","mild"], desc:"Mildes südthailändisches Curry mit Kartoffeln, Zwiebeln und Karotten. Mit Hähnchen oder Süßkartoffeln.", ing:["kartoffel","zwiebel","karotte","suesskartoffel","kartoffel","zwiebel"]},
      {name:"Panang Thai Curry", img:"panang-thai-curry.webp", tags:["vegan möglich","pikant"], desc:"Pikantes Curry mit grünen Bohnen, Karotten, Brokkoli und Kaffirlimettenblättern.", ing:["bohnen","karotte","brokkoli","kaffir","bohnen","karotte"]},
      {name:"Massaman Thai Curry", img:"massaman-thai-curry.webp", tags:["vegan möglich"], desc:"Würziges, leicht pikantes Curry mit Kokosmilch, Kartoffeln, Zwiebeln und Karotten.", ing:["kokos","kartoffel","zwiebel","karotte","kokos","kartoffel"]},
      {name:"Nepalesisches Pilzcurry", img:"nepalesisches-pilzcurry.webp", tags:["vegan möglich","mild"], desc:"Mildes, fein gewürztes Curry mit Champignons, Erbsen und Tomatenstücken.", ing:["champignon","erbsen","tomate","champignon","erbsen","tomate"]},
      {name:"Java Curry", img:"java-curry.webp", tags:["vegan möglich","cremig"], desc:"Kichererbsencurry mit Jasminreis, Limettenschnitz und frischem Koriander. Leicht, aber mit Charakter.", ing:["paprika","kichererbsen","limette-spalte","koriander","paprika","paprika","kichererbsen"]},
      {name:"Japanisches Curry", img:"japanisches-curry.webp", tags:["vegan möglich"], desc:"Curry auf japanische Art mit Kartoffeln, Zwiebeln und Karotte in cremiger Currysauce. Mit panierter Hähnchenbrust oder veganem Hack, dazu Jasminreis.", ing:["kartoffel","zwiebel","karotte","kartoffel","zwiebel","karotte"]}
    ],
    nudeln: [
      {name:"Pad Thai", img:"pad-thai.webp?v=2", tags:["vegetarisch möglich","enthält Ei"], desc:"Reisbandnudeln in Pearls Pad-Thai-Sauce mit Karotte, Frühlingszwiebeln und Ei. Mit Hähnchen oder Crispy Tofu.", ing:["karotte","fruehlingszwiebel","erdnuss","limette-spalte","chili","erdnuss"]},
      {name:"Yakisoba", img:"yakisoba.webp", tags:["vegan möglich"], desc:"In Ingwer und Knoblauch gebratene Ramennudeln mit Spitzkohl, Frühlingszwiebeln und Karotte.", ing:["ingwer","knoblauch","spitzkohl","fruehlingszwiebel","karotte","ingwer"]},
      {name:"Kimchi Udonnudeln", img:"kimchi-bacon-udon.webp", tags:["vegetarisch möglich","feurig scharf"], desc:"Udonnudeln in Gochujang-Soße mit Kimchi, Frühlingszwiebeln, Nori und Spitzkohlsalat.", ing:["fruehlingszwiebel","nori","spitzkohl","fruehlingszwiebel","nori","spitzkohl"]},
      {name:"Ma Yi Shang Shu", img:"ma-yi-shang-shu.webp", tags:["vegan möglich","pikant"], desc:"Glasnudeln mit Doubanjiang, Paprika und Frühlingszwiebeln, dazu Gurke und Sichuan-Chiliöl.", ing:["paprika","fruehlingszwiebel","gurke","chili","paprika","fruehlingszwiebel"]},
      {name:"Sichuan Beef Noodles", img:"sichuan-beef-noodles.webp", tags:["vegetarisch möglich","leicht scharf"], desc:"In leicht scharfer Soße angebratene Nudeln mit klassischem Wokgemüse, Ingwer und Knoblauch. Mit Rindfleisch, Hähnchen oder Tofu.", ing:["ingwer","knoblauch","brokkoli","paprika","zwiebel","fruehlingszwiebel","chili"]}
    ],
    salate: [
      {name:"Thailändischer Glasnudelsalat", img:"thailaendischer-glasnudelsalat.webp", tags:["vegan möglich"], desc:"Erfrischender Salat mit Glasnudeln, Rotkohl, Karottenstreifen, Paprika, Frühlingszwiebeln, frischer Minze und Koriander. Mit gebratenem Hähnchen oder Crispy Tofu.", ing:["rotkohl","karotte","paprika","fruehlingszwiebel","minze","koriander"]},
      {name:"Soba Nudelsalat", img:"soba-nudelsalat.webp", tags:["vegan möglich","kräftig mit Knoblauch"], desc:"Japanische Buchweizennudeln mit Karottenstreifen, Tomaten, Gurken und Edamame in Ponzudressing. Mit Hähnchen oder Crispy Tofu.", ing:["karotte","tomate","gurke","edamame","knoblauch","karotte"]},
      {name:"Ramennudelsalat mit Sesamdressing", img:"ramennudelsalat.webp", tags:["vegetarisch möglich"], desc:"Ramennudeln in Sesamdressing mit Rotkohl, Salat, Karottenstreifen, Tomaten und Gurken. Mit Hähnchen oder Crispy Tofu, auf Wunsch mit Ei.", ing:["sesam","rotkohl","karotte","tomate","gurke","ei","rotkohl"]},
      {name:"Bun Bun Salat", img:"bun-bun-salat.webp", tags:["vegan möglich","mild würzig"], desc:"Reisnudeln mit Karottenstreifen, Babyspinat, Cocktailtomaten, Gurken, roten Zwiebeln und Minze. Mit gezupfter Hähnchenbrust oder veganem Hack.", ing:["karotte","spinat","tomate","gurke","zwiebel","minze"]},
      {name:"Indonesische Glasnudelsuppe", img:"indonesische-glasnudelsuppe.webp", tags:["pikant"], desc:"Pikante Hühnersuppe mit gezupftem Hähnchenfleisch, Champignons, Paprika, Mu-Err-Pilzen und Glasnudeln.", ing:["champignon","paprika","champignon","paprika"]},
      {name:"Tom Kha Gai", img:"tom-kha-gai.webp", tags:["mit Huhn"], desc:"Brühe aus Kokosmilch und Hühnerbrühe mit Hähnchenbrustfilet, Champignons, roten Zwiebeln, Korianderwurzel, Zitronengras, Galgant, Kaffirlimettenblättern und Limettensaft. Dazu Reisbandnudeln.", ing:["galgant","zitronengras","korianderwurzel","kokos","champignon","zwiebel","kaffir","limette-spalte"]}
    ],
    snacks: [
      {name:"Mango Sticky Rice", img:"mango-sticky-rice.webp?v=2", tags:["Dessert","vegan"], desc:"Das bekannteste thailändische Dessert: selbstgemachter Sticky Rice mit süß-salziger Kokossoße und Flugmango. Nicht zu süß.", ing:["sesam","mango","kokos","mango","kokos"]},
      {name:"Süße Sommerrollen", img:"suesse-sommerrollen.webp", tags:["Dessert"], desc:"Reispapierrollen mit frischem Obst wie Erdbeere, Banane und Apfel, dazu ein cremiger Dip.", ing:["erdbeere","banane","apfel","mango","minze","erdbeere"]},
      {name:"Vietnamesische Sommerrollen", img:"sommerrollen.webp?v=2", tags:["vegan","enthält Erdnüsse"], desc:"In Reispapier gewickeltes frisches Gemüse, dazu ein selbstgemachter Hoisin-Erdnussdip.", ing:["karotte","gurke","rotkohl","minze","koriander","erdnuss"]},
      {name:"Frühlingsrollen", img:"fruehlingsrollen.webp", tags:["vegan möglich"], desc:"Selbstgemachte Frühlingsrollen mit Glasnudeln, gemischtem Hackfleisch, Karotten, Mu-Err, Frühlingszwiebeln und Spitzkohl. Dazu Sweet Chili Sauce. Vegan ohne Hackfleisch.", ing:["karotte","fruehlingszwiebel","spitzkohl","chili","karotte"]},
      {name:"Korean Loaded Fries", img:"korean-loaded-fries.webp?v=2", tags:["mit Rinderhack"], desc:"Fries mit koreanisch gewürztem Rinderhack, selbstgemachter Cheddarsoße, Gochujang-Mayo und Pickles. Koriander und Chili optional.", ing:["koriander","chili","koriander","chili"]}
    ]
  };
  /* Felix, 20.12.2026: Gewürzstaub in den Farben des Gerichts, Kokosmilchwelle bei Gerichten mit Kokosmilch oder cremigem Dip.
     [Staub 1, Staub 2, Welle?] – Bilder in img/gerichte/deko/ (staub-*.webp, welle-*.webp) */
  const DEKO = {"Orange Chicken":["orange","kurkuma"],"Hoisin Chicken":["braun","sesam"],"Chicken Manchurian":["chili","orange"],"Pineapple Fried Rice":["kurkuma","gruen"],"Veggie Bowl Hanoi":["gruen","sesam"],"Creamy Cajun Chicken":["chili","orange","weiss"],"Pork Adobo":["braun","sesam"],
    "Grünes Thai Curry":["gruen","kokos"],"Gelbes Thai Curry":["kurkuma","kokos"],"Panang Thai Curry":["chili","orange"],"Massaman Thai Curry":["braun","kurkuma","weiss"],"Nepalesisches Pilzcurry":["orange","chili"],"Java Curry":["kurkuma","gruen"],"Japanisches Curry":["kurkuma","braun"],
    "Pad Thai":["sesam","chili"],"Yakisoba":["braun","gruen"],"Kimchi Udonnudeln":["chili","orange"],"Ma Yi Shang Shu":["chili","braun"],"Sichuan Beef Noodles":["chili","braun"],
    "Thailändischer Glasnudelsalat":["gruen","chili"],"Soba Nudelsalat":["gruen","sesam"],"Ramennudelsalat mit Sesamdressing":["sesam","gruen","creme"],"Bun Bun Salat":["gruen","orange"],"Indonesische Glasnudelsuppe":["kurkuma","chili"],"Tom Kha Gai":["gruen","kokos","weiss"],
    "Mango Sticky Rice":["kurkuma","kokos","weiss"],"Süße Sommerrollen":["beere","kurkuma","weiss"],"Vietnamesische Sommerrollen":["gruen","orange"],"Frühlingsrollen":["chili","orange"],"Korean Loaded Fries":["chili","kurkuma"]};
  const DEKO_RGB = {kurkuma:"255,196,70",chili:"222,62,40",orange:"246,142,52",gruen:"150,192,82",kokos:"255,244,226",sesam:"236,206,152",braun:"176,108,60",beere:"238,84,112"};
  const CAT_LABEL = {reis:"Reisgerichte", curry:"Currys", nudeln:"Nudelgerichte", salate:"Suppen & Salate", snacks:"Süßes & Snacks"};

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function init(root){
    const base = root.getAttribute("data-img-base") || "img/gerichte/freigestellt/";
    const ingBase = root.getAttribute("data-ing-base") || "img/gerichte/zutaten/";
    // data-only="Name|Name|…": nur diese Gerichte zeigen (z. B. die Catering-Auswahl im Preisrechner)
    const only = (root.getAttribute("data-only") || "").split("|").map(t=>t.trim()).filter(Boolean);
    const data = {};
    Object.keys(DISHES).forEach(k=>{ const l = only.length ? DISHES[k].filter(d=>only.includes(d.name)) : DISHES[k]; if(l.length) data[k] = l; });
    const cats = Object.keys(CAT_LABEL).filter(k=>data[k]);
    let cat = root.getAttribute("data-start"); if(!data[cat]) cat = cats[0];
    let idx = 0, busy = false;

    root.innerHTML = `
      <div class="fk-tabs" role="tablist" aria-label="Gerichte-Kategorie">
        ${cats.map(k=>`<button type="button" role="tab" class="fk-tab" data-cat="${k}" aria-selected="${k===cat}">${CAT_LABEL[k]}</button>`).join("")}
      </div>
      <div class="fk-stage" aria-roledescription="Karussell" aria-label="Gerichte">
        <div class="fk-deko" aria-hidden="true"></div>
        <div class="fk-orbit fk-orbit--back" aria-hidden="true"></div>
        <div class="fk-orbit" aria-hidden="true"></div>
        <button type="button" class="fk-nav fk-prev" aria-label="Vorheriges Gericht">‹</button>
        <div class="fk-track"></div>
        <button type="button" class="fk-nav fk-next" aria-label="Nächstes Gericht">›</button>
      </div>
      <div class="fk-info" aria-live="polite"></div>
      <div class="fk-dots" role="group" aria-label="Gericht wählen"></div>`;

    const stage = root.querySelector(".fk-stage"), track = root.querySelector(".fk-track"),
          orbit = root.querySelector(".fk-orbit:not(.fk-orbit--back)"), orbitBack = root.querySelector(".fk-orbit--back"), info = root.querySelector(".fk-info"), dots = root.querySelector(".fk-dots");

    const deko = root.querySelector(".fk-deko"), dekoBase = root.getAttribute("data-deko-base") || base.replace(/freigestellt\/?$/, "") + "deko/";
    let dekoDir = 1, dekoName = null;
    function setDeko(d){
      if(d.name === dekoName) return; dekoName = d.name;
      const cfg = DEKO[d.name] || ["orange","chili"];
      stage.style.setProperty("--fk-g1", DEKO_RGB[cfg[0]]); stage.style.setProperty("--fk-g2", DEKO_RGB[cfg[1]]);
      deko.querySelectorAll(".fk-dk").forEach(el=>{ el.classList.remove("is-in"); el.classList.add("is-out"); setTimeout(()=>el.remove(), 700); });
      const r0 = Math.random()*360, lage = [[`staub-${cfg[0]}`, "fk-dk--staub", r0, .9], [`staub-${cfg[1]}`, "fk-dk--staub", r0 + 150 + Math.random()*50, .72]];
      if(cfg[2]) lage.push([`welle-${cfg[2]}`, "fk-dk--welle", r0 + 240 + Math.random()*40, 1]);
      lage.forEach(([file, cls, r, o], i)=>{
        const w = document.createElement("div"); w.className = "fk-dk " + cls;
        w.style.cssText = `--r:${r.toFixed(0)}deg;--sw:${40*dekoDir}deg;--o:${o};--dl:${(-i*4.3).toFixed(1)}s`;
        w.innerHTML = `<img src="${dekoBase + file}.webp" alt="" decoding="async" draggable="false">`;
        deko.appendChild(w); void w.offsetWidth; w.classList.add("is-in");
      });
    }

    // Teller: vorheriger, aktueller, nächster
    function list(){ return data[cat]; }
    function at(i){ const l = list(); return l[(i % l.length + l.length) % l.length]; }
    function plate(d, cls){ return `<figure class="fk-plate ${cls}"><img src="${base+d.img}" alt="${esc(d.name)}" draggable="false" loading="lazy" decoding="async"></figure>`; }
    function drawTrack(){
      track.innerHTML = plate(at(idx-1),"is-prev") + plate(at(idx),"is-cur") + plate(at(idx+1),"is-next");
      const d = at(idx);
      info.innerHTML = `<h3 class="fk-name">${esc(d.name)}</h3><div class="fk-tags">${d.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div><p class="fk-desc">${esc(d.desc)}</p><div class="fk-actions"></div>`;
      root.dispatchEvent(new CustomEvent("fk:dish", {bubbles:true, detail:{name:d.name, actions: info.querySelector(".fk-actions")}}));
      setDeko(d);
      dots.innerHTML = list().map((x,i)=>`<button type="button" class="fk-dot" aria-label="${esc(x.name)}" aria-current="${i===((idx%list().length)+list().length)%list().length}"></button>`).join("");
    }

    /* ---------- Zutaten-Partikel ----------
       Natürlicher verteilt (Felix 19.12.2026): zufällige Winkel mit Mindestabstand, unterschiedliche
       Abstände und Größen, ein Teil liegt hinter dem Teller, jede Zutat treibt in ihrem eigenen Tempo. */
    let parts = [], last = 0, W = 0, H = 0;
    function measure(){ const r = stage.getBoundingClientRect(); W = r.width; H = r.height; }
    const rnd = (a, b) => a + Math.random()*(b - a);
    function auswahl(d){
      const uniq = [...new Set(d.ing)]; if(!uniq.length) return [];
      const n = Math.max(uniq.length, uniq.length >= 3 ? 11 : 8);
      const list = uniq.slice(); while(list.length < n) list.push(d.ing[Math.floor(Math.random()*d.ing.length)]);   // doppelt genannte Zutaten kommen häufiger
      for(let i = list.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
      return list;
    }
    function spawn(d, phase){
      const list = auswahl(d), n = list.length, off = Math.random()*Math.PI*2;
      return list.map((k,i)=>{
        // Größen gemischt: wenige große Stücke, viele mittlere, ein paar kleine Krümel (Felix 19.12.2026: heterogener)
        const [datei, skala] = waehle(k), wuchtig = WUCHTIG.has(datei);
        const r = Math.random(), tier = r < (wuchtig ? 0 : 0.14) ? "gross" : r < (wuchtig ? 0.35 : 0.52) ? "mittel" : "klein";
        const far = wuchtig ? Math.random() < 0.7 : tier === "klein" ? Math.random() < 0.5 : tier === "mittel" ? Math.random() < 0.25 : false;
        const el = document.createElement("img");
        el.className = "fk-ing" + (far ? " is-far" : ""); el.alt = ""; el.decoding = "async"; el.draggable = false;
        el.src = ingBase + datei + ".webp";
        (far ? orbitBack : orbit).appendChild(el);
        const p = {
          el, far, ar: 1,
          a: off + (i + rnd(0.15, 0.85)) / n * Math.PI*2,           // je Sektor ein zufälliger Platz → nie Klumpen, nie Raster
          ring: far ? rnd(0.8, 1.08) : tier === "gross" ? rnd(0.86, 0.98) : rnd(0.72, 1.04),
          size: skala * (tier === "gross" ? rnd(0.17, 0.22) : tier === "mittel" ? rnd(0.11, 0.15) : rnd(0.06, 0.09)),
          flip: Math.random() < 0.5 ? -1 : 1,
          fx: `brightness(${rnd(far ? 0.72 : 0.9, far ? 0.85 : 1.08).toFixed(2)}) saturate(${rnd(0.88, 1.15).toFixed(2)})${far ? ` blur(${rnd(0.8, 2).toFixed(1)}px)` : ""} drop-shadow(0 ${far ? 5 : 10}px ${far ? 7 : 12}px rgba(0,0,0,.5))`,
          drift: rnd(0.02, 0.07) * (Math.random() < 0.5 ? -1 : 1),  // eigenes Tempo und eigene Richtung
          spin: rnd(4, 18) * (Math.random() < 0.5 ? -1 : 1), rot: rnd(0, 360),
          fb: rnd(0.6, 1.3), fr: rnd(0.25, 0.6), ph: rnd(0, 6.28), ph2: rnd(0, 6.28), tt: 0,
          delay: phase === "in" ? rnd(0, 0.28) : 0,
          t: phase === "in" ? 0 : 1, state: phase, dir: 1
        };
        el.addEventListener("load", ()=>{ if(el.naturalWidth) p.ar = Math.min(2.4, Math.max(0.45, el.naturalWidth/el.naturalHeight)); }, {once:true});
        return p;
      });
    }
    function swapIngredients(dir){
      parts.forEach(p=>{ p.state = "out"; p.t = 1; p.dir = dir; p.delay = rnd(0, 0.12); });
      parts = parts.concat(spawn(at(idx), "in"));
      kick();
    }
    function frame(ts){
      const dt = Math.min(0.05, (ts - (last||ts))/1000); last = ts;
      const cx = W/2, cy = H/2, R = Math.min(W, H)/2;
      parts = parts.filter(p=>{
        p.tt += dt;
        if(p.delay > 0){ p.delay -= dt; if(p.state === "in"){ p.el.style.opacity = 0; return true; } }
        else if(p.state === "in"){ p.t = Math.min(1, p.t + dt*1.5); if(p.t >= 1) p.state = "idle"; }
        else if(p.state === "out"){ p.t -= dt*2.2; if(p.t <= 0){ p.el.remove(); return false; } }
        const e = p.t*p.t*(3-2*p.t);
        const moving = p.state !== "idle";
        const whirl = moving ? (1-e)*3.6*p.dir : 0;
        p.a += dt*(p.drift + (moving ? 2.2*p.dir : 0));
        p.rot += dt*(p.spin + (moving ? 220*p.dir : 0));
        const breathe = 1 + Math.sin(p.tt*p.fr + p.ph)*0.035;
        const rr = R * p.ring * breathe * (p.state === "out" ? 1 + (1-e)*0.6 : 0.3 + 0.7*e);
        const ang = p.a + whirl;
        const x = cx + Math.cos(ang)*rr + Math.sin(p.tt*p.fb + p.ph2)*R*0.012;
        const y = cy + Math.sin(ang)*rr*0.9 + Math.sin(p.tt*p.fb*1.3 + p.ph)*R*0.018;
        const s = R*p.size*2*(0.45 + 0.55*e), L = s*Math.min(Math.sqrt(Math.max(p.ar, 1/p.ar)), 1.25), w = p.ar >= 1 ? L : L*p.ar, h = p.ar >= 1 ? L/p.ar : L;   // längste Seite begrenzt
        const tilt = Math.sin(p.tt*0.7 + p.ph)*6;
        p.el.style.cssText = `width:${w}px;height:${h}px;transform:translate(${x-w/2}px,${y-h/2}px) rotate(${p.rot + tilt}deg) scaleX(${p.flip});filter:${p.fx};opacity:${p.far ? e*0.75 : e}`;
        return true;
      });
      if(!reduce && visible) requestAnimationFrame(frame); else running = false;
    }
    let visible = true, running = false;
    function kick(){ if(!reduce && visible && !running){ running = true; last = 0; requestAnimationFrame(frame); } }
    function placeStatic(){
      measure(); last = 0;
      parts.forEach(p=>p.el.remove()); parts = spawn(at(idx), "idle");
      parts.forEach(p=>{ p.t = 1; });
      frame(performance.now());
    }

    /* ---------- Bedienung ---------- */
    function go(step){
      if(busy) return; busy = true;
      track.classList.remove("go-next","go-prev"); void track.offsetWidth;
      track.classList.add(step > 0 ? "go-next" : "go-prev");
      setTimeout(()=>{
        idx += step; dekoDir = step > 0 ? 1 : -1; track.classList.remove("go-next","go-prev"); drawTrack();
        if(reduce) placeStatic(); else swapIngredients(step > 0 ? 1 : -1);
        busy = false;
      }, reduce ? 0 : 380);
    }
    function setCat(k){
      if(k === cat) return; cat = k; idx = 0;
      root.querySelectorAll(".fk-tab").forEach(b=>b.setAttribute("aria-selected", b.dataset.cat === k));
      drawTrack();
      if(reduce) placeStatic(); else swapIngredients(1);
    }
    root.querySelector(".fk-prev").addEventListener("click", ()=>go(-1));
    root.querySelector(".fk-next").addEventListener("click", ()=>go(1));
    root.querySelector(".fk-tabs").addEventListener("click", e=>{ const b = e.target.closest("[data-cat]"); if(b) setCat(b.dataset.cat); });
    dots.addEventListener("click", e=>{
      const b = e.target.closest(".fk-dot"); if(!b) return;
      const i = [...dots.children].indexOf(b), cur = ((idx%list().length)+list().length)%list().length;
      if(i !== cur){ idx += i - cur - (i > cur ? 1 : -1); go(i > cur ? 1 : -1); }
    });
    stage.tabIndex = 0;
    stage.addEventListener("keydown", e=>{ if(e.key==="ArrowRight"){ e.preventDefault(); go(1); } if(e.key==="ArrowLeft"){ e.preventDefault(); go(-1); } });

    // Wischen
    let sx = null, sy = null, dx = 0, dragging = false;
    stage.addEventListener("pointerdown", e=>{ if(e.target.closest(".fk-nav")) return; sx = e.clientX; sy = e.clientY; dx = 0; dragging = false; });
    stage.addEventListener("pointermove", e=>{
      if(sx === null) return;
      dx = e.clientX - sx;
      if(!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - sy)){ dragging = true; try{ stage.setPointerCapture(e.pointerId); }catch(_){} }
      if(dragging) track.style.transform = `translateX(${dx*0.6}px)`;
    });
    const end = ()=>{ if(sx === null) return; track.style.transform = ""; if(dragging && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); sx = null; dragging = false; };
    stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);

    window.addEventListener("resize", measure);
    if("ResizeObserver" in window) new ResizeObserver(()=>{ measure(); if(reduce) placeStatic(); }).observe(stage);
    if("IntersectionObserver" in window) new IntersectionObserver(es=>{ visible = es[0].isIntersecting; if(visible){ measure(); kick(); } }).observe(stage);
    drawTrack(); measure();
    if(reduce) placeStatic(); else { parts = spawn(at(idx), "in"); kick(); }
  }

  function boot(){ document.querySelectorAll("[data-fk]").forEach(init); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* Red Lotus – Food-Karussell (Gerichte zum Durchwischen, Zutaten schwirren drumherum)
   Eingebunden über <section class="fk" data-fk data-img-base="img/gerichte/"> … </section>
   Keine Abhängigkeiten. Bei „Bewegung reduzieren“ liegen die Zutaten still um den Teller. */
(function(){
  "use strict";

  /* ---------- Zutaten: echte Foto-Ausschnitte aus unseren Gerichtfotos (img/gerichte/zutaten/) ---------- */
  const ING_FILES = ["tomate","tomate-2","tomate-3","knoblauch","knoblauch-2","edamame","edamame-2","chili","chili-2","chili-3","kraut","kraut-2","kraut-3","limette","limette-spalte","orange","orange-2","mango","mango-2","paprika","brokkoli","brokkoli-2"];

  /* ---------- Gerichte (Texte von der Speisekarte) ---------- */
  const DISHES = {
    reis: [
      {name:"Orange Chicken", img:"orange-chicken.webp", tags:["vegetarisch möglich"], desc:"In fruchtig süß-saurer Orangensoße gebratenes Wokgemüse aus Brokkoli, Paprika und Karotten. Dazu knuspriges Hähnchen oder Crispy Tofu.", ing:["orange","orange-2","brokkoli","paprika","kraut","orange"]},
      {name:"Hoisin Chicken", img:"hoisin-chicken.webp", tags:["vegan möglich","enthält Cashewnüsse"], desc:"Knackiges Wokgemüse aus Brokkoli, Paprika und Zwiebeln mit gerösteten Cashewnüssen in aromatischer Hoisinsauce. Mit knusprigem Hähnchen oder Crispy Tofu.", ing:["brokkoli","paprika","chili","kraut-2","brokkoli-2","knoblauch"]},
      {name:"Chicken Manchurian", img:"chicken-manchurian.webp", tags:["vegetarisch möglich","mild würzig"], desc:"Würziges Fried Chicken mit knackiger Paprika in süß-säuerlicher Soße. Vegetarisch mit frittierten Blumenkohlröschen.", ing:["paprika","chili","knoblauch","kraut","chili-2","paprika"]},
      {name:"Pineapple Fried Rice", img:"pineapple-fried-rice.webp", tags:["vegan möglich"], desc:"Jasmin-Curryreis mit Karotte, Frühlingszwiebeln, Ananas und Gurke, dazu ein Spritzer Limette. Mit Hähnchen oder Crispy Tofu.", ing:["limette-spalte","kraut","chili-2","limette","kraut-2","chili"]},
      {name:"Veggie Bowl Hanoi", img:"veggie-bowl-hanoi.webp", tags:["vegan","enthält Erdnüsse"], desc:"Jasminreis mit veganen 5-Spice-Hackbällchen, frischen Kräutern, Erdnuss-Sesamsoße, Hoisinsoße, Karotte, Edamame, Radieschen, Gurke und Pickles.", ing:["limette","edamame","kraut","edamame-2","limette-spalte","chili-3"]},
      {name:"Creamy Cajun Chicken", img:"creamy-cajun-chicken.webp", tags:["vegetarisch möglich","feurig scharf"], desc:"Hähnchen in Kokosmilch mit Cajun-Gewürzen, Kaffirlimettenblättern, Spinat und Cherrytomaten. Dazu Jasminreis.", ing:["tomate","chili","kraut","tomate-2","knoblauch","chili-2"]},
      {name:"Pork Adobo", img:"pork-adobo.webp", tags:["würzig aromatisch"], desc:"Philippinischer Klassiker: in Sojasoße und Essig geschmorter Schweinenacken mit Kartoffeln und Zwiebeln. Dazu Jasminreis.", ing:["knoblauch","knoblauch-2","chili","kraut","knoblauch","chili-3"]}
    ],
    curry: [
      {name:"Grünes Thai Curry", img:"gruenes-thai-curry.webp", tags:["vegan möglich","feurig"], desc:"Feuriges Thai Curry mit Zucchini, grünen Bohnen und Karotten. Mit Hähnchen oder vegan mit Süßkartoffeln.", ing:["chili","limette-spalte","kraut","chili-2","limette","kraut-2"]},
      {name:"Gelbes Thai Curry", img:"gelbes-thai-curry.webp", tags:["vegan möglich","mild"], desc:"Mildes südthailändisches Curry mit Kartoffeln, Zwiebeln und Karotten. Mit Hähnchen oder Süßkartoffeln.", ing:["limette-spalte","kraut","chili-2","limette","kraut-3","chili"]},
      {name:"Panang Thai Curry", img:"panang-thai-curry.webp", tags:["vegan möglich","pikant"], desc:"Pikantes Curry mit grünen Bohnen, Karotten, Brokkoli und Kaffirlimettenblättern.", ing:["brokkoli","chili","kraut","limette-spalte","chili-3","kraut-2"]},
      {name:"Massaman Thai Curry", img:"massaman-thai-curry.webp", tags:["vegan möglich"], desc:"Würziges, leicht pikantes Curry mit Kokosmilch, Kartoffeln, Zwiebeln und Karotten.", ing:["chili-2","kraut","limette-spalte","chili","knoblauch","kraut-3"]},
      {name:"Nepalesisches Pilzcurry", img:"nepalesisches-pilzcurry.webp", tags:["vegan möglich","mild"], desc:"Mildes, fein gewürztes Curry mit Champignons, Erbsen und Tomatenstücken.", ing:["tomate","kraut","knoblauch","tomate-2","chili","kraut-2"]},
      {name:"Java Curry", img:"java-curry.webp", tags:["vegan möglich","cremig"], desc:"Kichererbsencurry mit Jasminreis, Limettenschnitz und frischem Koriander. Leicht, aber mit Charakter.", ing:["limette-spalte","kraut","limette","kraut-2","chili","limette-spalte"]}
    ],
    nudeln: [
      {name:"Pad Thai", img:"pad-thai.webp", tags:["vegetarisch möglich","enthält Ei"], desc:"Reisbandnudeln in Pearls Pad-Thai-Sauce mit Karotte, Frühlingszwiebeln und Ei. Mit Hähnchen oder Crispy Tofu.", ing:["limette","chili","kraut","limette-spalte","chili-2","knoblauch"]},
      {name:"Yakisoba", img:"yakisoba.webp", tags:["vegan möglich"], desc:"In Ingwer und Knoblauch gebratene Ramennudeln mit Spitzkohl, Frühlingszwiebeln und Karotte.", ing:["knoblauch","kraut","chili","knoblauch-2","kraut-2","chili-2"]},
      {name:"Kimchi Udonnudeln", img:"kimchi-bacon-udon.webp", tags:["vegetarisch möglich","feurig scharf"], desc:"Udonnudeln in Gochujang-Soße mit Kimchi, Frühlingszwiebeln, Nori und Spitzkohlsalat.", ing:["chili","chili-2","knoblauch","chili-3","kraut","knoblauch-2"]},
      {name:"Ma Yi Shang Shu", img:"ma-yi-shang-shu.webp", tags:["vegan möglich","pikant"], desc:"Glasnudeln mit Doubanjiang, Paprika und Frühlingszwiebeln, dazu Gurke und Sichuan-Chiliöl.", ing:["chili","chili-2","kraut","chili-3","knoblauch","chili"]}
    ],
    salate: [
      {name:"Thailändischer Glasnudelsalat", img:"thailaendischer-glasnudelsalat.webp", tags:["vegan möglich"], desc:"Erfrischender Salat mit Glasnudeln, Rotkohl, Karottenstreifen, Paprika, Frühlingszwiebeln, frischer Minze und Koriander. Mit gebratenem Hähnchen oder Crispy Tofu.", ing:["kraut","limette-spalte","chili","kraut-2","paprika","kraut-3"]},
      {name:"Soba Nudelsalat", img:"soba-nudelsalat.webp", tags:["vegan möglich","kräftig mit Knoblauch"], desc:"Japanische Buchweizennudeln mit Karottenstreifen, Tomaten, Gurken und Edamame in Ponzudressing. Mit Hähnchen oder Crispy Tofu.", ing:["tomate","edamame","knoblauch","tomate-2","edamame-2","tomate-3"]},
      {name:"Ramennudelsalat mit Sesamdressing", img:"ramennudelsalat.webp", tags:["vegetarisch möglich"], desc:"Ramennudeln in Sesamdressing mit Rotkohl, Salat, Karottenstreifen, Tomaten und Gurken. Mit Hähnchen oder Crispy Tofu, auf Wunsch mit Ei.", ing:["tomate","kraut","tomate-2","kraut-2","limette-spalte","tomate-3"]},
      {name:"Bun Bun Salat", img:"bun-bun-salat.webp", tags:["vegan möglich","mild würzig"], desc:"Reisnudeln mit Karottenstreifen, Babyspinat, Cocktailtomaten, Gurken, roten Zwiebeln und Minze. Mit gezupfter Hähnchenbrust oder veganem Hack.", ing:["kraut","tomate","limette","kraut-2","tomate-2","limette-spalte"]},
      {name:"Indonesische Glasnudelsuppe", img:"indonesische-glasnudelsuppe.webp", tags:["pikant"], desc:"Pikante Hühnersuppe mit gezupftem Hähnchenfleisch, Champignons, Paprika, Mu-Err-Pilzen und Glasnudeln.", ing:["kraut","chili","kraut-2","chili-2","knoblauch","kraut-3"]}
    ],
    snacks: [
      {name:"Mango Sticky Rice", img:"mango-sticky-rice.webp", tags:["Dessert","vegan"], desc:"Das bekannteste thailändische Dessert: selbstgemachter Sticky Rice mit süß-salziger Kokossoße und Flugmango. Nicht zu süß.", ing:["mango","mango-2","limette","mango","kraut","mango-2"]},
      {name:"Vietnamesische Sommerrollen", img:"sommerrollen.webp", tags:["vegan","enthält Erdnüsse"], desc:"In Reispapier gewickeltes frisches Gemüse, dazu ein selbstgemachter Hoisin-Erdnussdip.", ing:["kraut","limette","chili","kraut-2","limette-spalte","kraut-3"]},
      {name:"Korean Loaded Fries", img:"korean-loaded-fries.webp", tags:["mit Rinderhack"], desc:"Fries mit koreanisch gewürztem Rinderhack, selbstgemachter Cheddarsoße, Gochujang-Mayo und Pickles. Koriander und Chili optional.", ing:["kraut","chili","kraut-2","chili-2","kraut-3","chili-3"]}
    ]
  };
  const CAT_LABEL = {reis:"Reisgerichte", curry:"Currys", nudeln:"Nudelgerichte", salate:"Suppen & Salate", snacks:"Süßes & Snacks"};

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function init(root){
    const base = root.getAttribute("data-img-base") || "img/gerichte/freigestellt/";
    const ingBase = root.getAttribute("data-ing-base") || "img/gerichte/zutaten/";
    let cat = root.getAttribute("data-start") || "curry";
    let idx = 0, busy = false;

    root.innerHTML = `
      <div class="fk-tabs" role="tablist" aria-label="Gerichte-Kategorie">
        ${Object.keys(CAT_LABEL).map(k=>`<button type="button" role="tab" class="fk-tab" data-cat="${k}" aria-selected="${k===cat}">${CAT_LABEL[k]}</button>`).join("")}
      </div>
      <div class="fk-stage" aria-roledescription="Karussell" aria-label="Gerichte">
        <div class="fk-orbit" aria-hidden="true"></div>
        <button type="button" class="fk-nav fk-prev" aria-label="Vorheriges Gericht">‹</button>
        <div class="fk-track"></div>
        <button type="button" class="fk-nav fk-next" aria-label="Nächstes Gericht">›</button>
      </div>
      <div class="fk-info" aria-live="polite"></div>
      <div class="fk-dots" role="group" aria-label="Gericht wählen"></div>`;

    const stage = root.querySelector(".fk-stage"), track = root.querySelector(".fk-track"),
          orbit = root.querySelector(".fk-orbit"), info = root.querySelector(".fk-info"), dots = root.querySelector(".fk-dots");

    // Teller: vorheriger, aktueller, nächster
    function list(){ return DISHES[cat]; }
    function at(i){ const l = list(); return l[(i % l.length + l.length) % l.length]; }
    function plate(d, cls){ return `<figure class="fk-plate ${cls}"><img src="${base+d.img}" alt="${esc(d.name)}" draggable="false" loading="lazy" decoding="async"></figure>`; }
    function drawTrack(){
      track.innerHTML = plate(at(idx-1),"is-prev") + plate(at(idx),"is-cur") + plate(at(idx+1),"is-next");
      const d = at(idx);
      info.innerHTML = `<h3 class="fk-name">${esc(d.name)}</h3><div class="fk-tags">${d.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div><p class="fk-desc">${esc(d.desc)}</p>`;
      dots.innerHTML = list().map((x,i)=>`<button type="button" class="fk-dot" aria-label="${esc(x.name)}" aria-current="${i===((idx%list().length)+list().length)%list().length}"></button>`).join("");
    }

    /* ---------- Zutaten-Partikel ---------- */
    let parts = [], last = 0, W = 0, H = 0;
    function measure(){ const r = stage.getBoundingClientRect(); W = r.width; H = r.height; }
    function spawn(d, phase){
      const n = d.ing.length;
      return d.ing.map((k,i)=>{
        const el = document.createElement("img");
        el.className = "fk-ing"; el.alt = ""; el.decoding = "async"; el.draggable = false;
        el.src = ingBase + (ING_FILES.includes(k) ? k : "kraut") + ".webp";
        orbit.appendChild(el);
        const far = i % 3 === 2;                        // jedes dritte Teil liegt "hinten": kleiner, weicher
        if(far) el.classList.add("is-far");
        const a = (i/n)*Math.PI*2 + (Math.random()-.5)*0.35;
        return { el, a, far, ring: (far ? 0.9 : 0.8) + Math.random()*0.08, size: far ? 0.085 + Math.random()*0.02 : 0.13 + Math.random()*0.05,
                 spin: (Math.random()-.5)*0.6, rot: Math.random()*360, bob: Math.random()*6.28,
                 t: phase === "in" ? 0 : 1, state: phase, speed: (far ? 0.05 : 0.08) + Math.random()*0.04 };
      });
    }
    function swapIngredients(dir){
      parts.forEach(p=>{ p.state = "out"; p.t = 1; p.dir = dir; });
      parts = parts.concat(spawn(at(idx), "in"));
    }
    function frame(ts){
      const dt = Math.min(0.05, (ts - (last||ts))/1000); last = ts;
      const cx = W/2, cy = H/2, R = Math.min(W, H)/2;
      parts = parts.filter(p=>{
        if(p.state === "in"){ p.t = Math.min(1, p.t + dt*1.6); if(p.t >= 1) p.state = "idle"; }
        if(p.state === "out"){ p.t -= dt*2.2; if(p.t <= 0){ p.el.remove(); return false; } }
        const e = p.t*p.t*(3-2*p.t);                       // weich ein/aus
        const whirl = p.state === "idle" ? 0 : (1-e)*4.2*(p.dir||1);
        p.a += dt*(p.speed + (p.state==="idle" ? 0 : 2.6)) * (p.dir||1);
        p.rot += dt*(p.spin*40 + (p.state==="idle" ? 0 : 260));
        p.bob += dt*1.6;
        const rr = R * (p.state==="out" ? p.ring*(1 + (1-e)*0.55) : p.ring*(0.25 + 0.75*e));
        const ang = p.a + whirl;
        const x = cx + Math.cos(ang)*rr, y = cy + Math.sin(ang)*rr*0.92 + Math.sin(p.bob)*R*0.012;
        const s = R*p.size*2*(0.4 + 0.6*e);
        p.el.style.cssText = `width:${s}px;height:${s}px;transform:translate(${x-s/2}px,${y-s/2}px) rotate(${p.rot}deg);opacity:${p.far ? e*0.75 : e}`;
        return true;
      });
      if(!reduce) requestAnimationFrame(frame);
    }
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
        idx += step; track.classList.remove("go-next","go-prev"); drawTrack();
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
    drawTrack(); measure();
    if(reduce) placeStatic(); else { parts = spawn(at(idx), "in"); requestAnimationFrame(frame); }
  }

  function boot(){ document.querySelectorAll("[data-fk]").forEach(init); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

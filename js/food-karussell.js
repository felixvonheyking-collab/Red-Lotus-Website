/* Red Lotus – Food-Karussell (Gerichte zum Durchwischen, Zutaten schwirren drumherum)
   Eingebunden über <section class="fk" data-fk data-img-base="img/gerichte/"> … </section>
   Keine Abhängigkeiten. Bei „Bewegung reduzieren“ liegen die Zutaten still um den Teller. */
(function(){
  "use strict";

  /* ---------- Zutaten als kleine SVG-Illustrationen (viewBox 0 0 100 100) ---------- */
  const ING = {
    chili:     '<path d="M18 78c18 6 50-6 66-40 3-6 0-10-5-8-14 24-38 38-60 40-4 1-4 6-1 8z" fill="#d7262e"/><path d="M79 30c2-8 8-12 14-12" stroke="#3f7d2c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M74 33c4-4 10-4 12 0-3 4-9 5-12 0z" fill="#3f7d2c"/><path d="M28 72c14 2 32-6 44-22" stroke="#ff8a7a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>',
    chiliGreen:'<path d="M18 78c18 6 50-6 66-40 3-6 0-10-5-8-14 24-38 38-60 40-4 1-4 6-1 8z" fill="#4c9a2a"/><path d="M79 30c2-8 8-12 14-12" stroke="#2c5d1a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M28 72c14 2 32-6 44-22" stroke="#a6d98a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>',
    limeSlice: '<circle cx="50" cy="50" r="40" fill="#5fa832"/><circle cx="50" cy="50" r="33" fill="#d9f08a"/><g stroke="#a9cf55" stroke-width="3">'+[0,45,90,135].map(a=>`<line x1="50" y1="50" x2="${50+31*Math.cos(a*Math.PI/180)}" y2="${50+31*Math.sin(a*Math.PI/180)}"/><line x1="50" y1="50" x2="${50-31*Math.cos(a*Math.PI/180)}" y2="${50-31*Math.sin(a*Math.PI/180)}"/>`).join('')+'</g><circle cx="50" cy="50" r="4" fill="#f4fbd0"/>',
    limeWedge: '<path d="M10 60a40 40 0 0 0 80 0z" fill="#5fa832"/><path d="M17 60a33 33 0 0 0 66 0z" fill="#d9f08a"/><g stroke="#a9cf55" stroke-width="3"><line x1="50" y1="60" x2="27" y2="82"/><line x1="50" y1="60" x2="50" y2="92"/><line x1="50" y1="60" x2="73" y2="82"/></g>',
    basil:     '<path d="M50 92C22 70 20 34 50 8c30 26 28 62 0 84z" fill="#2f8a3b"/><path d="M50 90V14" stroke="#6cc26f" stroke-width="3"/><path d="M50 40l-14-10M50 58l-16-10M50 40l14-10M50 58l16-10" stroke="#6cc26f" stroke-width="2"/>',
    coriander: '<g fill="#3d9a45"><circle cx="36" cy="38" r="16"/><circle cx="60" cy="30" r="16"/><circle cx="62" cy="54" r="15"/><circle cx="40" cy="60" r="14"/></g><path d="M50 50l-6 42" stroke="#79b75b" stroke-width="4" stroke-linecap="round"/>',
    kaffir:    '<path d="M50 50C30 48 18 34 22 12c20 2 30 18 28 38z" fill="#2c6b31"/><path d="M50 50c18 4 28 20 22 40-18-4-28-20-22-40z" fill="#3a8540"/><path d="M50 50L26 16M50 50l20 36" stroke="#8fc58a" stroke-width="2"/>',
    springOnion:'<circle cx="50" cy="50" r="30" fill="none" stroke="#7cc04f" stroke-width="12"/><circle cx="50" cy="50" r="30" fill="none" stroke="#c9eba0" stroke-width="3"/>',
    carrot:    '<rect x="14" y="40" width="72" height="18" rx="9" fill="#f28a1f" transform="rotate(-20 50 50)"/><rect x="20" y="44" width="56" height="4" rx="2" fill="#ffb15e" transform="rotate(-20 50 50)"/>',
    peanut:    '<path d="M30 30c10-12 26-6 26 6 0 6 6 8 12 8 14 2 16 20 4 28-10 6-22 2-24-8-1-5-6-7-11-8-16-4-17-17-7-26z" fill="#d8a35e"/><path d="M36 36c4-4 10-3 12 1M58 60c4-1 8 1 9 5" stroke="#b47c38" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    garlic:    '<path d="M50 10c8 14 30 30 30 52 0 18-14 28-30 28S20 80 20 62c0-22 22-38 30-52z" fill="#f6efe2"/><path d="M50 14c-4 20-6 46 0 74M50 14c6 22 8 46 0 74" stroke="#d9cdb8" stroke-width="2.5" fill="none"/><path d="M46 10l4-6 4 6" stroke="#cbb89a" stroke-width="3" fill="none"/>',
    ginger:    '<path d="M18 58c0-14 12-22 24-18 4-12 22-16 30-4 10-2 16 8 12 18 6 10-4 22-16 18-6 8-20 8-26 0-14 4-24-2-24-14z" fill="#d9b26b"/><circle cx="50" cy="56" r="14" fill="#f2d999" opacity=".7"/>',
    starAnise: '<g fill="#7a3b1e">'+[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="50" cy="24" rx="8" ry="20" transform="rotate(${a} 50 50)"/>`).join('')+'</g><g fill="#b36a3a">'+[0,45,90,135,180,225,270,315].map(a=>`<circle cx="50" cy="20" r="3.5" transform="rotate(${a} 50 50)"/>`).join('')+'</g><circle cx="50" cy="50" r="7" fill="#5a2a14"/>',
    cinnamon:  '<rect x="16" y="40" width="68" height="20" rx="10" fill="#8a4a24" transform="rotate(30 50 50)"/><rect x="16" y="46" width="68" height="8" rx="4" fill="#b8693a" transform="rotate(30 50 50)"/>',
    potato:    '<rect x="22" y="22" width="56" height="56" rx="12" fill="#f0cf73" transform="rotate(12 50 50)"/><rect x="30" y="30" width="22" height="10" rx="5" fill="#fbe5a5" transform="rotate(12 50 50)"/>',
    sweetPotato:'<rect x="22" y="22" width="56" height="56" rx="12" fill="#f08a3c" transform="rotate(-10 50 50)"/><rect x="30" y="30" width="22" height="10" rx="5" fill="#ffb47a" transform="rotate(-10 50 50)"/>',
    onion:     '<circle cx="50" cy="50" r="34" fill="none" stroke="#c98bb7" stroke-width="7"/><circle cx="50" cy="50" r="22" fill="none" stroke="#e7b9d8" stroke-width="6"/>',
    coconut:   '<path d="M14 60a36 36 0 0 1 72 0z" fill="#6b4226"/><path d="M20 60a30 30 0 0 1 60 0z" fill="#fbf6ec"/>',
    greenBean: '<rect x="10" y="42" width="80" height="16" rx="8" fill="#4f9d34" transform="rotate(-28 50 50)"/><g fill="#7cc35a" transform="rotate(-28 50 50)"><circle cx="30" cy="50" r="4"/><circle cx="50" cy="50" r="4"/><circle cx="70" cy="50" r="4"/></g>',
    broccoli:  '<rect x="44" y="52" width="12" height="34" rx="6" fill="#8cc56b"/><g fill="#2f7d32"><circle cx="34" cy="40" r="16"/><circle cx="56" cy="30" r="18"/><circle cx="68" cy="48" r="14"/><circle cx="48" cy="50" r="14"/></g>',
    zucchini:  '<circle cx="50" cy="50" r="36" fill="#2f6b2a"/><circle cx="50" cy="50" r="30" fill="#e8f1bf"/><g fill="#c9d98c"><circle cx="50" cy="40" r="3"/><circle cx="41" cy="55" r="3"/><circle cx="59" cy="55" r="3"/></g>',
    mushroom:  '<path d="M14 50c0-22 16-36 36-36s36 14 36 36z" fill="#b98a62"/><rect x="38" y="48" width="24" height="34" rx="10" fill="#f1e6d6"/>',
    pea:       '<circle cx="34" cy="40" r="14" fill="#6dbb3f"/><circle cx="62" cy="34" r="12" fill="#5aa833"/><circle cx="52" cy="62" r="14" fill="#7ac84b"/><circle cx="30" cy="36" r="4" fill="#b6e88f"/>',
    tomato:    '<circle cx="50" cy="54" r="32" fill="#e0342b"/><path d="M50 22l6 10 10-6-4 10 10 4-12 2-10 6-10-6-12-2 10-4-4-10 10 6z" fill="#3e8a2c"/><circle cx="38" cy="44" r="6" fill="#ff8a7a" opacity=".7"/>',
    chickpea:  '<circle cx="48" cy="52" r="30" fill="#e6c27c"/><path d="M48 22c-8 10-8 22 0 30" stroke="#c99f55" stroke-width="4" fill="none"/><circle cx="38" cy="42" r="6" fill="#f6dda5"/>',
    cabbage:   '<path d="M50 8C22 18 10 52 26 82c18 10 40 8 54-8 12-28-2-58-30-66z" fill="#b5d77a"/><path d="M50 12c-6 24-6 50 2 76M50 40L28 28M52 58L30 50M52 40l24-10M54 60l22-8" stroke="#e9f6c8" stroke-width="3" fill="none"/>',
    egg:       '<path d="M50 10c22 0 38 26 32 48-4 18-18 30-34 28-18-2-30-18-28-36 2-20 14-40 30-40z" fill="#fffaf0"/><circle cx="50" cy="56" r="16" fill="#ffb21e"/>',
    sprout:    '<path d="M20 30c20 10 40 30 56 54" stroke="#f6f0d8" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="28" rx="9" ry="6" fill="#d7e39b" transform="rotate(30 20 28)"/>',
    nori:      '<rect x="20" y="10" width="20" height="80" rx="3" fill="#1d2b1e" transform="rotate(25 50 50)"/><rect x="50" y="10" width="14" height="80" rx="3" fill="#24372a" transform="rotate(25 50 50)"/>',
    paprika:   '<path d="M14 64c10-30 40-46 72-38 4 1 4 6 0 7-26 2-48 16-60 38-3 5-14 0-12-7z" fill="#e8342c"/><path d="M22 62c10-20 30-30 52-32" stroke="#ff8a76" stroke-width="3" fill="none" stroke-linecap="round"/>',
    cucumber:  '<circle cx="50" cy="50" r="36" fill="#2e7a32"/><circle cx="50" cy="50" r="30" fill="#e3f2c4"/><g fill="#b9d891">'+[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="36" rx="3" ry="6" transform="rotate(${a} 50 50)"/>`).join('')+'</g>',
    pineapple: '<path d="M20 78L50 18l30 60z" fill="#ffd23c"/><path d="M30 60h40M38 44h24M26 70h48" stroke="#f0b51c" stroke-width="3"/><path d="M20 78h60" stroke="#f6c64a" stroke-width="8" stroke-linecap="round"/>',
    spinach:   '<path d="M50 90C24 76 14 40 40 12c4-4 10-4 14 0 26 28 16 64-4 78z" fill="#246b2c"/><path d="M48 86C46 60 46 36 46 14" stroke="#5ea85a" stroke-width="3" fill="none"/>',
    bayLeaf:   '<path d="M50 94C30 70 30 30 50 6c20 24 20 64 0 88z" fill="#7d8f44"/><path d="M50 90V10" stroke="#b6c47c" stroke-width="2.5"/>',
    pepperCorn:'<circle cx="34" cy="40" r="10" fill="#3a2a20"/><circle cx="60" cy="34" r="9" fill="#4a3426"/><circle cx="52" cy="62" r="11" fill="#33241b"/><circle cx="31" cy="37" r="3" fill="#7a5c48"/>',
    rice:      '<g fill="#fffaf0">'+[[30,40,20],[54,30,-30],[62,56,40],[38,62,-10],[48,46,70]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="4" transform="rotate(${r} ${x} ${y})"/>`).join('')+'</g>',
    sesame:    '<g fill="#f3e2b8">'+[[30,40,20],[54,30,-30],[62,56,40],[38,62,-10],[48,46,70],[70,36,10]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3.5" transform="rotate(${r} ${x} ${y})"/>`).join('')+'</g>'
  };

  /* ---------- Gerichte (Texte von der Speisekarte) ---------- */
  const DISHES = {
    reis: [
      {name:"Pineapple Fried Rice", img:"pineapple-fried-rice.webp", tags:["vegan möglich"], desc:"Jasmin-Curryreis mit Karotte, Frühlingszwiebeln, Ananas und Gurke, dazu ein Spritzer Limette. Mit Hähnchen oder Crispy Tofu.", ing:["pineapple","cucumber","carrot","springOnion","limeWedge","coriander","rice","pineapple"]},
      {name:"Creamy Cajun Chicken", img:"creamy-cajun-chicken.webp", tags:["feurig scharf","vegetarisch möglich"], desc:"Hähnchen in Kokosmilch mit Cajun-Gewürzen, Kaffirlimettenblättern, Spinat und Cherrytomaten. Dazu Jasminreis.", ing:["tomato","spinach","kaffir","coconut","chili","rice","tomato","pepperCorn"]},
      {name:"Pork Adobo", img:"pork-adobo.webp", tags:["würzig aromatisch"], desc:"Philippinischer Klassiker: in Sojasoße und Essig geschmorter Schweinenacken mit Kartoffeln und Zwiebeln. Dazu Jasminreis.", ing:["garlic","potato","onion","bayLeaf","pepperCorn","rice","garlic","starAnise"]}
    ],
    curry: [
      {name:"Grünes Thai Curry", img:"gruenes-thai-curry.webp", tags:["feurig","vegan möglich"], desc:"Feuriges Thai Curry mit Zucchini, grünen Bohnen und Karotten. Mit Hähnchen oder vegan mit Süßkartoffeln.", ing:["chiliGreen","basil","zucchini","greenBean","carrot","kaffir","limeSlice","basil"]},
      {name:"Gelbes Thai Curry", img:"gelbes-thai-curry.webp", tags:["mild","vegan möglich"], desc:"Mildes südthailändisches Curry mit Kartoffeln, Zwiebeln und Karotten. Mit Hähnchen oder Süßkartoffeln.", ing:["potato","onion","carrot","coconut","kaffir","sweetPotato","potato","coriander"]},
      {name:"Panang Thai Curry", img:"panang-thai-curry.webp", tags:["pikant","vegan möglich"], desc:"Pikantes Curry mit grünen Bohnen, Karotten, Brokkoli und Kaffirlimettenblättern.", ing:["greenBean","broccoli","carrot","kaffir","chili","peanut","greenBean","sweetPotato"]},
      {name:"Massaman Thai Curry", img:"massaman-thai-curry.webp", tags:["vegan möglich"], desc:"Würziges, leicht pikantes Curry mit Kokosmilch, Kartoffeln, Zwiebeln und Karotten.", ing:["potato","peanut","cinnamon","starAnise","coconut","onion","carrot","peanut"]},
      {name:"Nepalesisches Pilzcurry", img:"nepalesisches-pilzcurry.webp", tags:["mild","vegan möglich"], desc:"Mildes, fein gewürztes Curry mit Champignons, Erbsen und Tomatenstücken.", ing:["mushroom","pea","tomato","coriander","ginger","mushroom","garlic","pea"]},
      {name:"Java Curry", img:"java-curry.webp", tags:["cremig","vegan möglich"], desc:"Kichererbsencurry mit Jasminreis, Limettenschnitz und frischem Koriander. Leicht, aber mit Charakter.", ing:["chickpea","limeWedge","coriander","coconut","chickpea","chili","rice","chickpea"]}
    ],
    nudeln: [
      {name:"Pad Thai", img:"pad-thai.webp", tags:["vegetarisch möglich","enthält Ei"], desc:"Reisbandnudeln in Pearls Pad-Thai-Sauce mit Karotte, Frühlingszwiebeln und Ei. Mit Hähnchen oder Crispy Tofu.", ing:["peanut","limeWedge","chili","springOnion","carrot","egg","sprout","peanut"]},
      {name:"Yakisoba", img:"yakisoba.webp", tags:["vegan möglich"], desc:"In Ingwer und Knoblauch gebratene Ramennudeln mit Spitzkohl, Frühlingszwiebeln und Karotte.", ing:["ginger","garlic","cabbage","springOnion","carrot","sesame","ginger","garlic"]},
      {name:"Kimchi Udonnudeln", img:"kimchi-bacon-udon.webp", tags:["feurig scharf","vegetarisch möglich"], desc:"Udonnudeln in Gochujang-Soße mit Kimchi, Frühlingszwiebeln, Nori und Spitzkohlsalat.", ing:["chili","nori","springOnion","cabbage","egg","sesame","chili","nori"]},
      {name:"Ma Yi Shang Shu", img:"ma-yi-shang-shu.webp", tags:["pikant","vegan möglich"], desc:"Glasnudeln mit Doubanjiang, Paprika und Frühlingszwiebeln, dazu Gurke und Sichuan-Chiliöl.", ing:["paprika","springOnion","cucumber","chili","garlic","pepperCorn","paprika","springOnion"]}
    ]
  };
  const CAT_LABEL = {reis:"Reisgerichte", curry:"Currys", nudeln:"Nudelgerichte"};

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function init(root){
    const base = root.getAttribute("data-img-base") || "img/gerichte/freigestellt/";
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
        const el = document.createElement("span");
        el.className = "fk-ing";
        el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${ING[k]||ING.chili}</svg>`;
        orbit.appendChild(el);
        const a = (i/n)*Math.PI*2 + Math.random()*0.5;
        return { el, a, ring: 0.78 + (i%3)*0.11 + Math.random()*0.05, size: 0.09 + Math.random()*0.05,
                 spin: (Math.random()-.5)*0.8, rot: Math.random()*360, bob: Math.random()*6.28,
                 t: phase === "in" ? 0 : 1, state: phase, speed: 0.10 + Math.random()*0.06 };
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
        p.el.style.cssText = `width:${s}px;height:${s}px;transform:translate(${x-s/2}px,${y-s/2}px) rotate(${p.rot}deg);opacity:${e}`;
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

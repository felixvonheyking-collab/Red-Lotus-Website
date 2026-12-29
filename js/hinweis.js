/* Hinweisleiste oben auf den Markt-Seiten (Startseite, Wochenmarkt, Aktuelles, Streetfood; seit 20.12.2026 nicht mehr auf Catering- und Rechtsseiten) (Felix, 19.12.2026: Winterpause, ab 24.02.2027 wieder auf dem Markt).
   Text und Datum hier ändern; nach dem Enddatum blendet sich die Leiste von selbst aus. */
(function () {
  "use strict";
  var HINWEIS = {
    ende: "2027-02-23",   // letzter Tag, an dem die Leiste erscheint
    text: "<strong>Winterpause:</strong> Ab Mittwoch, 24. Februar, sind wir wieder auf dem Markt. <span class=\"rl-lang\">Catering-Anfragen für 2027 beantworten wir trotzdem gern.</span>",
    link: { href: "catering-preisrechner.html", text: "Catering anfragen" }
  };
  var d = new Date();
  var heute = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  if (heute > HINWEIS.ende) return;

  var basis = location.pathname.indexOf("/") === 0 && document.body.getAttribute("data-seite") === "404" ? "/" : "";
  var css = ".rl-hinweis{background:#b5363d;color:#f6ecdc;font:500 0.95rem/1.45 'Inter Tight',system-ui,sans-serif;" +
    "padding:10px clamp(20px,5.5vw,80px);text-align:center;position:relative;z-index:4}" +
    ".rl-hinweis strong{font-weight:700}" +
    ".rl-hinweis a{color:#f6ecdc;font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;margin-left:6px;display:inline-block;padding:4px 0}" +
    ".rl-hinweis a:hover{color:#ffc66d}" +
    /* Handy: nur der erste Satz; Marktkarten in der Pause ohne den dreimal gleichen Text */
    "@media (max-width:560px){.rl-hinweis{padding-block:8px;font-size:.9rem}.rl-hinweis .rl-lang{display:none}" +
    ".plan-card.ist-pause .plan-body,.plan-card.ist-pause .plan-stand{display:none}.plan-card.ist-pause .plan-head{border-bottom:0;margin:0;padding:0}.plan-card.ist-pause{padding-block:16px}}" +
    ".plan-card--sister .plan-empty{color:#f6ecdc;opacity:.85}" +
    ".rl-status{display:inline-flex;align-items:center;gap:8px;background:#a92f37;color:#fff8f2;font:700 12.5px/1 'Inter Tight',system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:7px 12px;border-radius:999px;white-space:nowrap}" +
    ".rl-status::before{content:'';width:8px;height:8px;border-radius:50%;background:#ffc66d}" +
    ".plan-head .rl-status{grid-column:1/-1;justify-self:start;margin-bottom:8px}" +
    "[data-markt-status]{margin:14px 0 0}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bar = document.createElement("div");
  bar.className = "rl-hinweis"; bar.setAttribute("role", "note");
  bar.innerHTML = HINWEIS.text + (HINWEIS.link ? ' <a href="' + basis + HINWEIS.link.href + '">' + HINWEIS.link.text + "</a>" : "");
  var skip = document.querySelector(".skip-link");
  if (skip && skip.parentNode === document.body) skip.insertAdjacentElement("afterend", bar);
  else document.body.insertBefore(bar, document.body.firstChild);

  /* Wochenmarkt-Anzeigen (Startseite und Aktuelles) während der Pause überschreiben:
     Marktkarten, Tafel „Diese Woche am Truck“ und Laufband. Die Seiten rufen
     window.rlWinterpause() nach dem Laden des Speiseplans erneut auf, damit der
     Speiseplan aus der App die Pause nicht wieder überschreibt. */
  var PAUSE = {
    status: "Winterpause",                                   // Status-Badge an den Marktkarten
    statusLang: "Winterpause · wieder ab 24. Februar",       // Status-Badge an Überschriften (data-markt-status)
    karte: "Ab Mittwoch, 24. Februar, sind wir wieder für euch da.",
    tafel: "Winterpause – ab Mi 24.02. wieder da",
    laufband: ["Winterpause", "Ab 24. Februar wieder auf dem Markt", "Catering für 2027 jetzt anfragen"]
  };
  function pause() {
    document.querySelectorAll(".plan-card[data-weekday]").forEach(function (card) {
      var body = card.querySelector(".plan-body"); if (!body) return; card.classList.add("ist-pause");
      body.innerHTML = "";
      var n = document.createElement("div"); n.className = "plan-empty"; n.textContent = PAUSE.karte; body.appendChild(n);
      card.querySelectorAll(".plan-stand, .today-tag").forEach(function (x) { x.remove(); });
      var kopf = card.querySelector(".plan-head");
      if (kopf && !kopf.querySelector(".rl-status")) { var b = document.createElement("span"); b.className = "rl-status"; b.textContent = PAUSE.status; kopf.insertBefore(b, kopf.firstChild); }
      card.classList.remove("is-today");
    });
    document.querySelectorAll("[data-markt-status]").forEach(function (el) {
      el.hidden = false; el.innerHTML = '<span class="rl-status">' + PAUSE.statusLang + "</span>";
    });
    var tour = document.getElementById("heroTour"); if (tour) tour.hidden = true;
    var tb = document.querySelector(".board:not(.board--facts):not(.board--karte) tbody");
    if (tb) tb.innerHTML = '<tr><td colspan="3">' + PAUSE.tafel + "</td></tr>";
    var spur = document.getElementById("tickerTrack");
    if (spur) {
      spur.innerHTML = "";
      [false, true].forEach(function (kopie) { PAUSE.laufband.forEach(function (t) {
        var el = document.createElement("span"); el.textContent = t;
        if (kopie) el.setAttribute("aria-hidden", "true");
        spur.appendChild(el);
      }); });
    }
  }
  window.rlWinterpause = pause;
  /* Das Skript steht direkt hinter dem Sprunglink am Seitenanfang (ohne defer), damit die Leiste
     schon beim ersten Zeichnen da ist und nichts verrutscht. Die Marktkarten folgen erst später
     im Dokument, deshalb läuft pause() nach dem Laden noch einmal. */
  pause();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pause);
})();

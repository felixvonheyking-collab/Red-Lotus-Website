/* Hinweisleiste oben auf jeder Seite (Felix, 19.12.2026: Winterpause, ab 24.02.2027 wieder auf dem Markt).
   Text und Datum hier ändern; nach dem Enddatum blendet sich die Leiste von selbst aus. */
(function () {
  "use strict";
  var HINWEIS = {
    ende: "2027-02-23",   // letzter Tag, an dem die Leiste erscheint
    text: "<strong>Winterpause:</strong> Ab Mittwoch, 24. Februar, sind wir wieder auf dem Markt. Catering-Anfragen für 2027 beantworten wir trotzdem gern.",
    link: { href: "catering-preisrechner.html", text: "Catering anfragen" }
  };
  var d = new Date();
  var heute = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  if (heute > HINWEIS.ende) return;

  var basis = location.pathname.indexOf("/") === 0 && document.body.getAttribute("data-seite") === "404" ? "/" : "";
  var css = ".rl-hinweis{background:#c84148;color:#f6ecdc;font:500 0.95rem/1.45 'Inter Tight',system-ui,sans-serif;" +
    "padding:10px clamp(20px,5.5vw,80px);text-align:center;position:relative;z-index:4}" +
    ".rl-hinweis strong{font-weight:700}" +
    ".rl-hinweis a{color:#f6ecdc;font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;margin-left:6px;display:inline-block;padding:4px 0}" +
    ".rl-hinweis a:hover{color:#ffc66d}" +
    ".plan-card--sister .plan-empty{color:#f6ecdc;opacity:.85}";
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
    karte: "Winterpause. Ab Mittwoch, 24. Februar, sind wir wieder auf dem Markt.",
    tafel: "Winterpause – ab Mi 24.02. wieder da",
    laufband: ["Winterpause", "Ab 24. Februar wieder auf dem Markt", "Catering für 2027 jetzt anfragen"]
  };
  function pause() {
    document.querySelectorAll(".plan-card[data-weekday]").forEach(function (card) {
      var body = card.querySelector(".plan-body"); if (!body) return;
      body.innerHTML = "";
      var n = document.createElement("div"); n.className = "plan-empty"; n.textContent = PAUSE.karte; body.appendChild(n);
      card.querySelectorAll(".plan-stand, .today-tag").forEach(function (x) { x.remove(); });
      card.classList.remove("is-today");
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
  pause();
})();

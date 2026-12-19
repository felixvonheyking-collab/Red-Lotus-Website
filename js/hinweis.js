/* Hinweisleiste oben auf jeder Seite (Felix, 19.12.2026: Winterpause bis Ende Februar).
   Text und Datum hier ändern; nach dem Enddatum blendet sich die Leiste von selbst aus. */
(function () {
  "use strict";
  var HINWEIS = {
    ende: "2027-02-28",   // letzter Tag, an dem die Leiste erscheint
    text: "<strong>Winterpause:</strong> Bis Ende Februar haben wir geschlossen, ab März sind wir wieder für euch da. Catering-Anfragen für 2027 beantworten wir trotzdem gern.",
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
    ".rl-hinweis a:hover{color:#ffc66d}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bar = document.createElement("div");
  bar.className = "rl-hinweis"; bar.setAttribute("role", "note");
  bar.innerHTML = HINWEIS.text + (HINWEIS.link ? ' <a href="' + basis + HINWEIS.link.href + '">' + HINWEIS.link.text + "</a>" : "");
  var skip = document.querySelector(".skip-link");
  if (skip && skip.parentNode === document.body) skip.insertAdjacentElement("afterend", bar);
  else document.body.insertBefore(bar, document.body.firstChild);
})();

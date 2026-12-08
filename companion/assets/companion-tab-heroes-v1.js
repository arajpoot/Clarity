/*! companion-tab-heroes-v1 · ensure foundation hero chrome + door accents
 * Educational only — not a fatwa · Companion only
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_TAB_HEROES_V1__) return;
  w.__COMPANION_TAB_HEROES_V1__ = "20261208HERO1";

  var META = {
    reminder: { kicker: "Companion · Reminder", title: null },
    reality: { kicker: "Companion · Reality", title: null },
    reflection: { kicker: "Companion · Reflection", title: null },
    action: { kicker: "Companion · Action", title: null },
    notes: { kicker: "Companion · Notes", title: null },
    about: { kicker: "Companion · About", title: null }
  };

  function ensureCss() {
    if (d.getElementById("companion-tab-heroes-v1-css")) return;
    var l = d.createElement("link");
    l.id = "companion-tab-heroes-v1-css";
    l.rel = "stylesheet";
    l.href = "/companion/assets/companion-tab-heroes-v1.css?v=20261208HERO1";
    (d.head || d.documentElement).appendChild(l);
  }

  function paint(tab) {
    ensureCss();
    tab = String(tab || (d.body && d.body.getAttribute("data-active-tab")) || "").toLowerCase();
    var root = d.getElementById("cs-mount") || d;
    var hero =
      root.querySelector('[data-tab-hero="' + tab + '"]') ||
      root.querySelector(".cs-foundation-hero") ||
      root.querySelector("header.cs-tab-hero");
    if (!hero) return;
    hero.setAttribute("data-tab-hero", tab || hero.getAttribute("data-tab-hero") || "");
    hero.classList.add("cs-hero-standard");
    /* promote thin action-style titles */
    if (!hero.querySelector(".fh-kicker") && META[tab]) {
      var k = d.createElement("p");
      k.className = "fh-kicker";
      k.textContent = META[tab].kicker;
      hero.insertBefore(k, hero.firstChild);
    }
    if (!hero.querySelector(".fh-bismillah")) {
      var b = d.createElement("p");
      b.className = "fh-bismillah";
      b.lang = "ar";
      b.dir = "rtl";
      b.textContent = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
      var after = hero.querySelector(".fh-kicker");
      if (after && after.nextSibling) hero.insertBefore(b, after.nextSibling);
      else hero.insertBefore(b, hero.firstChild);
    }
    var h1 = hero.querySelector("h1");
    if (h1) h1.classList.add("fh-title");
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = (ev && ev.detail && ev.detail.tab) || "";
    setTimeout(function () { paint(t); }, 30);
  });
  setTimeout(function () { paint(); }, 200);
})(window, document);

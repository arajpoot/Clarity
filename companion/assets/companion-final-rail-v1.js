/*! companion-final-rail-v1 · FINAL: adhkār + quiet that cannot stay silent
 * Force-visible adhkār bar · update on every tab path · hard quiet Reflection
 * Runs last · re-asserts after other packs · Companion only
 * Educational wording only — not a fatwa
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_FINAL_RAIL_V1__) return;
  w.__COMPANION_FINAL_RAIL_V1__ = "20261202F1";

  var BANK = {
    reminder: {
      kicker: "Adhkār · Reminder",
      ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
      en: "Glory be to Allah and His is the praise.",
      ref: "Bukhari & Muslim — educational wording"
    },
    reality: {
      kicker: "Adhkār · Reality",
      ar: "لَا إِلَهَ إِلَّا اللَّهُ",
      en: "There is no god but Allah.",
      ref: "Best of dhikr — educational wording"
    },
    reflection: {
      kicker: "Adhkār · Reflection",
      ar: "أَسْتَغْفِرُ اللَّهَ",
      en: "I seek Allah’s forgiveness.",
      ref: "Qur’an & Sunnah — educational wording"
    },
    action: {
      kicker: "Adhkār · Action",
      ar: "بِسْمِ اللَّهِ",
      en: "In the name of Allah.",
      ref: "Begin works with His name — educational wording"
    },
    notes: {
      kicker: "Adhkār · Notes",
      ar: "رَبِّ زِدْنِي عِلْمًا",
      en: "My Lord, increase me in knowledge.",
      ref: "Qur’an 20:114 — educational wording"
    },
    about: {
      kicker: "Adhkār · About",
      ar: "الْحَمْدُ لِلَّهِ",
      en: "All praise is for Allah.",
      ref: "Qur’an — educational wording"
    }
  };

  var CSS =
    "#cs-tab-adhkar.cs-tab-adhkar,#cs-tab-adhkar{" +
    "display:block!important;visibility:visible!important;opacity:1!important;" +
    "position:sticky!important;bottom:calc(4.25rem + env(safe-area-inset-bottom,0px))!important;" +
    "z-index:45!important;margin:0.25rem 0.5rem!important;padding:0.55rem 0.8rem!important;" +
    "border-radius:14px!important;border:1px solid rgba(197,164,110,.4)!important;" +
    "background:rgba(6,16,12,.92)!important;color:#f3ecd8!important;" +
    "pointer-events:none!important;max-width:100%!important;box-sizing:border-box!important;" +
    "}" +
    "#cs-tab-adhkar[hidden]{display:block!important;}" +
    "#cs-tab-adhkar .cs-tab-adhkar-kicker{margin:0 0 .15rem!important;font-size:.68rem!important;letter-spacing:.05em!important;opacity:.85!important;}" +
    "#cs-tab-adhkar .cs-tab-adhkar-ar{margin:0!important;font-size:1.1rem!important;line-height:1.5!important;}" +
    "#cs-tab-adhkar .cs-tab-adhkar-en{margin:.1rem 0 0!important;font-size:.86rem!important;}" +
    "#cs-tab-adhkar .cs-tab-adhkar-ref{margin:.1rem 0 0!important;font-size:.7rem!important;opacity:.75!important;}" +
    "html[data-clarity-room=companion] .cs-door,html[data-clarity-room=companion] #clarity-door-rail{" +
    "z-index:50!important;pointer-events:auto!important;}" +
    "html[data-clarity-room=companion] body[data-active-tab=reflection] #cs-mount iframe[data-final-defer='1']{" +
    "display:none!important;height:0!important;}" +
    ".cs-final-load-media{display:block;width:100%;margin:.4rem 0;padding:.7rem;border-radius:12px;" +
    "border:1px solid rgba(197,164,110,.35);background:rgba(8,18,14,.7);color:#e8d5a3;font:inherit;cursor:pointer;text-align:center;}";

  function injectCss() {
    var old = d.getElementById("companion-final-rail-css");
    if (old) old.parentNode && old.parentNode.removeChild(old);
    var s = d.createElement("style");
    s.id = "companion-final-rail-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
  }

  function ensure() {
    var el = d.getElementById("cs-tab-adhkar");
    if (!el) {
      el = d.createElement("div");
      el.id = "cs-tab-adhkar";
      el.innerHTML =
        '<p class="cs-tab-adhkar-kicker" id="cs-tab-adhkar-kicker"></p>' +
        '<p class="cs-tab-adhkar-ar" id="cs-tab-adhkar-ar" dir="rtl" lang="ar"></p>' +
        '<p class="cs-tab-adhkar-en" id="cs-tab-adhkar-en"></p>' +
        '<p class="cs-tab-adhkar-ref" id="cs-tab-adhkar-ref"></p>';
    }
    el.className = "cs-tab-adhkar is-on";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.removeAttribute("hidden");
    try {
      el.style.setProperty("display", "block", "important");
      el.style.setProperty("visibility", "visible", "important");
      el.style.setProperty("opacity", "1", "important");
      el.style.setProperty("z-index", "45", "important");
    } catch (e) {}
    var rail = d.getElementById("clarity-door-rail") || d.querySelector("nav.cs-door, .cs-door");
    if (rail && rail.parentNode) {
      if (el.parentNode !== rail.parentNode || el.nextSibling !== rail) {
        rail.parentNode.insertBefore(el, rail);
      }
    } else if (!el.parentNode) {
      (d.body || d.documentElement).appendChild(el);
    }
    return el;
  }

  function setText(id, text) {
    var n = d.getElementById(id);
    if (n) n.textContent = text;
  }

  function apply(tab) {
    tab = String(tab || "reminder").toLowerCase().replace(/^#/, "");
    if (!BANK[tab]) tab = "reminder";
    injectCss();
    ensure();
    var e = BANK[tab];
    setText("cs-tab-adhkar-kicker", e.kicker);
    setText("cs-tab-adhkar-ar", e.ar);
    setText("cs-tab-adhkar-en", e.en);
    setText("cs-tab-adhkar-ref", e.ref);
    try {
      d.getElementById("cs-tab-adhkar").setAttribute("data-adhkar-tab", tab);
    } catch (e2) {}
  }

  function readTab() {
    try {
      var a = d.body && d.body.getAttribute("data-active-tab");
      if (a) return a;
    } catch (e) {}
    try {
      var h = (w.location.hash || "").replace(/^#/, "");
      if (BANK[h]) return h;
    } catch (e2) {}
    try {
      if (w.ClarityCompanionShell && w.ClarityCompanionShell.getTab) return w.ClarityCompanionShell.getTab();
    } catch (e3) {}
    return "reminder";
  }

  function quietReflection() {
    if (readTab() !== "reflection") return;
    var root = d.getElementById("cs-mount");
    if (!root) return;
    var frames = root.querySelectorAll("iframe");
    for (var i = 0; i < frames.length; i++) {
      if (i === 0) continue;
      var frame = frames[i];
      if (frame.getAttribute("data-final-defer") === "1") continue;
      var src = frame.getAttribute("src") || frame.getAttribute("data-src");
      if (!src) continue;
      frame.setAttribute("data-src", src);
      frame.removeAttribute("src");
      frame.setAttribute("data-final-defer", "1");
      var btn = d.createElement("button");
      btn.type = "button";
      btn.className = "cs-final-load-media";
      btn.textContent = "Load media · educational only";
      (function (fr, b, s) {
        b.addEventListener("click", function () {
          fr.setAttribute("src", fr.getAttribute("data-src") || s);
          fr.removeAttribute("data-final-defer");
          if (b.parentNode) b.parentNode.removeChild(b);
        });
      })(frame, btn, src);
      if (frame.parentNode) frame.parentNode.insertBefore(btn, frame);
    }
  }

  function onTab(tab) {
    apply(tab || readTab());
    setTimeout(quietReflection, 30);
    setTimeout(quietReflection, 200);
  }

  function wrapMount() {
    var S = w.ClarityCompanionShell;
    if (!S || typeof S.mountTab !== "function" || S.__finalRailWrapped) return false;
    var prev = S.mountTab.bind(S);
    S.mountTab = function (tab) {
      tab = String(tab || "reminder");
      var ret = prev(tab);
      return Promise.resolve(ret).then(function (v) {
        onTab(tab);
        return v;
      }).catch(function (err) {
        onTab(tab);
        throw err;
      });
    };
    S.__finalRailWrapped = true;
    return true;
  }

  function bind() {
    d.addEventListener(
      "click",
      function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
        if (!btn) return;
        var id = btn.getAttribute("data-rail-tab");
        if (id) {
          setTimeout(function () { onTab(id); }, 20);
          setTimeout(function () { onTab(id); }, 300);
        }
      },
      true
    );
    d.addEventListener("clarity:tab-mounted", function (ev) {
      var t = "";
      try { t = String((ev.detail && ev.detail.tab) || ""); } catch (e) {}
      onTab(t || readTab());
    });
    w.addEventListener("hashchange", function () { onTab(readTab()); });
  }

  function boot() {
    injectCss();
    ensure();
    apply(readTab());
    bind();
    var n = 0;
    var iv = setInterval(function () {
      n++;
      wrapMount();
      apply(readTab());
      if (n > 40) clearInterval(iv);
    }, 100);
    /* keep asserting visibility */
    setInterval(function () {
      try {
        var el = d.getElementById("cs-tab-adhkar");
        if (!el) ensure();
        else {
          el.removeAttribute("hidden");
          el.classList.add("is-on");
        }
      } catch (e) {}
    }, 2000);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    setTimeout(function () {
      wrapMount();
      onTab(readTab());
    }, 150);
  });

  w.ClarityFinalRail = { version: "20261202F1", apply: apply, quietReflection: quietReflection };
})(window, document);

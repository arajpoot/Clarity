/*! companion-housekeep-v2 · embeds · furnish · tab persist · theme scope
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_HOUSEKEEP_V2__) return;
  w.__COMPANION_HOUSEKEEP_V2__ = "20261208STICKY2";
  w.__COMPANION_HOUSEKEEP_V1__ = "20261202HK2"; /* supersede */

  var TAB_KEYS = ["clarity_companion_tab_v1", "clarity_active_tab", "cu_companion_tab_v1"];
  var VALID = { reminder: 1, reality: 1, reflection: 1, action: 1, notes: 1, about: 1 };

  var CSS_HK =
    'body:not([data-active-tab="reminder"]) .cs-furnish-real-path,' +
    'body:not([data-active-tab="reminder"]) [data-cs-furnish-footer],' +
    'body:not([data-active-tab="reminder"]) #furnish-real-path,' +
    'body:not([data-active-tab="reminder"]) .furnish-grave-card{display:none!important;}' +
    'body[data-active-tab="reality"] #asma-names-lecture-card,' +
    'body[data-active-tab="reality"] [data-asma-lecture],' +
    'body[data-active-tab="reflection"] details[data-embed-id*="asma"],' +
    'body[data-active-tab="reflection"] #asma-lecture-player,' +
    'body[data-active-tab="reflection"] [data-embed-id="asma-lecture-player"]{display:none!important;}' +
    "#cs-status-banner{pointer-events:none!important;}" +
    "#clarity-door-rail,.cs-door{pointer-events:auto!important;z-index:50;}";

  function injectCss() {
    if (!d.getElementById("companion-housekeep-v2-css")) {
      var s = d.createElement("style");
      s.id = "companion-housekeep-v2-css";
      s.textContent = CSS_HK;
      (d.head || d.documentElement).appendChild(s);
    }
    if (!d.getElementById("companion-theme-scope-css-link")) {
      var l = d.createElement("link");
      l.id = "companion-theme-scope-css-link";
      l.rel = "stylesheet";
      l.href = "/companion/assets/companion-theme-scope-v1.css?v=20261202HK2";
      (d.head || d.documentElement).appendChild(l);
    }
  }

  function readTab() {
    try {
      var h = (w.location.hash || "").replace(/^#/, "");
      if (VALID[h]) return h;
    } catch (e) {}
    for (var i = 0; i < TAB_KEYS.length; i++) {
      try {
        var v = w.sessionStorage.getItem(TAB_KEYS[i]) || w.localStorage.getItem(TAB_KEYS[i]);
        if (v && VALID[v]) return v;
      } catch (e2) {}
    }
    try {
      var a = d.body && d.body.getAttribute("data-active-tab");
      if (a && VALID[a]) return a;
    } catch (e3) {}
    return "reminder";
  }

  function writeTab(tab) {
    tab = VALID[tab] ? tab : "reminder";
    try {
      d.body.setAttribute("data-active-tab", tab);
      d.body.setAttribute("data-cs-tab", tab);
      d.documentElement.setAttribute("data-tab", tab);
    } catch (e) {}
    try {
      if (w.history && w.history.replaceState) {
        w.history.replaceState(null, "", w.location.pathname + w.location.search + "#" + tab);
      } else w.location.hash = tab;
    } catch (e2) {
      try {
        w.location.hash = tab;
      } catch (e3) {}
    }
    for (var i = 0; i < TAB_KEYS.length; i++) {
      try {
        w.sessionStorage.setItem(TAB_KEYS[i], tab);
        w.localStorage.setItem(TAB_KEYS[i], tab);
      } catch (e4) {}
    }
    return tab;
  }

  function scrubFurnish() {
    var tab = readTab();
    var root = d.getElementById("cs-mount") || d.body;
    if (!root) return;
    var nodes = root.querySelectorAll("section, article, div.cs-plaque, div.card, div[class*='plaque']");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = (el.textContent || "").replace(/\s+/g, " ");
      if (text.indexOf("Furnish Your Grave") >= 0 && text.indexOf("real path") >= 0) {
        el.setAttribute("data-cs-furnish-footer", "1");
        el.classList.add("cs-furnish-real-path");
        el.style.display = tab === "reminder" ? "" : "none";
      }
    }
  }

  /** Remove / neutralize 99-Names lecture hosts left on Reality / Reflection */
  function scrubAsmaEmbeds() {
    var tab = readTab();
    if (tab === "reminder") return;
    var kill = [
      d.getElementById("asma-names-lecture-card"),
      d.getElementById("asma-lecture-select"),
      d.getElementById("asma-lecture-player")
    ];
    kill.forEach(function (el) {
      if (!el) return;
      var host = el.id === "asma-names-lecture-card" ? el : el.closest && (el.closest(".card") || el.closest("details") || el.closest(".lecture-box"));
      if (host) {
        host.style.display = "none";
        host.setAttribute("data-hk-moved-to-reminder", "1");
      } else {
        el.style.display = "none";
      }
    });
    d.querySelectorAll('details[data-embed-id*="asma"], [data-embed-id="asma-lecture-player"], [data-asma-lecture]').forEach(function (el) {
      el.style.display = "none";
      el.setAttribute("data-hk-moved-to-reminder", "1");
    });
    /* Blank asma playlist iframes that are clearly 99-names lecture hosts still in reflection */
    if (tab === "reflection" || tab === "reality") {
      d.querySelectorAll("iframe[src*='youtube'], iframe[data-src*='youtube']").forEach(function (ifr) {
        var src = ifr.getAttribute("src") || ifr.getAttribute("data-src") || "";
        var parentText = ((ifr.closest(".card, .lecture-box, details, section") || {}).textContent || "").toLowerCase();
        if (
          parentText.indexOf("99 names") >= 0 ||
          parentText.indexOf("beautiful names") >= 0 ||
          parentText.indexOf("asmā") >= 0 ||
          parentText.indexOf("asma") >= 0 && parentText.indexOf("lecture") >= 0
        ) {
          ifr.removeAttribute("src");
          ifr.setAttribute("data-src", "");
          ifr.src = "about:blank";
          var box = ifr.closest("details, .card, .lecture-box");
          if (box) {
            box.style.display = "none";
            box.setAttribute("data-hk-moved-to-reminder", "1");
          }
        }
      });
    }
  }

  function scrubAll() {
    scrubFurnish();
    scrubAsmaEmbeds();
  }

  function wrapShell() {
    var S = w.ClarityCompanionShell;
    if (!S || typeof S.mountTab !== "function" || S.__hk2Wrapped) return !!S;
    var prev = S.mountTab.bind(S);
    S.mountTab = function (tab) {
      tab = writeTab(tab || "reminder");
      return Promise.resolve(prev(tab)).then(function (v) {
        setTimeout(scrubAll, 30);
        setTimeout(scrubAll, 250);
        return v;
      });
    };
    S.__hk2Wrapped = true;
    return true;
  }

  function earlyPersist() {
    var tab = readTab();
    writeTab(tab);
    var n = 0;
    var iv = setInterval(function () {
      n++;
      wrapShell();
      if (n > 50) clearInterval(iv);
    }, 40);
    setTimeout(function () {
      var t = readTab();
      if (!t || !w.ClarityCompanionShell || typeof w.ClarityCompanionShell.mountTab !== "function") return;
      try {
        var m = d.getElementById("cs-mount");
        var wrap = m && m.querySelector("[data-cs-mounted]");
        var have = wrap && wrap.getAttribute("data-cs-mounted");
        var active = (d.body && d.body.getAttribute("data-active-tab")) || "";
        /* STICKY2: do not remount reminder over a healthy non-reminder tab */
        if (have && have === active && m && (m.innerHTML || "").length > 400) {
          if (t !== have && t === "reminder") {
            writeTab(have);
            return;
          }
          if (t === have) return;
        }
        w.ClarityCompanionShell.mountTab(t);
      } catch (e) {}
    }, 350);
  }

  function bindRail() {
    if (d.__hk2Rail) return;
    d.__hk2Rail = true;
    d.addEventListener(
      "click",
      function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
        if (!btn) return;
        var id = btn.getAttribute("data-rail-tab");
        if (id && VALID[id]) writeTab(id);
      },
      true
    );
  }

  /** Ensure theme attribute propagates; listen for system changes */
  function themeWatch() {
    try {
      var mq = w.matchMedia && w.matchMedia("(prefers-color-scheme: dark)");
      if (mq && mq.addEventListener) {
        mq.addEventListener("change", function () {
          try {
            var saved = localStorage.getItem("clarity_cs_theme_v1") || "dark";
            if (saved === "system") {
              d.documentElement.setAttribute("data-theme", mq.matches ? "dark" : "light");
            }
          } catch (e) {}
        });
      }
    } catch (e2) {}
    /* re-assert data-theme class on body for CSS hooks */
    var obs = new MutationObserver(function () {
      try {
        var t = d.documentElement.getAttribute("data-theme");
        if (t && d.body) d.body.setAttribute("data-theme", t);
      } catch (e3) {}
    });
    obs.observe(d.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    try {
      var t0 = d.documentElement.getAttribute("data-theme");
      if (t0 && d.body) d.body.setAttribute("data-theme", t0);
    } catch (e4) {}
  }

  function boot() {
    injectCss();
    bindRail();
    themeWatch();
    earlyPersist();
    setTimeout(scrubAll, 100);
    setTimeout(scrubAll, 700);
  }

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(scrubAll, 20);
    setTimeout(scrubAll, 200);
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    wrapShell();
    setTimeout(scrubAll, 200);
  });

  w.ClarityHousekeep = {
    version: "20261202HK2",
    readTab: readTab,
    writeTab: writeTab,
    scrub: scrubAll
  };
})(window, document);

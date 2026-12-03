/*! companion-housekeep-v1 · isolate Furnish footer · tab persist · hide migrated embeds
 * Companion only · educational only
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
  if (w.__COMPANION_HOUSEKEEP_V1__) return;
  w.__COMPANION_HOUSEKEEP_V1__ = "20261202HK1";

  var TAB_KEYS = [
    "clarity_companion_tab_v1",
    "clarity_active_tab",
    "cu_companion_tab_v1"
  ];
  var VALID = {
    reminder: 1,
    reality: 1,
    reflection: 1,
    action: 1,
    notes: 1,
    about: 1
  };

  var CSS =
    "/* Housekeep: Furnish real-path plaque only on Reminder */" +
    'body:not([data-active-tab="reminder"]) .cs-furnish-real-path,' +
    'body:not([data-active-tab="reminder"]) [data-cs-furnish-footer],' +
    'body:not([data-active-tab="reminder"]) #furnish-real-path,' +
    'body:not([data-active-tab="reminder"]) .furnish-grave-card { display: none !important; }' +
    "/* Hide legacy Reality/Reflection asma lecture hosts if still in DOM */" +
    'body[data-active-tab="reality"] #asma-names-lecture-card,' +
    'body[data-active-tab="reflection"] details[data-embed-id*="asma-lecture"] { display: none !important; }' +
    "/* Soft pointer: status chips should not block rail */" +
    "#cs-status-banner { pointer-events: none !important; }" +
    "#clarity-door-rail, .cs-door { pointer-events: auto !important; z-index: 50; }";

  function injectCss() {
    if (d.getElementById("companion-housekeep-css")) return;
    var s = d.createElement("style");
    s.id = "companion-housekeep-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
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
    } catch (e) {}
    try {
      if (w.history && w.history.replaceState) {
        w.history.replaceState(null, "", w.location.pathname + w.location.search + "#" + tab);
      } else {
        w.location.hash = tab;
      }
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

  /** Hide plaques whose heading is Furnish Your Grave · the real path when not Reminder */
  function scrubFurnishLeak() {
    var tab = readTab();
    var root = d.getElementById("cs-mount") || d.body;
    if (!root) return;
    var nodes = root.querySelectorAll("section, article, div.cs-plaque, div.card, div[class*='plaque']");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (text.indexOf("Furnish Your Grave") >= 0 && text.indexOf("real path") >= 0) {
        if (tab !== "reminder") {
          el.setAttribute("data-cs-furnish-footer", "1");
          el.classList.add("cs-furnish-real-path");
          el.style.display = "none";
        } else {
          el.style.removeProperty("display");
        }
      }
    }
    /* also hide legacy lecture card if present */
    var lec = d.getElementById("asma-names-lecture-card");
    if (lec && tab !== "reminder") lec.style.display = "none";
  }

  function mountTab(tab) {
    tab = writeTab(tab);
    var S = w.ClarityCompanionShell;
    if (S && typeof S.mountTab === "function") return S.mountTab(tab);
    return Promise.resolve(tab);
  }

  function wrapShell() {
    var S = w.ClarityCompanionShell;
    if (!S || typeof S.mountTab !== "function" || S.__hkWrapped) return !!S;
    var prev = S.mountTab.bind(S);
    S.mountTab = function (tab) {
      tab = writeTab(tab || "reminder");
      var ret = prev(tab);
      return Promise.resolve(ret).then(function (v) {
        setTimeout(scrubFurnishLeak, 30);
        setTimeout(scrubFurnishLeak, 200);
        return v;
      });
    };
    S.__hkWrapped = true;
    return true;
  }

  function earlyPersist() {
    var tab = readTab();
    writeTab(tab);
    /* If shell will default to reminder, prefer stored tab once shell is ready */
    var n = 0;
    var iv = setInterval(function () {
      n++;
      wrapShell();
      if (n > 40) clearInterval(iv);
    }, 50);
    setTimeout(function () {
      var t = readTab();
      if (t && t !== "reminder") {
        try {
          mountTab(t);
        } catch (e) {}
      }
    }, 300);
  }

  function bindRail() {
    if (d.__hkRail) return;
    d.__hkRail = true;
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

  function boot() {
    injectCss();
    bindRail();
    earlyPersist();
    setTimeout(scrubFurnishLeak, 100);
    setTimeout(scrubFurnishLeak, 600);
  }

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(scrubFurnishLeak, 20);
    setTimeout(scrubFurnishLeak, 150);
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    setTimeout(scrubFurnishLeak, 200);
    wrapShell();
  });

  w.ClarityHousekeep = {
    version: "20261202HK1",
    readTab: readTab,
    writeTab: writeTab,
    scrub: scrubFurnishLeak
  };
})(window, document);

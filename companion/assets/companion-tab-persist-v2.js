/*! companion-tab-persist-v2 · keep active tab across refresh
 * Sync hash · session · local · legacy clarity_active_tab
 * Delegate switchTab → ClarityCompanionShell.mountTab
 * Companion only · educational only
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_TAB_PERSIST_V2__) return;
  w.__COMPANION_TAB_PERSIST_V2__ = "20261201C1";

  var TABS = ["reminder", "reality", "reflection", "action", "notes", "about"];
  var KEYS = [
    "clarity_companion_tab_v1",
    "clarity_companion_tab_sess_v1",
    "clarity_active_tab"
  ];

  function normalize(id) {
    id = String(id || "").toLowerCase().replace(/^#/, "").replace(/^tab-/, "");
    if (id === "journey" || id === "commands" || id === "seerah") id = "reminder";
    if (id === "tajweed" || id === "meme" || id === "callig") id = "action";
    return TABS.indexOf(id) >= 0 ? id : "";
  }

  function readTab() {
    var h = "";
    try { h = normalize((w.location.hash || "").replace(/^#/, "")); } catch (e) {}
    if (h) return h;
    try {
      var s = normalize(w.sessionStorage.getItem("clarity_companion_tab_sess_v1") || "");
      if (s) return s;
    } catch (e2) {}
    for (var i = 0; i < KEYS.length; i++) {
      try {
        var v = normalize(w.localStorage.getItem(KEYS[i]) || "");
        if (v) return v;
      } catch (e3) {}
    }
    return "reminder";
  }

  function writeTab(tab) {
    tab = normalize(tab) || "reminder";
    try { w.localStorage.setItem("clarity_companion_tab_v1", tab); } catch (e) {}
    try { w.sessionStorage.setItem("clarity_companion_tab_sess_v1", tab); } catch (e2) {}
    try { w.localStorage.setItem("clarity_active_tab", tab); } catch (e3) {}
    try {
      var path = (w.location.pathname || "/companion/") + (w.location.search || "");
      var want = path + "#" + tab;
      var cur = path + (w.location.hash || "");
      if (cur !== want) {
        w.history.replaceState(null, "", want);
      }
    } catch (e4) {
      try {
        if ((w.location.hash || "") !== "#" + tab) w.history.replaceState(null, "", "#" + tab);
      } catch (e5) {}
    }
    try { d.body && d.body.setAttribute("data-active-tab", tab); } catch (e6) {}
    return tab;
  }

  /** Early: put hash in place before shell boot if only storage has tab */
  function earlyHash() {
    try {
      var h = normalize((w.location.hash || "").replace(/^#/, ""));
      if (h) {
        writeTab(h);
        return;
      }
      var t = readTab();
      if (t && t !== "reminder") writeTab(t);
      else if (t) writeTab(t);
    } catch (e) {}
  }

  function mount(tab) {
    tab = writeTab(tab);
    var S = w.ClarityCompanionShell;
    if (S && typeof S.mountTab === "function") {
      return S.mountTab(tab);
    }
    if (typeof w.switchTab === "function" && !w.switchTab.__persistV2) {
      try { w.switchTab(tab); } catch (e) {}
    }
  }

  function installSwitchTabBridge() {
    var prev = w.switchTab;
    var bridged = function (id) {
      id = normalize(id) || "reminder";
      writeTab(id);
      var S = w.ClarityCompanionShell;
      if (S && typeof S.mountTab === "function") {
        return S.mountTab(id);
      }
      if (typeof prev === "function" && prev !== bridged) {
        try { return prev(id); } catch (e) {}
      }
    };
    bridged.__persistV2 = true;
    bridged.__fromCore = true;
    w.switchTab = bridged;
  }

  function onMounted(ev) {
    try {
      var tab = ev && ev.detail && ev.detail.tab;
      if (tab) writeTab(tab);
    } catch (e) {}
  }

  earlyHash();
  installSwitchTabBridge();

  d.addEventListener("clarity:tab-mounted", onMounted);
  w.addEventListener("hashchange", function () {
    var t = normalize((w.location.hash || "").replace(/^#/, ""));
    if (t) mount(t);
  });
  w.addEventListener("pagehide", function () {
    try { writeTab(d.body.getAttribute("data-active-tab") || readTab()); } catch (e) {}
  });
  w.addEventListener("visibilitychange", function () {
    if (d.visibilityState === "hidden") {
      try { writeTab(d.body.getAttribute("data-active-tab") || readTab()); } catch (e) {}
    }
  });

  function afterShell() {
    installSwitchTabBridge();
    var S = w.ClarityCompanionShell;
    if (S && typeof S.persistTab === "function" && !S.__persistV2Wrapped) {
      var prevP = S.persistTab.bind(S);
      S.persistTab = function (tab) {
        var t = prevP(tab);
        writeTab(t || tab);
        return t;
      };
      S.__persistV2Wrapped = true;
    }
    /* Re-assert tab once after late integrity showDefault(reminder) */
    setTimeout(function () {
      var want = readTab();
      var active = "";
      try { active = d.body.getAttribute("data-active-tab") || ""; } catch (e) {}
      if (want && active && want !== active) {
        mount(want);
      } else if (want && !active) {
        mount(want);
      }
    }, 280);
  }

  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", afterShell);
  } else {
    afterShell();
  }
  w.addEventListener("load", function () { setTimeout(afterShell, 50); });

  w.ClarityTabPersistV2 = { read: readTab, write: writeTab, mount: mount, version: "20261201C1" };
})(window, document);

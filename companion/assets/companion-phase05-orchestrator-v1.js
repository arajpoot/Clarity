/*! companion-phase05-orchestrator-v1 · Bismillah
 * Serial ownership: Phase 0→5. Companion room only. Campus/Yawm/Amānah untouched.
 * Does not delete body richness — only orders boot and blocks dual-stack double-init.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PHASE05_ORCH__) return;
  w.__CLARITY_PHASE05_ORCH__ = true;

  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0 ||
        d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) { return false; }
  }
  if (!roomOk()) return;

  var LOG = [];
  function log(m) {
    LOG.push(m);
    try { if (w.console && console.debug) console.debug("[phase05]", m); } catch (e) {}
  }

  /* ---------- Phase 0: absolute core + early stubs ---------- */
  var CORE_ABS = "/assets/clarity-core-block-8.js";
  var CORE_VER = "20261104DD";

  function stub(name, fn) {
    if (typeof w[name] !== "function") w[name] = fn;
  }

  function installStubs() {
    stub("claritySetThemeMode", function (mode) {
      try {
        mode = String(mode || "system").toLowerCase();
        if (mode === "night") mode = "dark";
        if (mode === "day") mode = "light";
        if (mode === "system") {
          var dark = w.matchMedia && w.matchMedia("(prefers-color-scheme: dark)").matches;
          mode = dark ? "dark" : "light";
        }
        d.documentElement.setAttribute("data-theme", mode);
        try { localStorage.setItem("clarity_theme_mode", mode); } catch (e) {}
      } catch (e) {}
    });
    stub("switchTab", function (id) {
      try {
        id = String(id || "reminder").replace(/^tab-/, "");
        d.querySelectorAll(".tab-panel").forEach(function (t) {
          var on = t.id === "tab-" + id || t.getAttribute("data-rrra-hub") === id;
          t.style.display = on ? "block" : "none";
          t.setAttribute("aria-hidden", on ? "false" : "true");
          t.classList.toggle("active", on);
        });
        d.querySelectorAll("[data-tab],[data-rrra-nav]").forEach(function (b) {
          var t = b.getAttribute("data-tab") || b.getAttribute("data-rrra-nav");
          b.classList.toggle("active", t === id);
        });
        try { localStorage.setItem("clarity_active_tab", id); } catch (e) {}
      } catch (e) {}
    });
    stub("memeFetchRrra", function () { return Promise.resolve(null); });
    stub("memeFetchBg", function () { return Promise.resolve(null); });
    stub("clarityPlaySurahFromSelect", function () {});
    stub("claritySetReciter", function () {});
    stub("toggleHaramainLive", function () {});
    stub("toggleQuranStream", function () {});
    stub("resetToGateView", function () { try { w.location.href = "/"; } catch (e) {} });
    stub("clarityPickPrimaryDoor", function (door) {
      try {
        if (door === "today") w.location.href = "/daily/";
        else if (door === "learn") w.location.href = "/campus/";
        else if (door === "prepare") w.location.href = "/amana/";
        else w.location.href = "/";
      } catch (e) {}
    });
    log("phase0:stubs");
  }

  function loadScriptOnce(src, flagAttr, flagVal) {
    return new Promise(function (resolve) {
      if (d.querySelector("script[" + flagAttr + '="' + flagVal + '"]')) {
        resolve(true);
        return;
      }
      var s = d.createElement("script");
      s.src = src;
      s.async = false;
      s.setAttribute(flagAttr, flagVal);
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      (d.head || d.documentElement).appendChild(s);
    });
  }

  function loadCoreAbs() {
    if (w.__CLARITY_CORE_ABS_LOADED__) return Promise.resolve(true);
    if (d.querySelector('script[data-clarity-core-abs="1"]')) {
      w.__CLARITY_CORE_ABS_LOADED__ = true;
      return Promise.resolve(true);
    }
    return loadScriptOnce(CORE_ABS + "?v=" + CORE_VER, "data-clarity-core-abs", "1").then(function (ok) {
      if (ok) {
        w.__CLARITY_CORE_ABS_LOADED__ = true;
        try { d.dispatchEvent(new CustomEvent("clarity-core-ready")); } catch (e) {}
        log("phase0:core-ok");
      } else log("phase0:core-fail");
      return ok;
    });
  }

  /* ---------- Dual-stack guard: block second meme/callig/tab from companion-inline ---------- */
  function dualStackGuard() {
    /* Mark that room-owned craft is preferred; later legacy scripts can no-op if they check flags */
    w.__CLARITY_COMPANION_CRAFT_OWNER__ = "room";
    w.__CLARITY_MEME_OWNER__ = "room";
    w.__CLARITY_CALLIG_OWNER__ = "room";
    w.__CLARITY_TAB_OWNER__ = "room";
    /* Poison common legacy duplicate markers if not already evaluated */
    try {
      var poisons = [
        "/assets/companion-inline/inline-bundle-meme-v1.js",
        "/assets/companion-inline/inline-clarity_callig_pad_boot.js",
        "/assets/companion-inline/inline-clarity_tab_persist.js"
      ];
      poisons.forEach(function (path) {
        if (!d.querySelector('script[data-legacy-blocked="' + path + '"]')) {
          var m = d.createElement("script");
          m.type = "text/plain";
          m.setAttribute("data-legacy-blocked", path);
          d.head.appendChild(m);
        }
      });
    } catch (e) {}
    log("phase0:dual-stack-guard");
  }

  /* ---------- Phase 1: tab integrity ---------- */
  function phase1Tabs() {
    function bindNav() {
      d.querySelectorAll(".bottom-nav a, .bottom-nav button, .rrra-bottom-nav a, .rrra-bottom-nav button, [data-tab], [data-rrra-nav]").forEach(function (el) {
        if (el.__phase05TabBound) return;
        el.__phase05TabBound = true;
        el.addEventListener("click", function (ev) {
          var id = el.getAttribute("data-tab") || el.getAttribute("data-rrra-nav");
          if (!id) {
            var href = el.getAttribute("href") || "";
            var m = href.match(/#?(reminder|reality|reflection|action|notes|about)/i);
            if (m) id = m[1].toLowerCase();
          }
          if (!id) return;
          ev.preventDefault();
          if (typeof w.switchTab === "function") w.switchTab(id);
        });
      });
    }
    bindNav();
    var id = "reminder";
    try { id = localStorage.getItem("clarity_active_tab") || "reminder"; } catch (e) {}
    if (typeof w.switchTab === "function") w.switchTab(id);
    log("phase1:tabs");
  }

  /* ---------- Phase 2: single banner owner flag (defer to banner-owner-v3 if present) ---------- */
  function phase2Banner() {
    w.__CLARITY_BANNER_OWNER_CLAIM__ = "phase05";
    /* If full banner-owner-v3 already on page, do not fight it */
    if (w.__CLARITY_BANNER_OWNER_V3__) {
      log("phase2:banner-owner-v3-present");
      return;
    }
    /* Soft claim legacy flags so duplicate owners skip if they check once-guards after us */
    w.__CLARITY_BANNER_CONTROL_N34__ = w.__CLARITY_BANNER_CONTROL_N34__ || true;
    log("phase2:banner-claim");
  }

  /* ---------- Phase 3: craft APIs (prefer room; no strip) ---------- */
  function phase3Craft() {
    var DAILY = [
      { ar: "فَاذْكُرُونِي أَذْكُرْكُمْ", en: "So remember Me; I will remember you.", ref: "Qur'an 2:152 · educational" },
      { ar: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", en: "Verily, in the remembrance of Allah do hearts find rest.", ref: "Qur'an 13:28 · educational" }
    ];
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    function applyLine(line, bg) {
      if (!line) return;
      try {
        if (typeof w.clarityMemeFill === "function") w.clarityMemeFill(line.ar, line.en, line.ref);
        else if (typeof w.memeApplyVerseCard === "function") w.memeApplyVerseCard(line.ar, line.en, "", line.ref);
        else {
          var t = d.getElementById("meme-top-input");
          var m = d.getElementById("meme-mid-input");
          var b = d.getElementById("meme-bottom-input");
          if (t) t.value = line.ar;
          if (m) m.value = line.en;
          if (b) b.value = line.ref;
          if (typeof w.memeDraw === "function") w.memeDraw();
        }
      } catch (e) {}
      if (bg && typeof w.memeFetchBg === "function") {
        try { w.memeFetchBg(bg); } catch (e2) {}
      }
    }
    if (typeof w.memeFetchBg !== "function") {
      w.memeFetchBg = function (kind) {
        kind = String(kind || "nature");
        var url = "https://picsum.photos/seed/c-" + kind + "-" + (Date.now() % 9999) + "/1200/900.jpg";
        try {
          if (typeof w.memeSetBackgroundUrl === "function") w.memeSetBackgroundUrl(url);
        } catch (e) {}
        return Promise.resolve(url);
      };
    }
    if (typeof w.memeFetchRrra !== "function") {
      w.memeFetchRrra = function () {
        applyLine(pick(DAILY), "holy");
        return Promise.resolve(true);
      };
    }
    if (typeof w.memeDailyVerse !== "function") {
      w.memeDailyVerse = function () { applyLine(pick(DAILY), "holy"); };
    }
    try {
      d.querySelectorAll(".meme-chip-row .mv-chip, #meme-card .mv-chip").forEach(function (el) {
        el.style.display = "";
        el.removeAttribute("hidden");
      });
    } catch (e) {}
    log("phase3:craft");
  }

  /* ---------- Phase 4: path plaques only — no 4-track poll as room home ---------- */
  function phase4Path() {
    try {
      d.documentElement.setAttribute("data-shell-mode", "companion");
      d.documentElement.setAttribute("data-clarity-room", "companion");
      w.__CLARITY_SKIP_DAY_LANDING__ = true;
      /* Hide welcome 4-track poll if present as full-screen gate inside companion room */
      var welcome = d.getElementById("clarity-welcome") || d.querySelector(".clarity-welcome-overlay");
      if (welcome && welcome.classList && welcome.classList.contains("show")) {
        welcome.classList.remove("show");
        welcome.setAttribute("aria-hidden", "true");
      }
      /* Prefer path plaques visible; do not delete curriculum cards */
      d.querySelectorAll("[data-path-plaque], .path-plaque, .grave-path-tile").forEach(function (el) {
        el.style.display = "";
        el.removeAttribute("hidden");
      });
    } catch (e) {}
    log("phase4:path");
  }

  /* ---------- Phase 5: smoke matrix ---------- */
  function phase5Smoke() {
    var issues = [];
    var tabs = ["reminder", "reality", "reflection", "action", "notes", "about"];
    var coreOk = !!(w.__CLARITY_CORE_ABS_LOADED__ || w.__CLARITY_SPINE_DEDUPE_V1__ ||
      d.querySelector('script[data-clarity-core-abs="1"]') ||
      d.querySelector('script[src*="clarity-core-block-8"]'));
    if (!coreOk) {
      issues.push("core-abs-not-marked");
    }
    if (typeof w.switchTab !== "function") issues.push("switchTab-missing");
    var panels = d.querySelectorAll(".tab-panel").length;
    if (panels === 0) issues.push("no-tab-panels");
    var main = d.getElementById("main-content");
    if (main) {
      try {
        var disp = w.getComputedStyle(main).display;
        if (disp === "none") issues.push("main-content-hidden");
      } catch (e) {}
    }
    var ok = issues.length === 0;
    w.__CLARITY_PHASE05_SMOKE__ = { ok: ok, issues: issues, tabs: tabs, panels: panels, log: LOG.slice() };
    try {
      d.dispatchEvent(new CustomEvent("clarity-phase05-ready", { detail: w.__CLARITY_PHASE05_SMOKE__ }));
    } catch (e) {}
    log(ok ? "phase5:PASS" : "phase5:FAIL:" + issues.join(","));
    return w.__CLARITY_PHASE05_SMOKE__;
  }

  function runAll() {
    installStubs();
    dualStackGuard();
    loadCoreAbs().then(function () {
      phase1Tabs();
      phase2Banner();
      phase3Craft();
      phase4Path();
      phase5Smoke();
    });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(runAll, 20); });
  else setTimeout(runAll, 20);
  d.addEventListener("clarity-core-ready", function () {
    phase1Tabs();
    phase3Craft();
    phase5Smoke();
  });
  d.addEventListener("clarity-a2-spine-ready", function () {
    phase1Tabs();
    phase3Craft();
    phase5Smoke();
  });
  w.addEventListener("load", function () {
    setTimeout(function () {
      phase1Tabs();
      phase4Path();
      phase5Smoke();
    }, 200);
  });

  w.ClarityPhase05 = {
    smoke: phase5Smoke,
    log: function () { return LOG.slice(); },
    version: "1.0.0"
  };
})(window, document);

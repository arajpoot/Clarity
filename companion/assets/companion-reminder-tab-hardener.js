/*! companion-reminder-tab-hardener.js · Reminder L2 extract · educational only — not a fatwa */
/*! Reminder tab panels · shell hardener v2 · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__RP_SHELL_TAB_HARDENER__ === "20261217H2") {
    /* still allow re-run hooks */
  } else {
    w.__RP_SHELL_TAB_HARDENER__ = "20261217H2";
  }

  function hideAllShowOne(root, itemSel, keyAttr, keyVal, btnSel, btnAttr) {
    if (!root) return false;
    var found = false;
    root.querySelectorAll(itemSel).forEach(function (el) {
      var on = (el.getAttribute(keyAttr) || "") === keyVal;
      if (on) {
        found = true;
        el.classList.add("is-open");
        el.removeAttribute("hidden");
        el.style.display = "";
      } else {
        el.classList.remove("is-open");
        el.setAttribute("hidden", "");
        el.style.display = "none";
      }
    });
    if (btnSel) {
      root.querySelectorAll(btnSel).forEach(function (btn) {
        var on = (btn.getAttribute(btnAttr) || "") === keyVal;
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });
    }
    return found;
  }

  function wireArkan() {
    var root = d.getElementById("rp-arkan-islam");
    if (!root) return;
    var last = "shahadah";
    try {
      var raw = localStorage.getItem("clarity_rp_arkan_v1");
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.last) last = o.last;
      }
    } catch (e) {}
    hideAllShowOne(root, ".pillar-card", "data-pillar-section", last, ".arkan-nav button, [data-pillar]", "data-pillar");
    if (!root.__hardClick) {
      root.__hardClick = true;
      root.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-pillar]");
        if (!btn || !root.contains(btn)) return;
        ev.preventDefault();
        var name = btn.getAttribute("data-pillar") || "shahadah";
        hideAllShowOne(root, ".pillar-card", "data-pillar-section", name, ".arkan-nav button, [data-pillar]", "data-pillar");
        try {
          var bank = { version: 1, last: name, pillars: ["shahadah","salah","sawm","zakat","hajj"], opened: {} };
          localStorage.setItem("clarity_rp_arkan_v1", JSON.stringify(bank));
        } catch (e) {}
        if (w.clarityReminderArkan && w.clarityReminderArkan.open) {
          try { w.clarityReminderArkan.open(name); } catch (e) {}
        }
      }, true);
    }
  }

  function wireDeep() {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    var last = "shahadah";
    try {
      var raw = localStorage.getItem("clarity_rp_pillar_deep_v1");
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.last) last = o.last;
      }
    } catch (e) {}
    hideAllShowOne(root, "[data-pd-desk]", "data-pd-desk", last, "[data-pd]", "data-pd");
    if (!root.__hardClick) {
      root.__hardClick = true;
      root.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-pd]");
        if (!btn || !root.contains(btn)) return;
        ev.preventDefault();
        var name = btn.getAttribute("data-pd") || "shahadah";
        hideAllShowOne(root, "[data-pd-desk]", "data-pd-desk", name, "[data-pd]", "data-pd");
        try {
          localStorage.setItem("clarity_rp_pillar_deep_v1", JSON.stringify({ v: 1, last: name, opened: {} }));
        } catch (e) {}
        if (w.clarityReminderPillarDeep && w.clarityReminderPillarDeep.open) {
          try { w.clarityReminderPillarDeep.open(name); } catch (e) {}
        }
      }, true);
    }
  }

  function wirePath() {
    var root = d.getElementById("rp-path-desk");
    if (!root) return;
    var last = "overview";
    try {
      var raw = localStorage.getItem("clarity_rp_path_desk_v1");
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.last) last = o.last;
      }
    } catch (e) {}
    // path desk may use data-pd-panel / data-pd-tab OR button labels
    var ok = hideAllShowOne(root, "[data-pd-panel]", "data-pd-panel", last, "[data-pd-tab]", "data-pd-tab");
    if (!ok) {
      // fallback: panels as .pd-panel or [data-path-panel]
      hideAllShowOne(root, "[data-path-panel]", "data-path-panel", last, "[data-path-tab]", "data-path-tab");
    }
    if (!root.__hardClick) {
      root.__hardClick = true;
      root.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-pd-tab], [data-path-tab]");
        if (!btn || !root.contains(btn)) return;
        ev.preventDefault();
        var name = btn.getAttribute("data-pd-tab") || btn.getAttribute("data-path-tab") || "overview";
        hideAllShowOne(root, "[data-pd-panel]", "data-pd-panel", name, "[data-pd-tab]", "data-pd-tab");
        hideAllShowOne(root, "[data-path-panel]", "data-path-panel", name, "[data-path-tab]", "data-path-tab");
        try {
          localStorage.setItem("clarity_rp_path_desk_v1", JSON.stringify({ v: 1, last: name }));
        } catch (e) {}
        if (w.clarityPathDesk && w.clarityPathDesk.open) {
          try { w.clarityPathDesk.open(name); } catch (e) {}
        }
      }, true);
    }
  }

  function run() {
    try { wireArkan(); } catch (e) {}
    try { wireDeep(); } catch (e) {}
    try { wirePath(); } catch (e) {}
  }

  function boot() {
    run();
    setTimeout(run, 80);
    setTimeout(run, 300);
    setTimeout(run, 800);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  try { d.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 40); }); } catch (e) {}
  try { w.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 40); }); } catch (e) {}

  // MutationObserver: when shell injects reminder DOM
  try {
    var obs = new MutationObserver(function () {
      if (d.getElementById("rp-arkan-islam") || d.getElementById("rp-path-desk") || d.getElementById("rp-pillar-deep")) {
        setTimeout(run, 30);
      }
    });
    obs.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})(window, document);

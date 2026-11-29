/*! tafseer-studio-v1.js · section card tabs · 20261129TS3
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  w.__TAFSEER_STUDIO_V1__ = "20261129TS3";

  function qs(sel, root) {
    try { return (root || d).querySelector(sel); } catch (e) { return null; }
  }
  function qsa(sel, root) {
    try { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); } catch (e) { return []; }
  }

  function card() {
    return qs("#cs-mount #tafseer-studio-card") || qs("#tafseer-studio-card");
  }

  function nuke(root) {
    if (!root) return;
    root.style.setProperty("display", "block", "important");
    root.style.setProperty("visibility", "visible", "important");
    root.style.setProperty("opacity", "1", "important");
    root.style.setProperty("max-height", "none", "important");
    root.style.setProperty("overflow", "visible", "important");
    root.style.setProperty("pointer-events", "auto", "important");
  }

  function ensureDefaultPanel(root) {
    var panels = qsa("[data-ts-panel]", root);
    if (!panels.length) return;
    var anyOn = panels.some(function (p) {
      return p.classList.contains("is-on") || p.classList.contains("is-active") || !p.hidden;
    });
    if (!anyOn) {
      panels.forEach(function (p, i) {
        var on = i === 0 || p.getAttribute("data-ts-panel") === "live";
        p.hidden = !on;
        p.classList.toggle("is-on", on);
        p.classList.toggle("is-active", on);
      });
      qsa("[data-ts-tab]", root).forEach(function (b, i) {
        var on = i === 0 || b.getAttribute("data-ts-tab") === "live";
        b.classList.toggle("is-on", on);
        b.classList.toggle("is-active", on);
      });
    }
  }

  function bindTabs(root) {
    if (!root) return;
    var tabs = qsa("[data-ts-tab]", root);
    tabs.forEach(function (btn) {
      if (btn.getAttribute("data-ts-bound") === "1") return;
      btn.setAttribute("data-ts-bound", "1");
      btn.addEventListener("click", function (ev) {
        try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
        var name = btn.getAttribute("data-ts-tab");
        tabs.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-on", on);
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        qsa("[data-ts-panel]", root).forEach(function (p) {
          var show = p.getAttribute("data-ts-panel") === name;
          p.hidden = !show;
          p.classList.toggle("is-on", show);
          p.classList.toggle("is-active", show);
        });
        nuke(root);
      });
    });
  }

  function boot() {
    var root = card();
    if (!root) return;
    nuke(root);
    ensureDefaultPanel(root);
    bindTabs(root);
    if (w.CompanionReminderCore && typeof w.CompanionReminderCore.paint === "function") {
      try { w.CompanionReminderCore.paint(); } catch (e) {}
    }
  }

  function schedule() {
    [30, 150, 400, 900, 1600].forEach(function (ms) {
      setTimeout(boot, ms);
    });
  }

  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);
  d.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
    if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") schedule();
  }, true);

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  w.addEventListener("load", schedule);

  try {
    new MutationObserver(function () {
      if (card()) boot();
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.TafseerStudio = { boot: boot, bindTabs: bindTabs, nuke: nuke, version: "20261129TS3" };
})(window, document);

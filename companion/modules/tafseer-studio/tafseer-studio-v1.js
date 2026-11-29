/*! tafseer-studio-v1.js · tabs · nuke blockers · open pill · 20261129TS2
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__TAFSEER_STUDIO_V1__ === "20261129TS2") return;
  w.__TAFSEER_STUDIO_V1__ = "20261129TS2";

  function qs(sel, root) {
    try { return (root || d).querySelector(sel); } catch (e) { return null; }
  }
  function qsa(sel, root) {
    try { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); } catch (e) { return []; }
  }

  function nukeBlockers(root) {
    if (!root) return;
    root.style.setProperty("display", "block", "important");
    root.style.setProperty("visibility", "visible", "important");
    root.style.setProperty("opacity", "1", "important");
    root.style.setProperty("max-height", "none", "important");
    root.style.setProperty("overflow", "visible", "important");
    root.style.setProperty("pointer-events", "auto", "important");
    qsa(".ts-panel.is-on, .ts-panel.is-active, .ts-tabs, .ts-tab", root).forEach(function (n) {
      n.style.setProperty("visibility", "visible", "important");
      n.style.setProperty("opacity", "1", "important");
    });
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
        nukeBlockers(root);
      });
    });
  }

  function enhancePill() {
    var door = qs("#cs-mount #door-tafseer") || qs("#door-tafseer");
    if (!door) return;
    var sum = door.querySelector(":scope > summary") || door.querySelector("summary");
    if (!sum || sum.getAttribute("data-pill-rich") === "1") return;
    sum.setAttribute("data-pill-rich", "1");
    sum.classList.add("cn-studio-pill");
    if (!sum.querySelector(".pill-title")) {
      sum.innerHTML =
        '<span class="pill-ico" aria-hidden="true">📖</span>' +
        '<span class="pill-title">Tafsīr studio · deep learning</span>' +
        '<span class="pill-badge">Closed · calm</span>' +
        '<span class="pill-sub">One āyah path · read · understand · act · open only when you want depth · educational only — not a fatwa</span>';
    }
    door.addEventListener("toggle", function () {
      var badge = sum.querySelector(".pill-badge");
      if (badge) badge.textContent = door.open ? "Open · focus" : "Closed · calm";
      if (door.open) {
        var card = qs("#tafseer-studio-card", door);
        bindTabs(card);
        nukeBlockers(card);
        if (w.CompanionReminderCore && typeof w.CompanionReminderCore.paint === "function") {
          try { w.CompanionReminderCore.paint(); } catch (e) {}
        }
      }
    });
  }

  function boot() {
    enhancePill();
    var card = qs("#cs-mount #tafseer-studio-card") || qs("#tafseer-studio-card");
    if (card) {
      bindTabs(card);
      var door = qs("#cs-mount #door-tafseer") || qs("#door-tafseer");
      if (door && door.open) nukeBlockers(card);
    }
  }

  function schedule() {
    setTimeout(boot, 30);
    setTimeout(boot, 200);
    setTimeout(boot, 600);
    setTimeout(boot, 1200);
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
      if (qs("#cs-mount #door-tafseer") || qs("#cs-mount #tafseer-studio-card")) boot();
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.TafseerStudio = { boot: boot, bindTabs: bindTabs, nuke: nukeBlockers, version: "20261129TS2" };
})(window, document);

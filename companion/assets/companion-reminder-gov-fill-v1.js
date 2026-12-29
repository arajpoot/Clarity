/*! companion-reminder-gov-fill-v1.js · GOV-AUDIT-FILL-20261228
 * Master Foundation Contract GOV-20261227-TAWHEED-MODEL — gap fill for Reminder tab
 * Bismillāh · educational only — not a fatwa · not a grade of īmān
 * Fills: §B1 contract id · §M1 island markers · PAGE-UI stamp · §D1 honesty chip on Commands
 * Does NOT strip content (§R2) · does NOT paint desks from shell (§M2)
 */
(function (w, d) {
  "use strict";
  var VER = "GOV-AUDIT-FILL-20261228";
  var CONTRACT = "GOV-20261227-TAWHEED-MODEL";
  if (w.__RM_GOV_FILL_V1__ === VER) return;
  w.__RM_GOV_FILL_V1__ = VER;

  var ISLANDS = [
    { id: "rp-tawheed-desk", section: "tawheed-desk", seal: "REMINDER-TAWHEED-DESK" },
    { id: "rp-commands", section: "commands", seal: "REMINDER-COMMANDS-SEC02" },
    { id: "rp-arkan-islam", section: "five-pillars-lived", seal: "PILLARS-SECTION" },
    { id: "rp-pillar-deep", section: "five-pillars-desks", seal: "PILLARS-DESKS" },
    { id: "rp-names", section: "asma-names", seal: "ASMA-NAMES" },
    { id: "rp-quran-path", section: "quran-path", seal: "QURAN-PATH" },
    { id: "rp-seerah-desk", section: "seerah-desk", seal: "SEERAH-DESK" },
    { id: "rp-pname", section: "prophet-daily-name", seal: "PNAME" }
  ];

  function markRoot() {
    var root = d.documentElement;
    if (!root) return;
    root.setAttribute("data-governance", CONTRACT);
    root.setAttribute("data-gov-model", CONTRACT);
    root.setAttribute("data-gov-invoke", "Bismillāh");
    root.setAttribute("data-gov-alias", "TAWHEED_PILLAR");
    root.setAttribute("data-gov-page-ui", "GOV-PAGE-UI-1");
    root.setAttribute("data-gov-fill", VER);
    root.setAttribute("data-clarity-room", root.getAttribute("data-clarity-room") || "companion");
    root.setAttribute("data-clarity-tab", root.getAttribute("data-clarity-tab") || "reminder");
    /* Preserve self-contained authority (§M2) */
    if (!root.getAttribute("data-self-contained"))
      root.setAttribute("data-self-contained", "reminder");
  }

  function markIsland(spec) {
    var el = d.getElementById(spec.id);
    if (!el) return false;
    el.setAttribute("data-shell-hands-off", "1");
    el.setAttribute("data-tab-owned", "reminder");
    if (!el.getAttribute("data-section")) el.setAttribute("data-section", spec.section);
    el.setAttribute("data-island", spec.section);
    el.setAttribute("data-gov-clause", "GOV-M1");
    if (!el.getAttribute("data-build-seal"))
      el.setAttribute("data-build-seal", spec.seal + "-" + VER);
    return true;
  }

  function ensureCmdHonesty() {
    var sec = d.getElementById("rp-commands");
    if (!sec) return;
    if (sec.querySelector("[data-gov-edu='commands']")) return;
    var chip = d.createElement("p");
    chip.className = "edu-chip rp-edu";
    chip.setAttribute("data-gov-edu", "commands");
    chip.setAttribute("data-gov-clause", "GOV-D1");
    chip.textContent =
      "Educational only — not a fatwa · not a grade of īmān · verify on Quran.com · prefer a local teacher for personal rulings";
    sec.appendChild(chip);
  }

  function fill() {
    markRoot();
    ISLANDS.forEach(markIsland);
    ensureCmdHonesty();
    try {
      w.__CLARITY_GOV_REMINDER__ = {
        contract: CONTRACT,
        fill: VER,
        islands: ISLANDS.map(function (x) { return x.id; }),
        educational_only: true,
        not_a_fatwa: true
      };
    } catch (e) {}
  }

  function boot() {
    fill();
    setTimeout(fill, 120);
    setTimeout(fill, 600);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function (ev) {
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch (e) {}
    setTimeout(fill, 40);
    setTimeout(fill, 300);
  });
})(window, document);

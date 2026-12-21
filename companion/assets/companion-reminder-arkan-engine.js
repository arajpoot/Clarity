/*! companion-reminder-arkan-engine.js · BUILD_SEAL PILLARS-DEED-CALM · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  var VER = "20261220PILLARS-DEED";
  var KEY = "clarity_rp_arkan_v1";
  var bank = {
    version: 1,
    master: { ref: "Bukhari 8 · Muslim 16" },
    pillars: ["shahadah", "salah", "sawm", "zakat", "hajj"],
    last: "shahadah",
    opened: {}
  };
  var booting = false;

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    try {
      var el = $("arkan-status");
      if (el) el.textContent = msg || "";
    } catch (e) {}
  }
  function loadBank() {
    try {
      var raw = w.localStorage && localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.version === 1) bank = o;
      }
    } catch (e) {}
  }
  function saveBank() {
    try {
      if (w.localStorage) localStorage.setItem(KEY, JSON.stringify(bank));
    } catch (e) {}
  }

  /** One open card only — clear all is-open/hidden/display first */
  function openPillar(name) {
    var root = $("rp-arkan-islam");
    if (!root) return;
    name = name || "shahadah";
    if (bank.pillars.indexOf(name) < 0) name = "shahadah";
    bank.last = name;
    bank.opened[name] = (bank.opened[name] || 0) + 1;
    saveBank();

    root.querySelectorAll(".pillar-card").forEach(function (card) {
      var on = card.getAttribute("data-pillar-section") === name;
      card.classList.toggle("is-open", on);
      if (on) {
        card.removeAttribute("hidden");
        card.style.removeProperty("display");
      } else {
        card.setAttribute("hidden", "");
        card.style.display = "none";
      }
    });
    root.querySelectorAll(".arkan-nav button[data-pillar]").forEach(function (btn) {
      var on = btn.getAttribute("data-pillar") === name;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.classList.toggle("is-on", on);
    });
    status("Studying · " + name + " · banked on this device");
  }

  function wire() {
    var root = $("rp-arkan-islam");
    if (!root) return false;
    root.setAttribute("data-build-seal", "PILLARS-SECTION-DEED-CALM-20261220");
    root.setAttribute("data-wire-live", "1");

    /* NAV ONLY — never treat deed/links/ayah as pillar switches */
    if (root.getAttribute("data-arkan-delegate") !== "1") {
      root.setAttribute("data-arkan-delegate", "1");
      root.addEventListener(
        "click",
        function (ev) {
          var t = ev.target;
          /* Isolate Today's deed + link pills + ayah blocks from capture chaos */
          if (t && t.closest) {
            if (t.closest(".deed, .links, .ayah-block, .body, .ar-name, a[href]")) {
              /* allow native <a> navigation; do not run openPillar */
              return;
            }
          }
          var nav = root.querySelector(".arkan-nav");
          var btn = t && t.closest ? t.closest("button[data-pillar]") : null;
          if (!btn || !nav || !nav.contains(btn)) return;
          try {
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            else ev.stopPropagation();
          } catch (e0) {}
          openPillar(btn.getAttribute("data-pillar"));
        },
        true
      );
    }

    /* Soft-stop bubble from link row (belt + suspenders) */
    if (root.getAttribute("data-arkan-links-quiet") !== "1") {
      root.setAttribute("data-arkan-links-quiet", "1");
      root.querySelectorAll(".links, .deed").forEach(function (el) {
        el.addEventListener(
          "click",
          function (ev) {
            try {
              if (ev.stopPropagation) ev.stopPropagation();
            } catch (e1) {}
          },
          false
        );
      });
    }

    loadBank();
    openPillar(bank.last || "shahadah");
    root.setAttribute("data-arkan-wired", VER);
    return true;
  }

  function boot() {
    if (booting) return false;
    booting = true;
    try {
      return wire();
    } finally {
      setTimeout(function () { booting = false; }, 400);
    }
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "").toLowerCase();
    } catch (e) {}
    if (t && t !== "reminder") return;
    setTimeout(boot, 100);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 50); });
  else setTimeout(boot, 50);

  w.ClarityArkanIslam = {
    open: openPillar,
    openPillar: openPillar,
    wire: wire,
    boot: boot,
    section: "five-pillars-lived",
    seal: "PILLARS-SECTION-DEED-CALM-20261220"
  };
  w.clarityReminderArkan = w.ClarityArkanIslam;
  w.__RP_ARKAN_ISLAM__ = VER;
})(window, document);

/*! companion-reminder-arkan-engine.js · BUILD_SEAL PILLARS-SECTION-FINAL · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  var VER = "20261220PILLARS";
  var KEY = "clarity_rp_arkan_v1";
  var bank = {
    version: 1,
    master: { ref: "Bukhari 8 · Muslim 16" },
    pillars: ["shahadah", "salah", "sawm", "zakat", "hajj"],
    last: "shahadah",
    opened: {}
  };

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
      if (on) card.removeAttribute("hidden");
      else card.setAttribute("hidden", "");
    });
    root.querySelectorAll(".arkan-nav button[data-pillar]").forEach(function (btn) {
      var on = btn.getAttribute("data-pillar") === name;
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    status("Studying · " + name + " · banked on this device");
  }
  function wire() {
    var root = $("rp-arkan-islam");
    if (!root) return;
    root.setAttribute("data-build-seal", "PILLARS-SECTION-FINAL-20261220");
    root.setAttribute("data-wire-live", "1");
    /* CALM: one delegated listener for pillar tabs */
    if (!root.__arkanDelegate) {
      root.__arkanDelegate = true;
      root.addEventListener(
        "click",
        function (ev) {
          var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-pillar]") : null;
          if (!btn || !root.contains(btn)) return;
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
    if (root.getAttribute("data-arkan-wired") === VER) {
      openPillar(bank.last || "shahadah");
      return;
    }
    root.setAttribute("data-arkan-wired", VER);
    loadBank();
    openPillar(bank.last || "shahadah");
  }
  function boot() {
    loadBank();
    wire();
  }
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "").toLowerCase();
    } catch (e) {}
    if (t && t !== "reminder") return;
    setTimeout(boot, 80);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 40); });
  else setTimeout(boot, 40);

  w.ClarityArkanIslam = {
    open: openPillar,
    openPillar: openPillar,
    wire: wire,
    boot: boot,
    section: "five-pillars-lived",
    seal: "PILLARS-SECTION-FINAL-20261220"
  };
  w.clarityReminderArkan = w.ClarityArkanIslam;
  w.__RP_ARKAN_ISLAM__ = VER;
})(window, document);

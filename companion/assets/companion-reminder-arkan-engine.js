/*! companion-reminder-arkan-engine.js · Reminder L2 extract · educational only — not a fatwa */
/*! Five Pillars engine · shell-mount safe · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  var VER = "20261217S1";
  var KEY = "clarity_rp_arkan_v1";
  var bank = { version: 1, master: { ref: "Bukhari 8 · Muslim 16" }, pillars: ["shahadah","salah","sawm","zakat","hajj"], last: "shahadah", opened: {} };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    try { var el = $("arkan-status"); if (el) el.textContent = msg || ""; } catch (e) {}
  }
  function loadBank() {
    try {
      var raw = w.localStorage && localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.version === 1) bank = o; }
    } catch (e) {}
  }
  function saveBank() {
    try { if (w.localStorage) localStorage.setItem(KEY, JSON.stringify(bank)); } catch (e) {}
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
    root.querySelectorAll(".arkan-nav button, [data-pillar]").forEach(function (btn) {
      if (!btn.getAttribute("data-pillar")) return;
      var on = btn.getAttribute("data-pillar") === name;
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    status("Studying · " + name + " · banked on this device");
  }
  function wire() {
    var root = $("rp-arkan-islam");
    if (!root) return;
    // allow re-wire after shell remount (new DOM node)
    if (root.getAttribute("data-arkan-wired") === VER) return;
    root.setAttribute("data-arkan-wired", VER);
    loadBank();
    root.querySelectorAll(".arkan-nav button, [data-pillar]").forEach(function (btn) {
      if (btn.__arkan) return;
      btn.__arkan = true;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        openPillar(btn.getAttribute("data-pillar"));
      });
    });
    openPillar(bank.last || "shahadah");
  }
  function boot() {
    loadBank();
    wire();
    setTimeout(wire, 50);
    setTimeout(wire, 250);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  try { d.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 60); }); } catch (e) {}
  try { w.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 60); }); } catch (e) {}
  w.clarityReminderArkan = { open: openPillar, wire: wire };
  w.__RP_ARKAN_ISLAM__ = VER;
})(window, document);

/*! companion-reminder-pillar-deep.js · Reminder L2 extract · educational only — not a fatwa */
/*! Pillar deep desks · shell-mount safe · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  var VER = "20261217S1";
  var KEY = "clarity_rp_pillar_deep_v1";
  function load() {
    try {
      var raw = w.localStorage && localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.v === 1) return o; }
    } catch (e) {}
    return { v: 1, last: "shahadah", opened: {} };
  }
  function save(o) {
    try { if (w.localStorage) localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function open(name) {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    name = name || "shahadah";
    var st = load();
    st.last = name;
    st.opened[name] = (st.opened[name] || 0) + 1;
    save(st);
    root.querySelectorAll("[data-pd-desk]").forEach(function (c) {
      var on = c.getAttribute("data-pd-desk") === name;
      c.classList.toggle("is-open", on);
      if (on) c.removeAttribute("hidden"); else c.setAttribute("hidden", "");
    });
    root.querySelectorAll("[data-pd]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-pd") === name ? "true" : "false");
    });
    var el = d.getElementById("pd-status");
    if (el) el.textContent = "Desk · " + name + " · banked on device";
  }
  function wire() {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    if (root.getAttribute("data-pd-wired") === VER) return;
    root.setAttribute("data-pd-wired", VER);
    root.querySelectorAll("[data-pd]").forEach(function (btn) {
      if (btn.__pd) return;
      btn.__pd = true;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        open(btn.getAttribute("data-pd"));
      });
    });
    open(load().last || "shahadah");
  }
  function boot() {
    wire();
    setTimeout(wire, 50);
    setTimeout(wire, 250);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  try { d.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 60); }); } catch (e) {}
  try { w.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 60); }); } catch (e) {}
  w.clarityReminderPillarDeep = { open: open, wire: wire };
  w.__RP_PILLAR_DEEP__ = VER;
})(window, document);

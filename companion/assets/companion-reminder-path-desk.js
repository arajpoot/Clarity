/*! companion-reminder-path-desk.js · Reminder L2 extract · educational only — not a fatwa */
/*! Path desk tabs · shell-mount safe · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  var VER = "20261217S1";
  var KEY = "clarity_rp_path_desk_v1";
  function load() {
    try {
      var raw = w.localStorage && localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.v === 1) return o; }
    } catch (e) {}
    return { v: 1, last: "overview" };
  }
  function save(o) {
    try { if (w.localStorage) localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function open(name) {
    var root = d.getElementById("rp-path-desk");
    if (!root) return;
    name = name || "overview";
    var st = load(); st.last = name; save(st);
    root.querySelectorAll("[data-pd-panel]").forEach(function (p) {
      var on = p.getAttribute("data-pd-panel") === name;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
    });
    root.querySelectorAll("[data-pd-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-pd-tab") === name ? "true" : "false");
    });
  }
  function wire() {
    var root = d.getElementById("rp-path-desk");
    if (!root) return;
    if (root.getAttribute("data-pathdesk-wired") === VER) return;
    root.setAttribute("data-pathdesk-wired", VER);
    root.querySelectorAll("[data-pd-tab]").forEach(function (btn) {
      if (btn.__pd) return;
      btn.__pd = true;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        open(btn.getAttribute("data-pd-tab"));
      });
    });
    open(load().last || "overview");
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
  w.clarityPathDesk = { open: open, wire: wire };
  w.__RP_PATH_DESK__ = VER;
})(window, document);

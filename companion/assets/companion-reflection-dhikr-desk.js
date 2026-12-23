/*! companion-reflection-dhikr-desk.js · DHK1 · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  w.__RF_DHIKR_DESK__ = "20261222DHK1";
  var KEY = "clarity_reflection_dhikr_daily_v1";

  function root() { return d.getElementById("reflection-dhikr-desk"); }
  function ensureCss() {
    if (d.getElementById("dhk-desk-css-link")) return;
    var link = d.createElement("link");
    link.id = "dhk-desk-css-link";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-reflection-dhikr-desk.css?v=20261222DHK1";
    d.head.appendChild(link);
  }
  function showTab(name) {
    var r = root(); if (!r) return;
    if (!name) name = "message";
    r.querySelectorAll("[data-dhk-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-dhk-tab") === name);
    });
    r.querySelectorAll("[data-dhk-panel]").forEach(function (p) {
      var on = p.getAttribute("data-dhk-panel") === name;
      p.classList.toggle("is-on", on);
      if (on) { p.removeAttribute("hidden"); p.hidden = false; p.style.setProperty("display", "block", "important"); }
      else { p.setAttribute("hidden", ""); p.hidden = true; p.style.setProperty("display", "none", "important"); }
    });
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "{}");
      var day = new Date().toISOString().slice(0, 10);
      if (o.day !== day) return { day: day, c: {} };
      return o;
    } catch (e) { return { day: new Date().toISOString().slice(0, 10), c: {} }; }
  }
  function save(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function paint() {
    var o = load(), n = 0;
    [1,2,3,4,5].forEach(function (i) {
      var el = d.getElementById("dhk-c" + i);
      if (!el) return;
      el.checked = !!(o.c && o.c[i]);
      if (el.checked) n++;
    });
    var p = d.getElementById("dhk-progress");
    if (p) p.textContent = n + " / 5 marked · local only";
  }
  function hideLegacy() {
    d.body.classList.add("dhk-desk-on");
    ["rf-daily-dhikr-card", "rf-a-rust-and-the-polish-of-dhikr", "rf-h-daily-dhikr-quality-over-count"].forEach(function (id) {
      var el = d.getElementById(id);
      if (el) { el.setAttribute("hidden", ""); el.style.display = "none"; }
    });
  }
  function bind() {
    var r = root(); if (!r) return;
    r.setAttribute("data-dhk-bound", "1");
    r.setAttribute("data-wire-live", "1");
    if (!r.__dhkClick) {
      r.__dhkClick = function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var tab = t.closest("[data-dhk-tab]");
        if (tab && r.contains(tab)) { showTab(tab.getAttribute("data-dhk-tab")); return; }
        if (t.id === "dhk-reset-day" || (t.closest && t.closest("#dhk-reset-day"))) {
          save({ day: new Date().toISOString().slice(0, 10), c: {} });
          paint();
        }
      };
      r.addEventListener("click", r.__dhkClick);
    }
    r.querySelectorAll("input[data-dhk]").forEach(function (el) {
      if (el.__dhkBound) return;
      el.__dhkBound = true;
      el.addEventListener("change", function () {
        var o = load();
        if (!o.c) o.c = {};
        o.c[el.getAttribute("data-dhk")] = !!el.checked;
        o.day = new Date().toISOString().slice(0, 10);
        save(o);
        paint();
      });
    });
    showTab("message");
    paint();
    hideLegacy();
  }
  function boot() { ensureCss(); bind(); }
  w.ClarityDhikrDesk = { boot: boot, showTab: showTab, seal: "DHK-20261222DHK1" };
  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reflection") return;
    setTimeout(boot, 40);
    setTimeout(boot, 280);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  else setTimeout(boot, 0);
})(window, document);

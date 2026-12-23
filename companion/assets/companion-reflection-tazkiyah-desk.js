/*! companion-reflection-tazkiyah-desk.js · Tazkiyah desk · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  w.__RF_TAZKIYAH_DESK__ = "20261222TAZ1";
  var KEY = "clarity_reflection_taz_daily_v1";

  function root() { return d.getElementById("reflection-tazkiyah-desk"); }
  function ensureCss() {
    if (d.getElementById("taz-desk-css-link")) return;
    var link = d.createElement("link");
    link.id = "taz-desk-css-link";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-reflection-tazkiyah-desk.css?v=20261222TAZ1";
    d.head.appendChild(link);
  }

  function showTab(name) {
    var r = root(); if (!r) return;
    if (!name) name = "message";
    r.querySelectorAll("[data-taz-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-taz-tab") === name);
    });
    r.querySelectorAll("[data-taz-panel]").forEach(function (p) {
      var on = p.getAttribute("data-taz-panel") === name;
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
    [1,2,3,4,5,6].forEach(function (i) {
      var el = d.getElementById("taz-c" + i);
      if (!el) return;
      el.checked = !!(o.c && o.c[i]);
      if (el.checked) n++;
    });
    var p = d.getElementById("taz-progress");
    if (p) p.textContent = n + " / 6 marked · local only";
  }

  function bind() {
    var r = root(); if (!r || r.getAttribute("data-taz-bound") === "1") return;
    r.setAttribute("data-taz-bound", "1");
    r.setAttribute("data-wire-live", "1");
    r.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var tab = t.closest("[data-taz-tab]");
      if (tab && r.contains(tab)) { showTab(tab.getAttribute("data-taz-tab")); return; }
      if (t.id === "taz-reset-day" || t.closest("#taz-reset-day")) {
        save({ day: new Date().toISOString().slice(0, 10), c: {} });
        paint();
      }
    });
    r.querySelectorAll("input[data-taz]").forEach(function (el) {
      el.addEventListener("change", function () {
        var o = load();
        if (!o.c) o.c = {};
        o.c[el.getAttribute("data-taz")] = !!el.checked;
        o.day = new Date().toISOString().slice(0, 10);
        save(o);
        paint();
      });
    });
    showTab("message");
    paint();
  }

  function boot() { ensureCss(); bind(); }
  w.ClarityTazkiyahDesk = { boot: boot, showTab: showTab, seal: "TAZ-20261222TAZ1" };

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reflection") return;
    setTimeout(boot, 40);
    setTimeout(boot, 300);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  else setTimeout(boot, 0);
})(window, document);

/*! companion-reflection-tazkiyah-desk.js · TAZ3 · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.ClarityTazkiyahDesk && w.ClarityTazkiyahDesk.seal && String(w.ClarityTazkiyahDesk.seal).indexOf("TAZ3") === 0) {
    try { w.ClarityTazkiyahDesk.boot(); } catch (e) {}
    return;
  }
  /* fallback: load behavior identical to inline — re-exec path if inline missing */
  w.__RF_TAZKIYAH_DESK__ = "20261222TAZ4";
  var KEY = "clarity_reflection_taz_daily_v1";
  function root() { return d.getElementById("reflection-tazkiyah-desk"); }
  function showTab(name) {
    var r = root(); if (!r) return;
    name = name || "message";
    r.querySelectorAll("[data-taz-tab]").forEach(function (b) {
      var on = b.getAttribute("data-taz-tab") === name;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    r.querySelectorAll("[data-taz-panel]").forEach(function (p) {
      var on = p.getAttribute("data-taz-panel") === name;
      p.classList.toggle("is-on", on);
      if (on) {
        p.removeAttribute("hidden"); p.hidden = false;
        p.style.setProperty("display", "block", "important");
        p.style.setProperty("visibility", "visible", "important");
      } else {
        p.setAttribute("hidden", ""); p.hidden = true;
        p.style.setProperty("display", "none", "important");
      }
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
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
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
  function onClick(ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var r = root(); if (!r) return;
    var tab = t.closest("[data-taz-tab]");
    if (tab && r.contains(tab)) { ev.preventDefault(); showTab(tab.getAttribute("data-taz-tab")); return; }
    if (t.id === "taz-reset-day" || (t.closest && t.closest("#taz-reset-day"))) {
      save({ day: new Date().toISOString().slice(0, 10), c: {} }); paint();
    }
  }
  function boot() {
    var r = root(); if (!r) return;
    if (!w.__TAZ3_CLICK__) { w.__TAZ3_CLICK__ = true; d.addEventListener("click", onClick, true); }
    r.setAttribute("data-wire-live", "1");
    r.querySelectorAll("input[data-taz]").forEach(function (el) {
      if (el.getAttribute("data-taz-bound") === "1") return;
      el.setAttribute("data-taz-bound", "1");
      el.addEventListener("change", function () {
        var o = load(); if (!o.c) o.c = {};
        o.c[el.getAttribute("data-taz")] = !!el.checked;
        o.day = new Date().toISOString().slice(0, 10); save(o); paint();
      });
    });
    showTab("message"); paint();
  }
  w.ClarityTazkiyahDesk = { boot: boot, showTab: showTab, seal: "TAZ3-20261222TAZ3" };
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = ""; try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reflection") return;
    setTimeout(boot, 40); setTimeout(boot, 300);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  else setTimeout(boot, 0);
})(window, document);

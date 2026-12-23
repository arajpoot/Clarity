/*! companion-action-hereafter-path.js · HEP2 · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  w.__ACTION_HEP__ = "20261222HEP3";
  var KEY = "clarity_action_hep_daily_v1";

  function root() { return d.getElementById("action-hereafter-path-desk"); }

  function ensureCss() {
    if (d.getElementById("hep-desk-css-link")) return;
    var link = d.createElement("link");
    link.id = "hep-desk-css-link";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-action-hereafter-path.css?v=20261222HEP3";
    d.head.appendChild(link);
  }

  function showTab(name) {
    var r = root(); if (!r) return;
    if (!name) name = "message";
    r.querySelectorAll("[data-hep-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-hep-tab") === name);
    });
    r.querySelectorAll("[data-hep-panel]").forEach(function (p) {
      var on = p.getAttribute("data-hep-panel") === name;
      p.classList.toggle("is-on", on);
      if (on) {
        p.removeAttribute("hidden");
        p.hidden = false;
        p.style.setProperty("display", "block", "important");
      } else {
        p.setAttribute("hidden", "");
        p.hidden = true;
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
    } catch (e) {
      return { day: new Date().toISOString().slice(0, 10), c: {} };
    }
  }
  function save(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function paint() {
    var o = load(), n = 0;
    [1,2,3,4,5,6].forEach(function (i) {
      var el = d.getElementById("hep-c" + i);
      if (!el) return;
      el.checked = !!(o.c && o.c[i]);
      if (el.checked) n++;
    });
    var p = d.getElementById("hep-progress");
    if (p) p.textContent = n + " / 6 marked · local only";
  }

  function bind() {
    var r = root(); if (!r) return;
    // allow rebind after mount replace
    r.setAttribute("data-hep-bound", "1");
    r.setAttribute("data-wire-live", "1");
    if (!r.__hepClick) {
      r.__hepClick = function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var tab = t.closest("[data-hep-tab]");
        if (tab && r.contains(tab)) {
          showTab(tab.getAttribute("data-hep-tab"));
          return;
        }
        if (t.id === "hep-reset-day" || (t.closest && t.closest("#hep-reset-day"))) {
          save({ day: new Date().toISOString().slice(0, 10), c: {} });
          paint();
        }
      };
      r.addEventListener("click", r.__hepClick);
    }
    r.querySelectorAll("input[data-hep]").forEach(function (el) {
      if (el.__hepBound) return;
      el.__hepBound = true;
      el.addEventListener("change", function () {
        var o = load();
        if (!o.c) o.c = {};
        o.c[el.getAttribute("data-hep")] = !!el.checked;
        o.day = new Date().toISOString().slice(0, 10);
        save(o);
        paint();
      });
    });
    showTab("message");
    paint();
  }

  function boot() {
    ensureCss();
    bind();
  }

  w.ClarityHereafterPath = {
    boot: boot,
    showTab: showTab,
    seal: "HEP3-20261222HEP3"
  };

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "action") return;
    setTimeout(boot, 40);
    setTimeout(boot, 280);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  } else {
    setTimeout(boot, 0);
  }
})(window, document);

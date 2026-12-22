/*! companion-reminder-aakhira-desk.js · Aakhira Desk on Reminder · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  w.__RM_AAKHIRA_DESK__ = "20261222AAK1";
  var KEY = "clarity_reminder_aakhira_v1";

  function root() { return d.getElementById("reminder-aakhira-desk"); }
  function ensureCss() {
    if (d.getElementById("rm-aakhira-desk-css")) return;
    var link = d.createElement("link");
    link.id = "rm-aakhira-desk-css";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-reminder-aakhira-desk.css?v=20261222AAK1";
    d.head.appendChild(link);
  }

  function showTab(name) {
    var r = root(); if (!r) return;
    if (!name) name = "commands";
    r.querySelectorAll("[data-ak-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-ak-tab") === name);
    });
    r.querySelectorAll("[data-ak-panel]").forEach(function (p) {
      var on = p.getAttribute("data-ak-panel") === name;
      p.classList.toggle("is-on", on);
      if (on) { p.removeAttribute("hidden"); p.hidden = false; p.style.setProperty("display", "block", "important"); }
      else { p.setAttribute("hidden", ""); p.hidden = true; p.style.setProperty("display", "none", "important"); }
    });
  }

  function loadState() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveState(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  function paintChecks() {
    var s = loadState(), n = 0;
    [1, 2, 3].forEach(function (i) {
      var el = d.getElementById("ak-c" + i);
      if (!el) return;
      el.checked = !!s["c" + i];
      if (el.checked) n++;
    });
    var p = d.getElementById("ak-progress");
    if (p) p.textContent = n + " / 3 marked · on this device only";
  }

  function bind() {
    var r = root(); if (!r) return;
    if (r.getAttribute("data-ak-bound") === "1") return;
    r.setAttribute("data-ak-bound", "1");
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "AAKHIRA-20261222AAK1");
    r.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var tab = t.closest("[data-ak-tab]");
      if (tab && r.contains(tab)) {
        showTab(tab.getAttribute("data-ak-tab"));
        return;
      }
      if (t.id === "ak-load-yt" || t.closest("#ak-load-yt")) {
        var frame = d.getElementById("ak-yt-frame");
        var wrap = r.querySelector(".ak-video-wrap");
        if (frame && frame.getAttribute("data-ak-yt-src")) {
          frame.src = frame.getAttribute("data-ak-yt-src");
          if (wrap) wrap.classList.add("is-on");
        }
      }
    });
    r.querySelectorAll("input[data-ak]").forEach(function (el) {
      el.addEventListener("change", function () {
        var s = loadState();
        s["c" + el.getAttribute("data-ak")] = !!el.checked;
        saveState(s);
        paintChecks();
      });
    });
    showTab("commands");
    paintChecks();
  }

  function boot() { ensureCss(); bind(); }
  w.ClarityAakhiraDesk = { boot: boot, showTab: showTab, seal: "AAKHIRA-20261222AAK1" };

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    setTimeout(boot, 40);
    setTimeout(boot, 300);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  else setTimeout(boot, 0);
})(window, document);

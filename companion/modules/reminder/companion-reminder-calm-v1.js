/*! companion-reminder-calm-v1.js · Collapse deep modules · readable Reminder
 * Educational only — not a fatwa · Version 20261129CALM
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_REMINDER_CALM_V1__) return;
  w.__COMPANION_REMINDER_CALM_V1__ = true;

  var DEEP = [
    { id: "tafseer-studio-card", title: "Tafsīr studio", blurb: "One āyah path — open when you want depth." },
    { id: "fiqh-quiz-card", title: "Sharia IQ & Daily Fiqh", blurb: "Self-check quiz — open when ready. Not a fatwa." }
  ];

  function qs(sel, root) {
    try {
      return (root || d).querySelector(sel);
    } catch (e) {
      return null;
    }
  }

  function isReminder() {
    var btn =
      qs('#clarity-door-rail [data-rail-tab="reminder"].is-active') ||
      qs('.cs-door [data-rail-tab="reminder"].is-active');
    if (btn) return true;
    try {
      return (d.body.getAttribute("data-cs-tab") || d.body.getAttribute("data-active-tab") || "") === "reminder";
    } catch (e) {
      return false;
    }
  }

  function wrapBody(card) {
    if (!card || qs(".cn-calm-body", card)) return qs(".cn-calm-body", card);
    var body = d.createElement("div");
    body.className = "cn-calm-body";
    /* move all children except head-like and bar into body */
    var keep = [];
    var move = [];
    Array.prototype.slice.call(card.children).forEach(function (ch) {
      if (ch.classList && ch.classList.contains("cn-calm-bar")) return;
      if (ch.classList && (ch.classList.contains("ts-head") || ch.classList.contains("cs-plaque-head") || ch.classList.contains("siq-hero"))) {
        keep.push(ch);
        return;
      }
      if (ch.tagName === "HEADER") {
        keep.push(ch);
        return;
      }
      /* first h2 + first lead stay in summary */
      if ((ch.tagName === "H2" || (ch.classList && ch.classList.contains("lead"))) && keep.filter(function (k) { return k.tagName === "H2" || (k.classList && k.classList.contains("lead")); }).length < 2) {
        keep.push(ch);
        return;
      }
      move.push(ch);
    });
    move.forEach(function (ch) {
      body.appendChild(ch);
    });
    card.appendChild(body);
    return body;
  }

  function ensureBar(card, meta) {
    var bar = qs(".cn-calm-bar", card);
    if (bar) return bar;
    bar = d.createElement("div");
    bar.className = "cn-calm-bar";
    bar.innerHTML =
      '<button type="button" data-cn-calm-toggle="1">Open ' +
      meta.title +
      "</button>" +
      '<p class="cn-calm-hint">' +
      meta.blurb +
      " Educational only — not a fatwa.</p>";
    /* place after head */
    var head =
      qs(".ts-head", card) ||
      qs(".cs-plaque-head", card) ||
      qs(".siq-hero", card) ||
      qs("header", card) ||
      qs("h2", card);
    if (head && head.parentNode === card) {
      if (head.nextSibling) card.insertBefore(bar, head.nextSibling);
      else card.appendChild(bar);
    } else {
      card.insertBefore(bar, card.firstChild);
    }
    return bar;
  }

  function setCollapsed(card, collapsed) {
    if (!card) return;
    card.setAttribute("data-cn-calm", collapsed ? "collapsed" : "open");
    var btn = qs("[data-cn-calm-toggle]", card);
    var meta = DEEP.filter(function (x) {
      return x.id === card.id;
    })[0];
    if (btn && meta) {
      btn.textContent = collapsed ? "Open " + meta.title : "Close · keep scroll calm";
      btn.classList.toggle("cn-soft", !collapsed);
    }
  }

  function calmCard(meta) {
    var card = d.getElementById(meta.id);
    if (!card) return;
    wrapBody(card);
    var bar = ensureBar(card, meta);
    var btn = qs("[data-cn-calm-toggle]", bar);
    if (btn && btn.getAttribute("data-bound") !== "1") {
      btn.setAttribute("data-bound", "1");
      btn.addEventListener("click", function () {
        var now = card.getAttribute("data-cn-calm") === "collapsed";
        setCollapsed(card, !now);
      });
    }
    /* default collapsed */
    if (!card.getAttribute("data-cn-calm")) setCollapsed(card, true);
  }

  function slimMap() {
    var map = d.getElementById("reminder-content-map");
    if (!map) return;
    var tip = qs(".disc, .lead", map);
    /* leave structure; CSS tightens chips */
  }

  function run() {
    if (!isReminder()) return;
    DEEP.forEach(calmCard);
    slimMap();
  }

  function onTab() {
    setTimeout(run, 50);
    setTimeout(run, 300);
    setTimeout(run, 800);
  }

  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") onTab();
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onTab);
  else onTab();
  w.addEventListener("load", onTab);

  w.CompanionReminderCalm = { run: run, version: "20261129CALM" };
})(window, document);

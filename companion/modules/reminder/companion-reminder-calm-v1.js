/*! companion-reminder-calm-v1.js · CALM2 hard quiet Reminder
 * Educational only — not a fatwa · Version 20261129CALM2
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_REMINDER_CALM_V1__ = true;

  var DEEP = [
    {
      id: "tafseer-studio-card",
      title: "Tafsīr studio",
      blurb: "One āyah path — open when you want depth."
    },
    {
      id: "fiqh-quiz-card",
      title: "Sharia IQ & Daily Fiqh",
      blurb: "Self-check quiz — open when ready."
    }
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
      var t = d.body.getAttribute("data-cs-tab") || d.body.getAttribute("data-active-tab") || "";
      return t === "reminder";
    } catch (e) {
      return false;
    }
  }

  function wrapBody(card) {
    if (!card) return null;
    var existing = qs(".cn-calm-body", card);
    if (existing) return existing;

    var body = d.createElement("div");
    body.className = "cn-calm-body";

    var children = Array.prototype.slice.call(card.children);
    children.forEach(function (ch) {
      if (ch.classList && ch.classList.contains("cn-calm-bar")) return;
      if (ch.classList && ch.classList.contains("cn-calm-body")) return;
      if (ch.classList && (ch.classList.contains("ts-head") || ch.classList.contains("siq-hero") || ch.classList.contains("cs-plaque-head")))
        return;
      if (ch.tagName === "HEADER") return;
      /* keep single h2 title outside if first */
      if (ch.tagName === "H2" && !qs("h2", body) && children.indexOf(ch) < 3) return;
      body.appendChild(ch);
    });
    card.appendChild(body);
    return body;
  }

  function ensureBar(card, meta) {
    var bar = qs(".cn-calm-bar", card);
    if (!bar) {
      bar = d.createElement("div");
      bar.className = "cn-calm-bar";
      bar.innerHTML =
        '<button type="button" data-cn-calm-toggle="1">Open ' +
        meta.title +
        '</button><p class="cn-calm-hint">' +
        meta.blurb +
        " Educational only — not a fatwa.</p>";
      var head =
        qs(".ts-head", card) ||
        qs(".siq-hero", card) ||
        qs("header", card) ||
        qs("h2", card);
      if (head && head.parentNode === card) {
        if (head.nextSibling) card.insertBefore(bar, head.nextSibling);
        else card.appendChild(bar);
      } else {
        card.insertBefore(bar, card.firstChild);
      }
    }
    var btn = qs("[data-cn-calm-toggle]", bar);
    if (btn && btn.getAttribute("data-bound") !== "1") {
      btn.setAttribute("data-bound", "1");
      btn.addEventListener("click", function () {
        var collapsed = card.getAttribute("data-cn-calm") !== "open";
        setCollapsed(card, meta, !collapsed);
      });
    }
    return bar;
  }

  function setCollapsed(card, meta, collapsed) {
    card.setAttribute("data-cn-calm", collapsed ? "collapsed" : "open");
    var btn = qs("[data-cn-calm-toggle]", card);
    if (btn) {
      btn.textContent = collapsed ? "Open " + meta.title : "Close · keep scroll calm";
      btn.classList.toggle("cn-soft", !collapsed);
    }
  }

  function calmCard(meta) {
    var card = d.getElementById(meta.id);
    if (!card) return;
    wrapBody(card);
    ensureBar(card, meta);
    /* always start collapsed on each Reminder visit unless user opened */
    if (card.getAttribute("data-cn-calm") !== "open") {
      setCollapsed(card, meta, true);
    }
  }

  function run() {
    if (!isReminder()) return;
    DEEP.forEach(calmCard);
  }

  function onTab() {
    setTimeout(run, 30);
    setTimeout(run, 150);
    setTimeout(run, 400);
    setTimeout(run, 1000);
    setTimeout(run, 2000);
  }

  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") {
        /* force re-collapse when entering reminder */
        DEEP.forEach(function (meta) {
          var card = d.getElementById(meta.id);
          if (card) card.removeAttribute("data-cn-calm");
        });
        onTab();
      }
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onTab);
  else onTab();
  w.addEventListener("load", onTab);

  try {
    var busy = false;
    new MutationObserver(function () {
      if (!isReminder() || busy) return;
      busy = true;
      setTimeout(function () {
        busy = false;
        DEEP.forEach(function (meta) {
          var card = d.getElementById(meta.id);
          if (card && card.getAttribute("data-cn-calm") === "collapsed") {
            wrapBody(card);
          }
        });
      }, 80);
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionReminderCalm = { run: run, version: "20261129CALM2" };
})(window, document);

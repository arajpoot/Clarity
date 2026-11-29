/*! companion-reminder-calm-v1.js · CALM3 nuclear doors + full-width + hero
 * Educational only — not a fatwa · Version 20261129CALM3
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_REMINDER_CALM_V1__ = true;

  var STORE = w.__CN_REM_CALM_STORE__ || (w.__CN_REM_CALM_STORE__ = {});

  var DOORS = [
    {
      id: "tafseer-studio-card",
      doorId: "cn-door-tafseer",
      title: "Tafsīr studio",
      blurb: "One āyah: read · understand · act. Opens only when you ask — keeps Reminder calm."
    },
    {
      id: "fiqh-quiz-card",
      doorId: "cn-door-siq",
      title: "Sharia IQ & Daily Fiqh",
      blurb: "Self-check quiz. Verify every answer with authentic sources. Not a fatwa."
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
      return (d.body.getAttribute("data-cs-tab") || d.body.getAttribute("data-active-tab") || "") === "reminder";
    } catch (e) {
      return false;
    }
  }

  function root() {
    return (
      qs('#cs-mount [data-cs-mounted="reminder"]') ||
      qs("#cs-mount") ||
      qs('[data-cs-tab-body="reminder"]')
    );
  }

  function ensureHero(mount) {
    var hero = qs("#cn-rem-hero");
    if (!hero) {
      hero = d.createElement("section");
      hero.id = "cn-rem-hero";
      hero.className = "cs-plaque";
      hero.setAttribute("data-rrra", "reminder");
      hero.innerHTML =
        '<p class="cn-rem-kicker">✦ Reminder · remember &amp; obey</p>' +
        "<h2>Live one Name · one command · one small act</h2>" +
        '<p class="cn-rem-lead">Arabic first. Then meaning. Then a deed that fits. Modules for tafsīr and quiz stay behind doors so the scroll stays readable.</p>' +
        '<div class="cn-rem-chips"><span>Educational only</span><span>Not a fatwa</span><span>Full width</span><span>Calm scroll</span></div>';
    }
    if (mount && hero.parentNode !== mount) {
      mount.insertBefore(hero, mount.firstChild);
    }
    hero.removeAttribute("hidden");
    return hero;
  }

  function hideOriginal(card) {
    if (!card) return;
    card.setAttribute("data-cn-door", "1");
    try {
      card.style.setProperty("display", "none", "important");
    } catch (e) {}
  }

  function showOriginal(card) {
    if (!card) return;
    card.removeAttribute("data-cn-door");
    try {
      card.style.removeProperty("display");
    } catch (e) {}
  }

  function ensureDoor(mount, meta) {
    var card = d.getElementById(meta.id);
    if (!card) return null;

    /* snapshot once */
    if (!STORE[meta.id]) {
      try {
        STORE[meta.id] = card.innerHTML;
      } catch (e) {}
    }

    hideOriginal(card);

    var door = qs("#" + meta.doorId);
    if (!door) {
      door = d.createElement("section");
      door.id = meta.doorId;
      door.className = "cs-plaque cn-door-card";
      door.setAttribute("data-cn-calm-door", meta.id);
      door.innerHTML =
        "<h2>" +
        meta.title +
        "</h2><p>" +
        meta.blurb +
        '</p><button type="button" data-cn-open="1">Open ' +
        meta.title +
        "</button>";
      if (card.parentNode) {
        card.parentNode.insertBefore(door, card);
      } else if (mount) {
        mount.appendChild(door);
      }
      door.querySelector("[data-cn-open]").addEventListener("click", function () {
        openDoor(meta);
      });
    }
    door.style.display = "";
    door.removeAttribute("hidden");
    return door;
  }

  function openDoor(meta) {
    var card = d.getElementById(meta.id);
    var door = qs("#" + meta.doorId);
    if (!card) return;
    showOriginal(card);
    if (door) {
      door.innerHTML =
        "<h2>" +
        meta.title +
        '</h2><p>Open below. Close anytime to restore calm scroll.</p>' +
        '<button type="button" class="cn-soft" data-cn-close="1">Close · keep scroll calm</button>';
      door.querySelector("[data-cn-close]").addEventListener("click", function () {
        closeDoor(meta);
      });
    }
    try {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      card.scrollIntoView(true);
    }
  }

  function closeDoor(meta) {
    var card = d.getElementById(meta.id);
    var door = qs("#" + meta.doorId);
    hideOriginal(card);
    if (door) {
      door.innerHTML =
        "<h2>" +
        meta.title +
        "</h2><p>" +
        meta.blurb +
        '</p><button type="button" data-cn-open="1">Open ' +
        meta.title +
        "</button>";
      door.querySelector("[data-cn-open]").addEventListener("click", function () {
        openDoor(meta);
      });
      try {
        door.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (e) {}
    }
  }

  function run() {
    if (!isReminder()) {
      var hero = qs("#cn-rem-hero");
      if (hero) hero.setAttribute("hidden", "");
      return;
    }
    var mount = root();
    if (!mount) return;
    ensureHero(mount);
    DOORS.forEach(function (meta) {
      ensureDoor(mount, meta);
    });
  }

  function onTab() {
    setTimeout(run, 30);
    setTimeout(run, 200);
    setTimeout(run, 600);
    setTimeout(run, 1500);
  }

  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (t) onTab();
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onTab);
  else onTab();
  w.addEventListener("load", onTab);

  try {
    new MutationObserver(function () {
      if (!isReminder()) return;
      DOORS.forEach(function (meta) {
        var card = d.getElementById(meta.id);
        if (card && card.getAttribute("data-cn-door") === "1") {
          try {
            card.style.setProperty("display", "none", "important");
          } catch (e) {}
        }
      });
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionReminderCalm = { run: run, version: "20261129CALM3" };
})(window, document);

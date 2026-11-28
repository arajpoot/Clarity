/*! companion-notes-housekeep-v1.js · HARD calm NOTES3
 * Remove noise nodes · allowlist keep · Notes only
 * Educational only — not a fatwa · Version 20261128NOTES3
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_NOTES_HOUSEKEEP_V1__ = true;

  var KEEP_IDS = {
    "ledger-return-card": 1,
    "notes-shell": 1,
    "cn-callig-notes": 1,
    "c6-meme-door": 1,
    "cn-notes-hero": 1,
    "cn-notes-rail": 1,
    "cn-review-footer": 1
  };

  var KEEP_TITLE = [
    /^Ledger of return/i,
    /^Transmission draft/i,
    /^Amānah is its own room/i,
    /^Study list/i,
    /^Clarity Notes/i,
    /^📝 Clarity Notes/i,
    /^Meme Studio/i,
    /^Calligraphy · glyph/i,
    /^Quick note/i
  ];

  function qs(sel, root) {
    try {
      return (root || d).querySelector(sel);
    } catch (e) {
      return null;
    }
  }

  function isNotes() {
    var btn =
      qs('#clarity-door-rail [data-rail-tab="notes"].is-active') ||
      qs('.cs-door [data-rail-tab="notes"].is-active');
    return !!btn;
  }

  function hardHide(el) {
    if (!el || !el.setAttribute) return;
    if (el.id && KEEP_IDS[el.id]) return;
    el.setAttribute("data-cn-notes-hide", "1");
    try {
      el.style.setProperty("display", "none", "important");
      el.style.setProperty("visibility", "hidden", "important");
      el.style.setProperty("height", "0", "important");
      el.style.setProperty("overflow", "hidden", "important");
    } catch (e) {}
    try {
      if (el.parentNode && el.getAttribute("data-cn-hard-remove") === "1") {
        el.parentNode.removeChild(el);
      }
    } catch (e2) {}
  }

  function shouldKeep(el) {
    if (!el) return false;
    if (el.id && KEEP_IDS[el.id]) return true;
    if (el.id === "cn-callig-canvas" || el.closest && el.closest("#cn-callig-notes")) return true;
    var t = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    for (var i = 0; i < KEEP_TITLE.length; i++) {
      if (KEEP_TITLE[i].test(t)) return true;
    }
    return false;
  }

  function calmNoise(mount) {
    if (!mount) return;

    /* Always kill known noise selectors */
    mount.querySelectorAll(
      ".cs-ladder-g2, [data-g2-ladder='notes'], .p4-glory-rail, [data-p4-tab='notes'], [data-cs-path-only]"
    ).forEach(function (el) {
      el.setAttribute("data-cn-hard-remove", "1");
      hardHide(el);
      try {
        if (el.parentNode) el.parentNode.removeChild(el);
      } catch (e) {}
    });

    hide(qs("#c6-callig-door"));
    hardHide(qs("#c6-callig-door"));

    /* Title-based: emphasis, content glory, room charter noise */
    mount.querySelectorAll("section, .cs-plaque, .card, .p4-glory-rail").forEach(function (el) {
      if (shouldKeep(el)) return;
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (
        /emphasis/i.test(t) ||
        /content glory/i.test(t) ||
        /Notes ladder/i.test(t) ||
        /Room charter/i.test(t) ||
        (/^Notes\b/i.test(t) && /On-device notes/i.test(t) && t.length < 200) ||
        (/Calligraphy · practice pad/i.test(t) && /Show pad here/i.test(t))
      ) {
        el.setAttribute("data-cn-hard-remove", "1");
        hardHide(el);
        try {
          if (el.parentNode) el.parentNode.removeChild(el);
        } catch (e) {}
      }
    });
  }

  function hide(el) {
    hardHide(el);
  }

  function ensureHero(mount) {
    var hero = qs("#cn-notes-hero");
    if (!hero) {
      hero = d.createElement("div");
      hero.id = "cn-notes-hero";
      hero.innerHTML =
        "<h2>Notes · calm vault</h2>" +
        "<p>Ledger · Clarity Notes · Calligraphy · Meme door. On this device only. Educational only — not a fatwa.</p>" +
        '<div class="cn-hero-chips"><span>Hard-cleaned</span><span>On-device</span><span>Not a fatwa</span></div>';
    }
    if (mount.firstChild !== hero) {
      try {
        mount.insertBefore(hero, mount.firstChild);
      } catch (e) {
        mount.appendChild(hero);
      }
    }
    hero.removeAttribute("hidden");
    hero.removeAttribute("data-cn-notes-hide");
    try {
      hero.style.removeProperty("display");
    } catch (e2) {}
    return hero;
  }

  function ensureRail(mount) {
    var rail = qs("#cn-notes-rail");
    if (!rail) {
      rail = d.createElement("nav");
      rail.id = "cn-notes-rail";
      rail.setAttribute("aria-label", "Notes sections");
      rail.innerHTML =
        '<button type="button" data-jump="hero" class="is-on">Overview</button>' +
        '<button type="button" data-jump="ledger">Ledger</button>' +
        '<button type="button" data-jump="clarity">Notes app</button>' +
        '<button type="button" data-jump="callig">Calligraphy</button>' +
        '<button type="button" data-jump="meme">Meme</button>';
      rail.addEventListener("click", function (ev) {
        var b = ev.target.closest && ev.target.closest("button[data-jump]");
        if (!b) return;
        rail.querySelectorAll("button").forEach(function (x) {
          x.classList.toggle("is-on", x === b);
        });
        var j = b.getAttribute("data-jump");
        var el = null;
        if (j === "hero") el = qs("#cn-notes-hero");
        if (j === "ledger") el = qs("#ledger-return-card");
        if (j === "clarity") el = qs("#notes-shell");
        if (j === "callig") el = qs("#cn-callig-notes");
        if (j === "meme") el = qs("#c6-meme-door");
        if (el && el.scrollIntoView) {
          try {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } catch (e) {
            el.scrollIntoView(true);
          }
        }
      });
    }
    var hero = qs("#cn-notes-hero");
    try {
      if (hero && hero.nextSibling !== rail) mount.insertBefore(rail, hero.nextSibling || null);
      else if (!rail.parentNode) mount.appendChild(rail);
    } catch (e) {
      mount.appendChild(rail);
    }
    rail.removeAttribute("hidden");
    rail.removeAttribute("data-cn-notes-hide");
    return rail;
  }

  function orderBottom(mount) {
    ["#cn-callig-notes", "#c6-meme-door", "#cn-review-footer"].forEach(function (id) {
      var el = qs(id, mount) || qs(id);
      if (el && el.parentNode === mount) mount.appendChild(el);
      else if (el) mount.appendChild(el);
    });
  }

  function hideChrome() {
    ["#cn-notes-hero", "#cn-notes-rail"].forEach(function (id) {
      var el = qs(id);
      if (!el) return;
      el.setAttribute("hidden", "");
      try {
        el.style.setProperty("display", "none", "important");
      } catch (e) {}
    });
  }

  function run() {
    var mount = qs("#cs-mount");
    if (!mount) return;
    if (!isNotes()) {
      hideChrome();
      return;
    }
    calmNoise(mount);
    ensureHero(mount);
    ensureRail(mount);
    orderBottom(mount);
    /* second pass after late inject */
    calmNoise(mount);
  }

  function onTab() {
    setTimeout(run, 20);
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
      if (t) onTab();
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onTab);
  else onTab();
  w.addEventListener("load", onTab);

  try {
    var scheduled = false;
    var mo = new MutationObserver(function () {
      if (!isNotes()) return;
      if (scheduled) return;
      scheduled = true;
      setTimeout(function () {
        scheduled = false;
        var m = qs("#cs-mount");
        if (m) calmNoise(m);
      }, 50);
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionNotesHousekeep = { run: run, version: "20261128NOTES3" };
})(window, document);

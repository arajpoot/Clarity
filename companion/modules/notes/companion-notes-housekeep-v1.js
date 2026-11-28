/*! companion-notes-housekeep-v1.js · Notes dedupe · logical groups · chrome
 * Notes tab only · educational only — not a fatwa · Version 20261128NOTES
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_NOTES_HOUSEKEEP_V1__) return;
  w.__COMPANION_NOTES_HOUSEKEEP_V1__ = true;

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

  function hideEl(el) {
    if (!el) return;
    el.setAttribute("data-cn-notes-hide", "1");
    try {
      el.style.setProperty("display", "none", "important");
    } catch (e) {}
  }

  function dedupeLadders(mount) {
    var ladders = mount.querySelectorAll(
      '.cs-ladder-g2, [data-g2-ladder="notes"], section'
    );
    var seen = {};
    ladders.forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (t.length < 40 || t.length > 220) return;
      if (!/Notes ladder|On-device notes|private vault/i.test(t)) return;
      var key = t.slice(0, 100);
      if (seen[key]) hideEl(el);
      else seen[key] = true;
    });
    /* duplicate plain Notes intro plaques */
    var intros = [];
    mount.querySelectorAll("section, .cs-plaque, .card").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (/^Notes\b/i.test(t) && /Educational only/i.test(t) && t.length < 200) {
        intros.push(el);
      }
    });
    intros.slice(1).forEach(hideEl);
  }

  function hideRedundantDoors(mount) {
    /* P6 thin calligraphy door — full module replaces it */
    hideEl(qs("#c6-callig-door", mount));
    hideEl(qs("#c6-callig-door"));
    /* If full callig module present, never show "Show pad here" door */
    if (qs("#cn-callig-notes") || qs("#cn-callig-canvas")) {
      mount.querySelectorAll("section, .cs-plaque").forEach(function (el) {
        var t = (el.textContent || "").replace(/\s+/g, " ");
        if (/Calligraphy · practice pad/i.test(t) && /Show pad here/i.test(t)) {
          hideEl(el);
        }
      });
    }
  }

  function ensureHero(mount) {
    var hero = qs("#cn-notes-hero");
    if (!hero) {
      hero = d.createElement("div");
      hero.id = "cn-notes-hero";
      hero.innerHTML =
        "<h2>Notes · vault &amp; tools</h2>" +
        "<p>Write what you will carry — ledger, study lines, calligraphy, scenery studio. Everything stays on this device. Educational only — not a fatwa.</p>" +
        '<div class="cn-hero-chips">' +
        "<span>On-device</span><span>Ledger</span><span>Calligraphy</span><span>Meme door</span><span>Not a fatwa</span>" +
        "</div>";
    }
    /* place near top of mount */
    if (mount.firstChild) mount.insertBefore(hero, mount.firstChild);
    else mount.appendChild(hero);
    hero.removeAttribute("hidden");
    hero.style.display = "";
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
        '<button type="button" data-jump="clarity">Clarity Notes</button>' +
        '<button type="button" data-jump="callig">Calligraphy</button>' +
        '<button type="button" data-jump="meme">Meme</button>' +
        '<button type="button" data-jump="amanah">Amānah</button>';
      rail.addEventListener("click", function (ev) {
        var b = ev.target.closest("button[data-jump]");
        if (!b) return;
        rail.querySelectorAll("button").forEach(function (x) {
          x.classList.toggle("is-on", x === b);
        });
        var j = b.getAttribute("data-jump");
        var map = {
          hero: "#cn-notes-hero",
          ledger: null,
          clarity: null,
          callig: "#cn-callig-notes",
          meme: "#c6-meme-door",
          amanah: null
        };
        var sel = map[j];
        var el = sel ? qs(sel, mount) : null;
        if (!el) {
          /* fuzzy text targets */
          mount.querySelectorAll("section, .cs-plaque, .card, h2").forEach(function (node) {
            if (el) return;
            var t = (node.textContent || "").slice(0, 80);
            if (j === "ledger" && /Ledger of return/i.test(t)) el = node;
            if (j === "clarity" && /Clarity Notes/i.test(t)) el = node;
            if (j === "amanah" && /Amānah is its own room/i.test(t)) el = node;
            if (j === "meme" && /Meme Studio/i.test(t)) el = node;
          });
        }
        if (el && el.scrollIntoView) {
          try {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } catch (e) {
            el.scrollIntoView(true);
          }
        }
      });
    }
    var hero = qs("#cn-notes-hero", mount);
    if (hero && hero.nextSibling) mount.insertBefore(rail, hero.nextSibling);
    else if (hero) hero.parentNode.insertBefore(rail, hero.nextSibling);
    else mount.insertBefore(rail, mount.firstChild);
    rail.removeAttribute("hidden");
    rail.style.display = "";
    return rail;
  }

  function tagGroups(mount) {
    mount.querySelectorAll("section, .cs-plaque, .card").forEach(function (el) {
      if (el.id === "cn-notes-hero" || el.id === "cn-notes-rail") return;
      var t = (el.textContent || "").slice(0, 120);
      if (/Calligraphy|Meme Studio/i.test(t)) el.setAttribute("data-cn-notes-group", "tools");
      else if (/Ledger|Quick note|Study list|Transmission|Clarity Notes/i.test(t))
        el.setAttribute("data-cn-notes-group", "vault");
    });
  }

  function orderToolsLast(mount) {
    var callig = qs("#cn-callig-notes", mount);
    var meme = qs("#c6-meme-door", mount);
    var foot = qs("#cn-review-footer", mount);
    if (callig) mount.appendChild(callig);
    if (meme) mount.appendChild(meme);
    if (foot) mount.appendChild(foot);
  }

  function hideChrome() {
    var hero = qs("#cn-notes-hero");
    var rail = qs("#cn-notes-rail");
    if (hero) {
      hero.setAttribute("hidden", "");
      hero.style.display = "none";
    }
    if (rail) {
      rail.setAttribute("hidden", "");
      rail.style.display = "none";
    }
  }

  function run() {
    var mount = qs("#cs-mount");
    if (!mount) return;
    if (!isNotes()) {
      hideChrome();
      return;
    }
    dedupeLadders(mount);
    hideRedundantDoors(mount);
    ensureHero(mount);
    ensureRail(mount);
    tagGroups(mount);
    orderToolsLast(mount);
  }

  function onTab() {
    setTimeout(run, 60);
    setTimeout(run, 350);
    setTimeout(run, 900);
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
  w.addEventListener("load", function () {
    onTab();
  });

  try {
    var mo = new MutationObserver(function () {
      if (isNotes()) {
        hideRedundantDoors(qs("#cs-mount") || d);
      }
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionNotesHousekeep = { run: run, version: "20261128NOTES" };
})(window, document);

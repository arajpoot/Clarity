/*! companion-notes-housekeep-v1.js · Notes calm v2
 * Dedupe · hide path-noise · one hero · tools last · Notes only
 * Educational only — not a fatwa · Version 20261128NOTES2
 */
(function (w, d) {
  "use strict";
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

  function activePath() {
    try {
      var b = qs("[data-cs-path].is-active");
      if (b) return (b.getAttribute("data-cs-path") || "").toLowerCase();
    } catch (e) {}
    try {
      return (localStorage.getItem("cu_companion_path_v1") || "seeker").toLowerCase();
    } catch (e2) {
      return "seeker";
    }
  }

  function hide(el) {
    if (!el) return;
    el.setAttribute("data-cn-notes-hide", "1");
    try {
      el.style.setProperty("display", "none", "important");
    } catch (e) {}
  }

  function show(el) {
    if (!el) return;
    el.removeAttribute("data-cn-notes-hide");
    el.removeAttribute("hidden");
    try {
      el.style.removeProperty("display");
    } catch (e) {}
  }

  function calmNoise(mount) {
    /* 1) Ladder intros */
    mount.querySelectorAll(".cs-ladder-g2, [data-g2-ladder='notes']").forEach(hide);

    /* 2) Glory rail "Notes · content glory" — hero replaces it */
    mount.querySelectorAll(".p4-glory-rail, [data-p4-tab='notes']").forEach(hide);

    /* 3) Path emphasis noise: hide ALL path-only, then show at most ONE matching path card (prefer non-emphasis titles) */
    var path = activePath();
    var pathMap = {
      seeker: "seeker",
      new_muslim: "new_muslim",
      newmuslim: "new_muslim",
      practicing: "practicing",
      daily: "practicing",
      dai: "dai",
      aspiring: "dai"
    };
    var want = pathMap[path] || path;
    var pathCards = [].slice.call(mount.querySelectorAll("[data-cs-path-only]"));
    pathCards.forEach(hide);
    /* Show single primary path card if it is ledger-adjacent content (One line / Questions / Weekly / Transmission) — skip *emphasis* titles */
    var primary = null;
    pathCards.forEach(function (el) {
      var p = (el.getAttribute("data-cs-path-only") || "").toLowerCase();
      var t = (el.textContent || "").slice(0, 100);
      if (p !== want) return;
      if (/emphasis/i.test(t)) return;
      if (!primary) primary = el;
    });
    if (primary) show(primary);

    /* 4) Duplicate thin doors */
    hide(qs("#c6-callig-door"));
    mount.querySelectorAll("section, .cs-plaque").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ");
      if (/Calligraphy · practice pad/i.test(t) && /Show pad here/i.test(t)) hide(el);
      /* duplicate Notes-only intros */
      if (/^Notes\b/i.test(t.trim()) && /On-device notes/i.test(t) && t.length < 180) hide(el);
    });

    /* 5) Keep study list / quick note / amanah / ledger visible — no hide */
  }

  function ensureHero(mount) {
    var hero = qs("#cn-notes-hero");
    if (!hero) {
      hero = d.createElement("div");
      hero.id = "cn-notes-hero";
      hero.innerHTML =
        "<h2>Notes · calm vault</h2>" +
        "<p>Ledger · Clarity Notes · one path card · calligraphy · meme door. Private on this device. Educational only — not a fatwa.</p>" +
        '<div class="cn-hero-chips"><span>On-device</span><span>Not a fatwa</span><span>Notes only</span></div>';
    }
    if (mount.firstChild !== hero) mount.insertBefore(hero, mount.firstChild);
    show(hero);
    hero.removeAttribute("hidden");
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
        var b = ev.target.closest("button[data-jump]");
        if (!b) return;
        rail.querySelectorAll("button").forEach(function (x) {
          x.classList.toggle("is-on", x === b);
        });
        var j = b.getAttribute("data-jump");
        var el = null;
        if (j === "hero") el = qs("#cn-notes-hero");
        if (j === "callig") el = qs("#cn-callig-notes");
        if (j === "meme") el = qs("#c6-meme-door");
        if (j === "ledger") {
          el = qs("#ledger-return-card");
        }
        if (j === "clarity") {
          el = qs("#notes-shell");
          if (!el) {
            mount.querySelectorAll("h2, section").forEach(function (n) {
              if (!el && /Clarity Notes/i.test(n.textContent || "")) el = n;
            });
          }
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
    var hero = qs("#cn-notes-hero");
    if (hero && hero.nextSibling !== rail) {
      if (hero.nextSibling) mount.insertBefore(rail, hero.nextSibling);
      else mount.appendChild(rail);
    }
    show(rail);
    rail.removeAttribute("hidden");
    return rail;
  }

  function orderBottom(mount) {
    var callig = qs("#cn-callig-notes", mount);
    var meme = qs("#c6-meme-door", mount);
    var foot = qs("#cn-review-footer", mount);
    if (callig) mount.appendChild(callig);
    if (meme) mount.appendChild(meme);
    if (foot) mount.appendChild(foot);
  }

  function hideChrome() {
    ["#cn-notes-hero", "#cn-notes-rail"].forEach(function (id) {
      var el = qs(id);
      if (el) {
        el.setAttribute("hidden", "");
        hide(el);
      }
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
  }

  function onTab() {
    setTimeout(run, 40);
    setTimeout(run, 250);
    setTimeout(run, 700);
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
    var mo = new MutationObserver(function () {
      if (isNotes()) {
        var m = qs("#cs-mount");
        if (m) {
          calmNoise(m);
          hide(qs("#c6-callig-door"));
        }
      }
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionNotesHousekeep = { run: run, version: "20261128NOTES2" };
})(window, document);

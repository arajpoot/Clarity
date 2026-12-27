/*! cu-faculty-wing-recover-v1 · Phase E1
 * Surface faculty-roster + help-book on Faculty hub and track desks
 * Soft diploma status from clarity_faculty_signatures_v1
 * Does not replace faculty-controller / lifecycle — additive
 * Educational personas only — not living scholars · not ijāzah · not fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_FACULTY_WING_RECOVER_V1__) return;
  g.__CU_FACULTY_WING_RECOVER_V1__ = true;

  var ROSTER_URL = "/campus/assets/faculty/faculty-roster.json";
  var HELP_URL = "/campus/assets/faculty/help-book.json";
  var TRACK_PHASE = {
    quran: 1, arabic: 1, aqidah: 1,
    fiqh: 2,
    tajweed: 3, seerah: 3,
    /* transmission-ish */
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }
  function fetchJSON(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(url);
      return r.json();
    });
  }
  function phaseFromPage() {
    var body = d.body;
    var track = (body && body.getAttribute("data-track")) || "";
    if (track && TRACK_PHASE[track]) return TRACK_PHASE[track];
    var path = (g.location && g.location.pathname) || "";
    var m = /\/faculty\/([a-z]+)/i.exec(path);
    if (m && TRACK_PHASE[m[1]]) return TRACK_PHASE[m[1]];
    try {
      return parseInt(localStorage.getItem("clarity_curriculum_phase_v1") || "1", 10) || 1;
    } catch (e) {
      return 1;
    }
  }
  function sigs() {
    try {
      return JSON.parse(localStorage.getItem("clarity_faculty_signatures_v1") || "{}") || {};
    } catch (e) {
      return {};
    }
  }
  function teacherFor(roster, phase) {
    var list = (roster && roster.teachers) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].phase === phase) return list[i];
    }
    return list[0] || null;
  }
  function deskForPhase(phase) {
    return (
      { 1: "/campus/desk/seeker/", 2: "/campus/desk/practice/", 3: "/campus/desk/consistency/", 4: "/campus/desk/transmission/" }[
        phase
      ] || "/campus/desk/"
    );
  }

  function paintGuideCard(host, roster, help, phase) {
    if (!host) return;
    var t = teacherFor(roster, phase);
    if (!t) return;
    var tips = (help && help.byPhase && help.byPhase[String(phase)]) || [];
    var S = sigs();
    var signed = S[String(phase)] && S[String(phase)].signed;
    var priorOk = phase <= 1 || (S[String(phase - 1)] && S[String(phase - 1)].signed);

    var tipsHtml = tips
      .slice(0, 3)
      .map(function (tip) {
        var link = tip.tryInternal
          ? '<a href="' + esc(tip.tryInternal) + '">Open</a>'
          : "";
        return (
          "<li><strong>" +
          esc(tip.aim) +
          "</strong> — " +
          esc(tip.tip) +
          " " +
          link +
          "</li>"
        );
      })
      .join("");

    host.innerHTML =
      '<div class="cu-wing-guide" data-phase="' +
      phase +
      '" style="margin:0 0 1rem;padding:1rem 1.1rem;border-radius:14px;border:1px solid rgba(212,180,90,.3);background:linear-gradient(165deg,rgba(15,76,58,.3),rgba(0,0,0,.12))">' +
      '<p style="margin:0;font-size:.65rem;letter-spacing:.08em;opacity:.75">PHASE ' +
      phase +
      " · EDUCATIONAL GUIDE</p>" +
      '<p style="margin:.2rem 0 0;font-family:Amiri,serif;font-size:1.15rem;color:#d4b45a">' +
      esc(t.name) +
      "</p>" +
      '<p style="margin:.15rem 0 0;font-size:.8rem;opacity:.9">' +
      esc(t.title) +
      "</p>" +
      '<p style="margin:.45rem 0 0;font-size:.88rem;line-height:1.45">' +
      esc(t.greeting) +
      "</p>" +
      '<p style="margin:.35rem 0 0;font-size:.78rem;opacity:.85"><strong>Specialty:</strong> ' +
      esc(t.specialty) +
      "</p>" +
      '<p style="margin:.5rem 0 0;font-size:.75rem">Gate: ' +
      (priorOk
        ? '<span style="color:#8fd4a8">prior phase open</span>'
        : '<span style="color:#e8b87a">complete prior phase diploma sign on device</span>') +
      " · This phase: " +
      (signed ? '<span style="color:#8fd4a8">signed on device</span>' : "not signed yet") +
      "</p>" +
      (tipsHtml
        ? '<div style="margin-top:.65rem"><p style="margin:0 0 .3rem;font-size:.72rem;font-weight:700;color:#d4b45a">Ask the guide</p><ul style="margin:0;padding-left:1.1rem;font-size:.8rem;line-height:1.45">' +
          tipsHtml +
          "</ul></div>"
        : "") +
      '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.7rem">' +
      '<a href="' +
      esc(deskForPhase(phase)) +
      '" style="font-size:.75rem;font-weight:700;padding:.3rem .65rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(30,125,94,.3);color:inherit;text-decoration:none">Open phase desk</a>' +
      '<a href="/campus/grading/" style="font-size:.75rem;font-weight:700;padding:.3rem .65rem;border-radius:999px;border:1px solid rgba(212,180,90,.28);background:rgba(0,0,0,.2);color:inherit;text-decoration:none">Progress</a>' +
      "</div>" +
      '<p style="margin:.55rem 0 0;font-size:.68rem;opacity:.75">Educational persona only — not a living scholar · not an ijāzah · not a fatwa.</p>' +
      "</div>";
  }

  function paintHubRoster(host, roster) {
    if (!host || !roster || !roster.teachers) return;
    var cards = roster.teachers
      .map(function (t) {
        return (
          '<article style="padding:.75rem .85rem;border-radius:12px;border:1px solid rgba(212,180,90,.25);background:rgba(0,0,0,.15)">' +
          '<p style="margin:0;font-size:.65rem;opacity:.7">PHASE ' +
          t.phase +
          " · " +
          esc(t.seal || "") +
          "</p>" +
          '<p style="margin:.2rem 0 0;color:#d4b45a;font-weight:700">' +
          esc(t.name) +
          "</p>" +
          '<p style="margin:.15rem 0 0;font-size:.78rem;opacity:.9">' +
          esc(t.college || t.title) +
          "</p>" +
          '<p style="margin:.35rem 0 0;font-size:.8rem">' +
          esc(t.specialty) +
          "</p>" +
          '<a href="' +
          esc(deskForPhase(t.phase)) +
          '" style="display:inline-block;margin-top:.45rem;font-size:.72rem;font-weight:700;color:#d4b45a">Desk →</a>' +
          "</article>"
        );
      })
      .join("");
    host.innerHTML =
      '<section class="cu-wing-roster" style="margin:0 0 1.1rem">' +
      '<h2 style="margin:0 0 .35rem;font-size:1.05rem;color:#d4b45a">' +
      esc(roster.office || "Faculty wing") +
      "</h2>" +
      '<p style="margin:0 0 .65rem;font-size:.8rem;opacity:.85">' +
      esc(roster.motto || "") +
      "</p>" +
      '<div style="display:grid;gap:.55rem;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr))">' +
      cards +
      "</div>" +
      '<p style="margin:.65rem 0 0;font-size:.72rem;opacity:.75">' +
      esc(roster.disclaimer || "Educational only.") +
      "</p>" +
      "</section>";
  }

  function ensureHost(id, beforeSelector) {
    var el = d.getElementById(id);
    if (el) return el;
    el = d.createElement("div");
    el.id = id;
    var main =
      d.querySelector(".lab-main-inner") ||
      d.querySelector(".lab-main") ||
      d.querySelector("main") ||
      d.body;
    var before = beforeSelector ? main.querySelector(beforeSelector) : null;
    if (before && before.parentNode) before.parentNode.insertBefore(el, before);
    else main.insertBefore(el, main.firstChild);
    return el;
  }

  function boot() {
    Promise.all([
      fetchJSON(ROSTER_URL).catch(function () {
        return null;
      }),
      fetchJSON(HELP_URL).catch(function () {
        return null;
      })
    ]).then(function (arr) {
      var roster = arr[0];
      var help = arr[1];
      if (!roster) return;

      var page = (d.body && d.body.getAttribute("data-campus-page")) || "";
      var path = (g.location && g.location.pathname) || "";

      /* Faculty hub */
      if (page === "faculty" || /\/faculty\/?$/.test(path)) {
        var hub = ensureHost("cu-wing-roster-host", "#fac-grid, .fac-hero + *, .track-card, main *");
        /* Prefer after hero */
        var hero = d.querySelector(".fac-hero");
        if (hero && hero.parentNode) {
          if (!d.getElementById("cu-wing-roster-host")) {
            var h = d.createElement("div");
            h.id = "cu-wing-roster-host";
            hero.parentNode.insertBefore(h, hero.nextSibling);
            hub = h;
          } else {
            hub = d.getElementById("cu-wing-roster-host");
            if (hub.previousElementSibling !== hero) {
              hero.parentNode.insertBefore(hub, hero.nextSibling);
            }
          }
        }
        paintHubRoster(hub, roster);
        /* resources rail if lifecycle didn't */
        var rail = d.querySelector("[data-cu-resources]");
        if (!rail) {
          var r = d.createElement("div");
          r.setAttribute("data-cu-resources", "1");
          r.setAttribute("data-phase", String(phaseFromPage()));
          r.setAttribute("data-limit", "6");
          if (hub && hub.parentNode) hub.parentNode.insertBefore(r, hub.nextSibling);
        }
      }

      /* Track desks */
      if (page === "faculty-track" || /\/faculty\/[a-z]+\/?$/i.test(path)) {
        var phase = phaseFromPage();
        var host = ensureHost("cu-wing-guide-host", ".track-hero, .lab-h1, h1");
        var hero2 = d.querySelector(".track-hero");
        if (hero2 && hero2.parentNode) {
          var ghost = d.getElementById("cu-wing-guide-host");
          if (ghost) hero2.parentNode.insertBefore(ghost, hero2.nextSibling);
        }
        paintGuideCard(d.getElementById("cu-wing-guide-host"), roster, help, phase);
      }

      /* Office line enrichment on hub */
      var line = d.getElementById("fac-office-line");
      if (line && roster.office) {
        line.textContent = roster.office + " · " + (roster.motto || "Educational guides");
      }
    });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  g.ClarityFacultyWingRecover = { version: "20261226E1", phaseFromPage: phaseFromPage };
})(typeof window !== "undefined" ? window : this, document);

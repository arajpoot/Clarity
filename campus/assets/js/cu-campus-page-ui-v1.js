/*! cu-campus-page-ui-v1.js · P1 coverage build 20261226P1
 * GOV-PAGE-UI-1 · Campus University room
 * Stack: topbar (brand · rooms Port · theme) → desk rail → optional banner plaque
 * Soft-hide duplicate lab-topstrip / cu-banner / cu-pills
 * Does not strip engines or main curriculum markup
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_PAGE_UI_V1__) {
    /* allow re-entry only for paint helpers */
  } else {
    g.__CU_CAMPUS_PAGE_UI_V1__ = true;
  }

  var STYLE_ID = "cu-page-ui-h-css";
  var BUILD = "CAMPUS-P1-PAGE-UI-20261226";

  function ensureCss() {
    if (d.getElementById(STYLE_ID)) return;
    var s = d.createElement("style");
    s.id = STYLE_ID;
    s.textContent =
      ".cu-topbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem .75rem;padding:.45rem .85rem;width:100%;box-sizing:border-box;border-bottom:1px solid rgba(212,180,90,.22);background:linear-gradient(180deg,rgba(15,76,58,.35),rgba(0,0,0,.2));position:relative;z-index:50}" +
      ".cu-topbar-brand{display:flex;align-items:center;gap:.5rem;text-decoration:none;color:inherit;min-width:0}" +
      ".cu-topbar-brand .mark{width:1.75rem;height:1.75rem;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:rgba(212,180,90,.2);border:1px solid rgba(212,180,90,.45);color:#d4b45a;font-family:Amiri,serif;font-size:1rem}" +
      ".cu-topbar-brand small{display:block;font-size:.58rem;letter-spacing:.06em;opacity:.75;line-height:1.1}" +
      ".cu-topbar-brand strong{display:block;font-size:.9rem;color:#d4b45a;line-height:1.15}" +
      ".cu-topbar-rooms{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.28rem;flex:1}" +
      ".cu-topbar-rooms a{font-size:.7rem;font-weight:700;padding:.22rem .48rem;border-radius:999px;text-decoration:none;border:1px solid rgba(212,180,90,.22);color:inherit;background:rgba(0,0,0,.18);white-space:nowrap}" +
      ".cu-topbar-rooms a.is-port{border-color:#d4b45a;background:rgba(212,180,90,.2);color:#d4b45a}" +
      ".cu-topbar-rooms a[aria-current='page']{border-color:rgba(212,180,90,.55);background:rgba(30,125,94,.28)}" +
      ".cu-topbar-theme{display:flex;flex-wrap:wrap;gap:.28rem;align-items:center}" +
      ".cu-topbar-theme button,.cu-topbar-theme .lab-theme-pill{font-size:.68rem;padding:.2rem .42rem;border-radius:999px;cursor:pointer;border:1px solid rgba(212,180,90,.22);background:rgba(0,0,0,.2);color:inherit}" +
      ".cu-desk-rail,.lab-pills.cu-desk-rail{width:100%;box-sizing:border-box;margin:0;padding:.42rem .85rem;display:flex;flex-wrap:wrap;gap:.32rem;align-items:center;border-bottom:1px solid rgba(212,180,90,.22);background:rgba(0,0,0,.12)}" +
      ".cu-desk-rail a{font-size:.72rem;font-weight:700;padding:.26rem .55rem;border-radius:999px;border:1px solid rgba(212,180,90,.22);background:rgba(30,125,94,.22);color:inherit;text-decoration:none}" +
      ".cu-desk-rail a[aria-current='page']{border-color:#d4b45a;background:rgba(212,180,90,.18)}" +
      ".cu-page-banner{margin:0;padding:.85rem 1rem;border-bottom:1px solid rgba(212,180,90,.22);background:linear-gradient(165deg,rgba(15,76,58,.28),rgba(0,0,0,.12))}" +
      ".cu-page-banner h1{margin:0;font-size:1.2rem;color:#d4b45a}" +
      ".cu-page-banner .lead{margin:.35rem 0 0;font-size:.86rem;opacity:.88;max-width:40rem}" +
      ".cu-page-banner .edu{margin:.4rem 0 0;font-size:.72rem;opacity:.8}" +
      "body[data-cu-page-ui='1'] .lab-topstrip{display:none!important}" +
      "body[data-cu-page-ui='1'] header.lab-banner{display:none!important}" +
      "body[data-cu-page-ui='1'] header.cu-banner{display:none!important}" +
      "body[data-cu-page-ui='1'] nav.cu-pills{display:none!important}";
    (d.head || d.documentElement).appendChild(s);
  }

  function path() {
    return (g.location && g.location.pathname) || "";
  }

  function wireTheme(root) {
    root.querySelectorAll("[data-lab-theme],[data-cu-theme]").forEach(function (btn) {
      if (btn.__pageUiTheme) return;
      btn.__pageUiTheme = true;
      btn.addEventListener("click", function () {
        var t = btn.getAttribute("data-lab-theme") || btn.getAttribute("data-cu-theme") || "system";
        try {
          d.documentElement.setAttribute("data-theme", t);
          localStorage.setItem("lab-theme", t);
          localStorage.setItem("cu-theme", t);
        } catch (e) {}
      });
    });
  }

  function pageMeta() {
    var p = path();
    if (p === "/campus/" || p === "/campus")
      return { title: "Campus map", lead: "Four phases · desks · labs · faculty tracks. One module at a time.", current: "map" };
    if (p.indexOf("/campus/lab/tajweed") === 0)
      return { title: "Tajweed lab", lead: "Rules of recitation with calm practice.", current: "lab" };
    if (p.indexOf("/campus/lab/hifz") === 0)
      return { title: "Hifz lab", lead: "Hear · see · hide · recall — self-check only.", current: "lab" };
    if (p.indexOf("/campus/lab/media") === 0)
      return { title: "Media lab", lead: "Calm reminder canvas on this device.", current: "lab" };
    if (p.indexOf("/campus/lab/arabic") === 0)
      return { title: "Arabic lab", lead: "Letters and everyday phrases for ʿibādah.", current: "lab" };
    if (p.indexOf("/campus/lab/recite") === 0)
      return { title: "Recitation lab", lead: "Verse practice with presence.", current: "lab" };
    if (p.indexOf("/campus/lab/quiz") === 0)
      return { title: "Quiz lab", lead: "Retrieval door to Craft Sharia IQ.", current: "lab" };
    if (p.indexOf("/campus/lab/calligraphy") === 0)
      return { title: "Calligraphy lab", lead: "Trace with calm — educational mashq.", current: "lab" };
    if (p.indexOf("/campus/lab") === 0)
      return { title: "Lab hub", lead: "Skill studios for the University path.", current: "lab" };
    if (p.indexOf("/campus/grading") === 0)
      return { title: "Progress", lead: "Study mirror on this device — not a grade of īmān.", current: "progress" };
    if (p.indexOf("/campus/charter") === 0)
      return { title: "University Charter", lead: "Limits first — educational companion only.", current: "charter" };
    if (p.indexOf("/campus/faculty") === 0)
      return { title: "Faculty", lead: "Tracks and educational guides.", current: "faculty" };
    if (p.indexOf("/campus/desk") === 0)
      return { title: "Desk", lead: "Sequenced lessons on the path.", current: "desk" };
    if (p.indexOf("/campus/journey") === 0)
      return { title: "Journey", lead: "Roadmap of the four halls.", current: "journey" };
    return { title: "Clarity University", lead: "Educational path — not a fatwa desk.", current: "" };
  }

  function injectChrome() {
    if (!/^\/campus(\/|$)/.test(path())) return;
    ensureCss();
    d.body.setAttribute("data-cu-page-ui", "1");
    d.body.setAttribute("data-gov-page-ui", "1");

    if (!d.querySelector("header.cu-topbar")) {
      var header = d.createElement("header");
      header.className = "cu-topbar";
      header.setAttribute("data-build-seal", BUILD);
      header.innerHTML =
        '<a class="cu-topbar-brand" href="/campus/" title="Clarity University">' +
        '<span class="mark" aria-hidden="true">ن</span>' +
        "<span><small>UNIVERSITY</small><strong>Clarity University</strong></span></a>" +
        '<nav class="cu-topbar-rooms" aria-label="Clarity rooms">' +
        '<a href="/companion/">Companion</a>' +
        '<a href="/yawm/">Yawm</a>' +
        '<a class="is-port" href="/" title="Port · center of Clarity">Port</a>' +
        '<a href="/campus/" aria-current="page">University</a>' +
        '<a href="/amanah/">Amānah</a>' +
        '<a href="/craft/">Craft</a></nav>' +
        '<div class="cu-topbar-theme" role="group" aria-label="Display settings">' +
        '<button type="button" class="lab-theme-pill" data-lab-theme="light">Day</button>' +
        '<button type="button" class="lab-theme-pill" data-lab-theme="dark">Night</button>' +
        '<button type="button" class="lab-theme-pill" data-lab-theme="system">System</button></div>';
      d.body.insertBefore(header, d.body.firstChild);
      wireTheme(header);
    }

    if (!d.querySelector("nav.cu-desk-rail")) {
      var p = path();
      var rail = d.createElement("nav");
      rail.className = "cu-desk-rail lab-pills";
      rail.setAttribute("aria-label", "University desks");
      var items = [
        ["/campus/", "Map", p === "/campus/" || p === "/campus"],
        ["/campus/desk/", "Desk", p.indexOf("/campus/desk") === 0],
        ["/campus/lab/", "Lab", p.indexOf("/campus/lab") === 0],
        ["/campus/faculty/", "Faculty", p.indexOf("/campus/faculty") === 0],
        ["/campus/grading/", "Progress", p.indexOf("/campus/grading") === 0],
        ["/campus/charter/", "Charter", p.indexOf("/campus/charter") === 0],
        ["/library/", "Library", false]
      ];
      rail.innerHTML = items
        .map(function (it) {
          return (
            '<a href="' +
            it[0] +
            '"' +
            (it[2] ? ' aria-current="page"' : "") +
            ">" +
            it[1] +
            "</a>"
          );
        })
        .join("");
      var top = d.querySelector("header.cu-topbar");
      if (top && top.nextSibling) top.parentNode.insertBefore(rail, top.nextSibling);
      else d.body.insertBefore(rail, d.body.firstChild);
    }

    /* Banner plaque below rails when page lacks track-hero / fac-hero */
    if (!d.querySelector(".cu-page-banner") && !d.querySelector(".track-hero") && !d.querySelector(".fac-hero")) {
      var meta = pageMeta();
      var ban = d.createElement("div");
      ban.className = "cu-page-banner";
      ban.setAttribute("role", "banner");
      ban.innerHTML =
        "<h1>" +
        meta.title +
        "</h1>" +
        '<p class="lead">' +
        meta.lead +
        "</p>" +
        '<p class="edu">Educational only — not a fatwa · not a grade of īmān · <a href="/" style="color:#d4b45a">Port</a> returns to Clarity center.</p>';
      var railEl = d.querySelector("nav.cu-desk-rail");
      if (railEl && railEl.nextSibling) railEl.parentNode.insertBefore(ban, railEl.nextSibling);
      else if (railEl) railEl.parentNode.appendChild(ban);
    }
  }

  function softDedupe() {
    var strips = d.querySelectorAll(".lab-topstrip");
    for (var i = 1; i < strips.length; i++) strips[i].style.display = "none";
  }

  function boot() {
    injectChrome();
    softDedupe();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  g.ClarityCampusPageUI = { version: "20261226P1", build: BUILD };
})(typeof window !== "undefined" ? window : this, document);

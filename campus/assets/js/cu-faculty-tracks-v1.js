/*! cu-faculty-tracks-v1.js · CAMPUS-PHASE-D-20261226
 * Faculty track cards + soft routes. ADDITIVE — does not strip faculty-controller.
 * Educational only — not living scholars, not a fatwa service.
 * Governance: GOV-20261219-MASTER · Bismillāh
 */
(function (w, d) {
  "use strict";
  if (w.__CU_FACULTY_TRACKS_V1__ === "20261226D") return;
  w.__CU_FACULTY_TRACKS_V1__ = "20261226D";

  var TRACKS = [{"id": "quran", "title": "Qur’an", "arabic": "القرآن", "blurb": "Recitation, meaning, and short suwar — entry to the Book.", "modules": ["seeker.m1", "seeker.m2", "seeker.m3", "practice.m1"], "lab": "/campus/lab/recite/", "craft": null, "desk": "/campus/desk/seeker/"}, {"id": "tajweed", "title": "Tajweed", "arabic": "التجويد", "blurb": "Rules of recitation with listen · match · record practice.", "modules": ["practice.m2", "practice.m3", "consistency.m1"], "lab": "/campus/lab/tajweed/", "craft": "/craft/tajweed/", "desk": "/campus/desk/practice/"}, {"id": "arabic", "title": "Arabic", "arabic": "العربية", "blurb": "Letters, everyday phrases, and Hajj language studio.", "modules": ["seeker.m4", "practice.m4"], "lab": "/campus/lab/arabic/", "craft": null, "desk": "/campus/desk/seeker/"}, {"id": "fiqh", "title": "Fiqh", "arabic": "الفقه", "blurb": "Daily ʿibādāt with evidence links — educational, not a fatwa desk.", "modules": ["practice.m5", "practice.m6", "practice.m7", "consistency.m2"], "lab": "/campus/lab/", "craft": "/craft/quiz/", "desk": "/campus/desk/practice/"}, {"id": "seerah", "title": "Sīrah", "arabic": "السيرة", "blurb": "Prophetic biography and character for the path of consistency.", "modules": ["consistency.m3", "consistency.m4", "transmission.m1"], "lab": "/campus/lab/media/", "craft": null, "desk": "/campus/desk/consistency/"}, {"id": "aqidah", "title": "ʿAqīdah & Akhlāq", "arabic": "العقيدة والأخلاق", "blurb": "Foundations of belief and manners — seeker through transmission.", "modules": ["seeker.m5", "seeker.m6", "consistency.m5", "transmission.m2"], "lab": null, "craft": null, "desk": "/campus/desk/foundation/"}];

  function ensureCss() {
    if (d.getElementById("cu-fac-tracks-css")) return;
    var s = d.createElement("style");
    s.id = "cu-fac-tracks-css";
    s.textContent =
      "#cu-fac-tracks{margin:0.75rem 0 1rem;padding:0.75rem 0.85rem;border-radius:14px;" +
      "border:1px solid rgba(212,180,90,0.35);background:linear-gradient(165deg,rgba(15,76,58,0.25),rgba(0,0,0,0.12))}" +
      "#cu-fac-tracks h2{margin:0 0 0.3rem;font-size:1.05rem;color:#d4b45a;font-family:Georgia,serif}" +
      "#cu-fac-tracks .sub{font-size:0.75rem;opacity:0.85;margin:0 0 0.6rem;line-height:1.4}" +
      "#cu-fac-tracks .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.5rem}" +
      "#cu-fac-tracks .card{padding:0.65rem 0.7rem;border-radius:12px;border:1px solid rgba(212,180,90,0.28);" +
      "background:rgba(0,0,0,0.2);display:flex;flex-direction:column;gap:0.25rem}" +
      "#cu-fac-tracks .card strong{color:#f0e6c8}" +
      "#cu-fac-tracks .ar{font-family:Amiri,serif;font-size:1.05rem;color:#c9a227}" +
      "#cu-fac-tracks .blurb{font-size:0.75rem;opacity:0.85;line-height:1.35;flex:1}" +
      "#cu-fac-tracks .links{display:flex;flex-wrap:wrap;gap:0.3rem;margin-top:0.35rem}" +
      "#cu-fac-tracks a{font-size:0.72rem;font-weight:700;padding:0.22rem 0.5rem;border-radius:999px;" +
      "border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.35);color:inherit;text-decoration:none}";
    d.head.appendChild(s);
  }

  function render() {
    ensureCss();
    var host = d.getElementById("cu-fac-tracks");
    if (!host) {
      host = d.createElement("section");
      host.id = "cu-fac-tracks";
      host.setAttribute("data-build-seal", "CAMPUS-PHASE-D-20261226");
      host.setAttribute("aria-label", "Faculty learning tracks");
      var grid = d.getElementById("fac-grid");
      var main = d.querySelector("main");
      if (grid && grid.parentNode) grid.parentNode.insertBefore(host, grid);
      else if (main) main.insertBefore(host, main.firstChild);
      else return;
    }
    var html =
      "<h2>Learning tracks</h2>" +
      "<p class=\"sub\">Six doors into the curriculum. Each opens modules, desk, and lab practice. Personas below remain educational guides — not living scholars · not a fatwa service.</p>" +
      "<div class=\"grid\">";
    TRACKS.forEach(function (t) {
      html +=
        "<article class=\"card\">" +
        "<span class=\"ar\">" + t.arabic + "</span>" +
        "<strong>" + t.title + "</strong>" +
        "<p class=\"blurb\">" + t.blurb + "</p>" +
        "<div class=\"links\">" +
        "<a href=\"/campus/faculty/" + t.id + "/\">Open track</a>";
      if (t.desk) html += "<a href=\"" + t.desk + "\">Desk</a>";
      if (t.lab) html += "<a href=\"" + t.lab + "\">Lab</a>";
      if (t.craft) html += "<a href=\"" + t.craft + "\">Craft</a>";
      html += "</div></article>";
    });
    html += "</div>";
    host.innerHTML = html;
  }

  function boot() {
    if (!/\/campus\/faculty/.test(location.pathname || "")) return;
    render();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (typeof setTimeout === "function") setTimeout(boot, 600);

  w.ClarityCampusFacultyTracks = {
    seal: "CAMPUS-PHASE-D-20261226",
    tracks: TRACKS,
    educationalOnly: true,
    notAFatwa: true
  };
})(window, document);

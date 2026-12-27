/*! cu-campus-surface-v1 · Phase G
 * Module surface area: secondary Lab/Craft CTAs beside desk work
 * Additive panels on desk + lab hub — does not strip CuSeq cards
 * Educational only
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_SURFACE_V1__) return;
  g.__CU_CAMPUS_SURFACE_V1__ = true;

  var MAP = [
    { match: /seeker|foundation|aqidah|quran/i, labs: [
      { t: "Recitation lab", h: "/campus/lab/recite/" },
      { t: "Arabic lab", h: "/campus/lab/arabic/" },
      { t: "Qur’an track", h: "/campus/faculty/quran/" }
    ]},
    { match: /practice|fiqh|salah|tahara/i, labs: [
      { t: "Tajweed lab", h: "/campus/lab/tajweed/" },
      { t: "Arabic lab", h: "/campus/lab/arabic/" },
      { t: "Fiqh track", h: "/campus/faculty/fiqh/" }
    ]},
    { match: /tajweed|consistency|wird|hifz/i, labs: [
      { t: "Tajweed lab", h: "/campus/lab/tajweed/" },
      { t: "Hifz lab", h: "/campus/lab/hifz/" },
      { t: "Craft Tajweed", h: "/craft/tajweed/" },
      { t: "Calligraphy lab", h: "/campus/lab/calligraphy/" }
    ]},
    { match: /transmission|dawah|adab|seerah/i, labs: [
      { t: "Media lab", h: "/campus/lab/media/" },
      { t: "Sīrah track", h: "/campus/faculty/seerah/" },
      { t: "Craft room", h: "/craft/" }
    ]}
  ];

  function pathKey() {
    return ((g.location && g.location.pathname) || "") + " " + ((d.body && d.body.getAttribute("data-campus-page")) || "");
  }
  function labsForPage() {
    var key = pathKey();
    for (var i = 0; i < MAP.length; i++) {
      if (MAP[i].match.test(key)) return MAP[i].labs;
    }
    /* lab hub default */
    if (/\/lab\/?$/.test(key)) {
      return [
        { t: "Tajweed", h: "/campus/lab/tajweed/" },
        { t: "Hifz", h: "/campus/lab/hifz/" },
        { t: "Calligraphy", h: "/campus/lab/calligraphy/" },
        { t: "Media", h: "/campus/lab/media/" },
        { t: "Arabic", h: "/campus/lab/arabic/" }
      ];
    }
    return [
      { t: "Lab hub", h: "/campus/lab/" },
      { t: "Faculty", h: "/campus/faculty/" },
      { t: "Progress", h: "/campus/grading/" }
    ];
  }
  function inject() {
    if (d.getElementById("cu-surface-ctas")) return;
    var path = (g.location && g.location.pathname) || "";
    if (path.indexOf("/campus/") !== 0) return;
    /* desks, lab hub, journey */
    if (!/\/desk\/|\/lab\/?$|\/journey\//.test(path)) return;

    var labs = labsForPage();
    var sec = d.createElement("section");
    sec.id = "cu-surface-ctas";
    sec.setAttribute("data-build-seal", "CAMPUS-PHASE-G-20261226");
    sec.style.cssText =
      "max-width:42rem;margin:0.85rem auto 1rem;padding:0.85rem 1rem;border-radius:14px;border:1px solid rgba(212,180,90,.28);background:rgba(15,76,58,.2)";
    var pills = labs
      .map(function (L) {
        return (
          '<a href="' +
          L.h +
          '" style="display:inline-block;font-size:.72rem;font-weight:700;padding:.28rem .6rem;border-radius:999px;border:1px solid rgba(212,180,90,.35);background:rgba(30,125,94,.28);color:inherit;text-decoration:none;margin:.15rem">' +
          L.t +
          "</a>"
        );
      })
      .join("");
    sec.innerHTML =
      '<p style="margin:0 0 .4rem;font-size:.72rem;font-weight:700;letter-spacing:.06em;color:#d4b45a">SECONDARY PRACTICE · LAB / CRAFT</p>' +
      '<p style="margin:0 0 .45rem;font-size:.78rem;opacity:.88">Desk holds the lesson. These doors open drills without leaving the path.</p>' +
      '<div>' +
      pills +
      '</div>' +
      '<p style="margin:.5rem 0 0;font-size:.68rem;opacity:.75"><a href="/campus/grading/">Progress / conductor</a> · Educational only</p>';

    var main = d.querySelector("main") || d.body;
    var hero = main.querySelector("h1, .lab-h1, .cu-page-hero, header");
    if (hero && hero.parentNode) {
      if (hero.nextSibling) hero.parentNode.insertBefore(sec, hero.nextSibling);
      else hero.parentNode.appendChild(sec);
    } else {
      main.insertBefore(sec, main.firstChild);
    }
  }
  function boot() {
    inject();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusSurface = { version: "20261226G" };
})(typeof window !== "undefined" ? window : this, document);

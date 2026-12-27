/*! cu-campus-conductor-v1 · Phase E2
 * Suggest next CuSeq module + lab drill + space due; soft learner pack export
 * Mounts on Progress (grading) when #gr-stage or main present
 * Educational study mirror only — not a grade of īmān
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_CONDUCTOR_V1__) return;
  g.__CU_CAMPUS_CONDUCTOR_V1__ = true;

  var LAB_DRILLS = [
    { id: "lab.tajweed", title: "Tajweed lab", href: "/campus/lab/tajweed/" },
    { id: "lab.calligraphy", title: "Calligraphy lab", href: "/campus/lab/calligraphy/" },
    { id: "lab.hifz", title: "Hifz lab", href: "/campus/lab/hifz/" },
    { id: "lab.media", title: "Media lab", href: "/campus/lab/media/" },
    { id: "lab.arabic", title: "Arabic lab", href: "/campus/lab/arabic/" },
    { id: "lab.recite", title: "Recitation lab", href: "/campus/lab/recite/" }
  ];
  var DESK = {
    seeker: "/campus/desk/seeker/",
    practice: "/campus/desk/practice/",
    consistency: "/campus/desk/consistency/",
    transmission: "/campus/desk/transmission/"
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }
  function modulesList() {
    if (g.CuSeq && g.CuSeq.modules) return g.CuSeq.modules;
    if (g.CuSeqModules) return g.CuSeqModules;
    return null;
  }
  function nextModule() {
    if (!g.CuSeq) return null;
    try {
      if (typeof g.CuSeq.nextUnfinished === "function") return g.CuSeq.nextUnfinished();
    } catch (e) {}
    var mods = null;
    try {
      if (typeof g.CuSeq.listModules === "function") mods = g.CuSeq.listModules();
    } catch (e2) {}
    /* fallback: scan known phase prefixes */
    var ids = [];
    try {
      var c = g.CuSeq.counts && g.CuSeq.counts();
    } catch (e3) {}
    var catalog = [
      "seeker.m1","seeker.m2","seeker.m3","seeker.m4","seeker.m5","seeker.m6",
      "practice.m1","practice.m2","practice.m3","practice.m4","practice.m5","practice.m6","practice.m7",
      "consistency.m1","consistency.m2","consistency.m3","consistency.m4","consistency.m5",
      "transmission.m1","transmission.m2"
    ];
    for (var i = 0; i < catalog.length; i++) {
      var id = catalog[i];
      try {
        if (g.CuSeq.isModuleDone && g.CuSeq.isModuleDone(id)) continue;
      } catch (e4) {
        continue;
      }
      return { id: id, href: deskHref(id) };
    }
    return null;
  }
  function deskHref(id) {
    if (g.CuSeq && typeof g.CuSeq.deskHref === "function") {
      try { return g.CuSeq.deskHref(id); } catch (e) {}
    }
    if (id.indexOf("seeker") === 0) return DESK.seeker;
    if (id.indexOf("practice") === 0) return DESK.practice;
    if (id.indexOf("consistency") === 0) return DESK.consistency;
    if (id.indexOf("transmission") === 0) return DESK.transmission;
    return "/campus/desk/";
  }
  function spaceDue() {
    try {
      if (g.ClarityCampusSpace && typeof g.ClarityCampusSpace.due === "function") {
        return g.ClarityCampusSpace.due() || [];
      }
    } catch (e) {}
    try {
      var raw = JSON.parse(localStorage.getItem("cu_space_queue_v1") || localStorage.getItem("clarity.campus.space.v1") || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e2) {
      return [];
    }
  }
  function lrsCount() {
    try {
      return (JSON.parse(localStorage.getItem("cu_lrs_statements") || "[]") || []).length;
    } catch (e) {
      return 0;
    }
  }
  function exportPack() {
    var pack = {
      exportedAt: new Date().toISOString(),
      kind: "clarity-campus-learner-pack-v1",
      disclaimer: "Private study mirror on-device. Not a diploma of īmān or ijāzah.",
      lrs: [],
      seq: null,
      space: spaceDue(),
      hifz: null,
      media: null,
      facultySigs: null
    };
    try {
      pack.lrs = JSON.parse(localStorage.getItem("cu_lrs_statements") || "[]");
    } catch (e) {}
    try {
      pack.seq = localStorage.getItem("cu_uni_seq_v1");
    } catch (e2) {}
    try {
      pack.hifz = JSON.parse(localStorage.getItem("clarity.campus.hifz.queue.v1") || "[]");
    } catch (e3) {}
    try {
      pack.media = JSON.parse(localStorage.getItem("clarity.campus.media.assignments.v1") || "[]");
    } catch (e4) {}
    try {
      pack.facultySigs = JSON.parse(localStorage.getItem("clarity_faculty_signatures_v1") || "{}");
    } catch (e5) {}
    return pack;
  }
  function downloadPack() {
    var pack = exportPack();
    var blob = new Blob([JSON.stringify(pack, null, 2)], { type: "application/json" });
    var a = d.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "clarity-campus-learner-pack.json";
    a.click();
    setTimeout(function () {
      try {
        URL.revokeObjectURL(a.href);
      } catch (e) {}
    }, 2000);
  }
  function pickDrill() {
    /* rotate by day */
    var i = Math.floor(Date.now() / 86400000) % LAB_DRILLS.length;
    return LAB_DRILLS[i];
  }
  function inject() {
    if (d.getElementById("cu-conductor")) return;
    var path = (g.location && g.location.pathname) || "";
    if (path.indexOf("grading") < 0 && path.indexOf("progress") < 0 && !d.getElementById("gr-stage")) {
      /* allow journey optional */
      if (path.indexOf("journey") < 0) return;
    }
    var host = d.createElement("section");
    host.id = "cu-conductor";
    host.setAttribute("data-build-seal", "CAMPUS-E2-CONDUCTOR-20261226");
    host.style.cssText =
      "max-width:40rem;margin:1rem auto;padding:1rem 1.15rem;border-radius:14px;border:1px solid rgba(212,180,90,.3);background:linear-gradient(165deg,rgba(15,76,58,.32),rgba(0,0,0,.12))";
    var next = nextModule();
    var drill = pickDrill();
    var due = spaceDue();
    var nextHtml = next
      ? '<a href="' +
        esc(next.href || deskHref(next.id)) +
        '" style="font-weight:700;color:#d4b45a">' +
        esc(next.id) +
        "</a> · open desk"
      : "All catalog modules marked done on this device (or CuSeq still loading).";
    var dueHtml =
      due && due.length
        ? due.length + " space item(s) — see Journey / lab queues"
        : "No spaced items flagged";
    host.innerHTML =
      '<h2 style="margin:0 0 .35rem;font-size:1.1rem;color:#d4b45a">Conductor · next steps</h2>' +
      '<p style="margin:0 0 .5rem;font-size:.8rem;opacity:.88">Study mirror on this device. Not a grade of īmān. Acceptance is with Allah.</p>' +
      '<ul style="margin:0;padding-left:1.15rem;font-size:.88rem;line-height:1.5">' +
      "<li><strong>Next module:</strong> " +
      nextHtml +
      "</li>" +
      "<li><strong>Today’s lab drill:</strong> <a href=\"" +
      esc(drill.href) +
      '">' +
      esc(drill.title) +
      "</a></li>" +
      "<li><strong>Spaced review:</strong> " +
      esc(dueHtml) +
      "</li>" +
      "<li><strong>LRS statements on device:</strong> " +
      lrsCount() +
      "</li>" +
      "</ul>" +
      '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.7rem">' +
      '<button type="button" id="cu-conductor-export" style="font-size:.75rem;font-weight:700;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(30,125,94,.35);color:inherit;cursor:pointer">Export learner pack (JSON)</button>' +
      '<a href="/campus/faculty/" style="font-size:.75rem;font-weight:700;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.28);background:rgba(0,0,0,.2);color:inherit;text-decoration:none">Faculty</a>' +
      '<a href="/campus/lab/" style="font-size:.75rem;font-weight:700;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.28);background:rgba(0,0,0,.2);color:inherit;text-decoration:none">Lab hub</a>' +
      "</div>" +
      '<p style="margin:.55rem 0 0;font-size:.68rem;opacity:.75">Export stays on your device download — private backup, not a public credential.</p>';
    var main = d.querySelector("main") || d.body;
    var stage = d.getElementById("gr-stage");
    if (stage && stage.closest("section")) {
      stage.closest("section").parentNode.insertBefore(host, stage.closest("section").nextSibling);
    } else {
      main.insertBefore(host, main.firstChild.nextSibling);
    }
    var ex = d.getElementById("cu-conductor-export");
    if (ex) ex.addEventListener("click", downloadPack);
  }
  function boot() {
    /* wait slightly for CuSeq */
    setTimeout(inject, 200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusConductor = { nextModule: nextModule, exportPack: exportPack, version: "20261226E2" };
})(typeof window !== "undefined" ? window : this, document);

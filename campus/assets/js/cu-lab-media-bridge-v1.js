/*! cu-lab-media-bridge-v1 · Phase C3
 * Media lab ↔ Craft meme atelier door + assignment-shaped on-device mark
 * Does not replace media studio.js canvas — additive
 * Educational reminder only — not daʿwah credentials
 */
(function (g, d) {
  "use strict";
  if (g.__CU_LAB_MEDIA_BRIDGE_V1__) return;
  g.__CU_LAB_MEDIA_BRIDGE_V1__ = true;

  var AKEY = "clarity.campus.media.assignments.v1";

  function $(id) { return d.getElementById(id); }
  function loadA() {
    try { return JSON.parse(localStorage.getItem(AKEY) || "[]"); } catch (e) { return []; }
  }
  function saveA(a) {
    try { localStorage.setItem(AKEY, JSON.stringify(a)); } catch (e) {}
  }
  function markAssignment() {
    var ref = (($("media-ref") || {}).value || ($("media-ref") || {}).textContent || "").slice(0, 80);
    var row = { t: Date.now(), ref: ref || "reminder", source: "campus-media" };
    var a = loadA();
    a.unshift(row);
    if (a.length > 20) a = a.slice(0, 20);
    saveA(a);
    try {
      var st = JSON.parse(localStorage.getItem("cu_lrs_statements") || "[]");
      st.push({ actor: "local", verb: "completed", object: "lab.media.reminder", timestamp: Date.now() });
      localStorage.setItem("cu_lrs_statements", JSON.stringify(st));
    } catch (e) {}
    if (g.CuSeq && typeof g.CuSeq.markModuleDone === "function") {
      try {
        if (!g.CuSeq.isModuleDone || !g.CuSeq.isModuleDone("consistency.m5")) {
          g.CuSeq.markModuleDone("consistency.m5");
        }
      } catch (e2) {}
    }
    return row;
  }
  function inject() {
    if ($("cu-media-bridge")) return;
    var main = d.querySelector(".lab-main") || d.body;
    var sec = d.createElement("section");
    sec.id = "cu-media-bridge";
    sec.className = "card";
    sec.setAttribute("data-build-seal", "CAMPUS-C3-MEDIA-20261226");
    sec.style.cssText =
      "max-width:40rem;margin:1rem auto;padding:1rem 1.1rem;border-radius:14px;border:1px solid rgba(212,180,90,.28);background:linear-gradient(165deg,rgba(15,76,58,.25),rgba(0,0,0,.1))";
    var n = loadA().length;
    sec.innerHTML =
      '<h2 style="margin:0 0 .35rem;font-size:1.05rem;color:#d4b45a">Assignment door · Craft atelier</h2>' +
      '<p style="margin:0 0 .55rem;font-size:.8rem;opacity:.88">Campus media is a calm reminder canvas. For full meme tools (topography, watermark, export desk), open Craft. Mark keeps a private log on this device.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.35rem">' +
      '<a href="/craft/" style="font-size:.75rem;font-weight:700;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.45);background:rgba(212,180,90,.18);color:inherit;text-decoration:none">Open Craft room</a>' +
      '<a href="/craft/calligraphy/" style="font-size:.75rem;font-weight:700;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.28);background:rgba(30,125,94,.22);color:inherit;text-decoration:none">Calligraphy craft</a>' +
      '<button type="button" id="cu-media-mark" style="font-size:.75rem;font-weight:700;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(30,125,94,.35);color:inherit;cursor:pointer">Mark reminder done</button>' +
      "</div>" +
      '<p id="cu-media-note" style="margin:.55rem 0 0;font-size:.72rem;opacity:.8">Logged on device: ' +
      n +
      " · Educational only — not a certificate of daʿwah.</p>";
    var canvas = $("media-canvas") || $("media-studio-root");
    if (canvas && canvas.closest("section")) {
      canvas.closest("section").parentNode.insertBefore(sec, canvas.closest("section").nextSibling);
    } else {
      main.appendChild(sec);
    }
    var btn = $("cu-media-mark");
    if (btn) {
      btn.addEventListener("click", function () {
        markAssignment();
        btn.textContent = "Saved on device";
        var note = $("cu-media-note");
        if (note) note.textContent = "Logged on device: " + loadA().length + " · Educational only — not a certificate of daʿwah.";
        setTimeout(function () {
          btn.textContent = "Mark reminder done";
        }, 1500);
      });
    }
  }
  function boot() {
    inject();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusMediaBridge = { markAssignment: markAssignment, version: "20261226C3" };
})(typeof window !== "undefined" ? window : this, document);

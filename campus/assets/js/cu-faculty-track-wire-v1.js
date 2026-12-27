/*! cu-faculty-track-wire-v1.js · CAMPUS-PHASE-D-WIRE-20261226
 * Wires faculty track modules to CuSeq + desk deep links.
 * Requires: cu-seq-modules-v1.js, cu-seq-progress-v1.js (loaded before this).
 * Educational only — not a fatwa · not a grade of īmān.
 * Governance: GOV-20261219-MASTER · Bismillāh
 */
(function (w, d) {
  "use strict";
  if (w.__CU_FAC_TRACK_WIRE_V1__ === "20261226W") return;
  w.__CU_FAC_TRACK_WIRE_V1__ = "20261226W";

  function stageOf(id) {
    return String(id || "").split(".")[0] || "seeker";
  }

  function moduleMeta(id) {
    try {
      var stages = (w.CU_SEQ_MODULES && w.CU_SEQ_MODULES.stages) || {};
      var st = stages[stageOf(id)];
      var list = (st && st.modules) || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
    } catch (e) {}
    return null;
  }

  function deskUrl(id) {
    if (w.CuSeq && typeof w.CuSeq.deskHref === "function") {
      return w.CuSeq.deskHref(stageOf(id), id);
    }
    return "/campus/desk/" + stageOf(id) + "/#m=" + encodeURIComponent(id);
  }

  function isDone(id) {
    try {
      return !!(w.CuSeq && w.CuSeq.isModuleDone && w.CuSeq.isModuleDone(id));
    } catch (e) {
      return false;
    }
  }

  function markDone(id) {
    try {
      if (w.CuSeq && typeof w.CuSeq.markModuleDone === "function") {
        w.CuSeq.markModuleDone(id);
      }
    } catch (e) {}
    try {
      if (w.ClarityCampusKernel && w.ClarityCampusKernel.record) {
        w.ClarityCampusKernel.record("completed", id, { completion: true, success: true });
      }
    } catch (e2) {}
    try {
      if (w.ClarityCampusSpace && w.ClarityCampusSpace.scheduleReviews) {
        w.ClarityCampusSpace.scheduleReviews(id);
      }
    } catch (e3) {}
  }

  function toast(msg) {
    var el = d.getElementById("track-toast");
    if (!el) {
      el = d.createElement("div");
      el.id = "track-toast";
      el.setAttribute("role", "status");
      el.style.cssText =
        "position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);padding:.5rem .9rem;" +
        "border-radius:999px;background:rgba(30,125,94,0.95);color:#fff;font-size:.8rem;z-index:40";
      d.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = "block";
    setTimeout(function () {
      el.style.display = "none";
    }, 1800);
  }

  function paintList() {
    var root = d.getElementById("track-module-list");
    if (!root) return;
    var ids = [];
    try {
      ids = JSON.parse(root.getAttribute("data-modules") || "[]");
    } catch (e) {
      ids = [];
    }
    if (!ids.length) return;

    var html = "";
    ids.forEach(function (id) {
      var meta = moduleMeta(id);
      var title = (meta && meta.title) || id;
      var aim = (meta && meta.aim) || "";
      var mins = meta && meta.minutes ? meta.minutes + " min · " : "";
      var done = isDone(id);
      var open = deskUrl(id);
      html +=
        '<li class="mod' +
        (done ? " is-done" : "") +
        '" data-id="' +
        id +
        '">' +
        "<div>" +
        "<code>" +
        id +
        "</code>" +
        "<strong>" +
        title +
        "</strong>" +
        (aim
          ? '<span class="aim">' + mins + aim + "</span>"
          : "") +
        "</div>" +
        '<div class="mod-actions">' +
        '<a class="pill" href="' +
        open +
        '">Open on desk</a>' +
        '<button type="button" class="pill" data-act="done" data-mod="' +
        id +
        '"' +
        (done ? " disabled" : "") +
        ">" +
        (done ? "✓ Complete" : "Mark complete") +
        "</button>" +
        "</div></li>";
    });
    root.innerHTML = html;
  }

  function onClick(e) {
    var btn = e.target && e.target.closest && e.target.closest('button[data-act="done"]');
    if (!btn) return;
    var id = btn.getAttribute("data-mod");
    if (!id) return;
    markDone(id);
    toast("Complete · CuSeq · " + id);
    paintList();
  }

  function boot() {
    paintList();
    d.addEventListener("click", onClick);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (typeof setTimeout === "function") {
    setTimeout(paintList, 400);
    setTimeout(paintList, 1200);
  }

  w.ClarityFacultyTrackWire = {
    seal: "CAMPUS-PHASE-D-WIRE-20261226",
    deskUrl: deskUrl,
    markDone: markDone,
    isDone: isDone,
    educationalOnly: true,
    notAFatwa: true
  };
})(window, document);

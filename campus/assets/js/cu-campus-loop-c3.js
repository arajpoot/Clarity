/*! cu-campus-loop-c3.js · Desk ↔ Lab ↔ Space
 * Surfaces spaced review (1–2–7) without stripping module text.
 * Hooks cu_uni_seq_v1 completions → ClarityCampusSpace.scheduleReviews
 * Educational only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__CU_CAMPUS_LOOP_C3__) return;
  w.__CU_CAMPUS_LOOP_C3__ = "20261226CAMPUS-C3";

  var SEQ_KEY = "cu_uni_seq_v1";
  var SEEN_KEY = "clarity_campus_c3_scheduled_v1";
  var LAB_BY_PHASE = {
    seeker: { href: "/campus/lab/arabic/", label: "Lab · Arabic letters" },
    practice: { href: "/campus/lab/tajweed/", label: "Lab · Tajweed" },
    consistency: { href: "/campus/lab/recite/", label: "Lab · Recite" },
    transmission: { href: "/campus/lab/media/", label: "Lab · Media adab" }
  };

  function $(id) { return d.getElementById(id); }

  function loadJSON(key, fb) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return fb;
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function seqState() {
    return loadJSON(SEQ_KEY, { modules: {}, stageComplete: {} });
  }

  function seenMap() {
    return loadJSON(SEEN_KEY, { scheduled: {} });
  }

  function titleFor(moduleId) {
    try {
      var stages = (w.CU_SEQ_MODULES && w.CU_SEQ_MODULES.stages) || {};
      var keys = Object.keys(stages);
      for (var i = 0; i < keys.length; i++) {
        var mods = stages[keys[i]].modules || [];
        for (var j = 0; j < mods.length; j++) {
          if (mods[j].id === moduleId) return mods[j].title || moduleId;
        }
      }
    } catch (e) {}
    return moduleId;
  }

  function phaseOf(moduleId) {
    if (!moduleId) return "seeker";
    var p = String(moduleId).split(".")[0];
    return LAB_BY_PHASE[p] ? p : "seeker";
  }

  function spaceApi() {
    return w.ClarityCampusSpace || null;
  }

  function syncSchedulesFromProgress() {
    var sp = spaceApi();
    if (!sp || typeof sp.scheduleReviews !== "function") return;
    var st = seqState();
    var seen = seenMap();
    var mods = st.modules || {};
    Object.keys(mods).forEach(function (id) {
      if (!(mods[id] && mods[id].done)) return;
      if (seen.scheduled[id]) return;
      try {
        sp.scheduleReviews(id);
        seen.scheduled[id] = Date.now();
      } catch (e) {}
    });
    saveJSON(SEEN_KEY, seen);
  }

  function ensurePanel() {
    var panel = $("cu-c3-loop-panel");
    if (panel) return panel;
    panel = d.createElement("section");
    panel.id = "cu-c3-loop-panel";
    panel.setAttribute("data-gov-section", "CAMPUS-C3-LOOP");
    panel.innerHTML =
      "<h2>Study loop · Desk → Lab → Review</h2>" +
      '<p class="c3-note">One module on the Desk · short Lab practice · spaced review at 1–2–7 days. ' +
      "Progress stays on this device. Educational only — <strong>not a fatwa</strong> · not a grade of īmān.</p>" +
      '<div id="cu-c3-due-host"></div>' +
      '<div class="c3-lab" id="cu-c3-lab-suggest"></div>' +
      '<div class="c3-row">' +
      '<a class="c3-btn" href="/campus/desk/">Open Desk</a>' +
      '<a class="c3-btn" href="/campus/lab/">Open Lab hub</a>' +
      '<button type="button" class="c3-btn c3-ghost" id="cu-c3-refresh">Refresh reviews</button>' +
      "</div>";

    var host =
      $("seq-continue-slot") ||
      $("seq-stage-map") ||
      $("cu-desk-atlas") ||
      d.querySelector("main") ||
      d.querySelector(".lab-hub") ||
      d.body;
    if (host && host.parentNode && (host.id === "seq-continue-slot" || host.id === "seq-stage-map")) {
      host.parentNode.insertBefore(panel, host);
    } else if (host && host.firstChild) {
      host.insertBefore(panel, host.firstChild);
    } else if (host) {
      host.appendChild(panel);
    }
    var btn = $("cu-c3-refresh");
    if (btn) btn.addEventListener("click", function () { paint(); });
    return panel;
  }

  function paintDue() {
    var host = $("cu-c3-due-host");
    if (!host) return;
    var sp = spaceApi();
    var due = sp && sp.dueReviews ? sp.dueReviews() : [];
    if (!due.length) {
      host.innerHTML =
        '<p class="c3-note">No reviews due right now. When you mark a Desk module done, reviews schedule for day 1, 2, and 7.</p>';
      return;
    }
    var ul = "<p class=\"c3-note\"><strong>" + due.length + "</strong> review(s) due · open the module, reread with presence, then mark reviewed.</p><ul class=\"c3-due\">";
    due.slice(0, 8).forEach(function (q) {
      var title = titleFor(q.moduleId);
      var phase = phaseOf(q.moduleId);
      ul +=
        "<li><strong>" +
        title +
        "</strong> · " +
        (q.intervalDays || "?") +
        "-day · <a href=\"/campus/desk/?module=" +
        encodeURIComponent(q.moduleId) +
        "\">Desk</a> · " +
        '<button type="button" class="c3-btn c3-ghost c3-mark" data-rev="' +
        (q.id || q.moduleId) +
        '">Mark reviewed</button></li>';
    });
    ul += "</ul>";
    host.innerHTML = ul;
    host.querySelectorAll(".c3-mark").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-rev");
        var api = spaceApi();
        if (api && api.markReviewed) api.markReviewed(id);
        paint();
      });
    });
  }

  function paintLabSuggest() {
    var el = $("cu-c3-lab-suggest");
    if (!el) return;
    var st = seqState();
    var phase = "seeker";
    var stages = ["seeker", "practice", "consistency", "transmission"];
    for (var i = 0; i < stages.length; i++) {
      if (!(st.stageComplete && st.stageComplete[stages[i]] && st.stageComplete[stages[i]].done)) {
        phase = stages[i];
        break;
      }
      phase = stages[i];
    }
    // if any incomplete module in earlier phase
    try {
      var seq = w.CU_SEQ_MODULES && w.CU_SEQ_MODULES.stages;
      if (seq) {
        for (var s = 0; s < stages.length; s++) {
          var mods = (seq[stages[s]] && seq[stages[s]].modules) || [];
          var incomplete = mods.some(function (m) {
            return !(st.modules && st.modules[m.id] && st.modules[m.id].done);
          });
          if (incomplete) {
            phase = stages[s];
            break;
          }
        }
      }
    } catch (e) {}
    var lab = LAB_BY_PHASE[phase] || LAB_BY_PHASE.seeker;
    el.innerHTML =
      "<strong>Suggested Lab for current phase (" +
      phase +
      "):</strong> " +
      '<a class="c3-btn" href="' +
      lab.href +
      '">' +
      lab.label +
      "</a> · after the Desk module, 10–15 min practice — not a second curriculum.";
  }

  function paint() {
    ensurePanel();
    syncSchedulesFromProgress();
    paintDue();
    paintLabSuggest();
  }

  // Detect newly completed modules (storage + clicks)
  function onStorage(ev) {
    if (ev && ev.key && ev.key !== SEQ_KEY) return;
    setTimeout(paint, 50);
  }

  function observeClicks() {
    d.addEventListener(
      "click",
      function () {
        setTimeout(function () {
          syncSchedulesFromProgress();
          paintDue();
        }, 200);
      },
      true
    );
  }

  function boot() {
    paint();
    observeClicks();
    w.addEventListener("storage", onStorage);
    setTimeout(paint, 400);
    setTimeout(paint, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);

/*! cu-campus-loop-c5.js · richer review cards from titles/aims only
 * Builds on C3 Desk↔Lab↔Space · does not strip curriculum module bodies
 * Educational only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__CU_CAMPUS_LOOP_C5__) return;
  w.__CU_CAMPUS_LOOP_C5__ = "20261226CAMPUS-C4C5";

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
  function seqState() { return loadJSON(SEQ_KEY, { modules: {}, stageComplete: {} }); }
  function seenMap() { return loadJSON(SEEN_KEY, { scheduled: {} }); }
  function spaceApi() { return w.ClarityCampusSpace || null; }

  function moduleMeta(moduleId) {
    var title = moduleId;
    var aim = "";
    var minutes = null;
    // Prefer live CU_SEQ_MODULES (full text remains in seq-modules; we only read title/aim)
    try {
      var stages = (w.CU_SEQ_MODULES && w.CU_SEQ_MODULES.stages) || {};
      var keys = Object.keys(stages);
      for (var i = 0; i < keys.length; i++) {
        var mods = stages[keys[i]].modules || [];
        for (var j = 0; j < mods.length; j++) {
          if (mods[j].id === moduleId) {
            title = mods[j].title || title;
            aim = mods[j].aim || "";
            minutes = mods[j].minutes || null;
            return { title: title, aim: aim, minutes: minutes, phase: keys[i] };
          }
        }
      }
    } catch (e) {}
    // Fallback: curriculum JSON mirror if already fetched
    try {
      var cur = w.CU_CURRICULUM_JSON;
      if (cur && cur.stages) {
        var ks = Object.keys(cur.stages);
        for (var a = 0; a < ks.length; a++) {
          var ms = cur.stages[ks[a]].modules || [];
          for (var b = 0; b < ms.length; b++) {
            if (ms[b].id === moduleId) {
              return {
                title: ms[b].title || title,
                aim: ms[b].aim || "",
                minutes: ms[b].minutes || null,
                phase: ks[a]
              };
            }
          }
        }
      }
    } catch (e2) {}
    return { title: title, aim: aim, minutes: minutes, phase: String(moduleId || "").split(".")[0] || "seeker" };
  }

  function phaseOf(moduleId) {
    var meta = moduleMeta(moduleId);
    return LAB_BY_PHASE[meta.phase] ? meta.phase : "seeker";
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
    panel.setAttribute("data-gov-section", "CAMPUS-C3C5-LOOP");
    panel.innerHTML =
      "<h2>Study loop · Desk → Lab → Review</h2>" +
      '<p class="c3-note">One module on the Desk · short Lab practice · spaced review at 1–2–7 days. ' +
      "Cards show title and aim only. Educational only — <strong>not a fatwa</strong> · not a grade of īmān.</p>" +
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
    var html =
      '<p class="c3-note"><strong>' +
      due.length +
      "</strong> review(s) due · reread with presence, then mark reviewed.</p>";
    due.slice(0, 8).forEach(function (q) {
      var meta = moduleMeta(q.moduleId);
      var mins = meta.minutes ? meta.minutes + " min · " : "";
      html +=
        '<article class="c5-card" data-module="' +
        (q.moduleId || "") +
        '">' +
        '<strong class="c5-title">' +
        (meta.title || q.moduleId) +
        "</strong>" +
        '<div class="c5-meta">' +
        mins +
        (q.intervalDays || "?") +
        "-day review · " +
        (meta.phase || "") +
        "</div>" +
        (meta.aim
          ? '<p class="c5-aim">' + meta.aim + "</p>"
          : "") +
        '<div class="c3-row">' +
        '<a class="c3-btn" href="/campus/desk/?module=' +
        encodeURIComponent(q.moduleId || "") +
        '">Open on Desk</a>' +
        '<button type="button" class="c3-btn c3-ghost c3-mark" data-rev="' +
        (q.id || q.moduleId) +
        '">Mark reviewed</button>' +
        "</div></article>";
    });
    host.innerHTML = html;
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
    var stages = ["seeker", "practice", "consistency", "transmission"];
    var phase = "seeker";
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
          phase = stages[s];
        }
      }
    } catch (e) {}
    var lab = LAB_BY_PHASE[phase] || LAB_BY_PHASE.seeker;
    el.innerHTML =
      "<strong>Suggested Lab (" +
      phase +
      "):</strong> " +
      '<a class="c3-btn" href="' +
      lab.href +
      '">' +
      lab.label +
      "</a> · 10–15 min after Desk — not a second curriculum.";
  }

  function paint() {
    ensurePanel();
    syncSchedulesFromProgress();
    paintDue();
    paintLabSuggest();
  }

  function maybeLoadCurriculumMirror() {
    if (w.CU_CURRICULUM_JSON) return;
    if (w.CU_CurriculumSchema && w.CU_CurriculumSchema.loadJsonMirror) {
      try {
        w.CU_CurriculumSchema.loadJsonMirror().catch(function () {});
      } catch (e) {}
      return;
    }
    try {
      fetch("/campus/assets/data/curriculum-v1.json", { credentials: "same-origin" })
        .then(function (r) { return r.json(); })
        .then(function (data) { w.CU_CURRICULUM_JSON = data; paintDue(); })
        .catch(function () {});
    } catch (e2) {}
  }

  function boot() {
    maybeLoadCurriculumMirror();
    paint();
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
    w.addEventListener("storage", function (ev) {
      if (ev && ev.key && ev.key !== SEQ_KEY) return;
      setTimeout(paint, 50);
    });
    setTimeout(paint, 400);
    setTimeout(paint, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);

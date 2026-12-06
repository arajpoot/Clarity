/*! craft-quiz-stage-v1 · staged session: Warm-up → Drill → Reflect
 * Educational only — not a fatwa · Craft/quiz only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_QUIZ_STAGE_V1__) return;
  w.__CRAFT_QUIZ_STAGE_V1__ = true;

  var STAGE_KEY = "clarity.craft.quiz.stage.v1";
  var phases = ["warmup", "drill", "reflect"];
  var labels = {
    warmup: "1 · Warm-up",
    drill: "2 · Focus drill",
    reflect: "3 · Reflect"
  };

  function $(id) { return d.getElementById(id); }

  function load() {
    try { return JSON.parse(localStorage.getItem(STAGE_KEY) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(STAGE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function state() {
    var s = load();
    if (!s.phase || phases.indexOf(s.phase) < 0) s.phase = "warmup";
    s.drillCount = s.drillCount || 0;
    return s;
  }

  function paint() {
    var host = $("siq-stage-rail");
    if (!host) return;
    var s = state();
    host.innerHTML = phases
      .map(function (p) {
        return (
          '<button type="button" class="btn siq-phase' +
          (s.phase === p ? " primary" : "") +
          '" data-siq-phase="' +
          p +
          '">' +
          labels[p] +
          "</button>"
        );
      })
      .join("") +
      '<p class="panel-note" id="siq-stage-hint"></p>';
    host.querySelectorAll("[data-siq-phase]").forEach(function (b) {
      b.addEventListener("click", function () {
        setPhase(b.getAttribute("data-siq-phase"));
      });
    });
    hint();
  }

  function hint() {
    var el = $("siq-stage-hint");
    if (!el) return;
    var s = state();
    if (s.phase === "warmup") {
      el.textContent = "Warm-up · one teach card slowly · read the citation · no rush.";
    } else if (s.phase === "drill") {
      el.textContent = "Focus drill · answer up to a few checks in one bank · streak is a signal only.";
    } else {
      el.textContent = "Reflect · reopen a citation (Qur’an.com / Sunnah.com) · write one practice intention offline.";
    }
  }

  function setPhase(p) {
    if (phases.indexOf(p) < 0) return;
    var s = state();
    s.phase = p;
    if (p === "drill") s.drillCount = 0;
    save(s);
    paint();
    var note = $("siq-deep-status");
    if (note) note.textContent = "Stage · " + labels[p] + " · educational only — not a fatwa";
  }

  function inject() {
    if ($("siq-stage-rail")) return;
    var studio = d.querySelector('section[aria-label="Studio"]') || $("siq-stage");
    if (!studio) return;
    var rail = d.createElement("div");
    rail.id = "siq-stage-rail";
    rail.className = "siq-stage-rail";
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", "Session stage");
    if (studio.id === "siq-stage") {
      studio.parentNode.insertBefore(rail, studio);
    } else {
      studio.insertBefore(rail, studio.firstChild);
    }
    var status = d.createElement("p");
    status.id = "siq-deep-status";
    status.className = "panel-note";
    status.setAttribute("aria-live", "polite");
    status.textContent = "Deep stage ready · educational only — not a fatwa";
    if (rail.parentNode) rail.parentNode.insertBefore(status, rail.nextSibling);
    paint();
  }

  /* Surprise: Observatory — weakest bank suggestion from path progress */
  function observatory() {
    if ($("siq-observatory")) return;
    var pathSec = d.querySelector('section[aria-label="Path strength"]');
    if (!pathSec || !w.ClarityShariaIQ || !w.ClarityShariaIQ.BANKS) return;
    var box = d.createElement("div");
    box.id = "siq-observatory";
    box.className = "siq-observatory";
    var banks = w.ClarityShariaIQ.BANKS;
    var stats = typeof w.ClarityShariaIQ.stats === "function" ? w.ClarityShariaIQ.stats() : {};
    var keys = Object.keys(banks);
    box.innerHTML =
      "<strong>Knowledge observatory</strong>" +
      '<p class="panel-note">Spaced suggestion · open a bank you have not strengthened yet. Scores are practice signals only.</p>' +
      '<div class="siq-obs-actions"></div>';
    var actions = box.querySelector(".siq-obs-actions");
    keys.slice(0, 8).forEach(function (id) {
      var b = d.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = "Open · " + banks[id].title;
      b.addEventListener("click", function () {
        if (typeof w.ClarityShariaIQ.setBank === "function") w.ClarityShariaIQ.setBank(id);
        setPhase("warmup");
      });
      actions.appendChild(b);
    });
    pathSec.appendChild(box);
  }

  function boot() {
    inject();
    setTimeout(observatory, 500);
    setTimeout(observatory, 1200);
  }

  w.ClarityShariaIQStage = { setPhase: setPhase, state: state };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 80);
  w.addEventListener("load", function () { setTimeout(boot, 350); });
})(window, document);

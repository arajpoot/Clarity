/*! companion-smoke-phase5-v1 · Phase 5 smoke matrix · Companion only */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_SMOKE_PHASE5_V1__) return;
  w.__CLARITY_SMOKE_PHASE5_V1__ = true;
  function roomOk() {
    try {
      return ((w.location && w.location.pathname) || "").indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  function run() {
    if (!roomOk()) return null;
    var issues = [];
    var tabs = ["reminder", "reality", "reflection", "action", "notes", "about"];
    tabs.forEach(function (id) {
      var panel = d.getElementById("tab-" + id) || d.querySelector('[data-rrra-hub="' + id + '"]');
      if (!panel) issues.push("missing-panel:" + id);
    });
    if (typeof w.switchTab !== "function") issues.push("switchTab");
    var main = d.getElementById("main-content");
    if (main) {
      try {
        if (getComputedStyle(main).display === "none") issues.push("main-hidden");
      } catch (e) {}
    }
    var result = { ok: issues.length === 0, issues: issues, ts: Date.now() };
    w.__CLARITY_SMOKE_PHASE5_RESULT__ = result;
    try {
      d.dispatchEvent(new CustomEvent("clarity-smoke-phase5", { detail: result }));
    } catch (e) {}
    return result;
  }
  w.ClaritySmokePhase5 = { run: run };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(run, 400); });
  else setTimeout(run, 400);
  w.addEventListener("load", function () { setTimeout(run, 600); });
})(window, document);

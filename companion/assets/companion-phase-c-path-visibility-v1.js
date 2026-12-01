/*! companion-phase-c-path-visibility-v1 · Phase C SAFE
 * Soft path + day-landing skip · RESPECT data-path-min / data-force-hide / data-path-visible=0
 * Does not undo Companion curriculum path hides (clarity_path_v1)
 * Educational only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PHASE_C_PATH__) return;
  w.__CLARITY_PHASE_C_PATH__ = "safe-20261201";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;

  var CSS = [
    "/* Phase C safe: do not force-show path-gated plaques */",
    "html[data-clarity-room=companion] #clarity-welcome.show {",
    "  pointer-events: none !important;",
    "}",
    "html[data-clarity-room=companion] #cs-mount [data-path-visible='0'],",
    "html[data-clarity-room=companion] #cs-mount [data-force-hide='1'],",
    "html[data-clarity-room=companion] #cs-mount .is-path-soft[hidden] {",
    "  /* curriculum owns these */",
    "}"
  ].join("\\n");

  function inject() {
    if (d.getElementById("companion-phase-c-path-css")) return;
    var s = d.createElement("style");
    s.id = "companion-phase-c-path-css";
    s.textContent = CSS.replace(/\\\\n/g, "\\n");
    (d.head || d.documentElement).appendChild(s);
  }

  function isPathGated(el) {
    if (!el || !el.getAttribute) return false;
    if (el.getAttribute("data-force-hide") === "1") return true;
    if (el.getAttribute("data-path-visible") === "0") return true;
    if (el.classList && el.classList.contains("is-path-soft") && el.hasAttribute("hidden")) return true;
    if (el.getAttribute("data-path-min") && el.getAttribute("data-path-visible") === "0") return true;
    return false;
  }

  function soften() {
    try {
      d.documentElement.setAttribute("data-cs-path-soft", "1");
      d.documentElement.setAttribute("data-shell-mode", "companion");
      w.__CLARITY_SKIP_DAY_LANDING__ = true;
      var welcome = d.getElementById("clarity-welcome");
      if (welcome) {
        welcome.classList.remove("show");
        welcome.setAttribute("aria-hidden", "true");
      }
      /* Do NOT mass-clear display:none — that rolls back path curriculum */
    } catch (e) {}
  }

  function boot() {
    inject();
    soften();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function () { setTimeout(soften, 40); });
  w.addEventListener("load", function () { setTimeout(soften, 200); });
  w.ClarityPhaseC = { soften: soften, safe: true };
})(window, document);

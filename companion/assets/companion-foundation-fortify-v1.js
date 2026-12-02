/*! companion-foundation-fortify-v1 · Companion foundation hardening
 * Campus-style: shell stays up · path architecture held · Craft links held.
 * Other rooms untouched.
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0 || d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_FOUNDATION_FORTIFY_V1__) return;
  w.__COMPANION_FOUNDATION_FORTIFY_V1__ = "20261201F2";

  try {
    d.documentElement.setAttribute("data-clarity-room", "companion");
    d.documentElement.setAttribute("data-shell-mode", "companion");
    d.documentElement.setAttribute("data-foundation-fortify", "1");
  } catch (e) {}

  /* Soft CSS: fault plaque + keep path rail clickable when a tab faults */
  var CSS = [
    "html[data-clarity-room=companion] .cs-door, html[data-clarity-room=companion] [data-rail-tab] { pointer-events: auto !important; }",
    "html[data-clarity-room=companion] .cs-tab-fault { animation: csFaultIn .25s ease; }",
    "@keyframes csFaultIn { from { opacity:0; transform:translateY(6px);} to { opacity:1; transform:none; } }",
    "html[data-clarity-room=companion] a[data-craft-link], html[data-clarity-room=companion] a[href^='/craft'] { text-decoration: none; }",
    "html[data-clarity-room=companion][data-foundation-fortify='1'] #cs-mount { min-height: 12rem; }"
  ].join("\n");

  function inject() {
    if (d.getElementById("companion-foundation-fortify-css")) return;
    var s = d.createElement("style");
    s.id = "companion-foundation-fortify-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
  }

  /** Ensure path door buttons still call shell even after tab fault */
  function bindPathRail() {
    d.querySelectorAll(".cs-door [data-rail-tab], [data-rail-tab]").forEach(function (btn) {
      if (btn.__fortifyBound) return;
      btn.__fortifyBound = true;
      btn.addEventListener("click", function (ev) {
        var id = btn.getAttribute("data-rail-tab");
        if (!id) return;
        var S = w.ClarityCompanionShell;
        if (S && typeof S.mountTab === "function") {
          ev.preventDefault();
          try {
            if (w.ClarityTabSandbox && w.ClarityTabSandbox.reset) w.ClarityTabSandbox.reset(id);
          } catch (e) {}
          S.mountTab(id);
        }
      });
    });
  }

  function boot() {
    inject();
    bindPathRail();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function () { setTimeout(bindPathRail, 20); });
  w.addEventListener("load", function () { setTimeout(bindPathRail, 100); });
})(window, document);

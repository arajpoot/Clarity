/*! companion-baseline-fortify-v1 · protect path + adhkār + isolated status
 * DOES NOT replace shell, path-gov, or adhkār owners.
 * Only: keep visible · isolated status strip · meme status chip
 * Companion only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_BASELINE_FORTIFY_V1__) return;
  w.__COMPANION_BASELINE_FORTIFY_V1__ = "20261202B1";

  var CSS = [
    "/* Baseline fortify — isolate status, never hide path or adhkār */",
    "html[data-clarity-room=companion] #cs-tab-adhkar.cs-tab-adhkar,",
    "html[data-clarity-room=companion] #cs-tab-adhkar {",
    "  display: block !important;",
    "  visibility: visible !important;",
    "  opacity: 1 !important;",
    "}",
    "html[data-clarity-room=companion] section.cs-path,",
    "html[data-clarity-room=companion] .cs-path-grid,",
    "html[data-clarity-room=companion] [data-cs-path] {",
    "  visibility: visible !important;",
    "}",
    "html[data-clarity-room=companion] [data-cs-path] {",
    "  pointer-events: auto !important;",
    "}",
    "html[data-clarity-room=companion] #clarity-door-rail,",
    "html[data-clarity-room=companion] .cs-door {",
    "  pointer-events: auto !important;",
    "  z-index: 50;",
    "}",
    "/* Isolated status banner stack (above rail) */",
    "#cs-status-banner {",
    "  display: flex;",
    "  flex-wrap: wrap;",
    "  gap: 0.35rem;",
    "  align-items: stretch;",
    "  margin: 0.25rem 0.5rem 0.35rem;",
    "  padding: 0;",
    "  position: relative;",
    "  z-index: 46;",
    "  pointer-events: none;",
    "}",
    "#cs-status-banner .cs-status-chip {",
    "  flex: 1 1 8rem;",
    "  min-width: 7rem;",
    "  max-width: 100%;",
    "  padding: 0.4rem 0.55rem;",
    "  border-radius: 12px;",
    "  border: 1px solid rgba(197,164,110,.3);",
    "  background: rgba(6,16,12,.88);",
    "  color: #e8d5a3;",
    "  font-size: 0.78rem;",
    "  line-height: 1.35;",
    "}",
    "#cs-status-banner .cs-status-chip strong {",
    "  display: block;",
    "  font-size: 0.65rem;",
    "  letter-spacing: 0.04em;",
    "  text-transform: uppercase;",
    "  opacity: 0.8;",
    "  margin-bottom: 0.1rem;",
    "}",
    "#cs-status-banner .cs-status-chip[data-kind=path] { border-color: rgba(120,180,140,.4); }",
    "#cs-status-banner .cs-status-chip[data-kind=tab] { border-color: rgba(197,164,110,.4); }",
    "#cs-status-banner .cs-status-chip[data-kind=meme] { border-color: rgba(160,140,200,.4); }",
    "/* Keep original adhkār strip as primary; banner is secondary summary */",
    "html[data-clarity-room=companion] #cs-tab-adhkar { position: relative; z-index: 45; }"
  ].join("\n");

  function injectCss() {
    if (d.getElementById("companion-baseline-fortify-css")) return;
    var s = d.createElement("style");
    s.id = "companion-baseline-fortify-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
  }

  function protectAdhkar() {
    var el = d.getElementById("cs-tab-adhkar");
    if (!el) return;
    try {
      el.removeAttribute("hidden");
      el.classList.add("is-on");
      if (el.style) {
        el.style.removeProperty("display");
        el.style.removeProperty("visibility");
        el.style.removeProperty("opacity");
      }
    } catch (e) {}
  }

  function protectPath() {
    try {
      var sec = d.querySelector("section.cs-path");
      if (sec) {
        sec.removeAttribute("hidden");
        if (sec.style) {
          sec.style.removeProperty("display");
          sec.style.removeProperty("visibility");
        }
      }
      d.querySelectorAll("[data-cs-path]").forEach(function (btn) {
        try {
          btn.style.pointerEvents = "auto";
        } catch (e) {}
      });
    } catch (e2) {}
  }

  function readPath() {
    try {
      if (w.ClarityCompanionShell && w.ClarityCompanionShell.getPath) {
        return w.ClarityCompanionShell.getPath() || "seeker";
      }
    } catch (e) {}
    try {
      return localStorage.getItem("clarity_gate_v1") || localStorage.getItem("cu_companion_path_v1") || "seeker";
    } catch (e2) {
      return "seeker";
    }
  }

  function readTab() {
    try {
      var t = d.body && d.body.getAttribute("data-active-tab");
      if (t) return t;
    } catch (e) {}
    try {
      if (w.ClarityCompanionShell && w.ClarityCompanionShell.getTab) return w.ClarityCompanionShell.getTab();
    } catch (e2) {}
    return "reminder";
  }

  function readMemeStatus() {
    try {
      var raw = localStorage.getItem("clarity_meme_status_v1") || localStorage.getItem("cu_meme_last_v1");
      if (raw) {
        try {
          var o = JSON.parse(raw);
          if (o && (o.label || o.status || o.title)) return String(o.label || o.status || o.title).slice(0, 48);
        } catch (e0) {
          return String(raw).slice(0, 48);
        }
      }
    } catch (e) {}
    try {
      var el = d.querySelector("[data-meme-status], #meme-status, .meme-status");
      if (el && el.textContent) return el.textContent.trim().slice(0, 48);
    } catch (e2) {}
    return "Idle · open Craft or Action meme tools";
  }

  function pathLabel(p) {
    p = String(p || "seeker");
    if (p.indexOf("new") >= 0) return "New Muslim";
    if (p.indexOf("dai") >= 0) return "Aspiring Daʿī";
    if (p.indexOf("practic") >= 0) return "Daily Muslim";
    return "Seeker";
  }

  function ensureBanner() {
    var b = d.getElementById("cs-status-banner");
    if (b) return b;
    b = d.createElement("div");
    b.id = "cs-status-banner";
    b.setAttribute("role", "status");
    b.setAttribute("aria-live", "polite");
    b.innerHTML =
      '<div class="cs-status-chip" data-kind="path"><strong>Path</strong><span data-sf="path">—</span></div>' +
      '<div class="cs-status-chip" data-kind="tab"><strong>Tab · Adhkār</strong><span data-sf="tab">—</span></div>' +
      '<div class="cs-status-chip" data-kind="meme"><strong>Meme</strong><span data-sf="meme">—</span></div>';
    var rail = d.getElementById("clarity-door-rail") || d.querySelector(".cs-door");
    var adh = d.getElementById("cs-tab-adhkar");
    if (rail && rail.parentNode) {
      /* banner just above rail; adhkār stays its own element */
      if (adh && adh.parentNode === rail.parentNode) {
        rail.parentNode.insertBefore(b, rail);
      } else {
        rail.parentNode.insertBefore(b, rail);
      }
    } else {
      (d.body || d.documentElement).appendChild(b);
    }
    return b;
  }

  function paintBanner() {
    injectCss();
    protectAdhkar();
    protectPath();
    var b = ensureBanner();
    var path = pathLabel(readPath());
    var tab = readTab();
    var meme = readMemeStatus();
    var p = b.querySelector('[data-sf="path"]');
    var t = b.querySelector('[data-sf="tab"]');
    var m = b.querySelector('[data-sf="meme"]');
    if (p) p.textContent = path + " · on this device";
    if (t) t.textContent = String(tab).charAt(0).toUpperCase() + String(tab).slice(1);
    if (m) m.textContent = meme;
  }

  function boot() {
    try {
      d.documentElement.setAttribute("data-clarity-room", "companion");
    } catch (e) {}
    injectCss();
    paintBanner();
  }

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(paintBanner, 40);
  });
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && (ev.target.closest("[data-rail-tab]") || ev.target.closest("[data-cs-path]"));
      if (t) setTimeout(paintBanner, 50);
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    setTimeout(paintBanner, 200);
  });
  /* gentle re-assert — does not rewrite adhkār text or path logic */
  setInterval(function () {
    protectAdhkar();
    protectPath();
  }, 4000);

  w.ClarityBaselineFortify = {
    version: "20261202B1",
    paint: paintBanner,
    protectAdhkar: protectAdhkar,
    protectPath: protectPath
  };
})(window, document);

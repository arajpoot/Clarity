/*! companion-tab-calm-v1 · soften noise on Reality · Reflection · Action
 * Lazy iframes · defer offscreen media · keep Craft links
 * Does not strip educational body HTML · enrichment held
 * Companion only
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_TAB_CALM_V1__) return;
  w.__COMPANION_TAB_CALM_V1__ = "20261201C1";

  var CSS = [
    "/* Calm integrity — progressive media, not deletion */",
    "#cs-mount iframe[data-calm-deferred='1'] { min-height: 12rem; background: rgba(0,0,0,.25); border-radius: 12px; }",
    "#cs-mount .cs-calm-poster {",
    "  display:flex;align-items:center;justify-content:center;min-height:10rem;",
    "  border:1px solid rgba(197,164,110,.28);border-radius:12px;background:rgba(8,18,14,.55);",
    "  color:#e8d5a3;cursor:pointer;font:inherit;padding:1rem;text-align:center;",
    "}",
    "#cs-mount .cs-calm-poster:hover { border-color: rgba(197,164,110,.55); }",
    "#cs-mount .cs-plaque + .cs-plaque { margin-top: .85rem; }",
    "/* Soften stacked glass noise */",
    "html[data-clarity-room=companion] #cs-mount .cs-plaque-glass { box-shadow: 0 1px 0 rgba(232,213,163,.06); }",
    "html[data-clarity-room=companion] body[data-active-tab=reflection] #cs-mount,",
    "html[data-clarity-room=companion] body[data-active-tab=action] #cs-mount,",
    "html[data-clarity-room=companion] body[data-active-tab=reality] #cs-mount { scroll-behavior: smooth; }"
  ].join("\n");

  function injectCss() {
    if (d.getElementById("companion-tab-calm-css")) return;
    var s = d.createElement("style");
    s.id = "companion-tab-calm-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
  }

  function lazyIframes(root) {
    if (!root) return;
    var list = root.querySelectorAll("iframe");
    list.forEach(function (frame, idx) {
      if (frame.getAttribute("data-calm-done") === "1") return;
      frame.setAttribute("data-calm-done", "1");
      try {
        if (!frame.getAttribute("loading")) frame.setAttribute("loading", "lazy");
        if (!frame.getAttribute("referrerpolicy")) frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      } catch (e) {}
      /* First 2 media embeds stay; deeper ones deferred until click */
      if (idx < 2) return;
      var src = frame.getAttribute("src") || frame.getAttribute("data-src");
      if (!src) return;
      if (frame.getAttribute("data-calm-deferred") === "1") return;
      frame.setAttribute("data-src", src);
      frame.removeAttribute("src");
      frame.setAttribute("data-calm-deferred", "1");
      var poster = d.createElement("button");
      poster.type = "button";
      poster.className = "cs-calm-poster";
      poster.textContent = "Load media · educational only";
      poster.addEventListener("click", function () {
        frame.setAttribute("src", frame.getAttribute("data-src") || src);
        frame.removeAttribute("data-calm-deferred");
        if (poster.parentNode) poster.parentNode.removeChild(poster);
      });
      if (frame.parentNode) {
        frame.parentNode.insertBefore(poster, frame);
      }
    });
  }

  function calmTab(tab) {
    injectCss();
    var mount = d.getElementById("cs-mount");
    if (!mount) return;
    if (tab === "reality" || tab === "reflection" || tab === "action") {
      lazyIframes(mount);
    }
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = "";
    try { tab = String((ev.detail && ev.detail.tab) || ""); } catch (e) {}
    setTimeout(function () { calmTab(tab); }, 40);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", injectCss);
  else injectCss();

  w.ClarityTabCalm = { version: "20261201C1", calmTab: calmTab };
})(window, document);

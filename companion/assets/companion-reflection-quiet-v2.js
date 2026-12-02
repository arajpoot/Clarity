/*! companion-reflection-quiet-v2 · softer Reflection media
 * Companion only · enrichment held
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      return ((w.location && w.location.pathname) || "").indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_REFLECTION_QUIET_V2__) return;
  w.__COMPANION_REFLECTION_QUIET_V2__ = "20261202A1";

  function quiet() {
    var root = d.getElementById("cs-mount");
    if (!root) return;
    var tab = "";
    try {
      tab = d.body.getAttribute("data-active-tab") || "";
    } catch (e) {}
    if (tab !== "reflection") return;
    root.querySelectorAll("iframe").forEach(function (frame, idx) {
      if (idx === 0) return;
      if (frame.getAttribute("data-rq2") === "1") return;
      frame.setAttribute("data-rq2", "1");
      var src = frame.getAttribute("src") || frame.getAttribute("data-src");
      if (!src) return;
      frame.setAttribute("data-src", src);
      frame.removeAttribute("src");
      frame.setAttribute("data-night-defer", "1");
      if (frame.previousElementSibling && frame.previousElementSibling.classList && frame.previousElementSibling.classList.contains("cs-night-load-media")) return;
      var btn = d.createElement("button");
      btn.type = "button";
      btn.className = "cs-night-load-media";
      btn.textContent = "Load media · educational only";
      btn.addEventListener("click", function () {
        frame.setAttribute("src", frame.getAttribute("data-src") || src);
        frame.removeAttribute("data-night-defer");
        if (btn.parentNode) btn.parentNode.removeChild(btn);
      });
      if (frame.parentNode) frame.parentNode.insertBefore(btn, frame);
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "");
    } catch (e) {}
    if (t === "reflection") setTimeout(quiet, 50);
  });
})(window, document);

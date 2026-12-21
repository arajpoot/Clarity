/*! companion-reminder-stabilize-v1 · CALM · no interval · BUILD_SEAL NOISE-DIET-20261221 · not a fatwa */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      return p.indexOf("/companion") === 0 || d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_REMINDER_STABILIZE_V1__) return;
  w.__COMPANION_REMINDER_STABILIZE_V1__ = "CALM-20261221";

  function stripFaultIfContent() {
    var m = d.getElementById("cs-mount");
    if (!m) return;
    if (!(m.querySelector("#rp-root") || m.querySelector("[data-cs-tab-body]") || m.querySelector("#rp-quran-path"))) return;
    m.querySelectorAll("[data-cs-fault]").forEach(function (el) {
      try { el.parentNode && el.parentNode.removeChild(el); } catch (e) {}
    });
  }
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = (ev && ev.detail && ev.detail.tab) || d.body.getAttribute("data-active-tab");
    if (String(tab || "").toLowerCase() !== "reminder") return;
    setTimeout(stripFaultIfContent, 80);
  });
})(window, document);

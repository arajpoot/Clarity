/*! companion-reminder-stabilize-v1 · keep Reminder mounted after soft faults
 * Companion only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      return p.indexOf("/companion") === 0 || d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_REMINDER_STABILIZE_V1__) return;
  w.__COMPANION_REMINDER_STABILIZE_V1__ = "20261208SEAL2";

  function mount() {
    return d.getElementById("cs-mount");
  }

  function hasReminderSurface(root) {
    if (!root) return false;
    return !!(
      root.querySelector("#rp-root") ||
      root.querySelector('[data-cs-tab-body]') ||
      root.querySelector('[data-cs-mounted="reminder"]') ||
      root.querySelector(".cs-foundation-hero")
    );
  }

  function stripFaultIfContent() {
    var m = mount();
    if (!m) return;
    if (!hasReminderSurface(m)) return;
    m.querySelectorAll("[data-cs-fault]").forEach(function (el) {
      try {
        el.parentNode && el.parentNode.removeChild(el);
      } catch (e) {}
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = (ev && ev.detail && ev.detail.tab) || d.body.getAttribute("data-active-tab");
    if (String(tab || "").toLowerCase() !== "reminder") return;
    setTimeout(stripFaultIfContent, 50);
    setTimeout(stripFaultIfContent, 400);
  });

  /* If fault plaque shows while reminder content is under it, prefer content */
  setInterval(function () {
    try {
      if (String(d.body.getAttribute("data-active-tab") || "") !== "reminder") return;
      stripFaultIfContent();
    } catch (e) {}
  }, 2500);
})(window, document);

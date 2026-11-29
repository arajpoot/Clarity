/*! companion-reminder-unblock-v1 · nuke Reminder blockers · 20261129UB1
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CN_REM_UNBLOCK__ === "20261129UB1") return;
  w.__CN_REM_UNBLOCK__ = "20261129UB1";

  var IDS = [
    "reminder-first-session",
    "reminder-content-map",
    "cs-tab-hero",
    "commands-card",
    "samina-verse-card",
    "prophetic-spark-card",
    "prophet-name-section",
    "prophet-name-box",
    "tafseer-studio-card",
    "fiqh-quiz-card",
    "door-tafseer",
    "door-siq"
  ];

  function forceShow(el) {
    if (!el) return;
    try {
      el.removeAttribute("hidden");
      el.removeAttribute("data-cn-path-hide");
      el.classList.remove("cc-stream-secondary", "cpp-path-hidden");
      el.style.removeProperty("display");
      el.style.removeProperty("visibility");
      el.style.removeProperty("opacity");
      el.style.removeProperty("max-height");
      el.style.removeProperty("height");
      el.style.removeProperty("left");
      el.style.removeProperty("position");
      el.style.setProperty("display", "block", "important");
      el.style.setProperty("visibility", "visible", "important");
      el.style.setProperty("opacity", "1", "important");
      el.style.setProperty("max-height", "none", "important");
      el.style.setProperty("pointer-events", "auto", "important");
    } catch (e) {}
  }

  function clearStatus() {
    var s = d.getElementById("cs-mount-status");
    if (s) {
      s.textContent = "";
      s.hidden = true;
      try {
        s.style.setProperty("display", "none", "important");
      } catch (e) {}
    }
  }

  function run() {
    var mount = d.getElementById("cs-mount");
    if (!mount) return;
    if (!mount.querySelector("[data-cs-mounted], [data-cs-tab-body]")) return;

    clearStatus();
    try {
      d.body.setAttribute("data-active-tab", "reminder");
    } catch (e) {}

    IDS.forEach(function (id) {
      forceShow(d.getElementById(id));
    });

    // Any path-hidden nodes that are our core plaques — unhide on reminder
    if (mount) {
      mount.querySelectorAll("[data-cn-path-hide], .cc-stream-secondary").forEach(function (el) {
        var id = el.id || "";
        if (IDS.indexOf(id) >= 0 || el.getAttribute("data-rrra") === "reminder") {
          forceShow(el);
        }
      });
      // Studio panels: keep only active, but never hide the host card
      forceShow(d.getElementById("tafseer-studio-card"));
      forceShow(d.getElementById("fiqh-quiz-card"));
    }

    if (w.TafseerStudio && typeof w.TafseerStudio.boot === "function") {
      try {
        w.TafseerStudio.boot();
      } catch (e) {}
    }
  }

  function schedule() {
    [40, 200, 500, 1000, 2000].forEach(function (ms) {
      setTimeout(run, ms);
    });
  }

  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") schedule();
      var p = ev.target && ev.target.closest && ev.target.closest("[data-cs-path]");
      if (p) schedule();
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  w.addEventListener("load", schedule);

  try {
    new MutationObserver(function () {
      if (d.getElementById("cs-mount") && d.getElementById("tafseer-studio-card")) run();
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionReminderUnblock = { run: run, version: "20261129UB1" };
})(window, document);

/*! companion-mount-bridge-v2.js · BRIDGE-EXT-SAFE-GREEN-20261228 */
/*! Shell mount bridge · CALM · staged Reminder load · no boot storm · not a fatwa */
(function(w,d){
  "use strict";
  w.__CS_MOUNT_SCRIPT_BRIDGE_V1__ = "20261220CALM";

  var loadedSrc = Object.create(null);
  var CORE = [
    "/companion/assets/companion-asma-shell-v1.js?v=20261220ASMA-SECTION-FINAL",
    "/companion/assets/companion-reminder-peak-r3.js?v=20261221PNAME2",
    "/companion/assets/companion-reminder-commands-direct.js?v=20261220L3",
    "/companion/assets/companion-reminder-all-pills.js?v=20261221CALM",
    "/companion/assets/companion-reminder-root-containment.js?v=20261220L3",
    "/companion/assets/companion-reminder-tafseer-studio.js?v=20261220L3",
    "/companion/assets/companion-reminder-ref-dropdown.js?v=20261221CALM",
    "/companion/assets/companion-reminder-boot.js?v=20261221CALM"
  ];
  var SECONDARY = [
    "/companion/assets/companion-reminder-seerah-engine.js?v=20261220L3",
    "/companion/assets/companion-reminder-seerah-tl.js?v=20261220L3",
    "/companion/assets/companion-reminder-quiz-engine.js?v=20261220L3",
    "/companion/assets/companion-reminder-flip-recall.js?v=20261220L3",
    "/companion/assets/companion-reminder-arkan-engine.js?v=20261220PILLARS-DEED",
    "/companion/assets/companion-reminder-pillar-deep.js?v=20261220PILLARS-DESKS",
    "/companion/assets/companion-reminder-char-quiz.js?v=20261220L3",
    "/companion/assets/companion-reminder-fetch-guard.js?v=20261220L3",
    "/companion/assets/companion-reminder-yt-controller.js?v=20261220L3"
  ];
  var REMINDER_SRC_ALLOW = CORE.concat(SECONDARY);
  var booting = false;

  function loadSrc(src){
    if (!src) return Promise.resolve(src);
    var base = src.split("?")[0];
    if (loadedSrc[src] || loadedSrc[base]) return Promise.resolve(src);
    loadedSrc[base] = true;
    if (d.querySelector('script[src="'+src+'"], script[src^="'+base+'"]')) {
      loadedSrc[src] = true;
      return Promise.resolve(src);
    }
    loadedSrc[src] = true;
    return new Promise(function(resolve){
      var s = d.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function(){ resolve(src); };
      s.onerror = function(){ resolve(null); };
      d.head.appendChild(s);
    });
  }

  function ensureReminderCss(){
    [
      "/companion/assets/companion-reminder-topo-v1.css?v=20261220L1",
      "/companion/assets/companion-reminder-sections-v1.css?v=20261220L2",
      "/companion/assets/companion-reminder-base-v1.css?v=20261220L3"
    ].forEach(function(href){
      var leaf = href.split("/").pop().split("?")[0];
      if (d.querySelector('link[href*="'+leaf+'"]')) return;
      var l = d.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      l.setAttribute("data-tab-owned", "reminder");
      d.head.appendChild(l);
    });
  }

  function bootReminder(root){
    if (booting) return;
    booting = true;
    try {
      var scope = root || d.getElementById("cs-mount") || d;
      scope.querySelectorAll("[data-rm-wired],[data-cmd-direct],[data-all-pills],[data-ts-self]").forEach(function(n){
        n.removeAttribute("data-rm-wired");
        n.removeAttribute("data-cmd-direct");
        n.removeAttribute("data-all-pills");
        n.removeAttribute("data-ts-self");
      });
      try { d.documentElement.removeAttribute("data-rp-doc-bound-r3l"); } catch (e0) {}
      [
        "ClarityReminderPeakR3",
        "ClarityReminderCommands",
        "ClarityReminderAllPills",
        "ClarityReminderRootFix",
        "ClarityTafseerSelf",
        "ClarityAsmaShell",
        "ClarityAsmaDeep",
        "ClarityAsmaWire",
        "ClarityVerseSection",
        "ClarityQuranPath",
        "ClarityPNameSection",
        "ClaritySeerahDesk",
        "ClarityAboutThanks",
        "ClarityAboutPathDoors",
        "ClarityAboutLearningPath",
        "ClarityNotesDayn",
        "ClarityArkanIslam",
        "ClarityPillarDeep",
        "ClarityPillarsSection",
        "ClarityReminderEngines"
      ].forEach(function(name){
        try {
          var api = w[name];
          if (!api) return;
          if (typeof api.boot === "function") api.boot();
          else if (typeof api.paintAll === "function") api.paintAll();
        } catch (e) {}
      });
    } finally {
      setTimeout(function(){ booting = false; }, 400);
    }
  }

  function onMounted(ev){
    var tab = "";
    var root = null;
    try {
      tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase();
      root = ev && ev.detail && ev.detail.root;
    } catch (e) {}
    if (!tab) return;

    var mount = d.getElementById("cs-mount");
    if (mount) {
      if (tab === "reminder") {
        mount.setAttribute("data-reminder-mode", "mount-only");
        mount.setAttribute("data-shell-engines", "off");
        w.__REMINDER_SHELL_UNPLUGGED__ = true;
        w.__REMINDER_TAB_OWNS_PLAQUES__ = true;
      } else {
        mount.removeAttribute("data-reminder-mode");
        mount.setAttribute("data-shell-engines", "on");
        w.__REMINDER_SHELL_UNPLUGGED__ = false;
      }
    }

    if (tab !== "reminder") return;

    ensureReminderCss();
    Promise.all(CORE.map(loadSrc)).then(function(){
      bootReminder(root);
      var runSec = function(){ Promise.all(SECONDARY.map(loadSrc)); };
      if (w.requestIdleCallback) w.requestIdleCallback(runSec, { timeout: 1200 });
      else setTimeout(runSec, 500);
    });
  }

  d.addEventListener("clarity:tab-mounted", onMounted);
  w.addEventListener("clarity:tab-mounted", onMounted);

  w.ClarityMountBridge = { bootReminder: bootReminder, loadSrc: loadSrc, version: "20261220CALM" };
})(window, document);

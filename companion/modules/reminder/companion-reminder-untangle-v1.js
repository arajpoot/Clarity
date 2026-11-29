/*! companion-reminder-untangle-v1.js
 * Flatten Reminder plaques · rebind Tafsīr tabs · drop moved-pointers
 * Educational only — not a fatwa · Version 20261129UNT
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_REMINDER_UNTANGLE_V1__) return;
  w.__COMPANION_REMINDER_UNTANGLE_V1__ = true;

  var ORDER = [
    "reminder-content-map",
    "cs-tab-hero",
    "commands-card",
    "samina-verse-card",
    "prophetic-spark-card",
    "prophet-name-section",
    "tafseer-studio-card",
    "fiqh-quiz-card",
    "c2-char-card"
  ];

  function qs(sel, root) {
    try {
      return (root || d).querySelector(sel);
    } catch (e) {
      return null;
    }
  }

  function isReminder() {
    var btn =
      qs('#clarity-door-rail [data-rail-tab="reminder"].is-active') ||
      qs('.cs-door [data-rail-tab="reminder"].is-active');
    return !!btn || (d.body && d.body.getAttribute("data-cs-tab") === "reminder");
  }

  function mountWrap() {
    return (
      qs('#cs-mount [data-cs-mounted="reminder"]') ||
      qs("#cs-mount") ||
      qs("[data-cs-tab-body='reminder']")
    );
  }

  function removeNoise(root) {
    root.querySelectorAll("#quiz-moved-pointer, #reminder-atelier-pointer").forEach(function (el) {
      try {
        if (el.parentNode) el.parentNode.removeChild(el);
      } catch (e) {}
    });
    root.querySelectorAll("section, .cs-plaque").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ");
      if (/Sharia IQ.*moved to.*Notes/i.test(t) && t.length < 280) {
        try {
          if (el.parentNode) el.parentNode.removeChild(el);
        } catch (e2) {}
      }
    });
  }

  function flatten(root) {
    /* Hoist nested section.cs-plaque that are wrongly inside another plaque */
    var nested = root.querySelectorAll("section.cs-plaque section.cs-plaque");
    nested.forEach(function (inner) {
      var outer = inner.parentNode;
      while (outer && outer !== root && !(outer.matches && outer.matches("section.cs-plaque"))) {
        outer = outer.parentNode;
      }
      if (outer && outer.parentNode) {
        try {
          outer.parentNode.insertBefore(inner, outer.nextSibling);
        } catch (e) {}
      }
    });
  }

  function reorder(root) {
    var bag = {};
    ORDER.forEach(function (id) {
      var el = qs("#" + id, root) || d.getElementById(id);
      if (el) bag[id] = el;
    });
    ORDER.forEach(function (id) {
      if (bag[id]) {
        try {
          root.appendChild(bag[id]);
        } catch (e) {}
      }
    });
  }

  function bindTafseer(root) {
    var studio = qs("#tafseer-studio-card", root) || d.getElementById("tafseer-studio-card");
    if (!studio) return;
    studio.querySelectorAll("[data-ts-tab]").forEach(function (btn) {
      if (btn.getAttribute("data-unt-bound") === "1") return;
      btn.setAttribute("data-unt-bound", "1");
      btn.addEventListener("click", function (ev) {
        try {
          ev.preventDefault();
        } catch (e) {}
        var n = btn.getAttribute("data-ts-tab");
        studio.querySelectorAll("[data-ts-tab]").forEach(function (b) {
          var on = b.getAttribute("data-ts-tab") === n;
          b.classList.toggle("is-on", on);
          try {
            b.setAttribute("aria-selected", on ? "true" : "false");
          } catch (e2) {}
        });
        studio.querySelectorAll("[data-ts-panel]").forEach(function (p) {
          var on = p.getAttribute("data-ts-panel") === n;
          p.hidden = !on;
          p.classList.toggle("is-on", on);
        });
      });
    });
    /* ensure one panel visible */
    var onTab = studio.querySelector("[data-ts-tab].is-on") || studio.querySelector("[data-ts-tab]");
    if (onTab) {
      try {
        onTab.click();
      } catch (e3) {}
    }
  }

  function ensureVisible(root) {
    ORDER.forEach(function (id) {
      var el = qs("#" + id, root) || d.getElementById(id);
      if (!el) return;
      el.removeAttribute("hidden");
      try {
        el.style.removeProperty("display");
        el.style.removeProperty("visibility");
        el.style.removeProperty("height");
      } catch (e) {}
    });
  }

  function run() {
    if (!isReminder()) return;
    var root = mountWrap();
    if (!root) return;
    removeNoise(root);
    flatten(root);
    reorder(root);
    ensureVisible(root);
    bindTafseer(root);
    try {
      d.dispatchEvent(new CustomEvent("clarity:reminder-untangled"));
    } catch (e) {}
  }

  function onTab() {
    setTimeout(run, 40);
    setTimeout(run, 200);
    setTimeout(run, 600);
    setTimeout(run, 1200);
  }

  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") onTab();
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onTab);
  else onTab();
  w.addEventListener("load", onTab);

  w.CompanionReminderUntangle = { run: run, version: "20261129UNT" };
})(window, document);

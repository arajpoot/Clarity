/*! companion-action-mount-wire-v1.js · ACTION-MOUNT-FIX-GREEN-20261228
 * Action tab under shell mount: Hereafter tabs + Commanders desk
 * Educational only — not a fatwa · not military advice
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_ACTION_MOUNT_WIRE__ === "ACTION-MOUNT-FIX-GREEN-20261228") return;
  w.__CLARITY_ACTION_MOUNT_WIRE__ = "ACTION-MOUNT-FIX-GREEN-20261228";

  /* Ensure Hereafter path API exists even if tab script did not run */
  if (!w.ClarityHereafterPath || !w.ClarityHereafterPath.showTab) {
    w.ClarityHereafterPath = {
      seal: "ACTION-MOUNT-FIX-GREEN-20261228",
      showTab: function (name) {
        var r = d.getElementById("action-hereafter-path-desk");
        if (!r || !name) return;
        r.querySelectorAll("[data-hep-tab]").forEach(function (b) {
          var on = b.getAttribute("data-hep-tab") === name;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        r.querySelectorAll("[data-hep-panel]").forEach(function (p) {
          var on = p.getAttribute("data-hep-panel") === name;
          p.classList.toggle("is-on", on);
          if (on) {
            p.removeAttribute("hidden");
            p.hidden = false;
            p.style.setProperty("display", "block", "important");
          } else {
            p.setAttribute("hidden", "");
            p.hidden = true;
            p.style.setProperty("display", "none", "important");
          }
        });
      },
      boot: function () {
        var r = d.getElementById("action-hereafter-path-desk");
        if (!r) return;
        var on = r.querySelector(".hep-tab.is-on");
        this.showTab(on ? on.getAttribute("data-hep-tab") : "message");
      }
    };
  }

  function wireCommanders() {
    var root = d.getElementById("action-commanders-desk");
    if (!root) return;
    try {
      if (w.ClarityCommandersDesk && w.ClarityCommandersDesk.boot) {
        w.ClarityCommandersDesk.boot();
        return;
      }
    } catch (e) {}
    /* fallback tab switch */
    if (root.getAttribute("data-cd-wired") === "1") return;
    var nav = root.querySelector(".cd-nav");
    if (!nav) return;
    function showPanel(name) {
      root.querySelectorAll(".cd-nav button[data-cd-tab]").forEach(function (b) {
        var on = b.getAttribute("data-cd-tab") === name;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      root.querySelectorAll(".cd-panel").forEach(function (p) {
        var on = p.getAttribute("data-cd-panel") === name;
        p.classList.toggle("is-open", on);
        if (on) {
          p.removeAttribute("hidden");
          p.hidden = false;
        } else {
          p.setAttribute("hidden", "");
          p.hidden = true;
        }
      });
    }
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cd-tab]");
      if (!b || !nav.contains(b)) return;
      e.preventDefault();
      showPanel(b.getAttribute("data-cd-tab"));
    });
    root.setAttribute("data-cd-wired", "1");
    showPanel("message");
  }

  function boot() {
    try {
      if (w.ClarityHereafterPath && w.ClarityHereafterPath.boot) w.ClarityHereafterPath.boot();
    } catch (e) {}
    wireCommanders();
  }

  d.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var hep = t.closest("#action-hereafter-path-desk [data-hep-tab]");
    if (hep) {
      e.preventDefault();
      var name = hep.getAttribute("data-hep-tab");
      if (w.ClarityHereafterPath && w.ClarityHereafterPath.showTab) {
        w.ClarityHereafterPath.showTab(name);
      }
      return;
    }
    var cd = t.closest("#action-commanders-desk button[data-cd-tab]");
    if (cd) {
      wireCommanders();
    }
  }, true);

  function schedule() {
    boot();
    setTimeout(boot, 200);
    setTimeout(boot, 800);
  }

  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();

  var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
  if (m && m.getAttribute("data-action-wire-mo") !== "1") {
    m.setAttribute("data-action-wire-mo", "1");
    try {
      var mo = new MutationObserver(function () {
        if (d.getElementById("action-hereafter-path-desk") || d.getElementById("action-commanders-desk")) {
          schedule();
          try { mo.disconnect(); } catch (e) {}
        }
      });
      mo.observe(m, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 10000);
    } catch (e) {}
  }
})(window, document);

/*! companion-phase-d-craft-isolation-v1 · Phase D
 * Block hard-boot of /craft/ assets from Companion Action tab.
 * Lazy note only — does not delete Action tab HTML.
 * Companion room only. Campus/Yawm/Amānah/Craft rooms untouched.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PHASE_D_CRAFT__) return;
  w.__CLARITY_PHASE_D_CRAFT__ = true;
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/craft") === 0) return false;
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;

  w.__CLARITY_CRAFT_ON_COMPANION__ = "isolated";

  /** Intercept dynamic script injects to /craft/assets from Companion */
  var append = Node.prototype.appendChild;
  Node.prototype.appendChild = function (child) {
    try {
      if (child && child.tagName === "SCRIPT") {
        var src = child.src || child.getAttribute && child.getAttribute("src") || "";
        if (src && src.indexOf("/craft/") >= 0 && roomOk()) {
          child.setAttribute("data-craft-blocked", "1");
          child.type = "text/plain";
          child.removeAttribute("src");
          try { console.debug("[phase-d] blocked craft script on companion:", src); } catch (e) {}
          return child;
        }
      }
    } catch (e2) {}
    return append.apply(this, arguments);
  };

  /** Soft stub craft globals if Action expected them */
  function stub(name) {
    if (typeof w[name] !== "function") {
      w[name] = function () {
        try { console.debug("[phase-d] craft API stub:", name); } catch (e) {}
        return null;
      };
    }
  }
  ["craftTajweedBoot", "craftCalligBoot", "craftOpenStudio"].forEach(stub);

  w.ClarityPhaseD = {
    version: "1.0.0",
    mode: "isolated",
    note: "Action tab HTML kept; /craft/ hard-boot blocked on Companion"
  };
})(window, document);

/*! companion-tab-integrity-soft-v1 · end script war with shell
 * Neutralize showDefault→reminder · switchTab delegates to shell
 * Companion only
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      return ((w.location && w.location.pathname) || "").indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_TAB_INTEGRITY_SOFT_V1__) return;
  w.__COMPANION_TAB_INTEGRITY_SOFT_V1__ = "20261201R1";

  function bridge() {
    var S = w.ClarityCompanionShell;
    w.switchTab = function (id) {
      id = String(id || "").replace(/^tab-/, "");
      if (S && typeof S.mountTab === "function") return S.mountTab(id);
      if (w.ClarityTabPersistV2 && w.ClarityTabPersistV2.mount) return w.ClarityTabPersistV2.mount(id);
    };
    w.switchTab.__fromCore = true;
    w.switchTab.__softIntegrity = true;
  }

  bridge();
  w.addEventListener("load", bridge);
  d.addEventListener("clarity-core-ready", bridge);
  /* After late integrity boot (showDefault), re-assert active tab from persist */
  setTimeout(function () {
    bridge();
    try {
      var want = (w.ClarityTabPersistV2 && w.ClarityTabPersistV2.read && w.ClarityTabPersistV2.read()) ||
        (w.ClarityCompanionShell && w.ClarityCompanionShell.getTab && w.ClarityCompanionShell.getTab()) ||
        "";
      var active = (d.body && d.body.getAttribute("data-active-tab")) || "";
      if (want && active && want !== active && w.ClarityCompanionShell) {
        w.ClarityCompanionShell.mountTab(want);
      }
    } catch (e) {}
  }, 400);
})(window, document);

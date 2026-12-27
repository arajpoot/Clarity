/*! Campus D1 Shell Diet. Educational only — not a fatwa. */
(function (w) {
  "use strict";
  if (w.__CU_SHELL_DIET_D1__) return;
  w.__CU_SHELL_DIET_D1__ = true;
  w.ClarityCampusShell = w.ClarityCampusShell || { diet: "D1", chromeOwner: "cu-campus-chrome-v2" };
  document.documentElement.setAttribute("data-campus-diet", "D1");
  var navInits = 0;
  if (w.ClarityRoomNav && typeof w.ClarityRoomNav.init === "function") {
    var orig = w.ClarityRoomNav.init;
    w.ClarityRoomNav.init = function () {
      navInits += 1;
      if (navInits > 1) return w.ClarityRoomNav;
      return orig.apply(this, arguments);
    };
  }
})(window);

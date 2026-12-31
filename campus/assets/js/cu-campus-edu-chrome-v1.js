/*! cu-campus-edu-chrome-v1 · 20261231CAMPUS-FIX1
 * Campus room marker + educational honesty / topography foot strip
 * Additive · does not strip desks · educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_EDU_CHROME_V1__) return;
  g.__CU_CAMPUS_EDU_CHROME_V1__ = true;

  try {
    g.__CLARITY_ROOM__ = "campus";
  } catch (e) {}

  function ensureRoomAttr() {
    var root = d.documentElement;
    if (!root) return;
    var cur = (root.getAttribute("data-clarity-room") || "").toLowerCase();
    if (cur !== "campus" && cur !== "university") {
      root.setAttribute("data-clarity-room", "campus");
    }
    if (!root.getAttribute("data-invocation-key")) {
      root.setAttribute("data-invocation-key", "Bismillāh");
    }
  }

  function pageHasFatwaStamp() {
    var t = (d.body && d.body.innerText) || "";
    return /not a fatwa/i.test(t);
  }

  function injectFoot() {
    if (!d.body) return;
    if (d.getElementById("cu-edu-chrome-foot")) return;
    // Skip pure asset responses
    var path = (g.location && g.location.pathname) || "";
    if (/\.(js|css|json|map)$/i.test(path)) return;

    var foot = d.createElement("footer");
    foot.id = "cu-edu-chrome-foot";
    foot.className = "cu-edu-chrome-foot";
    foot.setAttribute("role", "contentinfo");
    foot.setAttribute("data-gov", "CAMPUS-EDU-CHROME-V1");
    foot.innerHTML =
      '<p class="cu-edu-bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>' +
      '<p class="cu-edu-stamp">Educational only — <strong>not a fatwa</strong> · not a grade of īmān · not an ijāzah · not a seminary certificate.</p>' +
      '<p class="cu-edu-stamp">Prefer a <strong>living teacher</strong> for personal rulings. Progress on this device is a study mirror only.</p>' +
      '<p class="cu-edu-links">Verify primary texts: ' +
      '<a href="https://quran.com" target="_blank" rel="noopener">quran.com</a> · ' +
      '<a href="https://sunnah.com" target="_blank" rel="noopener">sunnah.com</a> · ' +
      '<a href="/campus/charter/">Campus charter</a></p>' +
      '<p class="cu-edu-topo">§T0–§T1 · §L1 · §S2 · §C1 topography · room: campus · arch: ordered path</p>';
    d.body.appendChild(foot);
  }

  function run() {
    ensureRoomAttr();
    injectFoot();
  }

  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})(window, document);

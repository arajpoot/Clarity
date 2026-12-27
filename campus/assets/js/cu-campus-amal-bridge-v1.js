/*! cu-campus-amal-bridge-v1 · optional polish
 * Soft Companion/Yawm ʿamal → Campus practice-check signals (on-device)
 * Scans known localStorage keys; never uploads; never claims īmān grade
 * Educational link only
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_AMAL_BRIDGE_V1__) return;
  g.__CU_CAMPUS_AMAL_BRIDGE_V1__ = true;

  var KEY_HINTS = [
    "deed",
    "amal",
    "yawm",
    "checklist",
    "salah",
    "dhikr",
    "companion",
    "clarity.yawm",
    "clarity.companion",
    "clarity_deed",
    "rp-deed",
    "today-deed"
  ];

  function scanAmal() {
    var hits = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        var low = k.toLowerCase();
        var ok = KEY_HINTS.some(function (h) {
          return low.indexOf(h) >= 0;
        });
        if (!ok) continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw.length > 20000) continue;
        hits.push({ key: k, sample: raw.slice(0, 80), len: raw.length });
      }
    } catch (e) {}
    return hits;
  }

  function practiceSignals(hits) {
    /* Heuristic: presence of recent deed-like data soft-satisfies practice.m3 niyyah awareness */
    return {
      hasAmalData: hits.length > 0,
      countKeys: hits.length,
      softModules: hits.length ? ["practice.m3", "consistency.m6"] : []
    };
  }

  function inject() {
    if (d.getElementById("cu-amal-bridge")) return;
    var path = (g.location && g.location.pathname) || "";
    if (path.indexOf("/campus/") !== 0) return;
    if (!/grading|practice|desk|faculty/.test(path)) return;

    var hits = scanAmal();
    var sig = practiceSignals(hits);
    var sec = d.createElement("section");
    sec.id = "cu-amal-bridge";
    sec.setAttribute("data-build-seal", "CAMPUS-POLISH-AMAL-20261226");
    sec.style.cssText =
      "max-width:40rem;margin:1rem auto;padding:.9rem 1rem;border-radius:14px;border:1px solid rgba(212,180,90,.28);background:rgba(15,76,58,.18)";
    sec.innerHTML =
      '<p style="margin:0;font-size:.65rem;letter-spacing:.07em;color:#d4b45a">ʿAMAL BRIDGE · COMPANION ↔ CAMPUS</p>' +
      '<p style="margin:.4rem 0 0;font-size:.84rem;line-height:1.45">On-device scan of deed-like keys: <strong>' +
      sig.countKeys +
      "</strong> found. " +
      (sig.hasAmalData
        ? "Your Companion/Yawm activity can support practice consistency — still mark modules honestly."
        : "No deed keys found yet. Use Companion/Yawm for daily ʿamal; Campus stays a study path.") +
      "</p>" +
      '<p style="margin:.5rem 0 0;font-size:.78rem"><a href="/companion/" style="color:#d4b45a;font-weight:700">Open Companion</a> · <a href="/yawm/" style="color:#d4b45a;font-weight:700">Yawm</a></p>' +
      '<p style="margin:.45rem 0 0;font-size:.68rem;opacity:.75">Does not auto-complete modules. Not a grade of īmān. Privacy stays on this device.</p>';

    var main = d.querySelector("main") || d.body;
    var cond = d.getElementById("cu-conductor");
    if (cond && cond.parentNode) cond.parentNode.insertBefore(sec, cond.nextSibling);
    else main.appendChild(sec);
  }

  function boot() {
    setTimeout(inject, 300);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusAmalBridge = { scanAmal: scanAmal, version: "20261226P" };
})(typeof window !== "undefined" ? window : this, document);

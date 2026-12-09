/*! banner-moon-phase-v1 · educational moon phase label for Hijri plaque */
(function (w, d) {
  "use strict";
  if (w.__BANNER_MOON_PHASE_V1__) return;
  w.__BANNER_MOON_PHASE_V1__ = "20261209H1";

  function synodicPhase(date) {
    /* Approx days since known new moon 2000-01-06 */
    var known = Date.UTC(2000, 0, 6, 18, 14, 0);
    var age = ((date.getTime() - known) / 86400000) % 29.530588853;
    if (age < 0) age += 29.530588853;
    return age;
  }

  function phaseInfo(age) {
    var a = age;
    if (a < 1.85) return { name: "New moon", glyph: "🌑" };
    if (a < 5.5) return { name: "Waxing crescent", glyph: "🌒" };
    if (a < 9.2) return { name: "First quarter", glyph: "🌓" };
    if (a < 12.9) return { name: "Waxing gibbous", glyph: "🌔" };
    if (a < 16.6) return { name: "Full moon", glyph: "🌕" };
    if (a < 20.3) return { name: "Waning gibbous", glyph: "🌖" };
    if (a < 24.0) return { name: "Last quarter", glyph: "🌗" };
    if (a < 27.7) return { name: "Waning crescent", glyph: "🌘" };
    return { name: "New moon", glyph: "🌑" };
  }

  function paint() {
    var info = phaseInfo(synodicPhase(new Date()));
    var orb = d.getElementById("moon-emoji");
    var lab = d.getElementById("moon-lab");
    if (orb) {
      orb.textContent = info.glyph;
      orb.setAttribute("title", info.name);
    }
    if (lab) lab.textContent = info.name;
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", paint);
  else paint();
})(window, document);

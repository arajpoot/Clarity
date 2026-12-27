/*! cu-campus-tutorial-disclaimer-v1 · P2
 * Tutorial card + shared "what this is not" on Campus surfaces
 * GOV R1 intro honesty · PAGE-UI tutorial before body
 * Additive — does not strip engines
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_TUT_DISC_V1__) return;
  g.__CU_CAMPUS_TUT_DISC_V1__ = true;

  function path() {
    return (g.location && g.location.pathname) || "";
  }
  function meta() {
    var p = path();
    if (/\/campus\/?$/.test(p))
      return {
        tut: "Open Desk for the next unfinished module. Use Lab for drills. Faculty tracks group topics. Progress is a study mirror on this device.",
        steps: ["Choose Seeker → Practice → Consistency → Transmission", "Mark complete only when you studied the unit", "Verify rulings with a local teacher"]
      };
    if (p.indexOf("/campus/lab") === 0)
      return {
        tut: "Labs are skill studios. Complete the drill, then return to Desk or Progress. Deep tools may open in Craft.",
        steps: ["Stay with one rule or letter at a time", "Nothing required is uploaded", "Educational practice — not an ijāzah"]
      };
    if (p.indexOf("/campus/grading") === 0)
      return {
        tut: "Counts come from modules you mark on this browser. Export is a private backup, not a diploma of īmān.",
        steps: ["Review conductor next steps", "Export learner pack if you want a backup", "Faculty signatures stay on-device"]
      };
    if (p.indexOf("/campus/desk") === 0)
      return {
        tut: "Each module is a short unit: read aim, follow steps, do the action, then mark complete.",
        steps: ["Read with adab", "Use Lab links for practice", "Exit ticket schedules 1–2–7 review when available"]
      };
    if (p.indexOf("/campus/faculty") === 0)
      return {
        tut: "Tracks list modules; educational guides are personas, not living scholars.",
        steps: ["Open module on desk", "Practice in Lab when linked", "Mark complete on device"]
      };
    if (p.indexOf("/campus/charter") === 0)
      return {
        tut: "Read limits before you deepen the path. Charter bounds what this University is and is not.",
        steps: ["Accept educational-only scope", "Prefer local teachers for rulings", "Return to Port when done"]
      };
    return {
      tut: "Clarity University is a private educational path on your device.",
      steps: ["Study with sincerity", "Practice with patience", "Ask qualified people when unsure"]
    };
  }
  function inject() {
    if (!/^\/campus(\/|$)/.test(path())) return;
    if (d.getElementById("cu-campus-tutorial")) return;
    var m = meta();
    var steps = (m.steps || [])
      .map(function (s) {
        return "<li>" + s + "</li>";
      })
      .join("");
    var sec = d.createElement("section");
    sec.id = "cu-campus-tutorial";
    sec.setAttribute("data-build-seal", "CAMPUS-P2-20261226");
    sec.setAttribute("aria-label", "Tutorial and limits");
    sec.style.cssText =
      "max-width:42rem;margin:0.75rem auto 1rem;padding:0;display:grid;gap:0.65rem";
    sec.innerHTML =
      '<div style="padding:0.9rem 1.05rem;border-radius:14px;border:1px solid rgba(212,180,90,.3);background:rgba(15,76,58,.22)">' +
      '<p style="margin:0;font-size:0.65rem;letter-spacing:0.07em;color:#d4b45a">TUTORIAL</p>' +
      '<p style="margin:0.35rem 0 0;font-size:0.88rem;line-height:1.45">' +
      m.tut +
      "</p>" +
      (steps
        ? '<ol style="margin:0.5rem 0 0;padding-left:1.15rem;font-size:0.82rem;line-height:1.45">' +
          steps +
          "</ol>"
        : "") +
      "</div>" +
      '<div style="padding:0.85rem 1.05rem;border-radius:14px;border:1px solid rgba(212,180,90,.22);background:rgba(0,0,0,.18)">' +
      '<p style="margin:0;font-size:0.65rem;letter-spacing:0.07em;color:#d4b45a">WHAT THIS IS NOT</p>' +
      '<ul style="margin:0.35rem 0 0;padding-left:1.15rem;font-size:0.8rem;line-height:1.45;opacity:0.92">' +
      "<li>Not a fatwa desk or court</li>" +
      "<li>Not an accredited seminary or grade of īmān</li>" +
      "<li>Not a substitute for a living teacher or local community</li>" +
      "<li>Not legal advice for estates, wills, or governments</li>" +
      "</ul>" +
      '<p style="margin:0.45rem 0 0;font-size:0.72rem;opacity:0.8">Educational only · <a href="/campus/charter/" style="color:#d4b45a">Charter</a> · <a href="/" style="color:#d4b45a">Port</a></p>' +
      "</div>";
    var main = d.querySelector("main") || d.body;
    var banner = d.querySelector(".cu-page-banner, .track-hero, .fac-hero");
    if (banner && banner.parentNode) {
      if (banner.nextSibling) banner.parentNode.insertBefore(sec, banner.nextSibling);
      else banner.parentNode.appendChild(sec);
    } else {
      var h1 = main.querySelector("h1");
      if (h1 && h1.parentNode) h1.parentNode.insertBefore(sec, h1.nextSibling);
      else main.insertBefore(sec, main.firstChild);
    }
  }
  function boot() {
    setTimeout(inject, 120);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusTutorial = { version: "20261226P2" };
})(typeof window !== "undefined" ? window : this, document);

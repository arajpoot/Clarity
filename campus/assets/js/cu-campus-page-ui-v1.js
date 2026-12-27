/*! cu-campus-page-ui-v1 · Phase H
 * PAGE-UI chrome parity for Campus desks / lab hub
 * §GOV-PAGE-UI-1: single top bar (brand · rooms Port · theme) when missing
 * Soft-hide duplicate topstrips / double pill rails — does not strip main content
 * Educational only
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_PAGE_UI_V1__) return;
  g.__CU_CAMPUS_PAGE_UI_V1__ = true;

  var STYLE_ID = "cu-page-ui-h-css";

  function ensureCss() {
    if (d.getElementById(STYLE_ID)) return;
    var s = d.createElement("style");
    s.id = STYLE_ID;
    s.textContent =
      ".cu-topbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem .75rem;padding:.45rem .85rem;width:100%;box-sizing:border-box;border-bottom:1px solid rgba(212,180,90,.22);background:linear-gradient(180deg,rgba(15,76,58,.35),rgba(0,0,0,.2));position:relative;z-index:40}" +
      ".cu-topbar-brand{display:flex;align-items:center;gap:.5rem;text-decoration:none;color:inherit;min-width:0}" +
      ".cu-topbar-brand .mark{width:1.75rem;height:1.75rem;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:rgba(212,180,90,.2);border:1px solid rgba(212,180,90,.45);color:#d4b45a;font-family:Amiri,serif;font-size:1rem}" +
      ".cu-topbar-brand small{display:block;font-size:.58rem;letter-spacing:.06em;opacity:.75;line-height:1.1}" +
      ".cu-topbar-brand strong{display:block;font-size:.9rem;color:#d4b45a;line-height:1.15}" +
      ".cu-topbar-rooms{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.28rem;flex:1}" +
      ".cu-topbar-rooms a{font-size:.7rem;font-weight:700;padding:.22rem .48rem;border-radius:999px;text-decoration:none;border:1px solid rgba(212,180,90,.22);color:inherit;background:rgba(0,0,0,.18);white-space:nowrap}" +
      ".cu-topbar-rooms a.is-port{border-color:#d4b45a;background:rgba(212,180,90,.2);color:#d4b45a}" +
      ".cu-topbar-theme{display:flex;flex-wrap:wrap;gap:.28rem;align-items:center}" +
      ".cu-topbar-theme button,.cu-topbar-theme .lab-theme-pill{font-size:.68rem;padding:.2rem .42rem;border-radius:999px;cursor:pointer;border:1px solid rgba(212,180,90,.22);background:rgba(0,0,0,.2);color:inherit}" +
      "body[data-cu-page-ui='1'] .lab-topstrip{display:none!important}" +
      "body[data-cu-page-ui='1'] header.lab-banner:not(.cu-keep-banner){display:none!important}" +
      "body[data-cu-page-ui='1'] header.cu-banner{display:none!important}" +
      "body[data-cu-page-ui='1'] nav.cu-pills{display:none!important}" +
      ".cu-desk-rail{width:100%;box-sizing:border-box;margin:0;padding:.42rem .85rem;display:flex;flex-wrap:wrap;gap:.32rem;align-items:center;border-bottom:1px solid rgba(212,180,90,.22);background:rgba(0,0,0,.12)}" +
      ".cu-desk-rail a{font-size:.72rem;font-weight:700;padding:.26rem .55rem;border-radius:999px;border:1px solid rgba(212,180,90,.22);background:rgba(30,125,94,.22);color:inherit;text-decoration:none}" +
      ".cu-desk-rail a[aria-current='page']{border-color:#d4b45a;background:rgba(212,180,90,.18)}";
    d.head.appendChild(s);
  }

  function wireTheme(root) {
    root.querySelectorAll("[data-lab-theme],[data-cu-theme]").forEach(function (btn) {
      if (btn.__pageUiTheme) return;
      btn.__pageUiTheme = true;
      btn.addEventListener("click", function () {
        var t = btn.getAttribute("data-lab-theme") || btn.getAttribute("data-cu-theme") || "system";
        try {
          d.documentElement.setAttribute("data-theme", t);
          localStorage.setItem("lab-theme", t);
          localStorage.setItem("cu-theme", t);
        } catch (e) {}
        if (t === "light") d.body.classList.add("theme-light");
        else d.body.classList.remove("theme-light");
      });
    });
  }

  function injectChrome() {
    if (d.querySelector("header.cu-topbar")) {
      d.body.setAttribute("data-cu-page-ui", "1");
      return;
    }
    var path = (g.location && g.location.pathname) || "";
    if (path.indexOf("/campus/") !== 0) return;
    /* already on faculty track stack */
    if (d.body && d.body.getAttribute("data-gov-page-ui") === "1" && d.querySelector(".cu-topbar")) return;

    ensureCss();
    d.body.setAttribute("data-cu-page-ui", "1");

    var header = d.createElement("header");
    header.className = "cu-topbar";
    header.setAttribute("data-build-seal", "CAMPUS-PHASE-H-20261226");
    header.innerHTML =
      '<a class="cu-topbar-brand" href="/campus/" title="Clarity University">' +
      '<span class="mark" aria-hidden="true">ن</span>' +
      "<span><small>UNIVERSITY</small><strong>Clarity University</strong></span></a>" +
      '<nav class="cu-topbar-rooms" aria-label="Clarity rooms">' +
      '<a href="/companion/">Companion</a>' +
      '<a href="/yawm/">Yawm</a>' +
      '<a class="is-port" href="/" title="Port · center of Clarity">Port</a>' +
      '<a href="/campus/" aria-current="page">University</a>' +
      '<a href="/amanah/">Amānah</a>' +
      '<a href="/craft/">Craft</a></nav>' +
      '<div class="cu-topbar-theme" role="group" aria-label="Display settings">' +
      '<button type="button" class="lab-theme-pill" data-lab-theme="light">Day</button>' +
      '<button type="button" class="lab-theme-pill" data-lab-theme="dark">Night</button>' +
      '<button type="button" class="lab-theme-pill" data-lab-theme="system">System</button></div>';

    var rail = d.createElement("nav");
    rail.className = "cu-desk-rail lab-pills";
    rail.setAttribute("aria-label", "University desks");
    var items = [
      ["/campus/", "Map"],
      ["/campus/desk/", "Desk"],
      ["/campus/lab/", "Lab"],
      ["/campus/faculty/", "Faculty"],
      ["/campus/grading/", "Progress"],
      ["/library/", "Library"]
    ];
    rail.innerHTML = items
      .map(function (it) {
        var cur = path === it[0] || path.indexOf(it[0].replace(/\/$/, "")) === 0 && it[0] !== "/campus/";
        if (it[0] === "/campus/") cur = path === "/campus/" || path === "/campus";
        return (
          '<a href="' +
          it[0] +
          '"' +
          (cur ? ' aria-current="page"' : "") +
          ">" +
          it[1] +
          "</a>"
        );
      })
      .join("");

    var body = d.body;
    body.insertBefore(rail, body.firstChild);
    body.insertBefore(header, body.firstChild);
    wireTheme(header);
  }

  function softDedupeScripts() {
    /* hide only chrome clones, not functional scripts */
    var strips = d.querySelectorAll(".lab-topstrip");
    if (strips.length > 1) {
      for (var i = 1; i < strips.length; i++) strips[i].style.display = "none";
    }
  }

  function boot() {
    injectChrome();
    softDedupeScripts();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  g.ClarityCampusPageUI = { version: "20261226H" };
})(typeof window !== "undefined" ? window : this, document);

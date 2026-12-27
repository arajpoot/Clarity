/*! Campus landing order HK — banner top, write above footer, dedupe noise. Educational only — not a fatwa. */
(function (w, d) {
  "use strict";
  if (w.__CU_LAND_ORDER_HK__) return;
  w.__CU_LAND_ORDER_HK__ = true;
  d.documentElement.setAttribute("data-campus-hk", "D8");

  function boot() {
    var body = d.body;
    var banner = d.getElementById("cu-banner") || d.querySelector(".cu-banner");
    var roomNav = d.querySelector("nav.clarity-room-nav");
    var hero = d.querySelector(".cu-hero");
    var write = d.getElementById("cu-write-clarity");
    var footer = d.querySelector("footer, .cu-footer, #cu-niyyah-footer");
    var main = d.querySelector("main");

    /* Room nav into banner */
    if (banner && roomNav && !banner.contains(roomNav)) {
      var actions = banner.querySelector(".cu-banner-actions");
      if (actions) banner.insertBefore(roomNav, actions);
      else banner.appendChild(roomNav);
    }
    /* Banner first in body */
    if (banner && body.firstElementChild !== banner) {
      body.insertBefore(banner, body.firstElementChild);
    }
    /* Ensure path rail under hero */
    var path = d.querySelector("[data-cu-path-rail], .cu-path-rail");
    if (!path) {
      path = d.createElement("nav");
      path.className = "cu-path-rail";
      path.setAttribute("data-cu-path-rail", "1");
      path.setAttribute("aria-label", "Campus");
      path.innerHTML =
        '<a href="/campus/" aria-current="page">Map</a>' +
        '<a href="/campus/desk/">Desk</a>' +
        '<a href="/campus/lab/">Lab</a>' +
        '<a href="/campus/faculty/">Faculty</a>' +
        '<a href="/campus/journey/">Progress</a>' +
        '<a href="/campus/charter/">Charter</a>' +
        '<a href="/campus/library/">Library</a>';
    }
    if (hero && path && hero.parentNode) {
      if (hero.nextElementSibling !== path) {
        hero.parentNode.insertBefore(path, hero.nextSibling);
      }
    }
    /* Write above footer */
    if (write && footer && footer.parentNode) {
      footer.parentNode.insertBefore(write, footer);
    } else if (write && main && main.parentNode) {
      main.parentNode.appendChild(write);
    }
    /* Open write body if still hidden */
    var bodyEl = d.getElementById("cuw-body");
    if (bodyEl) {
      bodyEl.hidden = false;
      bodyEl.removeAttribute("hidden");
    }
    /* Hide duplicate room navs */
    d.querySelectorAll("nav.clarity-room-nav").forEach(function (n, i) {
      if (i > 0) n.setAttribute("data-cu-hk-dup", "1");
    });
    /* Soft-hide sticky command strip noise on landing top */
    var strip = d.getElementById("cu-command-strip");
    if (strip && banner) {
      var dock = d.getElementById("cu-hk-loop-dock");
      if (!dock) {
        dock = d.createElement("div");
        dock.id = "cu-hk-loop-dock";
      }
      if (write && write.parentNode) write.parentNode.insertBefore(dock, write);
      if (strip.parentNode !== dock) dock.appendChild(strip);
    }
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", boot);
})(window, document);

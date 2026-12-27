/*! Banner lock — keep University banner above hero. Educational only — not a fatwa. */
(function (w, d) {
  "use strict";
  if (w.__CU_BANNER_LOCK__) return;
  w.__CU_BANNER_LOCK__ = true;

  function lock() {
    var body = d.body;
    if (!body) return;
    var banner = d.getElementById("cu-banner") || d.querySelector("header.cu-banner");
    if (!banner) return;
    var roomNav = d.querySelector("nav.clarity-room-nav");
    if (roomNav && !banner.contains(roomNav)) {
      var actions = banner.querySelector(".cu-banner-actions");
      if (actions) banner.insertBefore(roomNav, actions);
      else banner.appendChild(roomNav);
    }
    if (body.firstElementChild !== banner) {
      body.insertBefore(banner, body.firstElementChild);
    }
    /* If hero somehow precedes banner, swap */
    var hero = d.querySelector(".cu-hero");
    if (hero && banner.compareDocumentPosition(hero) & Node.DOCUMENT_POSITION_PRECEDING) {
      body.insertBefore(banner, body.firstElementChild);
    }
  }

  function boot() {
    lock();
    setTimeout(lock, 50);
    setTimeout(lock, 300);
    setTimeout(lock, 1000);
    setTimeout(lock, 2500);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", lock);
  /* Guard against late injectors */
  try {
    var obs = new MutationObserver(function () {
      var banner = d.getElementById("cu-banner");
      if (banner && d.body && d.body.firstElementChild !== banner) lock();
    });
    obs.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})(window, document);

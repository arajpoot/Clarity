/*! Campus D8 Chrome Harmony — order rails, dedupe, full-width shell.
   Educational only — not a fatwa · not accreditation · not a grade of īmān. */
(function (w, d) {
  "use strict";
  if (w.__CU_CHROME_HK_D8__) return;
  w.__CU_CHROME_HK_D8__ = true;
  d.documentElement.setAttribute("data-campus-hk", "D8");

  var PATH_HREFS = [
    { href: "/campus/", label: "Map" },
    { href: "/campus/desk/", label: "Desk" },
    { href: "/campus/lab/", label: "Lab" },
    { href: "/campus/faculty/", label: "Faculty" },
    { href: "/campus/journey/", label: "Progress" },
    { href: "/campus/charter/", label: "Charter" },
    { href: "/campus/library/", label: "Library" }
  ];

  function qs(sel, root) { return (root || d).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); }

  function ensurePathRail() {
    var existing = qs("[data-cu-path-rail], .cu-path-rail, nav[aria-label='Campus'], .lab-pills");
    if (existing) {
      existing.setAttribute("data-cu-path-rail", "1");
      existing.classList.add("cu-path-rail");
      return existing;
    }
    var nav = d.createElement("nav");
    nav.className = "cu-path-rail";
    nav.setAttribute("data-cu-path-rail", "1");
    nav.setAttribute("aria-label", "Campus");
    var path = (location.pathname || "/").replace(/\/$/, "") || "/campus";
    PATH_HREFS.forEach(function (item) {
      var a = d.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      var target = item.href.replace(/\/$/, "") || "/campus";
      if (path === target || (target !== "/campus" && path.indexOf(target) === 0)) {
        a.setAttribute("aria-current", "page");
      }
      nav.appendChild(a);
    });
    return nav;
  }

  function dedupeRoomNavs() {
    var navs = qsa(".clarity-room-nav, nav.clarity-room-nav, #clarity-room-nav");
    if (navs.length <= 1) return navs[0] || null;
    var keeper = null;
    navs.forEach(function (n, i) {
      if (i === 0) keeper = n;
      else {
        n.setAttribute("data-cu-hk-dup", "1");
        n.classList.add("cu-hk-dup");
      }
    });
    /* Footer room clones */
    qsa("footer .clarity-room-nav, .cu-footer-rooms").forEach(function (el, i) {
      if (i > 0 || (keeper && el !== keeper)) {
        el.setAttribute("data-cu-hk-dup", "1");
        el.classList.add("cu-hk-dup");
      }
    });
    return keeper;
  }

  function findBanner() {
    return qs(".cu-banner, .lab-banner, header.cu-banner, [data-cu-banner]");
  }

  function moveCommandStrip() {
    var strip = qs("#cu-command-strip, .cu-command-strip");
    if (!strip) return null;
    var dock = qs("#cu-hk-loop-dock");
    if (!dock) {
      dock = d.createElement("div");
      dock.id = "cu-hk-loop-dock";
      dock.setAttribute("data-cu-loop-dock", "1");
    }
    if (strip.parentNode !== dock) {
      dock.appendChild(strip);
    }
    return dock;
  }

  function orderShell() {
    var body = d.body;
    if (!body) return;

    var banner = findBanner();
    var hero = qs(".cu-hero, [data-cu-hero]");
    var pathRail = ensurePathRail();
    var roomNav = dedupeRoomNavs();
    var main = qs("main, .cu-page, .campus-main, #campus-root") || body;
    var write = qs("[data-cu-write], .cu-write-card, #cu-write-to-clarity");
    var footer = qs("footer, .cu-footer, [data-cu-footer]");
    var theater = qs("#cu-review-theater, .cu-review-theater");
    var study = qs(".study-loop, [data-cu-study-loop], #cu-study-loop");

    /* Put room nav inside banner if possible */
    if (banner && roomNav && !banner.contains(roomNav)) {
      var actions = qs(".cu-banner-actions, .lab-banner-actions", banner);
      if (actions) banner.insertBefore(roomNav, actions);
      else banner.appendChild(roomNav);
    }

    /* Build ordered fragment at top of body (banner already in page flow preferred) */
    var dock = moveCommandStrip();

    /* Path rail after hero (or after banner) */
    var anchor = hero || banner;
    if (anchor && pathRail) {
      if (anchor.nextSibling !== pathRail) {
        anchor.parentNode.insertBefore(pathRail, anchor.nextSibling);
      }
    }

    /* Dock loop after study-loop or before write/footer */
    if (dock) {
      var after = study || theater;
      if (after && after.parentNode) {
        if (after.nextSibling !== dock) {
          after.parentNode.insertBefore(dock, after.nextSibling);
        }
      } else if (write && write.parentNode) {
        write.parentNode.insertBefore(dock, write);
      } else if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(dock, footer);
      }
    }

    /* Theater before write / footer */
    if (theater && write && write.parentNode && theater.compareDocumentPosition(write) & Node.DOCUMENT_POSITION_FOLLOWING) {
      /* ok order */
    } else if (theater && write && write.parentNode) {
      write.parentNode.insertBefore(theater, write);
    }

    d.documentElement.setAttribute("data-campus-hk-ordered", "1");
  }

  function widen() {
    qsa("main, .cu-page, .campus-main, #campus-root, .cu-content-shell").forEach(function (el) {
      el.style.maxWidth = "100%";
      el.style.width = "100%";
      el.style.boxSizing = "border-box";
    });
  }

  function boot() {
    try {
      orderShell();
      widen();
      setTimeout(function () { orderShell(); widen(); }, 400);
      setTimeout(function () { orderShell(); }, 1200);
    } catch (e) {
      try { console.warn("[cu-hk-d8]", e); } catch (e2) {}
    }
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", boot);
})(window, document);

/*! amana-room-chrome-v1 · single subnav · strip living-centre dupes · NAV_CONTRACT */
(function (w, d) {
  "use strict";
  if (w.__AMANA_ROOM_CHROME_V1__ === "20261224") return;
  w.__AMANA_ROOM_CHROME_V1__ = "20261224";

  var DOORS = [
    { href: "/amana/", label: "Home" },
    { href: "/amana/dayn/", label: "Dayn" },
    { href: "/amana/heirs/", label: "Heirs" },
    { href: "/amana/notes/", label: "Notes" },
    { href: "/amana/tree/", label: "Family tree" },
    { href: "/amana/fiqh/", label: "Farāʾiḍ" },
    { href: "/amana/wasiyyah/", label: "Wasiyyah" }
  ];

  function path() {
    try { return (location.pathname || "").replace(/\/+$/, "") + "/"; }
    catch (e) { return "/"; }
  }

  function isHere(href) {
    var p = path();
    var h = href.replace(/\/+$/, "") + "/";
    if (h === "/amana/") return p === "/amana/" || p === "/amana";
    return p.indexOf(h) === 0 || p === href.replace(/\/+$/, "");
  }

  function ensureSubnav() {
    var main = d.querySelector("main.amana-wrap") || d.querySelector("main");
    if (!main) return;
    var existing = d.querySelectorAll("nav.amana-subnav");
    // Keep first; mark rest as dupes
    for (var i = 1; i < existing.length; i++) {
      existing[i].setAttribute("data-amana-dupe-nav", "1");
    }
    var nav = existing[0];
    if (!nav) {
      nav = d.createElement("nav");
      nav.className = "amana-subnav";
      nav.setAttribute("aria-label", "Amānah sections");
      main.insertBefore(nav, main.firstChild);
    }
    // Rebuild links once for consistency
    if (!nav.getAttribute("data-amana-chrome-built")) {
      nav.innerHTML = DOORS.map(function (door) {
        var here = isHere(door.href);
        return '<a href="' + door.href + '"' +
          (here ? ' class="is-here" aria-current="page"' : "") +
          ">" + door.label + "</a>";
      }).join("");
      nav.setAttribute("data-amana-chrome-built", "1");
    }
  }

  function stripLivingCentre() {
    d.querySelectorAll(".amana-living-centre, #amana-living-centre, [data-amana-living-centre]").forEach(function (el) {
      try { el.setAttribute("data-amana-dupe-nav", "1"); el.style.display = "none"; } catch (e) {}
    });
    // Hide second "Vault unlocked" bars if multiple
    var vaults = d.querySelectorAll(".vault-unlock-bar, #amana-unlock-pill, .amana-unlock-pill");
    for (var i = 1; i < vaults.length; i++) {
      try { vaults[i].setAttribute("data-amana-dupe-nav", "1"); vaults[i].style.display = "none"; } catch (e2) {}
    }
  }

  function boot() {
    try {
      d.body && d.body.classList.add("amana-room");
      ensureSubnav();
      stripLivingCentre();
      // re-run once for late injectors
      setTimeout(function () { ensureSubnav(); stripLivingCentre(); }, 400);
      setTimeout(function () { ensureSubnav(); stripLivingCentre(); }, 1200);
    } catch (e) {}
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAmanaRoomChrome = { seal: "AMANA-ROOM-CHROME-20261224", doors: DOORS };
})(window, document);

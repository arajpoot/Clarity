/*! amana-desk-housekeep-h9 · educational only — not a fatwa
 * Desk layout streamlining:
 * - One primary unlock CTA (#amana-single-unlock-cta)
 * - Keep F2 status Unlock when locked
 * - Strip welcome/affairs/tour duplicate unlock pills
 * - One seal ribbon only
 */
(function (w) {
  "use strict";
  if (w.__AMANA_DESK_HOUSEKEEP_H9__) return;
  w.__AMANA_DESK_HOUSEKEEP_H9__ = true;
  var path = location.pathname || "";
  if (!/\/amana\/?$/.test(path) && path !== "/amana" && path !== "/amana/") return;

  function unlocked() {
    try {
      if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.isUnlocked)
        return !!w.ClarityAmanaEngine.isUnlocked();
    } catch (e) {}
    try {
      return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1";
    } catch (e2) {
      return false;
    }
  }

  function isStatusUnlock(el) {
    if (!el) return false;
    if (el.closest && el.closest("#amana-desk-status-chip-f2, #amana-f2-status, [data-gov-section='AMANA-F2-STATUS']"))
      return true;
    // status chip often injects a small Unlock <a>
    var p = el.parentElement;
    if (p && /session locked|vault status|dayn lines/i.test(p.textContent || "")) return true;
    return false;
  }

  function isPrimaryCta(el) {
    if (!el) return false;
    if (el.id === "amana-unlock-only-link") return true;
    if (el.closest && el.closest("#amana-single-unlock-cta")) return true;
    return false;
  }

  function ensurePrimary() {
    var keep = document.getElementById("amana-single-unlock-cta");
    if (!keep) {
      keep = document.createElement("section");
      keep.id = "amana-single-unlock-cta";
      keep.className = "amana-single-unlock-cta";
      keep.setAttribute("data-gov-section", "AMANA-H9-ONE-UNLOCK");
      keep.innerHTML =
        "<h2 style=\"font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;margin:0 0 .35rem;font-size:1.1rem\">Need the full vault?</h2>" +
        "<p style=\"margin:0 0 .55rem;font-size:.86rem;color:#c5d0c9;line-height:1.45\">Family tree, farāʾiḍ study, wasiyyah, full dayn ledger, and private notes open after passphrase unlock on this device. Educational only — <strong>not a fatwa</strong>.</p>" +
        "<p class=\"cta-row\" style=\"margin:0\"><a class=\"btn-unlock\" href=\"/amana/unlock/\" id=\"amana-unlock-only-link\" " +
        "style=\"display:inline-block;padding:.45rem 1rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.4);color:#fff8e7;text-decoration:none;font-weight:700;font-size:.86rem\">Continue to vault unlock →</a></p>" +
        "<p class=\"cta-note\" style=\"margin:.4rem 0 0;font-size:.75rem;color:#b8c4bc\">One door only · passphrase on the unlock page</p>";
      var mount = document.getElementById("amana-desk-mount");
      var tour = document.getElementById("amana-tour") || document.querySelector(".amana-tour");
      if (mount && mount.parentNode) {
        if (tour && tour.parentNode === mount.parentNode)
          mount.parentNode.insertBefore(keep, tour);
        else if (mount.nextSibling)
          mount.parentNode.insertBefore(keep, mount.nextSibling);
        else mount.parentNode.appendChild(keep);
      } else {
        (document.querySelector("main") || document.body).appendChild(keep);
      }
    }
    // hide primary when already unlocked
    if (unlocked()) {
      keep.style.display = "none";
    } else {
      keep.style.display = "";
    }
  }

  function stripDuplicateUnlocks() {
    // Welcome lane
    document.querySelectorAll("#desk-unlock-lane, .dw-unlock-cta, .amana-vault-entry, #amana-vault-entry-link").forEach(function (el) {
      try { el.remove(); } catch (e) {}
    });
    // Any unlock buttons/links that are not status and not primary
    document.querySelectorAll('a[href*="/amana/unlock"], button[id*="unlock"], a[id*="unlock"]').forEach(function (el) {
      if (isPrimaryCta(el) || isStatusUnlock(el)) return;
      // map door to Unlock chamber is OK (navigation tile)
      if (el.closest && el.closest(".amana-map-door, .amana-chamber-map, #amana-chamber-map")) return;
      try { el.remove(); } catch (e2) {}
    });
    // Affairs residual "Open vault unlock" paragraph wrappers
    document.querySelectorAll("p, div, section").forEach(function (el) {
      if (el.id === "amana-single-unlock-cta") return;
      if (el.closest && el.closest("#amana-single-unlock-cta")) return;
      if (el.closest && el.closest(".amana-chamber-map, #amana-chamber-map")) return;
      var t = (el.textContent || "").trim();
      if (/^Open vault unlock$/i.test(t) || /^Open unlock landing$/i.test(t) || /^Continue to unlock page$/i.test(t)) {
        try { el.remove(); } catch (e3) {}
      }
    });
  }

  function oneRibbon() {
    var ribbons = document.querySelectorAll("#amana-f8-seal-ribbon, #amana-h8-seal-ribbon, [data-gov-section='AMANA-F8-SEAL'], [data-gov-section='AMANA-H8-SEAL']");
    var keep = null;
    ribbons.forEach(function (el, i) {
      if (i === 0) {
        keep = el;
        el.id = "amana-h8-seal-ribbon";
        el.textContent = "Amānah · H0–H8 armory track sealed · on this device · educational only — not a fatwa";
      } else {
        try { el.remove(); } catch (e) {}
      }
    });
  }

  function tightenDisclaimers() {
    // Collapse consecutive nearly-identical educational banners in header area
    var nodes = Array.prototype.slice.call(document.querySelectorAll("header p, .amana-disclaimer, [data-disclaimer]"));
    var seen = {};
    nodes.forEach(function (el) {
      var key = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80).toLowerCase();
      if (!key) return;
      if (seen[key]) {
        try { el.style.display = "none"; } catch (e) {}
      } else {
        seen[key] = true;
      }
    });
  }

  function run() {
    ensurePrimary();
    stripDuplicateUnlocks();
    oneRibbon();
    tightenDisclaimers();
  }

  function boot() {
    run();
    // welcome/landing inject late
    setTimeout(run, 200);
    setTimeout(run, 600);
    setTimeout(run, 1400);
    setTimeout(run, 2800);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () { setTimeout(run, 80); });
  // observe late welcome paint
  try {
    var mo = new MutationObserver(function () {
      if (document.getElementById("desk-unlock-lane") || document.querySelector(".dw-unlock-cta"))
        run();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 8000);
  } catch (e4) {}
})(window);

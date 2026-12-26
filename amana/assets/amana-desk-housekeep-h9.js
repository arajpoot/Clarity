/*! amana-desk-housekeep-h9 · H9B harden · educational only — not a fatwa
 * Survives late desk-welcome / affairs / tour injects.
 * Keep: map Unlock door + F2 status Unlock + #amana-single-unlock-cta only.
 */
(function (w) {
  "use strict";
  if (w.__AMANA_DESK_HOUSEKEEP_H9B__) return;
  w.__AMANA_DESK_HOUSEKEEP_H9B__ = true;

  function onDesk() {
    var path = (location.pathname || "").replace(/\/+$/, "") || "/";
    // /amana or /amana/index.html — not /amana/dayn etc.
    if (path === "/amana") return true;
    if (path === "/amana/index.html") return true;
    // some hosts serve without trailing structure
    if (path === "/" && /amana/i.test(location.href)) return true;
    return false;
  }
  if (!onDesk()) return;

  function unlocked() {
    try {
      if (w.ClarityAmanaEngine && typeof w.ClarityAmanaEngine.isUnlocked === "function")
        return !!w.ClarityAmanaEngine.isUnlocked();
    } catch (e) {}
    try {
      return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1";
    } catch (e2) {
      return false;
    }
  }

  function isProtected(el) {
    if (!el || !el.closest) return false;
    if (el.closest("#amana-single-unlock-cta")) return true;
    if (el.id === "amana-unlock-only-link") return true;
    if (el.closest(".amana-chamber-map, #amana-chamber-map, .amana-map-door")) return true;
    if (el.closest("#amana-desk-status-chip-f2, #amana-f2-status, [data-gov-section='AMANA-F2-STATUS']"))
      return true;
    // F2 status block text
    var root = el.closest("section, div, aside, header");
    if (root && /Vault status|Session locked|Session unlocked|Dayn lines on device/i.test(root.textContent || ""))
      return true;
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
        '<h2 style="font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;margin:0 0 .35rem;font-size:1.1rem">Need the full vault?</h2>' +
        '<p style="margin:0 0 .55rem;font-size:.86rem;color:#c5d0c9;line-height:1.45">Family tree, farāʾiḍ study, wasiyyah, full dayn ledger, and private notes open after passphrase unlock on this device. Educational only — <strong>not a fatwa</strong>.</p>' +
        '<p class="cta-row" style="margin:0"><a class="btn-unlock" href="/amana/unlock/" id="amana-unlock-only-link" ' +
        'style="display:inline-block;padding:.45rem 1rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.4);color:#fff8e7;text-decoration:none;font-weight:700;font-size:.86rem">Continue to vault unlock →</a></p>' +
        '<p class="cta-note" style="margin:.4rem 0 0;font-size:.75rem;color:#b8c4bc">One door only · passphrase on the unlock page</p>';
      var mount = document.getElementById("amana-desk-mount");
      var tour = document.getElementById("amana-tour");
      var host = document.querySelector("main") || document.body;
      if (mount && mount.parentNode) {
        if (tour && tour.parentNode === mount.parentNode) mount.parentNode.insertBefore(keep, tour);
        else if (mount.nextSibling) mount.parentNode.insertBefore(keep, mount.nextSibling);
        else mount.parentNode.appendChild(keep);
      } else {
        host.appendChild(keep);
      }
    }
    keep.style.display = unlocked() ? "none" : "";
  }

  function stripDupes() {
    document.querySelectorAll(
      "#desk-unlock-lane, .dw-unlock-cta, .amana-vault-entry, #amana-vault-entry-link, #desk-scroll-unlock"
    ).forEach(function (el) {
      try { el.remove(); } catch (e) {}
    });

    document.querySelectorAll('a[href*="/amana/unlock"], button').forEach(function (el) {
      if (isProtected(el)) return;
      var label = (el.textContent || "").replace(/\s+/g, " ").trim();
      var href = (el.getAttribute("href") || "");
      var isUnlockish =
        /unlock/i.test(href) ||
        /unlock/i.test(label) ||
        /Continue to vault/i.test(label) ||
        /Open vault unlock/i.test(label) ||
        /Open unlock/i.test(label);
      if (!isUnlockish) return;
      try { el.remove(); } catch (e2) {}
    });

    // tour footer residual
    document.querySelectorAll("#amana-tour a[href*='/amana/unlock'], .amana-tour a[href*='/amana/unlock']").forEach(function (el) {
      if (isProtected(el)) return;
      try { el.remove(); } catch (e3) {}
    });
  }

  function oneRibbon() {
    var list = document.querySelectorAll(
      "#amana-f8-seal-ribbon, #amana-h8-seal-ribbon, [data-gov-section='AMANA-F8-SEAL'], [data-gov-section='AMANA-H8-SEAL']"
    );
    list.forEach(function (el, i) {
      if (i === 0) {
        el.id = "amana-h8-seal-ribbon";
        el.textContent =
          "Amānah · H0–H8 armory track sealed · on this device · educational only — not a fatwa";
      } else {
        try { el.remove(); } catch (e) {}
      }
    });
  }

  var scheduled = false;
  function run() {
    ensurePrimary();
    stripDupes();
    oneRibbon();
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(function () {
      scheduled = false;
      run();
    }, 30);
  }

  function boot() {
    run();
    [100, 300, 700, 1500, 3000, 5000].forEach(function (ms) {
      setTimeout(run, ms);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () {
    setTimeout(run, 50);
  });
  try {
    var mo = new MutationObserver(function () {
      if (
        document.getElementById("desk-unlock-lane") ||
        document.querySelector(".dw-unlock-cta") ||
        document.querySelectorAll('a[href*="/amana/unlock/"]').length > 4
      ) {
        schedule();
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e4) {}
})(window);

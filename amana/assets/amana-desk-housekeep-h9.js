/*! amana-desk-housekeep-h9 · H9C layout · educational only — not a fatwa
 * 1) Banner + map + desk mount first
 * 2) Disclaimer/status strips moved into #amana-desk-strip-tray below desk
 * 3) One primary unlock CTA + status Unlock + map door only
 */
(function (w) {
  "use strict";
  if (w.__AMANA_DESK_HOUSEKEEP_H9C__) return;
  w.__AMANA_DESK_HOUSEKEEP_H9C__ = true;

  function onDesk() {
    var path = (location.pathname || "").replace(/\/+$/, "") || "/";
    return path === "/amana" || path === "/amana/index.html";
  }
  if (!onDesk()) return;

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

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }
  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function ensureTray() {
    var tray = document.getElementById("amana-desk-strip-tray");
    if (tray) return tray;
    tray = document.createElement("div");
    tray.id = "amana-desk-strip-tray";
    tray.setAttribute("data-gov-section", "AMANA-H9C-STRIPS");
    var mount = document.getElementById("amana-desk-mount");
    var main = qs("main") || document.body;
    if (mount && mount.parentNode) {
      if (mount.nextSibling) mount.parentNode.insertBefore(tray, mount.nextSibling);
      else mount.parentNode.appendChild(tray);
    } else {
      main.appendChild(tray);
    }
    return tray;
  }

  function moveStripsBelowDesk() {
    var tray = ensureTray();
    var mount = document.getElementById("amana-desk-mount");
    if (!mount) return;

    // Order: nav stays; hero; map; mount; tray; primary unlock; tour
    var hero = qs(".amana-desk-hero-banner, #amana-desk-hero-banner, header.amana-desk-hero-banner");
    var map = qs("#amana-chamber-map, .amana-chamber-map");
    var main = qs("main") || document.body;
    var parent = mount.parentNode || main;

    // Pull hero + map above mount if needed
    if (hero && map && hero.compareDocumentPosition(map) & Node.DOCUMENT_POSITION_FOLLOWING) {
      /* ok */
    }
    if (hero && parent.contains(hero)) {
      parent.insertBefore(hero, mount);
    }
    if (map && parent.contains(map)) {
      parent.insertBefore(map, mount);
    }
    if (tray.parentNode !== parent || mount.nextSibling !== tray) {
      if (mount.nextSibling) parent.insertBefore(tray, mount.nextSibling);
      else parent.appendChild(tray);
    }

    // Collect strip-like nodes that appear ABOVE the desk mount
    var candidates = [];
    qsa("body *").forEach(function (el) {
      if (!el || el.id === "amana-desk-strip-tray") return;
      if (el.closest && el.closest("#amana-desk-strip-tray")) return;
      if (el.closest && el.closest("#amana-desk-mount")) return;
      if (el.closest && el.closest("nav.clarity-room-nav, .clarity-room-nav")) return;
      if (el === hero || (hero && el.contains && el.contains(hero))) return;
      if (el === map || (map && map.contains && map.contains(el))) return;
      if (el.id === "amana-single-unlock-cta") return;
      if (el.id === "amana-tour" || (el.classList && el.classList.contains("amana-tour"))) return;

      var text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (text.length < 20 || text.length > 900) return;
      var looksStrip =
        /Vault status/i.test(text) ||
        (/Educational literacy only/i.test(text) && /not a fatwa/i.test(text)) ||
        (/Disclaimer/i.test(text) && /not a fatwa/i.test(text)) ||
        /Chamber tools stay locked/i.test(text) ||
        (/On-device only/i.test(text) && /Desk needs no unlock/i.test(text)) ||
        (el.id && /status|disclaimer|banner|strip/i.test(el.id) && el.tagName !== "NAV");
      // only move top-level-ish blocks (section/div/p with substantial text)
      if (!looksStrip) return;
      if (!/^(SECTION|DIV|ASIDE|P|HEADER)$/i.test(el.tagName)) return;
      // must currently be before mount in document order
      if (!(el.compareDocumentPosition(mount) & Node.DOCUMENT_POSITION_FOLLOWING)) return;
      // avoid moving huge containers
      if (el.querySelector && el.querySelector("#amana-desk-mount, .amana-chamber-map, nav")) return;
      candidates.push(el);
    });

    // De-dupe nested: prefer outermost
    candidates = candidates.filter(function (el) {
      return !candidates.some(function (other) {
        return other !== el && other.contains(el);
      });
    });

    candidates.forEach(function (el) {
      try {
        var card = document.createElement("div");
        card.className = "amana-strip-card";
        card.innerHTML = el.innerHTML;
        tray.appendChild(card);
        el.classList.add("amana-hk-hidden");
        el.setAttribute("aria-hidden", "true");
      } catch (e) {}
    });

    // De-dupe identical strip cards
    var seen = {};
    qsa("#amana-desk-strip-tray .amana-strip-card").forEach(function (card) {
      var key = (card.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);
      if (seen[key]) {
        try { card.remove(); } catch (e2) {}
      } else {
        seen[key] = true;
      }
    });
  }

  function isProtectedUnlock(el) {
    if (!el || !el.closest) return false;
    if (el.closest("#amana-single-unlock-cta")) return true;
    if (el.id === "amana-unlock-only-link") return true;
    if (el.closest(".amana-chamber-map, #amana-chamber-map, .amana-map-door")) return true;
    if (el.closest("#amana-desk-status-chip-f2, [data-gov-section='AMANA-F2-STATUS']")) return true;
    var root = el.closest("section, div, aside");
    if (root && /Vault status|Session locked|Dayn lines on device/i.test(root.textContent || ""))
      return true;
    return false;
  }

  function ensurePrimary() {
    var keep = document.getElementById("amana-single-unlock-cta");
    var tray = ensureTray();
    if (!keep) {
      keep = document.createElement("section");
      keep.id = "amana-single-unlock-cta";
      keep.className = "amana-single-unlock-cta";
      keep.innerHTML =
        '<h2 style="font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;margin:0 0 .35rem;font-size:1.1rem">Need the full vault?</h2>' +
        '<p style="margin:0 0 .55rem;font-size:.86rem;color:#c5d0c9;line-height:1.45">Chambers open after passphrase unlock on this device. Educational only — <strong>not a fatwa</strong>.</p>' +
        '<p style="margin:0"><a id="amana-unlock-only-link" href="/amana/unlock/" ' +
        'style="display:inline-block;padding:.45rem 1rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.4);color:#fff8e7;text-decoration:none;font-weight:700">Continue to vault unlock →</a></p>' +
        '<p style="margin:.4rem 0 0;font-size:.75rem;color:#b8c4bc">One door only</p>';
    }
    // place primary after tray
    if (tray && tray.parentNode) {
      if (tray.nextSibling) tray.parentNode.insertBefore(keep, tray.nextSibling);
      else tray.parentNode.appendChild(keep);
    }
    keep.style.display = unlocked() ? "none" : "";
  }

  function stripDupes() {
    qsa("#desk-unlock-lane, .dw-unlock-cta, #desk-scroll-unlock, .amana-vault-entry").forEach(function (el) {
      try { el.remove(); } catch (e) {}
    });
    qsa('a[href*="/amana/unlock"], button').forEach(function (el) {
      if (isProtectedUnlock(el)) return;
      var label = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (/unlock|Continue to vault|Open vault unlock|Open unlock/i.test(label) || /unlock/i.test(el.getAttribute("href") || "")) {
        try { el.remove(); } catch (e2) {}
      }
    });
  }

  function oneRibbon() {
    var list = qsa("#amana-f8-seal-ribbon, #amana-h8-seal-ribbon");
    list.forEach(function (el, i) {
      if (i === 0) {
        el.id = "amana-h8-seal-ribbon";
        el.textContent = "Amānah · H0–H8 armory track sealed · on this device · educational only — not a fatwa";
      } else {
        try { el.remove(); } catch (e) {}
      }
    });
  }

  function run() {
    moveStripsBelowDesk();
    ensurePrimary();
    stripDupes();
    oneRibbon();
  }

  function boot() {
    run();
    [150, 400, 900, 1800, 3500].forEach(function (ms) { setTimeout(run, ms); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () { setTimeout(run, 60); });
  try {
    var mo = new MutationObserver(function () {
      if (document.getElementById("desk-unlock-lane") || document.querySelector(".dw-unlock-cta")) run();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e3) {}
})(window);

/*! companion-reminder-yt-controller.js · Reminder L2 extract · educational only — not a fatwa */
/*! Clarity YT controller v2 · collapsed-first · single load · GOV-20261211
 *  Educational only — not a fatwa. Replaces noise from competing display rules.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_YT_CTRL__ === "20261211V2") return;
  w.__CLARITY_YT_CTRL__ = "20261211V2";

  function activateIframe(f) {
    if (!f || !f.getAttribute) return;
    var ds = f.getAttribute("data-src");
    if (!ds) return;
    var cur = f.getAttribute("src") || "";
    if (!cur || cur === "about:blank" || cur === "about:blank/") {
      f.setAttribute("src", ds);
    }
  }

  function deactivateIframe(f) {
    if (!f) return;
    try {
      f.setAttribute("src", "about:blank");
    } catch (e) {}
  }

  function onToggle(det) {
    var open = !!det.open;
    var hint = det.querySelector(".yt-sum-hint");
    if (hint) hint.textContent = open ? "Playing · tap to close" : "Tap to load";
    det.querySelectorAll("iframe").forEach(function (f) {
      if (open) activateIframe(f);
      else deactivateIframe(f);
    });
    if (open) det.classList.add("is-yt-loaded");
    else det.classList.remove("is-yt-loaded");
  }

  function wireDetails(root) {
    (root || d).querySelectorAll("details.clarity-embed-fold").forEach(function (det) {
      if (det.__ytCtrl) return;
      det.__ytCtrl = true;
      // force start collapsed
      det.open = false;
      det.removeAttribute("open");
      det.addEventListener("toggle", function () { onToggle(det); });
      // ensure blank src at boot
      det.querySelectorAll("iframe").forEach(deactivateIframe);
    });
  }

  // Optional: load buttons still used by older cards
  function wireLoadButtons(root) {
    (root || d).querySelectorAll("[data-yt-load], .rp-yt-load-btn, .cs-yt-load-btn").forEach(function (btn) {
      if (btn.__ytBtn) return;
      btn.__ytBtn = true;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        var card = btn.closest(".rp-yt-open, .cs-yt-card, details.clarity-embed-fold");
        if (!card) return;
        card.classList.add("is-yt-loaded");
        if (card.tagName === "DETAILS") {
          card.open = true;
        }
        card.querySelectorAll("iframe").forEach(activateIframe);
      });
    });
  }

  function scan(root) {
    wireDetails(root);
    wireLoadButtons(root);
  }

  function boot() {
    scan(d);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  try {
    d.addEventListener("clarity:tab-mounted", function (ev) {
      setTimeout(function () { scan(ev.detail && ev.detail.root); }, 50);
    });
  } catch (e) {}

  w.ClarityYtController = {
    scan: scan,
    activate: activateIframe,
    version: "20261211V2"
  };
})(window, document);

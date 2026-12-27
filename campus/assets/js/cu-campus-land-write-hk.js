/*! Land write order — collapsed stays collapsed · full width · above footer.
   Stops fighting open-forced earlier land-order. Educational only — not a fatwa. */
(function (w, d) {
  "use strict";
  if (w.__CU_LAND_WRITE_HK__) return;
  w.__CU_LAND_WRITE_HK__ = true;

  function placeWrite() {
    var write = d.getElementById("cu-write-clarity");
    if (!write) return;
    var footer =
      d.querySelector("footer") ||
      d.getElementById("cu-niyyah-footer") ||
      d.querySelector(".cu-footer") ||
      d.querySelector("[data-cu-footer]");
    /* Prefer as last sibling before footer under body */
    if (footer && footer.parentNode) {
      if (write.nextElementSibling !== footer && footer.previousElementSibling !== write) {
        footer.parentNode.insertBefore(write, footer);
      }
    } else {
      d.body.appendChild(write);
    }
    write.style.width = "100%";
    write.style.maxWidth = "100%";
    write.style.boxSizing = "border-box";
  }

  function keepCollapsedUnlessUserOpened() {
    var bodyEl = d.getElementById("cuw-body");
    var toggle = d.querySelector("#cu-write-clarity .cuw-toggle");
    if (!bodyEl) return;
    /* If user has expanded (aria-expanded true), leave open */
    if (toggle && toggle.getAttribute("aria-expanded") === "true") {
      bodyEl.hidden = false;
      bodyEl.removeAttribute("hidden");
      return;
    }
    /* Default collapsed — undo any force-open from older land-order */
    bodyEl.hidden = true;
    bodyEl.setAttribute("hidden", "hidden");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function wireToggle() {
    var root = d.getElementById("cu-write-clarity");
    if (!root || root.__writeWired) return;
    root.__writeWired = true;
    root.addEventListener("click", function (e) {
      var t = e.target.closest(".cuw-toggle");
      if (!t) return;
      var bodyEl = d.getElementById("cuw-body");
      if (!bodyEl) return;
      var open = t.getAttribute("aria-expanded") === "true";
      if (open) {
        t.setAttribute("aria-expanded", "false");
        bodyEl.hidden = true;
        bodyEl.setAttribute("hidden", "hidden");
        t.textContent = "Open";
      } else {
        t.setAttribute("aria-expanded", "true");
        bodyEl.hidden = false;
        bodyEl.removeAttribute("hidden");
        t.textContent = "Close";
      }
    });
  }

  function boot() {
    placeWrite();
    keepCollapsedUnlessUserOpened();
    wireToggle();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  /* Late paint only re-places — does not re-open */
  w.addEventListener("load", function () {
    placeWrite();
    wireToggle();
  });
  setTimeout(placeWrite, 600);
})(window, document);

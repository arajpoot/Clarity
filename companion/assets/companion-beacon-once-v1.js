/*! companion-beacon-once-v1 · §U1 hygiene · Build COMPANION-GOV-AUDIT-GREEN-20261228
 * Keeps the first Cloudflare insights beacon; removes later duplicates.
 * Does not strip learning content. Educational only — not a fatwa.
 */
(function () {
  "use strict";
  if (window.__CLARITY_BEACON_ONCE__) return;
  window.__CLARITY_BEACON_ONCE__ = true;
  function prune() {
    var nodes = document.querySelectorAll('script[src*="cloudflareinsights.com/beacon"]');
    if (nodes.length <= 1) return;
    for (var i = 1; i < nodes.length; i++) {
      try { nodes[i].parentNode && nodes[i].parentNode.removeChild(nodes[i]); } catch (e) {}
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", prune);
  else prune();
  try {
    var mo = new MutationObserver(function () { prune(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 8000);
  } catch (e) {}
})();

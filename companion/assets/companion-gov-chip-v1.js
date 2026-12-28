/*! companion-gov-chip-v1 · Build COMPANION-GOV-AUDIT-GREEN-20261228 */
(function () {
  "use strict";
  if (window.__CLARITY_GOV_CHIP__) return;
  window.__CLARITY_GOV_CHIP__ = true;
  function place() {
    if (document.getElementById("clarity-gov-chip")) return;
    var el = document.createElement("aside");
    el.id = "clarity-gov-chip";
    el.setAttribute("aria-label", "Clarity governance");
    el.innerHTML = '<p style="margin:0;font-size:.72rem;line-height:1.45;opacity:.9">' +
      '<strong style="color:#c9a227">Clarity Companion</strong> · educational only — not a fatwa · not a grade of īmān · ' +
      '<a href="/docs/governance/" style="color:#c9a227">Master Foundation Contract</a> · ' +
      '<a href="/charter/" style="color:#c9a227">Charter</a> · ' +
      '<a href="/docs/seo/" style="color:#c9a227">Search</a></p>';
    el.style.cssText = "margin:1rem auto 0;max-width:48rem;padding:.65rem .9rem;border:1px solid rgba(201,162,39,.35);" +
      "border-radius:12px;background:rgba(0,0,0,.2);font-family:Georgia,serif;color:#e8f0ea";
    var host = document.querySelector("footer") || document.querySelector("main") || document.body;
    if (host) host.appendChild(el);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place);
  else place();
})();

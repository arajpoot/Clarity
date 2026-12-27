/*! clarity-seo-website-v1 · WebSite + SearchAction for Google search box.
 * Educational only — not a fatwa. Load once on Port (and optionally all doors).
 */
(function (d) {
  "use strict";
  if (d.documentElement.getAttribute("data-seo-website-ld") === "1") return;
  d.documentElement.setAttribute("data-seo-website-ld", "1");
  var ld = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Clarity — Furnish Your Grave",
    "alternateName": "Clarity Dawah",
    "url": "https://clarity-dawah.fyi/",
    "description": "Educational companion: Companion, Yawm, University, Amānah, Craft. Educational only — not a fatwa.",
    "inLanguage": ["en", "ar"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://clarity-dawah.fyi/docs/seo/?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };
  var s = d.createElement("script");
  s.type = "application/ld+json";
  s.setAttribute("data-seo-website", "1");
  s.textContent = JSON.stringify(ld);
  (d.head || d.documentElement).appendChild(s);
})(document);

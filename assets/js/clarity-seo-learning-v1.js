/*! Educational guide JSON-LD helper · not a fatwa */
(function (d) {
  "use strict";
  var root = d.documentElement;
  var title = root.getAttribute("data-seo-learning-title");
  var url = root.getAttribute("data-seo-learning-url");
  if (!title || !url || root.getAttribute("data-seo-learning-ld") === "1") return;
  root.setAttribute("data-seo-learning-ld", "1");
  var desc = root.getAttribute("data-seo-learning-desc") ||
    (title + ". Educational only — not a fatwa, not legal advice.");
  var ld = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": ["WebPage", "LearningResource"],
      "@id": url.replace(/\/?$/, "/") + "#webpage",
      "url": url,
      "name": title,
      "isPartOf": { "@id": "https://clarity-dawah.fyi/#website" },
      "description": desc,
      "learningResourceType": "guide",
      "educationalUse": "self-study",
      "isAccessibleForFree": true,
      "publisher": { "@id": "https://clarity-dawah.fyi/#organization" }
    }]
  };
  var s = d.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(ld);
  (d.head || root).appendChild(s);
})(document);

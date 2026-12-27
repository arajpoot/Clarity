/*! Port: WebSite + Organization + SearchAction + WebPage
 * Build SCHEMA-FULL-DEPLOY-GREEN-20261227 · Educational only — not a fatwa.
 */
(function (d) {
  "use strict";
  if (d.documentElement.getAttribute("data-seo-port-ld") === "1") return;
  d.documentElement.setAttribute("data-seo-port-ld", "1");
  var s = d.createElement("script");
  s.type = "application/ld+json";
  s.textContent = "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebSite\", \"@id\": \"https://clarity-dawah.fyi/#website\", \"url\": \"https://clarity-dawah.fyi/\", \"name\": \"Clarity \u2014 Furnish Your Grave\", \"description\": \"Private, on-device educational companion for Islamic learning and remembrance. Educational only \u2014 not a fatwa.\", \"publisher\": {\"@id\": \"https://clarity-dawah.fyi/#organization\"}, \"inLanguage\": [\"en\", \"ar\"], \"significantLink\": [\"https://clarity-dawah.fyi/companion/\", \"https://clarity-dawah.fyi/daily/\", \"https://clarity-dawah.fyi/campus/\", \"https://clarity-dawah.fyi/amana/\", \"https://clarity-dawah.fyi/craft/\"], \"potentialAction\": {\"@type\": \"SearchAction\", \"target\": {\"@type\": \"EntryPoint\", \"urlTemplate\": \"https://clarity-dawah.fyi/docs/seo/?q={search_term_string}\"}, \"query-input\": \"required name=search_term_string\"}}, {\"@type\": [\"Organization\", \"EducationalOrganization\"], \"@id\": \"https://clarity-dawah.fyi/#organization\", \"name\": \"Clarity Dawah\", \"url\": \"https://clarity-dawah.fyi/\", \"logo\": {\"@type\": \"ImageObject\", \"url\": \"https://clarity-dawah.fyi/favicon.svg\"}, \"description\": \"Educational Islamic learning companion. Not a fatwa desk, seminary, accredited university, or legal service.\", \"disambiguatingDescription\": \"On-device educational tools only \u2014 not a grade of \u012bm\u0101n and not a substitute for a living teacher.\"}, {\"@type\": \"WebPage\", \"@id\": \"https://clarity-dawah.fyi/#webpage\", \"url\": \"https://clarity-dawah.fyi/\", \"name\": \"Clarity \u2014 Furnish Your Grave \u00b7 Port\", \"isPartOf\": {\"@id\": \"https://clarity-dawah.fyi/#website\"}, \"description\": \"Port lobby to five rooms: Companion, Yawm, University, Am\u0101nah, Craft. Educational only \u2014 not a fatwa.\", \"inLanguage\": [\"en\", \"ar\"], \"isAccessibleForFree\": true}]}";
  (d.head || d.documentElement).appendChild(s);
})(document);

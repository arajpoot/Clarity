/*! cu-campus-s1-practice-v1 · P3
 * S1 submission: Arabic on top for Qur’an blocks; citation line on practice cards
 * Labels media rank; does not rewrite verse APIs
 * Educational only — translation is bridge not replacement
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_S1_V1__) return;
  g.__CU_CAMPUS_S1_V1__ = true;

  var STYLE = "cu-s1-practice-css";
  function css() {
    if (d.getElementById(STYLE)) return;
    var s = d.createElement("style");
    s.id = STYLE;
    s.textContent =
      ".cu-s1-ar{font-family:Amiri,Scheherazade New,serif;font-size:1.25rem;line-height:1.95;direction:rtl;text-align:right;color:#f0e6c8}" +
      ".cu-s1-en{font-size:0.86rem;line-height:1.5;opacity:0.9;margin-top:0.4rem}" +
      ".cu-s1-cite{font-size:0.72rem;margin-top:0.45rem;padding:0.35rem 0.55rem;border-radius:8px;border:1px solid rgba(212,180,90,.25);background:rgba(0,0,0,.2);color:rgba(232,240,234,.9)}" +
      ".cu-s1-rank{font-size:0.65rem;letter-spacing:0.06em;color:#d4b45a;margin:0 0 0.35rem}";
    d.head.appendChild(s);
  }
  function citeFor(el) {
    var ref =
      el.getAttribute("data-ref") ||
      el.getAttribute("data-ayah") ||
      el.getAttribute("data-citation") ||
      "";
    if (ref) return ref;
    var id = el.id || "";
    if (/hifz|recite|media|ayah|verse/i.test(id)) return "Qur’an — verify against a mushaf / quran.com";
    return "Educational citation — verify Arabic with a trusted mushaf; translation is a bridge only.";
  }
  function promoteArabic(root) {
    var ar =
      root.querySelector("[lang='ar'], .ar, .arabic, #hifz-ar, #media-ar, #recite-ar, [data-arabic]") ||
      null;
    var en =
      root.querySelector("[lang='en'], .en, .translation, #hifz-en, #media-en, #recite-en, [data-translation]") ||
      null;
    if (ar) {
      ar.classList.add("cu-s1-ar");
      ar.setAttribute("dir", "rtl");
      ar.setAttribute("lang", "ar");
    }
    if (en) {
      en.classList.add("cu-s1-en");
      en.setAttribute("lang", "en");
    }
    /* if both exist and en precedes ar in DOM, swap visually via order */
    if (ar && en && ar.compareDocumentPosition(en) & Node.DOCUMENT_POSITION_PRECEDING) {
      try {
        en.parentNode.insertBefore(ar, en);
      } catch (e) {}
    }
  }
  function ensureCite(card) {
    if (card.querySelector(".cu-s1-cite")) return;
    var cite = d.createElement("p");
    cite.className = "cu-s1-cite";
    cite.textContent = citeFor(card);
    card.appendChild(cite);
  }
  function rankMedia() {
    var p = (g.location && g.location.pathname) || "";
    if (p.indexOf("/campus/lab/media") < 0) return;
    var root = d.getElementById("media-studio-root") || d.querySelector("main");
    if (!root || root.querySelector(".cu-s1-rank")) return;
    var r = d.createElement("p");
    r.className = "cu-s1-rank";
    r.textContent = "RANK · Qur’an text (if shown) above reflection · media is reminder craft, not tafsīr";
    root.insertBefore(r, root.firstChild);
  }
  function scan() {
    css();
    var cards = d.querySelectorAll(
      ".card, .lab-card, section.card, #hifz-root, #media-studio-root, [data-practice-card]"
    );
    cards.forEach(function (card) {
      var hasAr = card.querySelector(
        "[lang='ar'], .ar, .arabic, #hifz-ar, #media-ar, [data-arabic]"
      );
      if (!hasAr) return;
      promoteArabic(card);
      ensureCite(card);
    });
    rankMedia();
  }
  function boot() {
    setTimeout(scan, 200);
    setTimeout(scan, 800);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusS1 = { scan: scan, version: "20261226P3" };
})(typeof window !== "undefined" ? window : this, document);

/*! amana-heirs-collapse-wasiyyah-sync-v1
 * Collapsible long household lists + push wasiyyah draft notes to wasiyyah tab storage
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_HEIRS_COLLAPSE_V1__ === "20261225") return;
  w.__AMANA_HEIRS_COLLAPSE_V1__ = "20261225";

  var WASI_KEY = "clarity_amana_wasiyyah_v1";
  var HEIRS_KEY = "clarity_amana_heirs_v1";

  function $(id) { return d.getElementById(id); }

  function collapseLongFields() {
    ["ahr-children", "ahr-siblings", "ahr-parents", "ahr-family"].forEach(function (id) {
      var el = $(id);
      if (!el || el.dataset.collapsedWrap === "1") return;
      var val = el.value || el.textContent || "";
      var count = String(val).split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean).length;
      if (count < 8 && String(val).length < 180) return;
      el.dataset.collapsedWrap = "1";
      var wrap = d.createElement("details");
      wrap.className = "amana-long-list";
      wrap.style.cssText = "margin:0.25rem 0 0.5rem;padding:0.35rem 0.5rem;border-radius:10px;border:1px solid rgba(212,180,90,0.25);background:rgba(0,0,0,0.18)";
      var sum = d.createElement("summary");
      sum.style.cssText = "cursor:pointer;font-weight:700;font-size:0.8rem;color:#d4b45a";
      sum.textContent = "Show full list (" + count + " names) — tap to expand";
      var parent = el.parentNode;
      parent.insertBefore(wrap, el);
      wrap.appendChild(sum);
      wrap.appendChild(el);
      el.style.minHeight = "4.5rem";
    });
  }

  function syncWasiyyah() {
    var draftBox = null;
    d.querySelectorAll("textarea, pre, .draft").forEach(function (el) {
      var t = el.value || el.textContent || "";
      if (/Wasiyyah|EDUCATIONAL DRAFT|Testator/i.test(t) && t.length > 80) draftBox = el;
    });
    var note = ($("ahr-wasi") || {}).value || "";
    var bequest = "";
    d.querySelectorAll("textarea").forEach(function (el) {
      if (/bequest|optional bequest|sadaqah/i.test((el.placeholder || "") + (el.id || "") + (el.previousElementSibling && el.previousElementSibling.textContent || ""))) {
        bequest = el.value || bequest;
      }
    });
    var family = ($("ahr-family") || {}).value || "";
    var spouse = ($("ahr-spouse") || {}).value || "";
    var children = ($("ahr-children") || {}).value || "";
    var payload = {
      at: new Date().toISOString(),
      source: "heirs",
      wasiNote: note,
      bequest: bequest,
      family: family,
      spouse: spouse,
      children: children,
      draft: draftBox ? (draftBox.value || draftBox.textContent || "") : ""
    };
    try {
      var prev = {};
      try { prev = JSON.parse(localStorage.getItem(WASI_KEY) || "{}"); } catch (e) {}
      prev.heirsSync = payload;
      if (payload.draft) prev.lastDraft = payload.draft;
      if (payload.bequest) prev.bequests = (prev.bequests ? prev.bequests + "\n" : "") + payload.bequest;
      if (payload.family) prev.family = payload.family;
      localStorage.setItem(WASI_KEY, JSON.stringify(prev));
    } catch (e) {}
  }

  function bind() {
    collapseLongFields();
    ["Generate draft", "generate", "Save", "Copy draft"].forEach(function () {});
    d.querySelectorAll("button").forEach(function (btn) {
      if (/generate draft|copy draft|download draft|save/i.test(btn.textContent || "") && !btn.__wasiSync) {
        btn.__wasiSync = true;
        btn.addEventListener("click", function () { setTimeout(syncWasiyyah, 100); });
      }
    });
    ["ahr-wasi", "ahr-children", "ahr-spouse", "ahr-family"].forEach(function (id) {
      var el = $(id);
      if (el && !el.__wasiSync) {
        el.__wasiSync = true;
        el.addEventListener("change", syncWasiyyah);
        el.addEventListener("blur", syncWasiyyah);
      }
    });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", bind);
  else bind();
  setTimeout(bind, 700);
  setTimeout(collapseLongFields, 1200);
})(window, document);

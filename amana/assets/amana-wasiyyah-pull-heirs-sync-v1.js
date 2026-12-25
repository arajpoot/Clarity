/*! amana-wasiyyah-pull-heirs-sync-v1 · receive notes from heirs page */
(function (w, d) {
  "use strict";
  if (w.__AMANA_WASI_PULL_V1__ === "20261225") return;
  w.__AMANA_WASI_PULL_V1__ = "20261225";
  var WASI_KEY = "clarity_amana_wasiyyah_v1";

  function $(id) { return d.getElementById(id); }
  function pull() {
    var data = {};
    try { data = JSON.parse(localStorage.getItem(WASI_KEY) || "{}"); } catch (e) {}
    var sync = data.heirsSync || {};
    var applied = [];
    function setIf(id, val) {
      var el = $(id);
      if (!el || !val) return;
      if (!el.value || el.value.length < 2) {
        el.value = val;
        applied.push(id);
      }
    }
    setIf("we-bequests", sync.bequest || data.bequests);
    setIf("we-family", sync.family || data.family);
    setIf("we-other", sync.wasiNote);
    if (sync.draft && $("we-out")) {
      var out = $("we-out");
      if (!out.textContent || out.textContent.length < 40) {
        out.textContent = sync.draft;
        applied.push("we-out");
      }
    }
    if ($("we-draft") && sync.draft && !$("we-draft").value) $("we-draft").value = sync.draft;
    var msg = $("we-msg");
    if (msg) msg.textContent = applied.length ? ("Pulled " + applied.length + " field(s) from Heirs sync.") : "Heirs sync checked.";
  }

  function boot() {
    var bar = d.createElement("div");
    bar.style.cssText = "margin:0.5rem 0;padding:0.5rem 0.65rem;border-radius:12px;border:1px solid rgba(212,180,90,0.3);background:rgba(15,76,58,0.16)";
    bar.innerHTML = '<strong style="color:#d4b45a;font-size:0.85rem">Heirs → Wasiyyah bridge</strong>' +
      '<p style="font-size:0.78rem;margin:0.25rem 0 0.4rem;opacity:0.9">Loads bequest / family notes saved from the Letter to Heirs page (on this device).</p>' +
      '<button type="button" id="we-pull-heirs-sync" style="padding:0.35rem 0.75rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.4);color:inherit;font-weight:700;cursor:pointer">Pull from Heirs</button>';
    var anchor = $("we-bequests") || $("we-family") || d.querySelector(".amana-card");
    if (anchor && !$("we-pull-heirs-sync")) {
      (anchor.closest(".amana-card") || anchor.parentNode).insertAdjacentElement("afterbegin", bar);
      $("we-pull-heirs-sync").addEventListener("click", pull);
    }
    // auto soft-pull empty fields once
    pull();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 500);
})(window, document);

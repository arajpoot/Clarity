/*! amana-dayn-digest-f4 · 20261225AMANA-F3F5
 * Summary strip on dayn when unlocked · does not replace ledger-v3
 * Educational only — not a fatwa · not financial advice
 */
(function (w) {
  "use strict";
  if (w.__AMANA_DAYN_DIGEST_F4__) return;
  w.__AMANA_DAYN_DIGEST_F4__ = true;
  if (!/\/amana\/dayn\/?/.test(location.pathname || "")) return;

  function unlocked() {
    try {
      if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.isUnlocked) return !!w.ClarityAmanaEngine.isUnlocked();
    } catch (e) {}
    try { return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1"; } catch (e2) { return false; }
  }

  function load() {
    try {
      var o = JSON.parse(localStorage.getItem("clarity_dayn_ledger_v1") || "{}");
      if (!Array.isArray(o.lines)) o.lines = [];
      if (!Array.isArray(o.repayments)) o.repayments = [];
      return o;
    } catch (e) { return { lines: [], repayments: [] }; }
  }

  function money(n) {
    n = Number(n) || 0;
    try { return n.toLocaleString(undefined, { maximumFractionDigits: 2 }); } catch (e) { return String(n); }
  }

  function paint() {
    var id = "amana-dayn-digest-f4";
    var el = document.getElementById(id);
    if (!unlocked()) {
      if (el) el.remove();
      return;
    }
    var data = load();
    var principal = 0;
    data.lines.forEach(function (L) { principal += Number(L.amount || L.principal || 0) || 0; });
    if (!el) {
      el = document.createElement("section");
      el.id = id;
      el.setAttribute("data-gov-section", "AMANA-F4-DIGEST");
      el.style.cssText = "max-width:min(72rem,100%);margin:0.65rem auto;padding:0.85rem 1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.45);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
      var slot = document.getElementById("clarity-landing-slot-dayn") || document.querySelector("main");
      if (slot && slot.parentNode) slot.parentNode.insertBefore(el, slot);
      else (document.querySelector("main") || document.body).appendChild(el);
    }
    el.innerHTML = [
      '<strong style="color:#f6e7b2;font-family:Cormorant Garamond,Georgia,serif">Dayn digest</strong>',
      '<p style="margin:0.35rem 0 0;font-size:0.86rem;color:#c5d0c9;line-height:1.45">',
      "Lines: <strong style=\"color:#e8d5a3\">" + data.lines.length + "</strong>",
      " · Recorded principal (sum of amounts): <strong style=\"color:#e8d5a3\">" + money(principal) + "</strong>",
      " · Qard ḥasan notes on this device only.",
      "</p>",
      '<p style="margin:0.35rem 0 0;font-size:0.78rem;color:#b8c4bc">Educational only — not a fatwa · not financial advice. Ledger UI is owned by dayn-ledger-v3.</p>'
    ].join("");
  }

  function boot() { paint(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () { setTimeout(paint, 50); });
  document.addEventListener("clarity-amana-sealed-ready", function () { setTimeout(paint, 80); });
  setTimeout(paint, 400);
  setTimeout(paint, 1200);
})(window);

/*! amana-desk-status-chip-f2 · 20261225AMANA-F0F6
 * Lightweight vault status on desk only — not full dashboard engine
 * Educational only — not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_DESK_STATUS_CHIP_F2__) return;
  w.__AMANA_DESK_STATUS_CHIP_F2__ = true;

  function isDesk() {
    var p = location.pathname || "";
    return /\/amana\/?$/.test(p) || /\/amana\/index\.html$/.test(p);
  }
  if (!isDesk()) return;

  function unlocked() {
    try {
      if (w.ClarityAmanaEngine && typeof w.ClarityAmanaEngine.isUnlocked === "function")
        return !!w.ClarityAmanaEngine.isUnlocked();
    } catch (e) {}
    try { return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1"; } catch (e2) { return false; }
  }

  function daynCount() {
    try {
      var o = JSON.parse(localStorage.getItem("clarity_dayn_ledger_v1") || "{}");
      return Array.isArray(o.lines) ? o.lines.length : 0;
    } catch (e) { return 0; }
  }

  function paint() {
    var id = "amana-desk-status-chip-f2";
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement("section");
      el.id = id;
      el.setAttribute("data-gov-section", "AMANA-F2-CHIP");
      el.style.cssText = [
        "max-width:min(72rem,100%)",
        "margin:0.5rem auto 0.85rem",
        "padding:0.85rem 1rem",
        "border-radius:16px",
        "border:1.5px solid rgba(212,180,90,.5)",
        "background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99))",
        "color:#e8f0ea",
        "font-family:Georgia,serif",
        "box-sizing:border-box"
      ].join(";");
      var main = document.querySelector("main") || document.body;
      var banner = document.getElementById("amana-shariah-banner-f1");
      if (banner && banner.parentNode) {
        if (banner.nextSibling) banner.parentNode.insertBefore(el, banner.nextSibling);
        else banner.parentNode.appendChild(el);
      } else if (main.firstChild) main.insertBefore(el, main.firstChild);
      else main.appendChild(el);
    }
    var on = unlocked();
    var n = daynCount();
    el.innerHTML = [
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;justify-content:space-between">',
      '<div>',
      '<strong style="color:#f6e7b2;font-family:Cormorant Garamond,Georgia,serif;font-size:1.05rem">Vault status</strong>',
      '<p style="margin:0.25rem 0 0;font-size:0.86rem;color:#c5d0c9;line-height:1.45">',
      on ? "🔓 Session unlocked on this device." : "🔒 Session locked — unlock to open sealed chambers.",
      " Dayn lines on device: <strong style=\"color:#e8d5a3\">" + n + "</strong>.",
      "</p>",
      '<p style="margin:0.35rem 0 0;font-size:0.78rem;color:#b8c4bc">Educational only — not a fatwa · not legal advice.</p>',
      "</div>",
      '<div style="display:flex;flex-wrap:wrap;gap:0.4rem">',
      on
        ? '<a href="/amana/dayn/" style="padding:0.35rem 0.85rem;border-radius:999px;background:#1e7d5e;color:#fff;text-decoration:none;font-size:0.8rem;font-weight:700">Dayn</a>' +
          '<a href="/amana/tree/" style="padding:0.35rem 0.85rem;border-radius:999px;border:1px solid rgba(212,180,90,.5);color:#e8d5a3;text-decoration:none;font-size:0.8rem">Tree</a>' +
          '<a href="/amana/fiqh/" style="padding:0.35rem 0.85rem;border-radius:999px;border:1px solid rgba(212,180,90,.5);color:#e8d5a3;text-decoration:none;font-size:0.8rem">Fiqh</a>'
        : '<a href="/amana/unlock/" style="padding:0.35rem 0.85rem;border-radius:999px;background:#1e7d5e;color:#fff;text-decoration:none;font-size:0.8rem;font-weight:700">Unlock</a>',
      "</div>",
      "</div>"
    ].join("");
  }

  function boot() {
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () { setTimeout(paint, 40); });
})(window);

/*! amana-dayn-export-h3 · 20261225AMANA-H3
 * Export / copy polish for dayn · does NOT replace ledger-v3 UI
 * Reads clarity_dayn_ledger_v1 · only when unlocked
 * Educational only — not a fatwa · not financial advice
 */
(function (w) {
  "use strict";
  if (w.__AMANA_DAYN_EXPORT_H3__) return;
  w.__AMANA_DAYN_EXPORT_H3__ = true;
  if (!/\/amana\/dayn\/?/.test(location.pathname || "")) return;

  function unlocked() {
    try {
      if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.isUnlocked)
        return !!w.ClarityAmanaEngine.isUnlocked();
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

  function buildText() {
    var data = load();
    var lines = [];
    lines.push("Clarity · Amānah · Dayn export");
    lines.push("Educational only — not a fatwa · not financial advice · on this device");
    lines.push("Generated: " + new Date().toISOString());
    lines.push("");
    if (!data.lines.length) {
      lines.push("(No dayn lines recorded yet.)");
    } else {
      data.lines.forEach(function (L, i) {
        lines.push(
          (i + 1) + ". " +
          (L.party || L.name || L.counterparty || "party") +
          " | amount: " + (L.amount != null ? L.amount : (L.principal != null ? L.principal : "")) +
          (L.note ? " | note: " + L.note : "") +
          (L.side ? " | side: " + L.side : "")
        );
      });
    }
    lines.push("");
    lines.push("Repayment notes: " + (data.repayments ? data.repayments.length : 0));
    return lines.join("\n");
  }

  function paint() {
    var id = "amana-dayn-export-h3";
    var el = document.getElementById(id);
    if (!unlocked()) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      el = document.createElement("section");
      el.id = id;
      el.setAttribute("data-gov-section", "AMANA-H3-EXPORT");
      el.style.cssText = "max-width:min(72rem,100%);margin:0.65rem auto 1rem;padding:0.85rem 1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.45);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
      var host =
        document.getElementById("clarity-vault-dayn-io") ||
        document.getElementById("amana-dayn-digest-f4") ||
        document.querySelector("main");
      if (host && host.id === "clarity-vault-dayn-io") {
        host.appendChild(el);
      } else if (host && host.parentNode) {
        if (host.nextSibling) host.parentNode.insertBefore(el, host.nextSibling);
        else host.parentNode.appendChild(el);
      } else {
        (document.querySelector("main") || document.body).appendChild(el);
      }
    }
    el.innerHTML = [
      '<strong style="color:#f6e7b2;font-family:Cormorant Garamond,Georgia,serif">Dayn export</strong>',
      '<p style="margin:0.35rem 0 0.55rem;font-size:0.84rem;color:#c5d0c9;line-height:1.45">Copy a plain-text snapshot of lines stored on this device. Does not change the ledger. Educational only — not a fatwa · not financial advice.</p>',
      '<div style="display:flex;flex-wrap:wrap;gap:0.45rem">',
      '<button type="button" id="amana-h3-copy" style="padding:0.4rem 0.9rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.35);color:#fff8e7;font-family:Georgia,serif;cursor:pointer;font-size:0.82rem">Copy text</button>',
      '<button type="button" id="amana-h3-download" style="padding:0.4rem 0.9rem;border-radius:999px;border:1px solid rgba(212,180,90,.45);background:rgba(0,0,0,.25);color:#e8d5a3;font-family:Georgia,serif;cursor:pointer;font-size:0.82rem">Download .txt</button>',
      '</div>',
      '<p id="amana-h3-status" style="margin:0.45rem 0 0;font-size:0.78rem;color:#b8c4bc"></p>'
    ].join("");

    var status = document.getElementById("amana-h3-status");
    function setStatus(msg) { if (status) status.textContent = msg; }

    var copyBtn = document.getElementById("amana-h3-copy");
    if (copyBtn) {
      copyBtn.onclick = function () {
        var text = buildText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            setStatus("Copied to clipboard.");
          }).catch(function () {
            fallbackCopy(text); setStatus("Copied (fallback).");
          });
        } else {
          fallbackCopy(text); setStatus("Copied (fallback).");
        }
      };
    }
    var dlBtn = document.getElementById("amana-h3-download");
    if (dlBtn) {
      dlBtn.onclick = function () {
        var text = buildText();
        var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "amana-dayn-export.txt";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          try { URL.revokeObjectURL(a.href); } catch (e) {}
          a.remove();
        }, 500);
        setStatus("Download started.");
      };
    }

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
    }
  }

  function boot() { paint(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () { setTimeout(paint, 60); });
  document.addEventListener("clarity-amana-sealed-ready", function () { setTimeout(paint, 100); });
  setTimeout(paint, 500);
  setTimeout(paint, 1500);
})(window);

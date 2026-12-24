/*! Yawm Dayn ledger · YAWM-DAYN-EXPORT-BRIDGE-20261224
 * Shared store clarity_dayn_ledger_v1 · CSV/Excel · heirs letter bridge
 * Educational only — not a fatwa · not legal or financial advice
 */
(function(w,d){
  "use strict";
  if (w.__YAWM_DAYN_LEDGER_V1__ === "20261224B") return;
  w.__YAWM_DAYN_LEDGER_V1__ = "20261224B";

  var STORE = "clarity_dayn_ledger_v1";
  var HEIRS_KEY = "clarity_amana_heirs_v1";
  var META_KEY = "clarity_dayn_ledger_meta_v1";

  function load(){
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return { lines: [], repayments: [] };
      var o = JSON.parse(raw);
      if (!o.lines) o.lines = [];
      if (!o.repayments) o.repayments = [];
      return o;
    } catch(e) { return { lines: [], repayments: [] }; }
  }
  function save(data){
    try {
      localStorage.setItem(STORE, JSON.stringify(data));
      try {
        localStorage.setItem(META_KEY, JSON.stringify({ savedAt: new Date().toISOString(), lines: (data.lines||[]).length }));
      } catch(e2){}
      return true;
    } catch(e){ return false; }
  }
  function uid(){ return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
  function money(n){
    var x = Number(n);
    if (!isFinite(x)) return "0.00";
    return (Math.round(x * 100) / 100).toFixed(2);
  }
  function remaining(line, data){
    var paid = 0;
    (data.repayments || []).forEach(function(r){
      if (r.lineId === line.id) paid += Number(r.amount) || 0;
    });
    var rem = (Number(line.amount) || 0) - paid;
    return rem > 0 ? rem : 0;
  }
  function msg(t){
    var el = d.getElementById("yd-msg");
    if (el) el.textContent = t || "";
  }
  function root(){ return d.getElementById("yawm-dayn-ledger-desk"); }

  function paintSaveStatus(){
    var el = d.getElementById("yd-save-status");
    if (!el) return;
    try {
      var m = JSON.parse(localStorage.getItem(META_KEY) || "{}");
      if (m.savedAt) {
        el.textContent = "Ledger on this device · last save " + new Date(m.savedAt).toLocaleString() + " · " + (m.lines||0) + " line(s)";
      } else {
        var data = load();
        el.textContent = data.lines.length
          ? ("Ledger on this device · " + data.lines.length + " line(s) · use Save / export below")
          : "No lines saved yet on this device.";
      }
    } catch(e){ el.textContent = ""; }
  }

  function render(){
    var list = d.getElementById("yd-list");
    if (!list) return;
    var data = load();
    if (!data.lines.length) {
      list.innerHTML = '<p class="yd-foot">No open Qard ḥasan lines on this device yet. Entries shared with Companion → Notes.</p>';
      paintSaveStatus();
      paintReceive();
      return;
    }
    var html = "";
    data.lines.slice().reverse().forEach(function(l){
      var rem = remaining(l, data);
      var dir = l.direction === "owed_to_me" ? "Owed to me" : "I owe";
      var canForgive = l.direction === "owed_to_me" && l.status !== "settled" && rem > 0;
      html += '<div class="yd-line" data-line-id="' + l.id + '">' +
        "<strong>" + dir + "</strong> · " + (l.who || "?") +
        " · principal " + money(l.amount) +
        " · remaining " + money(rem) + " " + (l.currency || "") +
        " · " + (l.status || "open") +
        (l.forgiven ? " · ✓ forgiven as iḥsān" : "") +
        (l.qardHasan ? " · ✓ QH" : "") +
        (l.due ? " · due " + l.due : "") +
        (l.note ? "<br/><span class='yd-foot'>" + l.note + "</span>" : "") +
        '<div class="yd-line-actions">' +
        (l.status !== "settled" && rem > 0
          ? '<button type="button" data-yd-repay="' + l.id + '">Record repayment</button>' +
            '<button type="button" data-yd-settle="' + l.id + '">Mark settled</button>'
          : "") +
        (canForgive
          ? '<button type="button" class="yd-forgive" data-yd-forgive="' + l.id + '">Forgive as iḥsān</button>'
          : "") +
        "</div></div>";
    });
    list.innerHTML = html;
    paintSaveStatus();
    paintReceive();
  }

  function totals(data){
    data = data || load();
    var iOwe = 0, owed = 0, nOwe = 0, nRecv = 0;
    data.lines.forEach(function(l){
      if (l.status === "settled") return;
      var rem = remaining(l, data);
      if (rem <= 0) return;
      if (l.direction === "owed_to_me") { owed += rem; nRecv++; }
      else { iOwe += rem; nOwe++; }
    });
    return { iOwe: iOwe, owed: owed, nOwe: nOwe, nRecv: nRecv };
  }

  function cashFlowSummary(){
    var data = load();
    var t = totals(data);
    var lines = [];
    lines.push("Clarity · Dayn cash-flow summary · educational only — not a fatwa");
    lines.push("Generated: " + new Date().toISOString());
    lines.push("Open I owe (liabilities): " + money(t.iOwe) + " · " + t.nOwe + " line(s)");
    lines.push("Open Owed to me (receivables): " + money(t.owed) + " · " + t.nRecv + " line(s)");
    lines.push("");
    lines.push("--- Open lines ---");
    data.lines.forEach(function(l){
      if (l.status === "settled") return;
      var rem = remaining(l, data);
      if (rem <= 0) return;
      lines.push([
        l.direction === "owed_to_me" ? "RECV" : "OWE",
        l.who || "?",
        money(rem),
        l.currency || "",
        l.due || "",
        (l.note || "").replace(/\s+/g, " ").slice(0, 80)
      ].join(" · "));
    });
    lines.push("");
    lines.push("Confirm serious matters with a qualified local scholar. Not a will or court paper.");
    return lines.join("\n");
  }

  function paintReceive(){
    var el = d.getElementById("yd-receive-body");
    if (!el) return;
    var data = load();
    var t = totals(data);
    var rows = data.lines.filter(function(l){
      return l.direction === "owed_to_me" && l.status !== "settled" && remaining(l, data) > 0;
    });
    if (!rows.length) {
      el.innerHTML = "<p class='yd-foot'>No open receivables on this device. When someone owes you a qard ḥasan, log it as <strong>Owed to me</strong>.</p>";
      return;
    }
    var html = "<p>Open receivables · " + rows.length + " · remaining total " + money(t.owed) + "</p><ul style='margin:.35rem 0;padding-inline-start:1.1rem;font-size:.88rem'>";
    rows.forEach(function(l){
      html += "<li><strong>" + (l.who||"?") + "</strong> · " + money(remaining(l, data)) + " " + (l.currency||"") +
        (l.due ? " · due " + l.due : "") +
        (l.note ? " · " + l.note : "") + "</li>";
    });
    html += "</ul>";
    el.innerHTML = html;
  }

  function saveLine(){
    var qh = d.getElementById("yd-qh");
    if (qh && !qh.checked) { msg("Only Qard ḥasan entries are accepted here."); return; }
    var amount = Number((d.getElementById("yd-amount") || {}).value);
    var who = ((d.getElementById("yd-who") || {}).value || "").trim();
    if (!isFinite(amount) || amount <= 0) { msg("Enter a valid amount."); return; }
    if (!who) { msg("Enter who."); return; }
    var data = load();
    data.lines.push({
      id: uid(),
      direction: (d.getElementById("yd-dir") || {}).value || "i_owe",
      amount: amount,
      currency: ((d.getElementById("yd-currency") || {}).value || "CAD").trim() || "CAD",
      who: who,
      due: ((d.getElementById("yd-due") || {}).value || ""),
      note: ((d.getElementById("yd-note") || {}).value || "").trim(),
      qardHasan: true,
      status: "open",
      createdAt: new Date().toISOString()
    });
    if (!save(data)) { msg("Could not save on this device."); return; }
    msg("Saved on this device · " + new Date().toLocaleString());
    try {
      var a = d.getElementById("yd-amount"); if (a) a.value = "";
      var n = d.getElementById("yd-note"); if (n) n.value = "";
    } catch(e){}
    render();
  }

  function recordRepay(lineId){
    var amt = w.prompt("Repayment amount (principal only):");
    if (amt == null) return;
    var n = Number(amt);
    if (!isFinite(n) || n <= 0) { msg("Invalid repayment."); return; }
    var data = load();
    data.repayments.push({ id: uid(), lineId: lineId, amount: n, at: new Date().toISOString() });
    var line = data.lines.filter(function(l){ return l.id === lineId; })[0];
    if (line && remaining(line, data) <= 0) line.status = "settled";
    save(data);
    msg("Repayment recorded · saved on this device.");
    render();
  }

  function settleLine(lineId){
    var data = load();
    data.lines.forEach(function(l){ if (l.id === lineId) l.status = "settled"; });
    save(data);
    msg("Marked settled · saved on this device.");
    render();
  }

  function forgiveLine(lineId){
    var ok = w.confirm(
      "Forgive remaining principal as iḥsān (ṣadaqah)?\n\n" +
      "Qurʾān 2:280 teaches that remitting for one in hardship is better — if you only knew.\n\n" +
      "Educational only — not a fatwa. This marks the line settled on this device."
    );
    if (!ok) return;
    var data = load();
    data.lines.forEach(function(l){
      if (l.id === lineId) {
        l.status = "settled";
        l.forgiven = true;
        l.forgivenAt = new Date().toISOString();
        l.note = ((l.note || "") + " · forgiven as iḥsān").trim();
      }
    });
    save(data);
    msg("Forgiven as iḥsān · may Allah accept.");
    render();
  }

  function downloadBlob(filename, mime, text){
    try {
      var blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = d.createElement("a");
      a.href = url; a.download = filename; a.style.display = "none";
      d.body.appendChild(a); a.click();
      setTimeout(function(){ try { URL.revokeObjectURL(url); a.remove(); } catch(e){} }, 400);
      return true;
    } catch(e){ return false; }
  }

  function toCsv(){
    var data = load();
    var rows = [["id","direction","who","principal","remaining","currency","status","forgiven","due","note","createdAt"]];
    data.lines.forEach(function(l){
      rows.push([
        l.id,
        l.direction || "",
        (l.who || "").replace(/"/g, '""'),
        money(l.amount),
        money(remaining(l, data)),
        l.currency || "",
        l.status || "",
        l.forgiven ? "yes" : "",
        l.due || "",
        (l.note || "").replace(/"/g, '""'),
        l.createdAt || ""
      ]);
    });
    return rows.map(function(r){
      return r.map(function(c){ return '"' + String(c) + '"'; }).join(",");
    }).join("\n");
  }

  function exportCsv(){
    var csv = "\ufeff" + toCsv(); // BOM for Excel
    if (downloadBlob("clarity-dayn-qard-hasan.csv", "text/csv;charset=utf-8", csv))
      msg("CSV downloaded · opens in Excel / Sheets.");
    else msg("Download blocked — try another browser.");
  }

  function exportExcel(){
    // Excel-compatible HTML table (.xls) — no external library
    var data = load();
    var html = "<html><head><meta charset='utf-8'></head><body><table border='1'>";
    html += "<tr><th>id</th><th>direction</th><th>who</th><th>principal</th><th>remaining</th><th>currency</th><th>status</th><th>forgiven</th><th>due</th><th>note</th><th>createdAt</th></tr>";
    data.lines.forEach(function(l){
      html += "<tr>" +
        [l.id, l.direction, l.who, money(l.amount), money(remaining(l, data)), l.currency, l.status, l.forgiven?"yes":"", l.due, l.note, l.createdAt]
          .map(function(c){ return "<td>" + String(c==null?"":c).replace(/</g,"&lt;") + "</td>"; }).join("") +
        "</tr>";
    });
    html += "</table><p>Educational only — not a fatwa · Clarity Dayn Qard ḥasan</p></body></html>";
    if (downloadBlob("clarity-dayn-qard-hasan.xls", "application/vnd.ms-excel;charset=utf-8", html))
      msg("Excel sheet downloaded · open in Excel / LibreOffice.");
    else msg("Download blocked — use CSV.");
  }

  function forceSave(){
    var data = load();
    if (save(data)) msg("Ledger saved on this device · " + new Date().toLocaleString());
    else msg("Could not save.");
    paintSaveStatus();
  }

  function transferToHeirs(){
    var summary = cashFlowSummary();
    var t = totals();
    var block =
      "\n\n— Dayn cash-flow (from Yawm / Notes ledger) · " + new Date().toLocaleDateString() + " —\n" +
      "Liabilities still open (I owe): " + money(t.iOwe) + "\n" +
      "Receivables still open (owed to me): " + money(t.owed) + "\n" +
      "Detail:\n" + summary.split("\n").slice(5).join("\n");
    try {
      var raw = localStorage.getItem(HEIRS_KEY);
      var o = raw ? JSON.parse(raw) : {};
      var prev = o["ahr-debts"] || "";
      // avoid duplicate append of same day block if identical tail
      if (prev.indexOf("Dayn cash-flow (from Yawm") >= 0 && prev.slice(-80) === block.slice(-80)) {
        msg("Heirs letter already has a matching cash-flow block.");
      } else {
        o["ahr-debts"] = (prev ? prev.replace(/\s+$/,"") + "\n" : "") + block.trim();
        // also stash receive snapshot for letter context
        o["ahr-dayn-receive"] = {
          at: new Date().toISOString(),
          liabilities: t.iOwe,
          receivables: t.owed
        };
        localStorage.setItem(HEIRS_KEY, JSON.stringify(o));
        msg("Cash-flow summary added to Amānah → Heirs · Debts / trusts field. Open /amana/heirs/ to review.");
      }
    } catch(e){
      msg("Could not write to heirs store on this device.");
    }
  }

  function transferReceiveOnly(){
    var data = load();
    var rows = data.lines.filter(function(l){
      return l.direction === "owed_to_me" && l.status !== "settled" && remaining(l, data) > 0;
    });
    if (!rows.length) { msg("No open receivables to send."); return; }
    var lines = ["Receivables / amounts owed to the estate (educational note):"];
    rows.forEach(function(l){
      lines.push("- " + (l.who||"?") + ": " + money(remaining(l, data)) + " " + (l.currency||"") + (l.due?" due "+l.due:""));
    });
    var block = "\n\n— Dayn receivables module · " + new Date().toLocaleDateString() + " —\n" + lines.join("\n");
    try {
      var raw = localStorage.getItem(HEIRS_KEY);
      var o = raw ? JSON.parse(raw) : {};
      var prev = o["ahr-debts"] || "";
      o["ahr-debts"] = (prev ? prev.replace(/\s+$/,"") + "\n" : "") + block.trim();
      localStorage.setItem(HEIRS_KEY, JSON.stringify(o));
      msg("Receivables list appended to Heirs · Debts / trusts. Review at /amana/heirs/.");
    } catch(e){ msg("Could not write to heirs store."); }
  }

  function wire(){
    var r = root();
    if (!r) return;
    if (r.getAttribute("data-yd-delegate") === "1") return;
    r.setAttribute("data-yd-delegate", "1");
    r.addEventListener("click", function(ev){
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#yd-save")) { try{ev.preventDefault();}catch(e){} saveLine(); return; }
      if (t.closest("#yd-refresh")) { try{ev.preventDefault();}catch(e){} render(); msg("Refreshed."); return; }
      if (t.closest("#yd-force-save")) { try{ev.preventDefault();}catch(e){} forceSave(); return; }
      if (t.closest("#yd-export-csv")) { try{ev.preventDefault();}catch(e){} exportCsv(); return; }
      if (t.closest("#yd-export-xls")) { try{ev.preventDefault();}catch(e){} exportExcel(); return; }
      if (t.closest("#yd-to-heirs")) { try{ev.preventDefault();}catch(e){} transferToHeirs(); return; }
      if (t.closest("#yd-recv-to-heirs")) { try{ev.preventDefault();}catch(e){} transferReceiveOnly(); return; }
      var repay = t.closest("[data-yd-repay]");
      if (repay) { try{ev.preventDefault();}catch(e){} recordRepay(repay.getAttribute("data-yd-repay")); return; }
      var settle = t.closest("[data-yd-settle]");
      if (settle) { try{ev.preventDefault();}catch(e){} settleLine(settle.getAttribute("data-yd-settle")); return; }
      var forg = t.closest("[data-yd-forgive]");
      if (forg) { try{ev.preventDefault();}catch(e){} forgiveLine(forg.getAttribute("data-yd-forgive")); return; }
    }, true);
    render();
  }

  function boot(){ wire(); render(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 30); });
  else setTimeout(boot, 30);

  w.YawmDaynLedger = {
    render: render, wire: wire, load: load, store: STORE,
    exportCsv: exportCsv, exportExcel: exportExcel,
    transferToHeirs: transferToHeirs,
    seal: "YAWM-DAYN-EXPORT-BRIDGE-20261224"
  };
})(window, document);

/*! Yawm Dayn ledger · YAWM-DAYN-IHSAN-20261224
 * Shared store with Notes: clarity_dayn_ledger_v1
 * Qard ḥasan only · Forgive as iḥsān · educational only — not a fatwa
 */
(function(w,d){
  "use strict";
  if (w.__YAWM_DAYN_LEDGER_V1__ === "20261224") return;
  w.__YAWM_DAYN_LEDGER_V1__ = "20261224";

  var STORE = "clarity_dayn_ledger_v1";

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
    try { localStorage.setItem(STORE, JSON.stringify(data)); return true; }
    catch(e){ return false; }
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

  function render(){
    var list = d.getElementById("yd-list");
    if (!list) return;
    var data = load();
    if (!data.lines.length) {
      list.innerHTML = '<p class="yd-foot">No open Qard ḥasan lines on this device yet. Entries shared with Companion → Notes.</p>';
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
    msg("Saved · shared with Notes ledger.");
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
    msg("Repayment recorded.");
    render();
  }

  function settleLine(lineId){
    var data = load();
    data.lines.forEach(function(l){ if (l.id === lineId) l.status = "settled"; });
    save(data);
    msg("Marked settled.");
    render();
  }

  function forgiveLine(lineId){
    var ok = w.confirm(
      "Forgive remaining principal as iḥsān (ṣadaqah)?\\n\\n" +
      "Qurʾān 2:280 teaches that remitting for one in hardship is better — if you only knew.\\n\\n" +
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
    msg("Forgiven as iḥsān · may Allah accept. Not a scoreboard for Allah’s scale.");
    render();
  }

  function exportText(){
    var data = load();
    var lines = ["Amānah Dayn · Qard ḥasan only · educational · on-device"];
    data.lines.forEach(function(l){
      lines.push([l.createdAt, l.direction, l.who, l.amount, l.currency, l.status, l.forgiven ? "forgiven" : "", l.due, l.note].join("\\t"));
    });
    var text = lines.join("\\n");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function(){ msg("Copied export text."); });
        return;
      }
    } catch(e){}
    w.prompt("Copy export:", text);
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
      if (t.closest("#yd-export")) { try{ev.preventDefault();}catch(e){} exportText(); return; }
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

  w.YawmDaynLedger = { render: render, wire: wire, load: load, store: STORE, seal: "YAWM-DAYN-IHSAN-20261224" };
})(window, document);

/*! Yawm Zakāt estimate desk · YAWM-ZAKAT-DAYN-20261224
 * Dayn bridge · dual estimate modes · on-device only
 * Educational only — not a fatwa · not accounting advice
 */
(function(w,d){
  "use strict";
  if (w.__YAWM_ZAKAT_DESK_V1__ === "20261224") return;
  w.__YAWM_ZAKAT_DESK_V1__ = "20261224";

  var DAYN_STORE = "clarity_dayn_ledger_v1";
  var Z_STORE = "clarity_zakat_estimate_v1";
  var GOLD_NISAB_G = 85;
  var SILVER_NISAB_G = 595;
  var RATE = 0.025;

  function $(id){ return d.getElementById(id); }
  function num(id){ var v = Number(($(id)||{}).value); return isFinite(v) && v > 0 ? v : 0; }
  function money(n){
    var x = Number(n);
    if (!isFinite(x)) return "0.00";
    return (Math.round(x * 100) / 100).toFixed(2);
  }
  function msg(t){ var el = $("zk-msg"); if (el) el.textContent = t || ""; }

  function remaining(line, data){
    var paid = 0;
    (data.repayments || []).forEach(function(r){
      if (r.lineId === line.id) paid += Number(r.amount) || 0;
    });
    var rem = (Number(line.amount) || 0) - paid;
    return rem > 0 ? rem : 0;
  }

  function loadDayn(){
    try {
      var raw = localStorage.getItem(DAYN_STORE);
      if (!raw) return { lines: [], repayments: [] };
      var o = JSON.parse(raw);
      if (!o.lines) o.lines = [];
      if (!o.repayments) o.repayments = [];
      return o;
    } catch(e) { return { lines: [], repayments: [] }; }
  }

  function daynTotals(){
    var data = loadDayn();
    var iOwe = 0, owedToMe = 0, nOwe = 0, nRecv = 0;
    data.lines.forEach(function(l){
      if (l.status === "settled") return;
      var rem = remaining(l, data);
      if (rem <= 0) return;
      if (l.direction === "owed_to_me") { owedToMe += rem; nRecv++; }
      else { iOwe += rem; nOwe++; }
    });
    return { iOwe: iOwe, owedToMe: owedToMe, nOwe: nOwe, nRecv: nRecv };
  }

  function paintDayn(){
    var t = daynTotals();
    var el = $("zk-dayn-summary");
    if (!el) return;
    el.innerHTML =
      "Open <strong>I owe</strong>: " + money(t.iOwe) + " (" + t.nOwe + " line" + (t.nOwe===1?"":"s") + ")<br/>" +
      "Open <strong>Owed to me</strong>: " + money(t.owedToMe) + " (" + t.nRecv + " line" + (t.nRecv===1?"":"s") + ")<br/>" +
      "<span style='opacity:.85'>Forgiven / settled lines are excluded. Same currency assumption as your form inputs.</span>";
  }

  function calculate(){
    var goldG = num("zk-gold-g");
    var silverG = num("zk-silver-g");
    var goldP = num("zk-gold-price") || 90;
    var silverP = num("zk-silver-price") || 1.1;
    var cash = num("zk-cash");
    var invest = num("zk-invest");
    var debtExtra = num("zk-debt-extra");
    var recvExtra = num("zk-recv-extra");
    var mode = (($("zk-mode")||{}).value) || "hanafi_like";
    var metal = (($("zk-nisab-metal")||{}).value) || "silver";
    var useOwe = !!($("zk-use-owe") && $("zk-use-owe").checked);
    var useRecv = !!($("zk-use-recv") && $("zk-use-recv").checked);

    var dayn = daynTotals();
    var liabilities = debtExtra + (useOwe ? dayn.iOwe : 0);
    var receivables = recvExtra + (useRecv ? dayn.owedToMe : 0);

    var goldVal = goldG * goldP;
    var silverVal = silverG * silverP;
    var assets = cash + invest + goldVal + silverVal + receivables;

    var deduct = (mode === "hanafi_like") ? liabilities : 0;
    var net = assets - deduct;
    if (net < 0) net = 0;

    var nisab = (metal === "gold")
      ? (GOLD_NISAB_G * goldP)
      : (SILVER_NISAB_G * silverP);

    var above = net >= nisab;
    var due = above ? net * RATE : 0;

    var body = $("zk-result-body");
    var box = $("zk-result");
    if (body) {
      body.innerHTML =
        '<table>' +
        '<tr><td>Cash &amp; bank</td><td>' + money(cash) + '</td></tr>' +
        '<tr><td>Gold value</td><td>' + money(goldVal) + '</td></tr>' +
        '<tr><td>Silver value</td><td>' + money(silverVal) + '</td></tr>' +
        '<tr><td>Investments / trade</td><td>' + money(invest) + '</td></tr>' +
        '<tr><td>Receivables (included)</td><td>' + money(receivables) + '</td></tr>' +
        '<tr><td>Gross assets</td><td>' + money(assets) + '</td></tr>' +
        '<tr><td>Liabilities deducted</td><td>' + money(deduct) + (mode==="shafi_like"?" · mode skips debt deduct":"") + '</td></tr>' +
        '<tr><td>Net estimate</td><td>' + money(net) + '</td></tr>' +
        '<tr><td>Niṣāb (' + metal + ')</td><td>' + money(nisab) + '</td></tr>' +
        '<tr><td>Above niṣāb?</td><td>' + (above ? "Yes" : "No") + '</td></tr>' +
        '</table>' +
        '<p class="zk-due" style="margin:.65rem 0 .25rem">Zakāh estimate · ' + money(due) + '</p>' +
        '<p style="font-size:.8rem;opacity:.9;margin:0">2.5% of net if above niṣāb. Hawl, jewelry rules, business stock, and madhhab detail need a scholar. Educational only.</p>';
    }
    if (box) box.hidden = false;
    msg(above ? "Estimate ready · review with a scholar before paying." : "Below niṣāb on this estimate · still verify with a teacher.");
    return { cash:cash, goldVal:goldVal, silverVal:silverVal, invest:invest, receivables:receivables, assets:assets, deduct:deduct, net:net, nisab:nisab, above:above, due:due, mode:mode, metal:metal };
  }

  function summaryText(){
    var r = calculate();
    return [
      "Clarity · Zakāh estimate (educational only — not a fatwa)",
      "Mode: " + r.mode,
      "Niṣāb metal: " + r.metal,
      "Gross assets: " + money(r.assets),
      "Liabilities deducted: " + money(r.deduct),
      "Net: " + money(r.net),
      "Niṣāb: " + money(r.nisab),
      "Above niṣāb: " + (r.above ? "yes" : "no"),
      "Estimate due (2.5%): " + money(r.due),
      "Confirm with a local qualified scholar before you pay."
    ].join("\n");
  }

  function copySummary(){
    var text = summaryText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function(){ msg("Summary copied."); });
        return;
      }
    } catch(e){}
    w.prompt("Copy summary:", text);
  }

  function saveEstimate(){
    var r = calculate();
    try {
      localStorage.setItem(Z_STORE, JSON.stringify({ at: new Date().toISOString(), result: r }));
      msg("Estimate saved on this device.");
    } catch(e){ msg("Could not save."); }
  }

  function wire(){
    var root = $("yawm-zakat-desk");
    if (!root || root.getAttribute("data-zk-delegate") === "1") return;
    root.setAttribute("data-zk-delegate", "1");
    root.addEventListener("click", function(ev){
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#zk-pull-dayn")) { paintDayn(); msg("Dayn refreshed."); return; }
      if (t.closest("#zk-calc")) { calculate(); return; }
      if (t.closest("#zk-copy")) { copySummary(); return; }
      if (t.closest("#zk-save")) { saveEstimate(); return; }
    }, true);
    paintDayn();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(wire, 40); });
  else setTimeout(wire, 40);

  w.YawmZakatDesk = { calculate: calculate, paintDayn: paintDayn, seal: "YAWM-ZAKAT-DAYN-20261224" };
})(window, document);

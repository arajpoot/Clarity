/*! amana-heirs-fortify-v1 · AMANA-HEIRS-FORTIFY-20261224
 * Single engine: save · print · dayn receive · wasiyyah draft
 * Educational only — not a fatwa · not a will · not legal advice
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_HEIRS_FORTIFY_V1__ === "20261224") return;
  w.__AMANA_HEIRS_FORTIFY_V1__ = "20261224";

  var KEY = "clarity_amana_heirs_v1";
  var DAYN = "clarity_dayn_ledger_v1";

  var FIELD_IDS = [
    "ahr-fullname", "ahr-kin", "ahr-wasi", "ahr-letter", "ahr-debts", "ahr-docs", "ahr-missed",
    "ahr-spouse", "ahr-children", "ahr-parents", "ahr-siblings", "ahr-other-heirs", "ahr-wasi-third"
  ];

  function $(id) { return d.getElementById(id); }
  function msg(id, t) { var el = $(id); if (el) el.textContent = t || ""; }
  function money(n) {
    var x = Number(n);
    if (!isFinite(x)) return "0.00";
    return (Math.round(x * 100) / 100).toFixed(2);
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return {};
      return JSON.parse(raw) || {};
    } catch (e) { return {}; }
  }

  function save() {
    var o = load();
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      if (el) o[id] = el.value;
    });
    o.ts = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(o));
      msg("ahr-msg", "Saved on this device · " + new Date().toLocaleString());
      paintReadiness();
      return true;
    } catch (e) {
      msg("ahr-msg", "Could not save on this device.");
      return false;
    }
  }

  function hydrate() {
    var o = load();
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      if (!el) return;
      // support both id keys and legacy short keys
      var short = id.replace(/^ahr-/, "");
      var map = {
        "fullname": "fullname", "kin": "kin", "wasi": "wasi", "letter": "letter",
        "debts": "debts", "docs": "docs", "missed": "missed",
        "spouse": "spouse", "children": "children", "parents": "parents",
        "siblings": "siblings", "other-heirs": "other"
      };
      var v = o[id];
      if (v == null && map[short] && o[map[short]] != null) v = o[map[short]];
      if (v != null) el.value = v;
    });
    paintReadiness();
  }

  function readiness() {
    var n = 0, total = FIELD_IDS.length - 1; // exclude wasi-third optional from core?
    var core = FIELD_IDS.filter(function (id) { return id !== "ahr-wasi-third"; });
    total = core.length;
    core.forEach(function (id) {
      var el = $(id);
      if (el && String(el.value || "").trim()) n++;
    });
    return { n: n, total: total, pct: Math.round((n / total) * 100) };
  }

  function paintReadiness() {
    var r = readiness();
    var lab = $("amana-readiness-lab");
    if (lab) lab.textContent = "Readiness: " + r.n + "/" + r.total + " (" + r.pct + "%)";
  }

  function loadDayn() {
    try {
      var raw = localStorage.getItem(DAYN);
      if (!raw) return { lines: [], repayments: [] };
      var o = JSON.parse(raw);
      if (!o.lines) o.lines = [];
      if (!o.repayments) o.repayments = [];
      return o;
    } catch (e) { return { lines: [], repayments: [] }; }
  }

  function remaining(line, data) {
    var paid = 0;
    (data.repayments || []).forEach(function (r) {
      if (r.lineId === line.id) paid += Number(r.amount) || 0;
    });
    var rem = (Number(line.amount) || 0) - paid;
    return rem > 0 ? rem : 0;
  }

  function daynBuckets() {
    var data = loadDayn();
    var owe = [], recv = [];
    data.lines.forEach(function (l) {
      if (l.status === "settled") return;
      var rem = remaining(l, data);
      if (rem <= 0) return;
      var row = { who: l.who || "?", rem: rem, currency: l.currency || "", due: l.due || "", note: l.note || "" };
      if (l.direction === "owed_to_me") recv.push(row);
      else owe.push(row);
    });
    return { owe: owe, recv: recv };
  }

  function paintDayn() {
    var el = $("ahr-dayn-body");
    if (!el) return;
    var b = daynBuckets();
    if (!b.owe.length && !b.recv.length) {
      el.innerHTML = "<p>No open Dayn lines on this device yet. Add Qard ḥasan entries in Dayn or Yawm Deed, then refresh.</p>";
      return;
    }
    var html = "";
    html += "<p><strong>I owe</strong> (liabilities still open): " + b.owe.length + "</p>";
    if (b.owe.length) {
      html += "<ul class='recv-list'>";
      b.owe.forEach(function (r) {
        html += "<li>" + r.who + " · " + money(r.rem) + " " + r.currency + (r.due ? " · due " + r.due : "") + "</li>";
      });
      html += "</ul>";
    }
    html += "<p><strong>Owed to me</strong> (receivables): " + b.recv.length + "</p>";
    if (b.recv.length) {
      html += "<ul class='recv-list'>";
      b.recv.forEach(function (r) {
        html += "<li>" + r.who + " · " + money(r.rem) + " " + r.currency + (r.due ? " · due " + r.due : "") + "</li>";
      });
      html += "</ul>";
    }
    el.innerHTML = html;
  }

  function appendBlock(title, rows) {
    if (!rows.length) {
      msg("ahr-dayn-msg", "Nothing to append for " + title + ".");
      return;
    }
    var lines = ["", "— " + title + " · " + new Date().toLocaleDateString() + " —"];
    rows.forEach(function (r) {
      lines.push("- " + r.who + ": " + money(r.rem) + " " + r.currency + (r.due ? " due " + r.due : "") + (r.note ? " · " + r.note : ""));
    });
    var ta = $("ahr-debts");
    if (!ta) return;
    var prev = ta.value || "";
    ta.value = (prev ? prev.replace(/\s+$/, "") + "\n" : "") + lines.join("\n");
    save();
    msg("ahr-dayn-msg", title + " appended to Debts / trusts · saved.");
  }

  function printPack() {
    save();
    w.print();
  }

  function genWasiyyah() {
    var o = {};
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      o[id] = el ? el.value : "";
    });
    var b = daynBuckets();
    var draft = [];
    draft.push("بسم الله الرحمن الرحيم");
    draft.push("Wasiyyah / testamentary note — EDUCATIONAL DRAFT ONLY");
    draft.push("Not a signed deed · not a fatwa · not legal advice · review with a qualified local scholar and counsel.");
    draft.push("");
    draft.push("Testator (full name): " + (o["ahr-fullname"] || "[name]"));
    draft.push("Date of draft: " + new Date().toISOString().slice(0, 10));
    draft.push("");
    draft.push("1. Faith & intent");
    draft.push("I bear witness that there is no god but Allah, and that Muhammad is His servant and messenger.");
    draft.push("This note records guidance for those I leave behind. It does not replace Islamic inheritance (farāʾiḍ) or local law.");
    draft.push("");
    draft.push("2. Wasī / executor");
    draft.push("Proposed wasī / guardian of minors: " + (o["ahr-wasi"] || "[to be named]"));
    draft.push("Next of kin contact: " + (o["ahr-kin"] || "[contact]"));
    draft.push("");
    draft.push("3. Rights before bequests");
    draft.push("Funeral, debts, and trusts are to be settled before optional bequests and residual shares.");
    if (o["ahr-debts"]) {
      draft.push("Notes on debts / trusts:");
      draft.push(o["ahr-debts"]);
    }
    if (b.owe.length) {
      draft.push("Open liabilities from Dayn ledger (memory aid):");
      b.owe.forEach(function (r) {
        draft.push(" - " + r.who + ": " + money(r.rem) + " " + r.currency);
      });
    }
    if (b.recv.length) {
      draft.push("Open receivables from Dayn ledger (memory aid):");
      b.recv.forEach(function (r) {
        draft.push(" - " + r.who + ": " + money(r.rem) + " " + r.currency);
      });
    }
    draft.push("");
    draft.push("4. Wasiyyah (bequest) — classical one-third reminder");
    draft.push("Bequests to non-heirs are commonly limited to one-third of the net estate after debts, unless rightful heirs consent. Confirm with a scholar.");
    draft.push("Optional bequest note: " + (o["ahr-wasi-third"] || "[none recorded in this draft]"));
    draft.push("");
    draft.push("5. Family outline (for farāʾiḍ discussion)");
    draft.push("Spouse(s): " + (o["ahr-spouse"] || "—"));
    draft.push("Children: " + (o["ahr-children"] || "—"));
    draft.push("Parents / grandparents living: " + (o["ahr-parents"] || "—"));
    draft.push("Siblings: " + (o["ahr-siblings"] || "—"));
    draft.push("Other notes: " + (o["ahr-other-heirs"] || "—"));
    draft.push("");
    draft.push("6. Letter excerpt");
    draft.push(o["ahr-letter"] || "[no letter text yet]");
    draft.push("");
    draft.push("7. Documents");
    draft.push("Key documents location: " + (o["ahr-docs"] || "—"));
    draft.push("");
    draft.push("— End of educational draft —");
    draft.push("Generated on-device by Clarity Amānah · not witnessed · not notarized.");

    var text = draft.join("\n");
    var out = $("ahr-wasi-out");
    if (out) out.value = text;
    try {
      var store = load();
      store["ahr-wasi-draft"] = text;
      store["ahr-wasi-draft-at"] = new Date().toISOString();
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch (e) {}
    msg("ahr-wasi-msg", "Draft generated · saved on this device · review with a scholar.");
    return text;
  }

  function downloadDraft() {
    var text = ($("ahr-wasi-out") && $("ahr-wasi-out").value) || genWasiyyah();
    try {
      var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = d.createElement("a");
      a.href = url;
      a.download = "clarity-wasiyyah-draft-educational.txt";
      a.style.display = "none";
      d.body.appendChild(a);
      a.click();
      setTimeout(function () { try { URL.revokeObjectURL(url); a.remove(); } catch (e) {} }, 400);
      msg("ahr-wasi-msg", "Draft downloaded.");
    } catch (e) {
      msg("ahr-wasi-msg", "Download blocked — use Copy.");
    }
  }

  function copyDraft() {
    var text = ($("ahr-wasi-out") && $("ahr-wasi-out").value) || genWasiyyah();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          msg("ahr-wasi-msg", "Draft copied.");
        });
        return;
      }
    } catch (e) {}
    w.prompt("Copy draft:", text);
  }

  function wire() {
    var saveBtn = $("amana-heirs-save");
    if (saveBtn) saveBtn.addEventListener("click", function () { save(); });
    var printBtn = $("amana-heirs-print");
    if (printBtn) printBtn.addEventListener("click", function () { printPack(); });

    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener("input", function () { paintReadiness(); });
    });

    var pull = $("ahr-pull-dayn");
    if (pull) pull.addEventListener("click", function () { paintDayn(); msg("ahr-dayn-msg", "Dayn refreshed."); });
    var ao = $("ahr-append-owe");
    if (ao) ao.addEventListener("click", function () { appendBlock("Liabilities (I owe)", daynBuckets().owe); });
    var ar = $("ahr-append-recv");
    if (ar) ar.addEventListener("click", function () { appendBlock("Receivables (owed to me)", daynBuckets().recv); });

    var gw = $("ahr-gen-wasi");
    if (gw) gw.addEventListener("click", function () { genWasiyyah(); });
    var dw = $("ahr-dl-wasi");
    if (dw) dw.addEventListener("click", function () { downloadDraft(); });
    var cw = $("ahr-copy-wasi");
    if (cw) cw.addEventListener("click", function () { copyDraft(); });
  }

  function boot() {
    hydrate();
    paintDayn();
    wire();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAmanaHeirsFortify = {
    save: save,
    genWasiyyah: genWasiyyah,
    paintDayn: paintDayn,
    seal: "AMANA-HEIRS-FORTIFY-20261224"
  };
})(window, document);

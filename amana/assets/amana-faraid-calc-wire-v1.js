/*! amana-faraid-calc-wire-v1 · AMANA-WIRE-20261225
 * Wires case-classifier flags into calculator branch selection.
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_FARAID_WIRE_V1__ === "20261225") return;
  w.__AMANA_FARAID_WIRE_V1__ = "20261225";

  var CASE_KEY = "clarity_amana_fiqh_case_v1";
  var OUTLINE_KEY = "clarity_amana_fiqh_outline_v1";
  var CALC_STORE = "clarity_amana_faraid_calc_v3";
  var TREE_KEYS = ["clarity_uft_tree_v1", "clarity_user_family_tree_v1"];

  function $(id) { return d.getElementById(id); }
  function loadJSON(k) {
    try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function money(n) {
    var x = Number(n);
    if (!isFinite(x)) return "0.00";
    return (Math.round(x * 100) / 100).toFixed(2);
  }
  function fracLabel(f) {
    if (f == null || !isFinite(f)) return "—";
    var pairs = [[1,2],[1,3],[1,4],[1,6],[1,8],[2,3],[3,4],[3,8],[1,1]];
    for (var i = 0; i < pairs.length; i++) {
      if (Math.abs(f - pairs[i][0] / pairs[i][1]) < 0.0005) return pairs[i][0] + "/" + pairs[i][1];
    }
    return (Math.round(f * 10000) / 100).toFixed(2) + "%";
  }

  function readCase() {
    return loadJSON(CASE_KEY) || {};
  }
  function readOutline() {
    return loadJSON(OUTLINE_KEY) || {};
  }
  function readTree() {
    for (var i = 0; i < TREE_KEYS.length; i++) {
      var t = loadJSON(TREE_KEYS[i]);
      if (t && typeof t === "object") return t;
    }
    return {};
  }

  function ensureMadhhabUI() {
    var host = $("amana-faraid-calc-v3") || $("amana-faraid-calc-root") || $("faraid-card");
    if (!host || $("fc-wire-bar")) return;
    var bar = d.createElement("div");
    bar.id = "fc-wire-bar";
    bar.setAttribute("data-build-seal", "AMANA-WIRE-20261225");
    bar.style.cssText = "margin:0.5rem 0;padding:0.55rem 0.7rem;border-radius:12px;border:1px solid rgba(212,180,90,0.35);background:rgba(15,76,58,0.2);";
    bar.innerHTML =
      '<div style="font-size:0.72rem;letter-spacing:0.05em;text-transform:uppercase;color:#c9a227;margin-bottom:0.25rem">Branch wire · classifier → calculator</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;font-size:0.8rem">' +
      '<label style="display:flex;align-items:center;gap:0.3rem">Madhhab study ' +
      '<select id="fc-madhhab" style="padding:0.25rem 0.4rem;border-radius:8px;border:1px solid rgba(212,180,90,0.35);background:#0c1612;color:inherit">' +
      '<option value="hanafi">Ḥanafī-leaning</option>' +
      '<option value="shafii">Shāfiʿī / Mālikī mushtaraka</option>' +
      '<option value="hanbali">Ḥanbalī-leaning</option>' +
      "</select></label>" +
      '<button type="button" class="btn-soft" id="fc-wire-recalc" style="padding:0.3rem 0.7rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.4);color:inherit;font-weight:700;cursor:pointer">Apply flags + recalculate</button>' +
      '<span id="fc-wire-flags" style="font-size:0.75rem;opacity:0.9"></span></div>' +
      '<p id="fc-wire-notes" style="font-size:0.75rem;line-height:1.4;margin:0.4rem 0 0;opacity:0.9"></p>';
    host.insertAdjacentElement("afterbegin", bar);
    var sel = $("fc-madhhab");
    try {
      var d0 = loadJSON(CALC_STORE) || {};
      if (d0.madhhab) sel.value = d0.madhhab;
    } catch (e) {}
    sel.addEventListener("change", function () {
      var o = loadJSON(CALC_STORE) || {};
      o.madhhab = sel.value;
      try { localStorage.setItem(CALC_STORE, JSON.stringify(o)); } catch (e) {}
    });
    $("fc-wire-recalc").addEventListener("click", function () {
      wiredCalculate(true);
    });
  }

  function flagChips(flags) {
    var el = $("fc-wire-flags");
    if (!el) return;
    if (!flags || !flags.length) {
      el.textContent = "No classifier flags yet — open outline / run case radar.";
      return;
    }
    el.innerHTML = flags.map(function (f) {
      return '<span style="display:inline-block;margin:0.1rem;padding:0.12rem 0.4rem;border-radius:999px;border:1px solid rgba(212,180,90,0.35);background:rgba(212,180,90,0.15);font-size:0.7rem;font-weight:700">' +
        String(f).replace(/</g, "") + "</span>";
    }).join("");
  }

  /** Enhanced calculate with branch selection */
  function wiredCalculate(forceRender) {
    ensureMadhhabUI();
    var caseInfo = readCase();
    var flags = caseInfo.flags || [];
    flagChips(flags);
    var has = function (id) { return flags.indexOf(id) >= 0; };
    var madhhab = ($("fc-madhhab") || {}).value || "hanafi";
    var notesEl = $("fc-wire-notes");
    var branchNotes = [];

    // Prefer existing calc state heirs; else outline
    var d = loadJSON(CALC_STORE) || {};
    var heirs = d.heirs || [];
    if (!heirs.length) {
      // try pull from outline
      var o = readOutline();
      var t = readTree();
      function push(name, role, gender) {
        name = String(name || "").trim();
        if (!name) return;
        heirs.push({ name: name, role: role, gender: gender || "" });
      }
      push(o.spouse || t.spouse || t["uft-spouse"], "spouse");
      push(o.father || t.father || t["uft-father"], "father", "male");
      push(o.mother || t.mother || t["uft-mother"], "mother", "female");
      String(o.children || t.children || t["uft-children"] || "")
        .split(/[\n,;]+/)
        .forEach(function (n) { push(n.trim(), "child"); });
      String(o.siblings || t.siblings || t["uft-siblings"] || "")
        .split(/[\n,;]+/)
        .forEach(function (n) { push(n.trim(), "sibling"); });
      d.heirs = heirs;
      try { localStorage.setItem(CALC_STORE, JSON.stringify(d)); } catch (e) {}
    }

    var netInp = $("fc-net") || $("fc-estate");
    var net = netInp ? Number(netInp.value) : Number(d.net || d.estate || 0);
    if (!isFinite(net) || net <= 0) net = 1000; // study default units

    function isRole(h, re) { return re.test(h.role || ""); }
    var sons = heirs.filter(function (h) {
      return isRole(h, /^(son|grandson)$/i) || (isRole(h, /child/i) && h.gender === "male");
    });
    var daughters = heirs.filter(function (h) {
      return isRole(h, /^(daughter|granddaughter)$/i) || (isRole(h, /child/i) && h.gender === "female");
    });
    var hasDesc = sons.length + daughters.length > 0;
    var spouse = heirs.filter(function (h) { return isRole(h, /spouse|husband|wife/i); })[0];
    var father = heirs.filter(function (h) { return isRole(h, /^father$/i); })[0];
    var mother = heirs.filter(function (h) { return isRole(h, /^mother$/i); })[0];
    var uterine = heirs.filter(function (h) { return isRole(h, /uterine|maternal/i); });
    var fullSib = heirs.filter(function (h) {
      return isRole(h, /full|shaqiq/i) || (isRole(h, /sibling|brother|sister/i) && !isRole(h, /uterine|maternal|paternal|half/i));
    });
    var siblings = heirs.filter(function (h) { return isRole(h, /sibling|brother|sister/i); });
    var genderDec = ($("fc-gender") || {}).value || "male";

    var rows = [];
    var fixedSum = 0; // fraction sum of pure fixed
    var umari = has("umariyyatan") || (spouse && mother && father && !hasDesc && siblings.length < 2);

    // Spouse
    if (spouse) {
      var spF = genderDec === "male" ? (hasDesc ? 1 / 8 : 1 / 4) : (hasDesc ? 1 / 4 : 1 / 2);
      rows.push({ name: spouse.name, role: "spouse", frac: spF, fixed: true, note: "Spouse fixed (4:12)" });
      fixedSum += spF;
    }

    // Mother — ʿUmariyyatān branch
    if (mother) {
      var mF;
      var mNote;
      if (umari) {
        // 1/3 of remainder after spouse
        var afterSp = 1 - (spouse ? (genderDec === "male" ? 1 / 4 : 1 / 2) : 0);
        mF = afterSp / 3;
        mNote = "ʿUmariyyatān: 1/3 of remainder after spouse (not 1/3 of whole)";
        branchNotes.push("Applied ʿUmariyyatān mother share.");
      } else if (hasDesc || siblings.length >= 2) {
        mF = 1 / 6;
        mNote = "Mother 1/6 (descendant or 2+ siblings)";
      } else {
        mF = 1 / 3;
        mNote = "Mother 1/3";
      }
      rows.push({ name: mother.name, role: "mother", frac: mF, fixed: true, note: mNote });
      fixedSum += mF;
    }

    // Father
    if (father) {
      if (umari) {
        // residue after spouse + mother ʿUmari → typically 1/2 when wife 1/4
        var fF = 1 - fixedSum;
        if (fF < 0) fF = 0;
        rows.push({ name: father.name, role: "father", frac: fF, fixed: false, note: "Father residue under ʿUmariyyatān pattern (study)" });
        fixedSum += fF;
      } else if (hasDesc && sons.length) {
        rows.push({ name: father.name, role: "father", frac: 1 / 6, fixed: true, note: "Father 1/6 with son" });
        fixedSum += 1 / 6;
      } else if (hasDesc) {
        rows.push({ name: father.name, role: "father", frac: 1 / 6, fixed: true, note: "Father 1/6 (+ may share residue with daughters only — simplified)" });
        fixedSum += 1 / 6;
      } else {
        var fr = Math.max(0, 1 - fixedSum);
        rows.push({ name: father.name, role: "father", frac: fr, fixed: false, note: "Father as residuary (no child)" });
        fixedSum += fr;
      }
    }

    // Uterine
    if (uterine.length && !hasDesc && !father) {
      var uF = uterine.length === 1 ? 1 / 6 : 1 / 3;
      var each = uF / uterine.length;
      uterine.forEach(function (u) {
        rows.push({ name: u.name, role: "uterine", frac: each, fixed: true, note: "Uterine share (equal m=f)" });
      });
      fixedSum += uF;
    }

    // Mushtaraka: if fixed exhausts and full brother present
    var mushtaraka = has("mushtaraka") || (spouse && mother && uterine.length >= 2 && fullSib.length >= 1 && !hasDesc && !father);
    if (mushtaraka && fullSib.length) {
      if (madhhab === "shafii") {
        // join uterine in 1/3
        var pool = 1 / 3;
        var group = uterine.concat(fullSib);
        // remove prior uterine rows and re-split
        rows = rows.filter(function (r) { return r.role !== "uterine"; });
        // adjust fixedSum: remove old uterine contribution if any
        fixedSum = rows.reduce(function (s, r) { return s + (r.frac || 0); }, 0);
        var each2 = pool / group.length;
        group.forEach(function (u) {
          rows.push({ name: u.name, role: u.role || "sibling", frac: each2, fixed: true, note: "Mushtaraka (Shāfiʿī/Mālikī study): share 1/3 equally" });
        });
        fixedSum += pool;
        branchNotes.push("Mushtaraka path: full siblings joined uterine 1/3 (Shāfiʿī/Mālikī study option).");
      } else {
        fullSib.forEach(function (b) {
          rows.push({ name: b.name, role: b.role || "full_sibling", frac: 0, fixed: false, note: "Mushtaraka (Ḥanafī/Ḥanbalī study): residuary may take 0 if estate exhausted" });
        });
        branchNotes.push("Mushtaraka path: full brother residuary may receive 0 (Ḥanafī/Ḥanbalī study).");
      }
    }

    // Children residue
    var residueFrac = Math.max(0, 1 - fixedSum);
    if (sons.length || daughters.length) {
      var units = sons.length * 2 + daughters.length;
      if (units > 0 && residueFrac > 0) {
        sons.forEach(function (s) {
          var f = (residueFrac * 2) / units;
          rows.push({ name: s.name, role: "son", frac: f, fixed: false, note: "Residuary 2:1 (study · 4:11)" });
        });
        daughters.forEach(function (s) {
          var f = residueFrac / units;
          rows.push({ name: s.name, role: "daughter", frac: f, fixed: false, note: "Residuary with brothers (study · 4:11)" });
        });
        fixedSum += residueFrac;
        residueFrac = 0;
      } else if (!sons.length && daughters.length) {
        // daughters only fixed if no son and residue path not taken
        var dF = daughters.length === 1 ? 0.5 : 2 / 3;
        // if already allocated spouse/parents, may need awl
        var eachD = dF / daughters.length;
        daughters.forEach(function (s) {
          rows.push({ name: s.name, role: "daughter", frac: eachD, fixed: true, note: daughters.length === 1 ? "Daughter 1/2" : "Daughters 2/3 shared" });
        });
        fixedSum += dF;
      }
    }

    // Full siblings as residuary if no child/father and residue left
    if (!hasDesc && !father && residueFrac > 0.001 && fullSib.length && !mushtaraka) {
      var per = residueFrac / fullSib.length;
      fullSib.forEach(function (b) {
        rows.push({ name: b.name, role: "sibling", frac: per, fixed: false, note: "Sibling residuary (simplified study)" });
      });
      fixedSum += residueFrac;
      residueFrac = 0;
    }

    // ʿAwl
    if (fixedSum > 1.0005 || has("awl")) {
      var scale = 1 / fixedSum;
      rows.forEach(function (r) { if (r.frac) r.frac *= scale; });
      branchNotes.push("ʿAwl applied: shares scaled by " + scale.toFixed(4) + " (study aid).");
      fixedSum = 1;
    }

    // Radd
    var sumNow = rows.reduce(function (s, r) { return s + (r.frac || 0); }, 0);
    if ((sumNow < 0.999 && residueFrac < 0.001 && !(sons.length || daughters.length) && !father) || has("radd")) {
      if (sumNow > 0 && sumNow < 0.999) {
        var blood = rows.filter(function (r) { return r.role !== "spouse"; });
        var bloodSum = blood.reduce(function (s, r) { return s + (r.frac || 0); }, 0);
        var leftover = 1 - sumNow;
        if (bloodSum > 0 && leftover > 0) {
          blood.forEach(function (r) {
            r.frac = (r.frac || 0) + leftover * ((r.frac || 0) / bloodSum);
            r.note = (r.note || "") + " · radd";
          });
          branchNotes.push("Radd applied to non-spouse fixed sharers (majority study view).");
        }
      }
    }

    // Render into fc-result if present
    var box = $("fc-result") || $("amana-faraid-calc-result");
    if (!box) {
      var host = $("amana-faraid-calc-v3") || $("amana-faraid-calc-root");
      if (host) {
        box = d.createElement("div");
        box.id = "fc-result";
        host.appendChild(box);
      }
    }
    if (box) {
      var html = '<div class="cred-stamp" style="font-size:0.75rem;margin:0.4rem 0">Wired calculation · educational only — not a fatwa · madhhab: ' + madhhab + "</div>";
      html += '<table class="fc-table" style="width:100%;border-collapse:collapse;font-size:0.8rem"><thead><tr><th style="text-align:left;color:#d4b45a">Heir</th><th style="text-align:left;color:#d4b45a">Share</th><th style="text-align:left;color:#d4b45a">Amount</th><th style="text-align:left;color:#d4b45a">Note</th></tr></thead><tbody>';
      rows.forEach(function (r) {
        var amt = (r.frac || 0) * net;
        html += "<tr><td>" + esc(r.name) + "</td><td>" + fracLabel(r.frac) + "</td><td>" + money(amt) + "</td><td>" + esc(r.note || "") + "</td></tr>";
      });
      html += "</tbody></table>";
      if (branchNotes.length) {
        html += '<ul style="font-size:0.78rem;line-height:1.4">' + branchNotes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
      }
      html += '<p style="font-size:0.72rem;opacity:0.85">Confirm with a qualified scholar. Complex cases (grandfather, missing persons, civil law) are outside this study aid.</p>';
      box.innerHTML = html;
    }
    if (notesEl) notesEl.textContent = branchNotes.join(" · ") || "Standard branches · classifier flags shown above.";

    // also try native calculate if exists
    if (!forceRender && typeof w.faraidCalculate === "function") {
      try { w.faraidCalculate(); } catch (e) {}
    }
    return rows;
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }

  // Hook native calculate button
  function hookCalcButton() {
    d.querySelectorAll("button, [data-action]").forEach(function (btn) {
      var t = (btn.textContent || "") + (btn.id || "");
      if (/calculat|recalc|compute/i.test(t) && !btn.__wireHooked) {
        btn.__wireHooked = true;
        btn.addEventListener("click", function () {
          setTimeout(function () { wiredCalculate(true); }, 50);
        });
      }
    });
  }

  function boot() {
    ensureMadhhabUI();
    flagChips((readCase().flags) || []);
    hookCalcButton();
    // expose
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 800);
  setTimeout(function () { hookCalcButton(); }, 1500);

  w.ClarityAmanaFaraidWire = { calculate: wiredCalculate, seal: "AMANA-WIRE-20261225" };
})(window, document);

/*! amana-fiqh-case-classifier-v1 · AMANA-FIQH-CASE-20261225
 * Educational case classifier: ʿUmariyyatān · mushtaraka shape · residuary · ʿawl/radd
 * Not a fatwa — confirm with a qualified scholar
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_FIQH_CASE_V1__ === "20261225") return;
  w.__AMANA_FIQH_CASE_V1__ = "20261225";

  var FIQH_KEY = "clarity_amana_fiqh_outline_v1";
  var HEIRS_KEY = "clarity_amana_heirs_v1";
  var TREE_KEY = "clarity_uft_tree_v1";
  var REG_KEY = "clarity_uft_registry_v1";

  function $(id) { return d.getElementById(id); }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function splitNames(s) {
    if (Array.isArray(s)) return s.map(function (x) { return String(x).trim(); }).filter(Boolean);
    return String(s || "").split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function normLiving(v) {
    v = String(v || "").toLowerCase();
    if (/dead|deceas|passed|late|marhum|وفاة/.test(v)) return "deceased";
    if (/live|alive|hayy|living|حي/.test(v)) return "living";
    return v === "deceased" || v === "living" ? v : "unknown";
  }

  function loadJSON(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function loadReg() {
    try {
      var raw = localStorage.getItem(REG_KEY);
      if (!raw) return [];
      var o = JSON.parse(raw);
      return (Array.isArray(o) ? o : (o.members || [])).map(function (m) {
        return {
          name: String(m.name || "").trim(),
          role: String(m.role || m.relation || "").trim().toLowerCase(),
          gender: String(m.gender || "").trim().toLowerCase(),
          living: normLiving(m.living || m.status || "")
        };
      }).filter(function (m) { return m.name; });
    } catch (e) { return []; }
  }
  function livingOf(name, regIndex) {
    if (!name) return "unknown";
    var m = regIndex[String(name).toLowerCase()];
    return m ? m.living : "unknown";
  }
  function genderOf(name, regIndex) {
    if (!name) return "";
    var m = regIndex[String(name).toLowerCase()];
    return m ? m.gender : "";
  }
  function isAlive(name, regIndex) {
    var L = livingOf(name, regIndex);
    return L !== "deceased"; // treat unknown as present for educational mapping
  }

  /** Normalize outline from tree bridge / heirs / manual */
  function gatherOutline() {
    var o = loadJSON(FIQH_KEY) || {};
    var h = loadJSON(HEIRS_KEY) || {};
    var t = loadJSON(TREE_KEY) || {};
    var reg = loadReg();
    var idx = {};
    reg.forEach(function (m) { idx[m.name.toLowerCase()] = m; });

    function pick() {
      for (var i = 0; i < arguments.length; i++) {
        var v = arguments[i];
        if (v != null && String(v).trim()) return v;
      }
      return "";
    }

    var focus = pick(o.focus, o.self, t["uft-self"], t.self, h["ahr-fullname"]);
    var spouse = pick(o.spouse, t["uft-spouse"], t.spouse, h["ahr-spouse"]);
    var father = pick(o.father, t["uft-father"], t.father);
    var mother = pick(o.mother, t["uft-mother"], t.mother);
    var parents = splitNames(pick(h["ahr-parents"], [father, mother].filter(Boolean).join(", ")));
    if (!father && parents[0]) father = parents[0];
    if (!mother && parents[1]) mother = parents[1];

    var children = splitNames(pick(o.children, t["uft-children"], t.children, h["ahr-children"]));
    var siblings = splitNames(pick(o.siblings, t["uft-siblings"], t.siblings, h["ahr-siblings"]));
    var grandchildren = splitNames(pick(o.grandchildren, t["uft-grandchildren"]));

    // classify siblings by role tags when possible
    var fullSib = [], uterine = [], paternalHalf = [], sibUnknown = [];
    siblings.forEach(function (n) {
      var m = idx[n.toLowerCase()];
      var r = m ? m.role : "";
      if (/uterine|maternal|akh.?li.?umm|ukht.?li.?umm|لأم/.test(r)) uterine.push(n);
      else if (/paternal|half|li.?ab|لأب/.test(r) && !/full|shaqiq/.test(r)) paternalHalf.push(n);
      else if (/full|shaqiq|sibling|brother|sister/.test(r) || !r) {
        if (/sibling|brother|sister|full|shaqiq/.test(r) || !r) {
          if (/uterine|maternal/.test(r)) uterine.push(n);
          else fullSib.push(n); // default unknown sibling → treat as full for shape warning
        }
      } else fullSib.push(n);
    });
    // living flags from outline or registry
    var lf = o.living_flags || {};
    function person(name, cls) {
      if (!name) return null;
      var liv = (lf[cls] && typeof lf[cls] === "string") ? normLiving(lf[cls]) : livingOf(name, idx);
      if (Array.isArray(lf[cls])) {
        var hit = lf[cls].filter(function (x) { return x && x.name === name; })[0];
        if (hit) liv = normLiving(hit.living);
      }
      return {
        name: name,
        class: cls,
        living: liv,
        gender: genderOf(name, idx),
        present: isAlive(name, idx)
      };
    }

    return {
      focus: person(focus, "focus"),
      spouse: person(spouse, "spouse"),
      father: person(father, "father"),
      mother: person(mother, "mother"),
      children: children.map(function (n) { return person(n, "child"); }).filter(Boolean),
      siblings: siblings.map(function (n) { return person(n, "sibling"); }).filter(Boolean),
      fullSiblings: fullSib.map(function (n) { return person(n, "full_sibling"); }).filter(Boolean),
      uterineSiblings: uterine.map(function (n) { return person(n, "uterine"); }).filter(Boolean),
      paternalHalfSiblings: paternalHalf.map(function (n) { return person(n, "paternal_half"); }).filter(Boolean),
      grandchildren: grandchildren.map(function (n) { return person(n, "grandchild"); }).filter(Boolean),
      pgf: person(pick(o.paternal_grandparents && o.paternal_grandparents[0], t["uft-pgf"]), "pgf"),
      pgm: person(pick(o.paternal_grandparents && o.paternal_grandparents[1], t["uft-pgm"]), "pgm"),
      raw: o
    };
  }

  function present(p) { return p && p.present; }
  function countPresent(arr) { return (arr || []).filter(present).length; }

  /**
   * Educational fixed-share sketch (Sunni majority teaching patterns).
   * Returns proposed fractions BEFORE ʿawl/radd — for classification only.
   */
  function sketchShares(ctx) {
    var hasChild = countPresent(ctx.children) > 0 || countPresent(ctx.grandchildren) > 0;
    var hasSon = (ctx.children || []).some(function (c) {
      return present(c) && (c.gender === "male" || /son|boy|ابن/.test(c.name) === false && c.gender === "male");
    });
    // gender may be unknown — hasChild still drives spouse/parent fractions
    var spouse = present(ctx.spouse);
    var father = present(ctx.father);
    var mother = present(ctx.mother);
    var nSib = countPresent(ctx.siblings);
    var shares = []; // {who, frac, note}

    if (spouse) {
      // assume widow/widower from context unknown — use "spouse" band
      // educational: if we knew deceased sex we'd pick husband/wife tables
      shares.push({
        who: ctx.spouse.name,
        role: "spouse",
        frac: hasChild ? 1 / 4 : 1 / 2, // conservative dual label in UI
        note: hasChild
          ? "Spouse band with descendant (husband 1/4 or wife 1/8 — confirm sex of deceased)"
          : "Spouse band without descendant (husband 1/2 or wife 1/4 — confirm sex of deceased)"
      });
    }
    if (mother) {
      var mShare;
      var umari = spouse && father && !hasChild && nSib < 2;
      if (hasChild || nSib >= 2) mShare = 1 / 6;
      else if (umari) mShare = null; // special
      else mShare = 1 / 3;
      if (umari) {
        shares.push({ who: ctx.mother.name, role: "mother", frac: null, note: "ʿUmariyyatān: 1/3 of remainder after spouse (not 1/3 of whole)" });
      } else {
        shares.push({ who: ctx.mother.name, role: "mother", frac: mShare, note: hasChild || nSib >= 2 ? "1/6 (child or 2+ siblings)" : "1/3" });
      }
    }
    if (father) {
      if (hasSon) shares.push({ who: ctx.father.name, role: "father", frac: 1 / 6, note: "1/6 with son (residue may remain to others)" });
      else if (hasChild) shares.push({ who: ctx.father.name, role: "father", frac: null, note: "1/6 + residue often (daughters only) — residuary component" });
      else shares.push({ who: ctx.father.name, role: "father", frac: null, note: "Residuary (no child)" });
    }

    var daughters = (ctx.children || []).filter(present);
    // without reliable gender, note children as residual class
    if (daughters.length) {
      shares.push({
        who: daughters.map(function (c) { return c.name; }).join(", "),
        role: "children",
        frac: null,
        note: "Children: sons residuary (2:1 with daughters); daughters alone 1/2 or 2/3 fixed if no son"
      });
    }

    var uterine = (ctx.uterineSiblings || []).filter(present);
    if (uterine.length && !hasChild && !father) {
      shares.push({
        who: uterine.map(function (u) { return u.name; }).join(", "),
        role: "uterine",
        frac: uterine.length === 1 ? 1 / 6 : 1 / 3,
        note: uterine.length === 1 ? "Uterine 1/6" : "Uterine 1/3 shared equally (m=f)"
      });
    }

    var full = (ctx.fullSiblings || []).filter(present);
    if (full.length && !hasChild && !father) {
      shares.push({
        who: full.map(function (u) { return u.name; }).join(", "),
        role: "full_sibling",
        frac: null,
        note: "Full siblings may take fixed (sisters) and/or residue (brothers) — school & gender matter"
      });
    }

    return { shares: shares, hasChild: hasChild, spouse: spouse, father: father, mother: mother, nSib: nSib };
  }

  function classify(ctx) {
    var flags = [];
    var hasChild = countPresent(ctx.children) > 0;
    var hasGC = countPresent(ctx.grandchildren) > 0;
    var hasDesc = hasChild || hasGC;
    var spouse = present(ctx.spouse);
    var father = present(ctx.father);
    var mother = present(ctx.mother);
    var nSib = countPresent(ctx.siblings);
    var nUterine = countPresent(ctx.uterineSiblings);
    var nFull = countPresent(ctx.fullSiblings);
    // if siblings not split, use all siblings as "full-shaped" for mushtaraka warning
    var nFullShape = nFull || (nUterine ? 0 : nSib);

    // ʿUmariyyatān
    var umari = spouse && mother && father && !hasDesc && nSib < 2;
    if (umari) {
      flags.push({
        id: "umariyyatan",
        level: "special",
        title: "ʿUmariyyatān pattern detected",
        detail: "Only spouse + mother + father (no child, fewer than two siblings). Mother takes 1/3 of the remainder after the spouse — not 1/3 of the whole estate — so father receives twice the mother’s portion (ruling associated with ʿUmar; followed widely in Sunni teaching)."
      });
    }

    // Mushtaraka-shaped: husband-like spouse band + mother + 2+ uterine + full brother residue competition
    // We flag shape when: spouse + mother + ≥2 uterine-tagged OR (siblings + mother + spouse) with possible full brother
    var mushtarakaShape = spouse && mother && nUterine >= 2 && nFullShape >= 1 && !hasDesc && !father;
    var mushtarakaLoose = spouse && mother && nSib >= 3 && !hasDesc && !father && nUterine >= 1;
    if (mushtarakaShape || mushtarakaLoose) {
      flags.push({
        id: "mushtaraka",
        level: "school-split",
        title: "Mushtaraka-shaped sibling set",
        detail: "Estate may be exhausted by fixed shares (spouse, mother, uterine 1/3), leaving nothing for a full brother as residuary. Ḥanafī/Ḥanbalī: full brother may take 0. Shāfiʿī/Mālikī (Companion report): full brother may join uterine siblings in the 1/3. Tag siblings as full vs uterine in the registry for accuracy."
      });
    }

    // Residuary presence (educational)
    var hasSonLike = (ctx.children || []).some(function (c) {
      return present(c) && c.gender === "male";
    });
    var hasResiduaryHint =
      hasSonLike ||
      (father && !hasSonLike) ||
      (!hasDesc && !father && nFullShape > 0) ||
      (!hasDesc && !father && present(ctx.pgf));
    var noResiduaryHint =
      !hasSonLike &&
      !father &&
      !present(ctx.pgf) &&
      nFullShape === 0 &&
      countPresent(ctx.paternalHalfSiblings || []) === 0;

    if (hasResiduaryHint) {
      flags.push({
        id: "residuary_present",
        level: "info",
        title: "Residuary (ʿaṣaba) likely present",
        detail: "A nearer male agnate or father/son-class heir may take the remainder after fixed shares. Residue order: son → son’s son → father → grandfather → brothers…"
      });
    } else if (noResiduaryHint && (spouse || mother || countPresent(ctx.children) > 0 || nUterine > 0)) {
      flags.push({
        id: "residuary_absent",
        level: "special",
        title: "No clear residuary on outline",
        detail: "If fixed shares leave a surplus and no ʿaṣaba is established, radd (return) may apply in Ḥanafī/Ḥanbalī and widely in later practice — usually not to the spouse. Classical Mālikī/Shāfiʿī often sent surplus to bayt al-māl."
      });
    }

    // ʿAwl / Radd necessity (heuristic on common overcrowding)
    var sketch = sketchShares(ctx);
    var sumFixed = 0;
    var known = 0;
    sketch.shares.forEach(function (s) {
      if (typeof s.frac === "number") { sumFixed += s.frac; known++; }
    });
    // overcrowding heuristic: spouse 1/2 + mother 1/3 + sisters 2/3 style
    var daughtersOnly = hasDesc && !hasSonLike && countPresent(ctx.children) >= 2;
    var awlRisk =
      (spouse && !hasDesc && nFullShape >= 2 && mother) || // 1/2 + 1/6 + 2/3
      (spouse && daughtersOnly && father && mother); // 1/4 + 2/3 + 1/6 + 1/6
    if (awlRisk || sumFixed > 1.001) {
      flags.push({
        id: "awl",
        level: "adjust",
        title: "ʿAwl (proportional reduction) may be required",
        detail: "When Qurʾānic fixed shares exceed the whole estate, every fixed share is scaled down proportionally (Companions’ practice in the time of ʿUmar). Example bases: 6→7/8/9/10, 12→13/15/17, 24→27."
      });
    }
    if ((noResiduaryHint || flags.some(function (f) { return f.id === "residuary_absent"; })) && sumFixed > 0 && sumFixed < 0.999 && known >= 1) {
      flags.push({
        id: "radd",
        level: "adjust",
        title: "Radd (return of surplus) may be required",
        detail: "Fixed shares appear to leave a remainder with no residuary on this outline. Surplus returns to fixed-share blood heirs in proportion; spouse is typically excluded from radd in the majority Sunni teaching."
      });
    } else if (noResiduaryHint && (mother || countPresent(ctx.children) === 1) && !spouse) {
      flags.push({
        id: "radd",
        level: "adjust",
        title: "Radd (return of surplus) may be required",
        detail: "Classic pattern (e.g. mother + daughter only): leftover after 1/6 + 1/2 returns proportionally (often 1:3), not to bayt al-māl in Ḥanafī/Ḥanbalī practice."
      });
    }

    // Blocking hints
    if (hasSonLike && nSib > 0) {
      flags.push({
        id: "hajb_siblings",
        level: "info",
        title: "Ḥajb: son tends to block siblings",
        detail: "A surviving son generally excludes brothers and sisters from inheritance (total blocking). Remove blocked siblings from the active heir set before calculating shares."
      });
    }
    if (father && nSib > 0) {
      flags.push({
        id: "hajb_father_siblings",
        level: "info",
        title: "Ḥajb: father tends to block siblings",
        detail: "Father typically excludes all siblings. (They may still reduce the mother’s share from 1/3 to 1/6 if two or more exist — even when blocked.)"
      });
    }

    // Data quality
    var unknownLiving = [].concat(ctx.children || [], ctx.siblings || [], ctx.spouse ? [ctx.spouse] : [], ctx.father ? [ctx.father] : [], ctx.mother ? [ctx.mother] : [])
      .filter(function (p) { return p && p.living === "unknown"; });
    if (unknownLiving.length) {
      flags.push({
        id: "data_living",
        level: "warn",
        title: "Living status unknown for " + unknownLiving.length + " person(s)",
        detail: "Mark Living/Deceased on the family tree registry. Farāʾiḍ only includes those alive at the death of the deceased (with special rules for unborn/missing)."
      });
    }
    var unknownGender = (ctx.children || []).filter(function (p) { return p && p.present && !p.gender; });
    if (unknownGender.length) {
      flags.push({
        id: "data_gender",
        level: "warn",
        title: "Gender missing on " + unknownGender.length + " child(ren)",
        detail: "Son vs daughter changes fixed shares, 2:1 residue, and who is residuary. Set gender on member cards."
      });
    }

    if (!flags.length) {
      flags.push({
        id: "basic",
        level: "info",
        title: "Standard outline — no named special case flagged",
        detail: "Still verify ḥajb, madhhab, debts/wasiyyah, and gender/living tags. This classifier is educational only."
      });
    }

    return {
      flags: flags,
      sketch: sketch,
      summary: {
        hasDesc: hasDesc,
        spouse: spouse,
        father: father,
        mother: mother,
        nChildren: countPresent(ctx.children),
        nSiblings: nSib,
        nUterine: nUterine,
        umari: umari,
        mushtaraka: !!(mushtarakaShape || mushtarakaLoose),
        residuary: hasResiduaryHint ? "likely" : (noResiduaryHint ? "unlikely" : "unclear")
      }
    };
  }

  function levelColor(level) {
    if (level === "special") return "rgba(212,180,90,0.2)";
    if (level === "school-split") return "rgba(180,100,40,0.22)";
    if (level === "adjust") return "rgba(30,125,94,0.28)";
    if (level === "warn") return "rgba(140,60,60,0.25)";
    return "rgba(0,0,0,0.2)";
  }

  function render(ctx, result) {
    var host = $("fiqh-case-classifier");
    if (!host) return;
    var s = result.summary;
    var html = "";
    html += '<p class="kicker" style="font-size:0.7rem;letter-spacing:0.06em;text-transform:uppercase;color:#c9a227;margin:0 0 0.25rem">Case classifier · educational</p>';
    html += "<h2 style=\"margin:0 0 0.35rem;color:#e8d5a3;font-size:1.05rem;font-family:Georgia,serif\">Farāʾiḍ outline · special-case radar</h2>";
    html += '<p class="disc" style="font-size:0.78rem;line-height:1.45;padding:0.45rem 0.6rem;border-radius:10px;border-left:3px solid rgba(212,180,90,0.55);background:rgba(0,0,0,0.22);margin:0.35rem 0 0.6rem">Reads the tree/Heirs outline on this device. Detects ʿUmariyyatān, mushtaraka-shaped sets, residuary presence, and ʿawl/radd pressure. <strong>Not a fatwa</strong> — confirm with a scholar.</p>';

    // chips summary
    html += '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin:0.4rem 0">';
    html += chip(s.umari ? "ʿUmariyyatān" : "Not ʿUmariyyatān", s.umari);
    html += chip(s.mushtaraka ? "Mushtaraka-shaped" : "Not mushtaraka shape", s.mushtaraka);
    html += chip("Residuary: " + s.residuary, s.residuary === "likely");
    html += chip((s.nChildren || 0) + " child(ren)", s.nChildren > 0);
    html += chip((s.nSiblings || 0) + " sibling(s)", s.nSiblings > 0);
    html += "</div>";

    // parties
    html += '<div style="font-size:0.78rem;margin:0.5rem 0;line-height:1.5">';
    html += party("Focus", ctx.focus) + party("Spouse", ctx.spouse) + party("Father", ctx.father) + party("Mother", ctx.mother);
    if (ctx.children && ctx.children.length) {
      html += "<div><strong>Children:</strong> " + ctx.children.map(function (c) {
        return esc(c.name) + icon(c);
      }).join(", ") + "</div>";
    }
    if (ctx.siblings && ctx.siblings.length) {
      html += "<div><strong>Siblings:</strong> " + ctx.siblings.map(function (c) {
        return esc(c.name) + icon(c);
      }).join(", ") + "</div>";
    }
    html += "</div>";

    result.flags.forEach(function (f) {
      html += '<div style="margin:0.45rem 0;padding:0.55rem 0.7rem;border-radius:12px;border:1px solid rgba(212,180,90,0.28);background:' + levelColor(f.level) + '">';
      html += '<div style="font-weight:800;color:#f6e7b2;font-size:0.86rem">' + esc(f.title) + "</div>";
      html += '<div style="font-size:0.78rem;line-height:1.45;margin-top:0.25rem;opacity:0.95">' + esc(f.detail) + "</div>";
      html += "</div>";
    });

    // sketch
    if (result.sketch && result.sketch.shares && result.sketch.shares.length) {
      html += '<h3 style="margin:0.75rem 0 0.3rem;font-size:0.9rem;color:#d4b45a">Share sketch (pre-ʿawl/radd · teaching aid)</h3>';
      html += '<table style="width:100%;border-collapse:collapse;font-size:0.78rem"><thead><tr><th style="text-align:left;color:#d4b45a">Party</th><th style="text-align:left;color:#d4b45a">Note</th></tr></thead><tbody>';
      result.sketch.shares.forEach(function (s) {
        html += "<tr><td>" + esc(s.who) + (s.frac != null ? " <span style=\"opacity:0.8\">(~" + fracLabel(s.frac) + ")</span>" : "") + "</td><td>" + esc(s.note) + "</td></tr>";
      });
      html += "</tbody></table>";
    }

    html += '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin:0.75rem 0">';
    html += '<button type="button" class="btn-soft" id="fiqh-case-refresh">↻ Re-scan outline</button>';
    html += '<a class="btn-soft" href="/amana/tree/">Open family tree</a>';
    html += '<a class="btn-soft" href="/amana/heirs/">Heirs letter</a>';
    html += '<a class="btn-soft" href="/amana/wasiyyah/">Wasiyyah</a>';
    html += "</div>";
    html += '<p style="font-size:0.72rem;opacity:0.8;margin:0.35rem 0">Sources for study: Qurʾān 4:11–12, 4:176 · classical ḥajb/ʿawl/radd discussions · madhhab notes where schools split. Clarity does not issue rulings.</p>';

    host.innerHTML = html;
    var btn = $("fiqh-case-refresh");
    if (btn) btn.addEventListener("click", boot);
  }
  function chip(label, on) {
    return '<span style="font-size:0.72rem;font-weight:700;padding:0.2rem 0.5rem;border-radius:999px;border:1px solid rgba(212,180,90,0.35);background:' +
      (on ? "rgba(212,180,90,0.22)" : "rgba(0,0,0,0.25)") + '">' + esc(label) + "</span>";
  }
  function icon(p) {
    if (!p) return "";
    return p.living === "living" ? " 💚" : p.living === "deceased" ? " 🖤" : " ⚪";
  }
  function party(label, p) {
    if (!p) return "";
    return "<div><strong>" + esc(label) + ":</strong> " + esc(p.name) + icon(p) + (p.gender ? " · " + esc(p.gender) : "") + "</div>";
  }
  function fracLabel(f) {
    if (Math.abs(f - 1 / 2) < 0.001) return "1/2";
    if (Math.abs(f - 1 / 3) < 0.001) return "1/3";
    if (Math.abs(f - 1 / 4) < 0.001) return "1/4";
    if (Math.abs(f - 1 / 6) < 0.001) return "1/6";
    if (Math.abs(f - 1 / 8) < 0.001) return "1/8";
    if (Math.abs(f - 2 / 3) < 0.001) return "2/3";
    return (Math.round(f * 1000) / 10) + "%";
  }

  function ensureHost() {
    var host = $("fiqh-case-classifier");
    if (host) return host;
    var card = d.createElement("section");
    card.className = "amana-card";
    card.id = "fiqh-case-classifier";
    card.setAttribute("data-build-seal", "AMANA-FIQH-CASE-20261225");
    card.style.margin = "0.75rem 0";
    card.style.padding = "0.95rem 1rem";
    card.style.borderRadius = "14px";
    card.style.border = "1px solid rgba(212,180,90,0.35)";
    card.style.background = "linear-gradient(165deg,rgba(15,76,58,0.22),rgba(0,0,0,0.18))";
    var anchor =
      $("faraid-card") ||
      $("amana-faraid-rich-root") ||
      $("amana-faraid-calc-root") ||
      d.querySelector(".amana-card") ||
      d.querySelector("main");
    if (!anchor) return null;
    if (anchor.id === "faraid-card" || anchor.classList.contains("amana-card")) {
      anchor.insertAdjacentElement("beforebegin", card);
    } else {
      anchor.insertAdjacentElement("afterbegin", card);
    }
    return card;
  }

  function boot() {
    ensureHost();
    var ctx = gatherOutline();
    var result = classify(ctx);
    render(ctx, result);
    try {
      localStorage.setItem(
        "clarity_amana_fiqh_case_v1",
        JSON.stringify({ at: new Date().toISOString(), summary: result.summary, flags: result.flags.map(function (f) { return f.id; }) })
      );
    } catch (e) {}
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 600);
  setTimeout(boot, 1500);

  w.ClarityAmanaFiqhCase = { classify: classify, gatherOutline: gatherOutline, boot: boot, seal: "AMANA-FIQH-CASE-20261225" };
})(window, document);

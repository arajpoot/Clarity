/*! amana-tree-housekeep-v6.js · AMANA-TREE-HK6-20261225
 * Fixes: directory keys (member_cards), hydrate from tree slots,
 * auto-build from all sources, chart preview (Topola-inspired hourglass SVG).
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_HK_V6__ === "20261225") return;
  w.__AMANA_TREE_HK_V6__ = "20261225";

  var REG_KEY = "clarity_uft_registry_v1";
  var LOADED_KEY = "clarity_uft_member_cards_v1"; // fortify key (was wrong in v5)
  var LOADED_KEY_ALT = "clarity_uft_loaded_cards_v1";
  var TREE_KEY = "clarity_uft_tree_v1";
  var LEGACY_TREE = "clarity_user_family_tree_v1";
  var LAYOUT_KEY = "clarity_uft_layout_v1";

  var FIELD_IDS = [
    "uft-self","uft-spouse","uft-father","uft-mother",
    "uft-pgf","uft-pgm","uft-mgf","uft-mgm",
    "uft-siblings","uft-children","uft-grandchildren"
  ];

  function $(id) { return d.getElementById(id); }
  function $$(sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function normLiving(v) {
    v = String(v || "").toLowerCase();
    if (/dead|deceas|passed|late|marhum/.test(v)) return "deceased";
    if (/live|alive|hayy|living/.test(v)) return "living";
    return v === "deceased" || v === "living" ? v : "unknown";
  }
  function normMember(m) {
    if (!m || typeof m !== "object") return null;
    var name = String(m.name || m.fullName || m.n || "").trim();
    if (!name) return null;
    return {
      name: name,
      role: String(m.role || m.relation || m.slot || "").trim().toLowerCase(),
      gender: String(m.gender || m.sex || "").trim().toLowerCase(),
      living: normLiving(m.living || m.status || m.vital || ""),
      age: m.age != null ? String(m.age) : (m.year != null ? String(m.year) : ""),
      phone: String(m.phone || m.whatsapp || ""),
      city: String(m.city || ""),
      note: String(m.note || m.notes || "")
    };
  }
  function loadJSON(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function loadList(key) {
    try {
      var o = loadJSON(key);
      if (!o) return [];
      var arr = Array.isArray(o) ? o : (o.members || o.cards || o.registry || []);
      return arr.map(normMember).filter(Boolean);
    } catch (e) { return []; }
  }
  function saveList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); return true; } catch (e) { return false; }
  }
  function splitNames(s) {
    return String(s || "").split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function readTreeObj() {
    return loadJSON(TREE_KEY) || loadJSON(LEGACY_TREE) || {};
  }

  /** Merge registry + member cards + tree.registry + live field slots */
  function directory() {
    var map = {}, out = [];
    function add(m, roleHint) {
      m = normMember(typeof m === "string" ? { name: m, role: roleHint || "" } : m);
      if (!m) return;
      if (roleHint && !m.role) m.role = roleHint;
      var k = m.name.toLowerCase();
      if (!map[k]) {
        map[k] = Object.assign({}, m);
        out.push(map[k]);
      } else {
        var cur = map[k];
        ["role", "gender", "living", "age", "phone", "city", "note"].forEach(function (f) {
          if ((!cur[f] || cur[f] === "unknown") && m[f] && m[f] !== "unknown") cur[f] = m[f];
        });
        if (!cur.role && roleHint) cur.role = roleHint;
      }
    }
    loadList(REG_KEY).forEach(function (m) { add(m); });
    loadList(LOADED_KEY).forEach(function (m) { add(m); });
    loadList(LOADED_KEY_ALT).forEach(function (m) { add(m); });

    var t = readTreeObj();
    if (Array.isArray(t.registry)) t.registry.forEach(function (m) { add(m); });
    if (Array.isArray(t.members)) t.members.forEach(function (m) { add(m); });

    // Live DOM fields (survive clear of registry)
    var slotRole = {
      "uft-self": "self", "uft-spouse": "spouse", "uft-father": "father", "uft-mother": "mother",
      "uft-pgf": "paternal grandfather", "uft-pgm": "paternal grandmother",
      "uft-mgf": "maternal grandfather", "uft-mgm": "maternal grandmother",
      "uft-siblings": "sibling", "uft-children": "child", "uft-grandchildren": "grandchild"
    };
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      var val = el ? el.value : (t[id] || t[id.replace("uft-", "")] || "");
      var role = slotRole[id] || "";
      if (id === "uft-siblings" || id === "uft-children" || id === "uft-grandchildren") {
        splitNames(val).forEach(function (n) { add(n, role); });
      } else if (val) {
        add(String(val).trim(), role);
      }
    });

    // Pedigree cards in DOM
    $$(".uft-card, [data-uft-name], .flip-card").forEach(function (card) {
      var name = card.getAttribute("data-uft-name") || card.getAttribute("data-name") || "";
      if (!name) {
        var title = card.querySelector(".uft-name, .card-name, h3, h4, .name");
        if (title) name = title.textContent || "";
      }
      name = String(name).trim();
      if (!name || name.length > 80) return;
      var role = card.getAttribute("data-role") || "";
      var roleEl = card.querySelector(".uft-role, .card-role, .role");
      if (!role && roleEl) role = roleEl.textContent || "";
      add(name, String(role).toLowerCase().trim());
    });

    out.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return out;
  }

  var ROLE_MAP = {
    self: ["self", "focus", "you", "me", "deceased", "testator"],
    spouse: ["spouse", "wife", "husband", "zawj", "zawja"],
    father: ["father", "dad", "abu", "walid"],
    mother: ["mother", "mom", "ummi", "walida"],
    pgf: ["paternal grandfather", "pgf", "father's father", "dada"],
    pgm: ["paternal grandmother", "pgm", "father's mother", "dadi"],
    mgf: ["maternal grandfather", "mgf", "mother's father", "nana"],
    mgm: ["maternal grandmother", "mgm", "mother's mother", "nani"],
    sibling: ["sibling", "brother", "sister", "bhai", "behn"],
    child: ["child", "son", "daughter", "beta", "beti", "kid", "offspring"],
    grandchild: ["grandchild", "grandson", "granddaughter"]
  };
  function roleBucket(role) {
    role = String(role || "").toLowerCase().trim();
    if (!role) return null;
    for (var k in ROLE_MAP) {
      for (var i = 0; i < ROLE_MAP[k].length; i++) {
        if (role === ROLE_MAP[k][i] || role.indexOf(ROLE_MAP[k][i]) >= 0) return k;
      }
    }
    return null;
  }

  function status(msg) {
    var el = $("uft-status") || $("dir-status");
    if (el) el.textContent = msg;
  }

  function setField(id, val) {
    var el = $(id);
    if (!el) return;
    el.value = val || "";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function buildEdgesFromSlots() {
    var edges = [];
    function val(id) { var el = $(id); return el ? String(el.value || "").trim() : ""; }
    var self = val("uft-self");
    function add(type, from, to) {
      if (from && to) edges.push({ type: type, from: from, to: to });
    }
    if (self) {
      add("spouse", self, val("uft-spouse"));
      add("parent", val("uft-father"), self);
      add("parent", val("uft-mother"), self);
      add("parent", val("uft-pgf"), val("uft-father"));
      add("parent", val("uft-pgm"), val("uft-father"));
      add("parent", val("uft-mgf"), val("uft-mother"));
      add("parent", val("uft-mgm"), val("uft-mother"));
      splitNames(val("uft-siblings")).forEach(function (n) { add("sibling", self, n); });
      splitNames(val("uft-children")).forEach(function (n) { add("parent", self, n); });
      splitNames(val("uft-grandchildren")).forEach(function (n) {
        // link via children unknown — mark as descendant
        add("descendant", self, n);
      });
    }
    return edges;
  }

  function autoBuildAll() {
    var dir = directory();
    var buckets = {};
    Object.keys(ROLE_MAP).forEach(function (k) { buckets[k] = []; });
    var unmapped = [];
    dir.forEach(function (m) {
      var b = roleBucket(m.role);
      if (b && buckets[b]) buckets[b].push(m);
      else unmapped.push(m);
    });
    function first(list) {
      if (!list || !list.length) return "";
      var living = list.filter(function (m) { return m.living === "living"; });
      return (living[0] || list[0]).name;
    }
    function names(list) { return (list || []).map(function (m) { return m.name; }); }
    var used = {};
    function mark(n) { if (n) used[String(n).toLowerCase()] = true; }

    var self = first(buckets.self) || (val("uft-self") || "");
    mark(self);
    function val(id) { var el = $(id); return el ? String(el.value || "").trim() : ""; }

    var spouse = first(buckets.spouse); mark(spouse);
    var father = first(buckets.father); mark(father);
    var mother = first(buckets.mother); mark(mother);
    var children = names(buckets.child).filter(function (n) { return !used[n.toLowerCase()]; });
    children.forEach(mark);
    var siblings = names(buckets.sibling).filter(function (n) { return !used[n.toLowerCase()]; });
    siblings.forEach(mark);
    var grandchildren = names(buckets.grandchild).filter(function (n) { return !used[n.toLowerCase()]; });
    grandchildren.forEach(mark);
    unmapped.forEach(function (m) {
      if (used[m.name.toLowerCase()]) return;
      children.push(m.name);
      mark(m.name);
    });

    var map = {
      "uft-self": self,
      "uft-spouse": spouse,
      "uft-father": father,
      "uft-mother": mother,
      "uft-pgf": first(buckets.pgf),
      "uft-pgm": first(buckets.pgm),
      "uft-mgf": first(buckets.mgf),
      "uft-mgm": first(buckets.mgm),
      "uft-siblings": siblings.join(", "),
      "uft-children": children.join(", "),
      "uft-grandchildren": grandchildren.join(", ")
    };
    Object.keys(map).forEach(function (id) {
      if (map[id]) setField(id, map[id]);
    });

    // Persist into registry if empty so vitals/directory stick
    if (loadList(REG_KEY).length === 0 && dir.length) {
      saveList(REG_KEY, dir);
    }

    if (w.ClarityAmanaTreeFortify && w.ClarityAmanaTreeFortify.persistAll) {
      try { w.ClarityAmanaTreeFortify.persistAll("hk6 auto-build"); } catch (e) {}
    }
    status("Auto-build (HK6): " + dir.length + " directory → children " + children.length + ", siblings " + siblings.length);
    paintChart();
    return map;
  }

  function dedupeRegistry() {
    var list = directory(); // already merged unique by name
    saveList(REG_KEY, list);
    status("Registry saved · " + list.length + " unique members (hydrated from all sources)");
    paintChart();
    return list;
  }

  function unloadLoadedJson() {
    try {
      localStorage.removeItem(LOADED_KEY);
      localStorage.removeItem(LOADED_KEY_ALT);
    } catch (e) {}
    status("Unloaded member-cards JSON keys · registry kept");
    paintChart();
  }

  /* ---------- Chart preview (Topola-inspired hourglass, self-contained SVG) ---------- */
  function ensureChartCss() {
    if ($("uft-chart-css")) return;
    var s = d.createElement("style");
    s.id = "uft-chart-css";
    s.textContent =
      "#uft-chart-panel{margin:0.75rem 0;padding:0.75rem 0.85rem;border-radius:14px;border:1px solid rgba(212,180,90,0.35);" +
      "background:linear-gradient(165deg,rgba(15,76,58,0.2),rgba(0,0,0,0.18))}" +
      "#uft-chart-panel h2{margin:0 0 0.25rem;font-size:1rem;color:#e8d5a3;font-family:Georgia,serif}" +
      "#uft-chart-panel .sub{font-size:0.75rem;opacity:0.85;margin:0 0 0.5rem;line-height:1.4}" +
      "#uft-chart-svg-wrap{overflow:auto;max-height:420px;border-radius:12px;border:1px solid rgba(212,180,90,0.2);background:#07110e}" +
      "#uft-chart-svg-wrap svg{display:block;min-width:100%}" +
      ".uft-hk-bar{display:flex;flex-wrap:wrap;gap:0.35rem;margin:0.5rem 0;align-items:center}" +
      ".uft-hk-bar button{font-size:0.75rem;font-weight:700;padding:0.35rem 0.65rem;border-radius:999px;" +
      "border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.35);color:inherit;cursor:pointer}" +
      ".uft-hk-bar button.warn{background:rgba(120,50,50,0.35)}" +
      ".uft-hk-pop{position:fixed;z-index:10050;max-width:92vw;width:320px;max-height:60vh;display:flex;flex-direction:column;" +
      "background:#0c1612;border:1px solid rgba(212,180,90,0.5);border-radius:14px;box-shadow:0 12px 36px rgba(0,0,0,0.55)}" +
      ".uft-hk-pop .hd{padding:0.45rem 0.55rem;border-bottom:1px solid rgba(212,180,90,0.2);font-size:0.75rem;color:#d4b45a;font-weight:700}" +
      ".uft-hk-pop input[type=search]{width:100%;box-sizing:border-box;padding:0.5rem 0.6rem;border:0;border-bottom:1px solid rgba(212,180,90,0.25);background:#0a1210;color:#e8f0ec}" +
      ".uft-hk-pop .list{overflow:auto;flex:1;min-height:100px}" +
      ".uft-hk-pop button.opt{display:block;width:100%;text-align:left;padding:0.45rem 0.6rem;border:0;background:transparent;color:#e8f0ec;font-size:0.82rem;cursor:pointer;border-bottom:1px solid rgba(212,180,90,0.08)}" +
      ".uft-hk-pop button.opt:hover{background:rgba(30,125,94,0.35)}" +
      ".amana-reg-trigger[data-hk-deduped='1']{display:none!important}";
    d.head.appendChild(s);
  }

  function nodeBox(x, y, w, h, person, focus) {
    if (!person) return "";
    var fill = focus ? "rgba(212,180,90,0.25)" : "rgba(15,76,58,0.55)";
    var stroke = focus ? "#d4b45a" : "rgba(212,180,90,0.35)";
    if (person.living === "deceased") fill = "rgba(60,60,70,0.55)";
    var gender = person.gender === "female" ? "♀" : person.gender === "male" ? "♂" : "";
    var liv = person.living === "living" ? "💚" : person.living === "deceased" ? "🖤" : "";
    var label = esc(person.name.length > 16 ? person.name.slice(0, 14) + "…" : person.name);
    var role = esc(person.role || "");
    return (
      '<g transform="translate(' + x + "," + y + ')">' +
      '<rect width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>' +
      '<text x="' + (w / 2) + '" y="22" text-anchor="middle" fill="#f6e7b2" font-size="12" font-weight="700">' + label + "</text>" +
      '<text x="' + (w / 2) + '" y="38" text-anchor="middle" fill="#a8c4b8" font-size="10">' + role + " " + gender + " " + liv + "</text>" +
      "</g>"
    );
  }

  function line(x1, y1, x2, y2) {
    return '<path d="M' + x1 + " " + y1 + " L" + x2 + " " + y2 + '" stroke="rgba(212,180,90,0.45)" stroke-width="1.5" fill="none"/>';
  }

  function paintChart() {
    ensureChartCss();
    var panel = $("uft-chart-panel");
    if (!panel) return;
    var wrap = $("uft-chart-svg-wrap");
    if (!wrap) return;
    var dir = directory();
    var byName = {};
    dir.forEach(function (m) { byName[m.name.toLowerCase()] = m; });
    function P(name, roleFallback) {
      if (!name) return null;
      var m = byName[String(name).toLowerCase()];
      if (m) return m;
      return { name: name, role: roleFallback || "", living: "unknown", gender: "" };
    }
    function val(id) { var el = $(id); return el ? String(el.value || "").trim() : ""; }

    var self = P(val("uft-self") || (dir[0] && dir[0].name), "focus");
    var spouse = P(val("uft-spouse"), "spouse");
    var father = P(val("uft-father"), "father");
    var mother = P(val("uft-mother"), "mother");
    var pgf = P(val("uft-pgf"), "pgf");
    var pgm = P(val("uft-pgm"), "pgm");
    var mgf = P(val("uft-mgf"), "mgf");
    var mgm = P(val("uft-mgm"), "mgm");
    var siblings = splitNames(val("uft-siblings")).map(function (n) { return P(n, "sibling"); });
    var children = splitNames(val("uft-children")).map(function (n) { return P(n, "child"); });

    var W = 140, H = 52, gap = 16;
    // Hourglass: ancestors top, focus middle, descendants bottom
    var rows = [];
    // gen -2
    var top = [pgf, pgm, mgf, mgm].filter(Boolean);
    // gen -1
    var parents = [father, mother].filter(Boolean);
    // gen 0
    var focusRow = [self, spouse].filter(Boolean);
    // gen 0 lateral
    var sibRow = siblings.slice(0, 8);
    // gen +1
    var childRow = children.slice(0, 12);

    var maxCount = Math.max(top.length, parents.length, focusRow.length + Math.min(sibRow.length, 4), childRow.length, 2);
    var width = Math.max(360, maxCount * (W + gap) + 40);
    var y0 = 20, y1 = 100, y2 = 200, y3 = 300, y4 = 400;
    var height = childRow.length ? 480 : 360;

    function rowX(n, i) {
      var total = n * W + (n - 1) * gap;
      var start = (width - total) / 2;
      return start + i * (W + gap);
    }

    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + " " + height + '">';
    svg += '<text x="16" y="14" fill="#c9a227" font-size="11">Hourglass preview · ' + dir.length + " in directory · read-only</text>";

    // connectors focus to parents
    if (self) {
      var fx = rowX(focusRow.length || 1, 0) + W / 2;
      var fy = y2;
      parents.forEach(function (p, i) {
        var px = rowX(parents.length, i) + W / 2;
        svg += line(px, y1 + H, fx, fy);
      });
      children.forEach(function (c, i) {
        var cx = rowX(childRow.length, i) + W / 2;
        svg += line(fx, fy + H, cx, y4);
      });
      if (spouse && focusRow.length > 1) {
        svg += line(rowX(2, 0) + W, y2 + H / 2, rowX(2, 1), y2 + H / 2);
      }
    }
    top.forEach(function (p, i) {
      svg += nodeBox(rowX(top.length, i), y0, W, H, p, false);
    });
    // parent links to grandparents (simple)
    if (father && (pgf || pgm)) {
      var fxi = parents.indexOf(father);
      var fx2 = rowX(parents.length, Math.max(0, fxi)) + W / 2;
      [pgf, pgm].filter(Boolean).forEach(function (g) {
        var gi = top.indexOf(g);
        if (gi >= 0) svg += line(rowX(top.length, gi) + W / 2, y0 + H, fx2, y1);
      });
    }
    if (mother && (mgf || mgm)) {
      var mxi = parents.indexOf(mother);
      var mx2 = rowX(parents.length, Math.max(0, mxi)) + W / 2;
      [mgf, mgm].filter(Boolean).forEach(function (g) {
        var gi = top.indexOf(g);
        if (gi >= 0) svg += line(rowX(top.length, gi) + W / 2, y0 + H, mx2, y1);
      });
    }

    parents.forEach(function (p, i) {
      svg += nodeBox(rowX(parents.length, i), y1, W, H, p, false);
    });
    focusRow.forEach(function (p, i) {
      svg += nodeBox(rowX(focusRow.length, i), y2, W, H, p, i === 0);
    });
    // siblings row under focus slightly offset
    if (sibRow.length) {
      sibRow.forEach(function (p, i) {
        svg += nodeBox(rowX(sibRow.length, i), y3, W, H, p, false);
      });
      if (self) {
        var sx = rowX(focusRow.length || 1, 0) + W / 2;
        sibRow.forEach(function (p, i) {
          svg += line(sx, y2 + H, rowX(sibRow.length, i) + W / 2, y3);
        });
      }
    }
    childRow.forEach(function (p, i) {
      svg += nodeBox(rowX(childRow.length, i), y4, W, H, p, false);
    });

    if (!self && !dir.length) {
      svg += '<text x="' + width / 2 + '" y="200" text-anchor="middle" fill="#a8c4b8" font-size="14">No members yet — import registry, fill slots, or Pull names from tree</text>';
    }
    svg += "</svg>";
    wrap.innerHTML = svg;
    var meta = $("uft-chart-meta");
    if (meta) {
      meta.textContent =
        dir.length + " members · edges " + buildEdgesFromSlots().length +
        " · Topola-inspired hourglass (SVG, on-device, no network required)";
    }
  }

  function injectChartPanel() {
    if ($("uft-chart-panel")) {
      paintChart();
      return;
    }
    ensureChartCss();
    var panel = d.createElement("section");
    panel.id = "uft-chart-panel";
    panel.setAttribute("data-build-seal", "AMANA-TREE-CHART-20261225");
    panel.innerHTML =
      '<p style="font-size:0.7rem;letter-spacing:0.06em;text-transform:uppercase;color:#c9a227;margin:0">Chart preview · read-only</p>' +
      "<h2>Hourglass pedigree (Topola-inspired)</h2>" +
      '<p class="sub">Maps directory + slot edges into a classic focus-centered chart. Editable flip cards stay the source of truth. Educational only.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin:0.35rem 0">' +
      '<button type="button" id="uft-chart-refresh" style="font-size:0.75rem;font-weight:700;padding:0.3rem 0.65rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.4);color:inherit;cursor:pointer">↻ Refresh chart</button>' +
      '<button type="button" id="uft-chart-hydrate" style="font-size:0.75rem;font-weight:700;padding:0.3rem 0.65rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.4);color:inherit;cursor:pointer">💧 Hydrate registry from tree</button>' +
      "</div>" +
      '<p id="uft-chart-meta" class="sub"></p>' +
      '<div id="uft-chart-svg-wrap"></div>';
    var vp = $("uft-viewport") || $("uft-workspace");
    if (vp && vp.parentNode) vp.parentNode.insertBefore(panel, vp.nextSibling);
    else {
      var main = d.querySelector("main") || d.body;
      main.appendChild(panel);
    }
    $("uft-chart-refresh").addEventListener("click", paintChart);
    $("uft-chart-hydrate").addEventListener("click", function () {
      var dir = directory();
      saveList(REG_KEY, dir);
      status("Hydrated registry: " + dir.length + " members from tree/slots/cards");
      paintChart();
    });
    paintChart();
  }

  /* ---------- Vitals (fixed empty list) ---------- */
  var activePop = null;
  function closePop() {
    if (activePop && activePop.parentNode) activePop.parentNode.removeChild(activePop);
    activePop = null;
  }
  function openVitalsPill() {
    ensureChartCss();
    closePop();
    var dir = directory();
    var pop = d.createElement("div");
    pop.className = "uft-hk-pop";
    pop.style.width = "340px";
    pop.innerHTML = '<div class="hd">Vitals for member cards · ' + dir.length + " found</div>";
    var search = d.createElement("input");
    search.type = "search";
    search.placeholder = "Find member…";
    pop.appendChild(search);
    var form = d.createElement("div");
    form.style.padding = "0.5rem";
    form.innerHTML =
      '<label style="font-size:0.75rem">Member</label><select id="hk-vit-name" style="width:100%;margin:0.2rem 0 0.4rem;padding:0.35rem;border-radius:8px;background:#0a1210;color:inherit;border:1px solid rgba(212,180,90,0.3)"></select>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.35rem">' +
      '<div><label style="font-size:0.72rem">Living</label><select id="hk-vit-living" style="width:100%;padding:0.3rem;border-radius:8px;background:#0a1210;color:inherit;border:1px solid rgba(212,180,90,0.3)"><option value="living">Living</option><option value="deceased">Deceased</option><option value="unknown">Unknown</option></select></div>' +
      '<div><label style="font-size:0.72rem">Gender</label><select id="hk-vit-gender" style="width:100%;padding:0.3rem;border-radius:8px;background:#0a1210;color:inherit;border:1px solid rgba(212,180,90,0.3)"><option value="">—</option><option value="male">Male</option><option value="female">Female</option></select></div>' +
      '<div><label style="font-size:0.72rem">Age / year</label><input id="hk-vit-age" style="width:100%;padding:0.3rem;border-radius:8px;background:#0a1210;color:inherit;border:1px solid rgba(212,180,90,0.3)"/></div>' +
      '<div><label style="font-size:0.72rem">Role</label><input id="hk-vit-role" style="width:100%;padding:0.3rem;border-radius:8px;background:#0a1210;color:inherit;border:1px solid rgba(212,180,90,0.3)" placeholder="child, spouse…"/></div></div>' +
      '<button type="button" id="hk-vit-save" style="margin-top:0.5rem;width:100%;padding:0.45rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.45);color:inherit;font-weight:700;cursor:pointer">Save vitals to registry</button>';
    pop.appendChild(form);
    var sel = form.querySelector("#hk-vit-name");
    function fillNames(q) {
      q = String(q || "").toLowerCase();
      sel.innerHTML = "";
      dir.forEach(function (m) {
        if (q && m.name.toLowerCase().indexOf(q) < 0 && (m.role || "").indexOf(q) < 0) return;
        var o = d.createElement("option");
        o.value = m.name;
        o.textContent = m.name + (m.role ? " · " + m.role : "");
        sel.appendChild(o);
      });
      if (!sel.options.length) {
        var o = d.createElement("option");
        o.value = "";
        o.textContent = dir.length ? "No match" : "No members — hydrate from tree first";
        sel.appendChild(o);
      }
    }
    fillNames("");
    search.addEventListener("input", function () { fillNames(search.value); });
    sel.addEventListener("change", function () {
      var m = dir.filter(function (x) { return x.name === sel.value; })[0];
      if (!m) return;
      form.querySelector("#hk-vit-living").value = m.living === "unknown" ? "living" : m.living;
      form.querySelector("#hk-vit-gender").value = m.gender || "";
      form.querySelector("#hk-vit-age").value = m.age || "";
      form.querySelector("#hk-vit-role").value = m.role || "";
    });
    if (sel.value) sel.dispatchEvent(new Event("change"));
    form.querySelector("#hk-vit-save").addEventListener("click", function () {
      var name = sel.value;
      if (!name) return;
      var list = loadList(REG_KEY);
      var found = false;
      list.forEach(function (m) {
        if (m.name.toLowerCase() === name.toLowerCase()) {
          m.living = form.querySelector("#hk-vit-living").value;
          m.gender = form.querySelector("#hk-vit-gender").value;
          m.age = form.querySelector("#hk-vit-age").value;
          m.role = form.querySelector("#hk-vit-role").value || m.role;
          found = true;
        }
      });
      if (!found) {
        list.push({
          name: name,
          living: form.querySelector("#hk-vit-living").value,
          gender: form.querySelector("#hk-vit-gender").value,
          age: form.querySelector("#hk-vit-age").value,
          role: form.querySelector("#hk-vit-role").value,
          phone: "", city: "", note: ""
        });
      }
      saveList(REG_KEY, list);
      status("Vitals saved · " + name);
      closePop();
      paintChart();
    });
    pop.style.left = "12px";
    pop.style.top = "72px";
    d.body.appendChild(pop);
    activePop = pop;
    search.focus();
  }

  function dietRegistryPills() {
    var triggers = $$(".amana-reg-trigger");
    var seen = [];
    triggers.forEach(function (btn) {
      var section = btn.closest(".amana-card, section, details, form") || btn.parentElement;
      var key = section || btn;
      if (seen.indexOf(key) >= 0) {
        btn.setAttribute("data-hk-deduped", "1");
      } else {
        seen.push(key);
        btn.textContent = "🔎 Registry";
      }
    });
  }

  function injectToolbar() {
    if ($("uft-hk-bar")) return;
    ensureChartCss();
    var bar = d.createElement("div");
    bar.id = "uft-hk-bar";
    bar.className = "uft-hk-bar";
    bar.innerHTML =
      '<button type="button" id="hk-auto">⚡ Auto-build all</button>' +
      '<button type="button" id="hk-hydrate">💧 Hydrate registry</button>' +
      '<button type="button" id="hk-dedupe">🧹 Dedupe / save</button>' +
      '<button type="button" id="hk-vitals">💚 Vitals</button>' +
      '<button type="button" id="hk-chart">🕸 Chart</button>' +
      '<button type="button" id="hk-unload" class="warn">⏏ Unload JSON</button>';
    var anchor = $("uft-workspace") || d.querySelector(".amana-card") || d.querySelector("main") || d.body;
    anchor.insertAdjacentElement("afterbegin", bar);
    $("hk-auto").addEventListener("click", autoBuildAll);
    $("hk-hydrate").addEventListener("click", function () {
      var dir = directory();
      saveList(REG_KEY, dir);
      status("Hydrated registry: " + dir.length);
      paintChart();
    });
    $("hk-dedupe").addEventListener("click", dedupeRegistry);
    $("hk-vitals").addEventListener("click", openVitalsPill);
    $("hk-chart").addEventListener("click", function () {
      injectChartPanel();
      var p = $("uft-chart-panel");
      if (p) p.scrollIntoView({ behavior: "smooth", block: "nearest" });
      paintChart();
    });
    $("hk-unload").addEventListener("click", function () {
      if (w.confirm("Unload imported member-cards JSON? Tree slots & registry stay.")) unloadLoadedJson();
    });
  }

  function patchAutoButtons() {
    $$("button").forEach(function (b) {
      if (/auto-build tree/i.test(b.textContent || "") && !b.dataset.hk6) {
        b.dataset.hk6 = "1";
        b.addEventListener("click", function () { setTimeout(autoBuildAll, 40); });
      }
    });
  }

  d.addEventListener("click", function (e) {
    if (activePop && !activePop.contains(e.target) && !(e.target.closest && e.target.closest("#uft-hk-bar"))) closePop();
  });

  function boot() {
    injectToolbar();
    dietRegistryPills();
    injectChartPanel();
    patchAutoButtons();
    // If registry empty but tree has names, soft-status hint
    var dir = directory();
    if (dir.length && loadList(REG_KEY).length === 0) {
      status("HK6: " + dir.length + " visible in tree — tap Hydrate registry to save");
    }
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 600);
  setTimeout(function () { dietRegistryPills(); paintChart(); }, 1500);

  w.ClarityAmanaTreeHK = {
    directory: directory,
    autoBuildAll: autoBuildAll,
    paintChart: paintChart,
    dedupeRegistry: dedupeRegistry,
    seal: "AMANA-TREE-HK6-20261225"
  };
})(window, document);

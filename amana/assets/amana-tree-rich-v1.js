/*! amana-tree-rich-v1 · AMANA-TREE-RICH-20261224
 * Multi-source import · registry filters · age/living icons on pedigree cards
 * Educational only — not a fatwa · not a legal pedigree
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_RICH_V1__ === "20261224") return;
  w.__AMANA_TREE_RICH_V1__ = "20261224";

  var TREE_KEY = "clarity_uft_tree_v1";
  var REG_KEY = "clarity_uft_registry_v1";
  var LEGACY_KEY = "clarity_user_family_tree_v1";
  var CARDS_KEY = "clarity_uft_member_cards_v1";
  var HEIRS_KEY = "clarity_amana_heirs_v1";
  var FIQH_KEY = "clarity_amana_fiqh_outline_v1";
  var zoom = 1;

  var FIELD_IDS = [
    "uft-self", "uft-spouse", "uft-father", "uft-mother",
    "uft-pgf", "uft-pgm", "uft-mgf", "uft-mgm",
    "uft-siblings", "uft-children", "uft-grandchildren"
  ];

  function $(id) { return d.getElementById(id); }
  function status(t) { var el = $("uft-status"); if (el) el.textContent = t || ""; }
  function ioStatus(t) { var el = $("uft-io-status"); if (el) el.textContent = t || ""; }
  function splitNames(s) {
    return String(s || "").split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function initials(name) {
    var p = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!p.length) return "?";
    if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
    return (p[0][0] + p[p.length - 1][0]).toUpperCase();
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function normLiving(v) {
    v = String(v || "").toLowerCase().trim();
    if (/dead|deceas|passed|late|marhum|marhūm|وفاة|متوف/.test(v)) return "deceased";
    if (/live|alive|hayy|حي|living/.test(v)) return "living";
    if (!v || v === "unknown") return "unknown";
    return v === "deceased" || v === "living" ? v : "unknown";
  }

  function collectTree() {
    var o = {};
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      o[id] = el ? el.value : "";
    });
    return o;
  }

  function applyTree(o) {
    if (!o) return;
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      if (!el) return;
      if (o[id] != null && o[id] !== "") { el.value = o[id]; return; }
      var short = id.replace(/^uft-/, "");
      if (o[short] != null && o[short] !== "") el.value = Array.isArray(o[short]) ? o[short].join(", ") : o[short];
    });
    // common legacy shapes
    if (o.self && $("uft-self") && !$("uft-self").value) $("uft-self").value = o.self;
    if (o.focus && $("uft-self") && !$("uft-self").value) $("uft-self").value = o.focus;
    if (o.father && $("uft-father") && !$("uft-father").value) $("uft-father").value = o.father;
    if (o.mother && $("uft-mother") && !$("uft-mother").value) $("uft-mother").value = o.mother;
    if (o.spouse && $("uft-spouse") && !$("uft-spouse").value) $("uft-spouse").value = o.spouse;
    if (Array.isArray(o.children) && $("uft-children") && !$("uft-children").value)
      $("uft-children").value = o.children.join(", ");
    if (Array.isArray(o.siblings) && $("uft-siblings") && !$("uft-siblings").value)
      $("uft-siblings").value = o.siblings.join(", ");
  }

  function loadTree() {
    try {
      var raw = localStorage.getItem(TREE_KEY);
      if (raw) return JSON.parse(raw);
      raw = localStorage.getItem(LEGACY_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function saveTree() {
    var o = collectTree();
    o.savedAt = new Date().toISOString();
    o.registry = loadReg();
    try {
      localStorage.setItem(TREE_KEY, JSON.stringify(o));
      try { localStorage.setItem(LEGACY_KEY, JSON.stringify(o)); } catch (e2) {}
      status("Saved on this device · " + new Date().toLocaleString());
      return true;
    } catch (e) { status("Could not save."); return false; }
  }

  function loadReg() {
    try {
      var raw = localStorage.getItem(REG_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        return (Array.isArray(o) ? o : (o.members || [])).map(normalizeMember);
      }
      var t = loadTree();
      if (t && Array.isArray(t.registry)) return t.registry.map(normalizeMember);
    } catch (e) {}
    return [];
  }
  function normalizeMember(m) {
    m = m || {};
    return {
      name: String(m.name || m.fullname || m.n || "").trim(),
      role: String(m.role || m.relation || m.gen || "").trim(),
      phone: String(m.phone || m.whatsapp || "").trim(),
      city: String(m.city || m.place || "").trim(),
      note: String(m.note || m.notes || "").trim(),
      age: String(m.age || m.year || m.yob || m.born || "").trim(),
      living: normLiving(m.living || m.status || m.vital || "unknown")
    };
  }
  function saveReg(list) {
    try { localStorage.setItem(REG_KEY, JSON.stringify(list)); return true; }
    catch (e) { return false; }
  }

  function regIndex() {
    var map = {};
    loadReg().forEach(function (m) {
      if (!m.name) return;
      map[m.name.toLowerCase()] = m;
    });
    return map;
  }

  function iconsFor(name) {
    var m = regIndex()[String(name || "").toLowerCase()];
    if (!m) return "";
    var bits = [];
    if (m.living === "living") bits.push('<span title="Living">💚</span>');
    else if (m.living === "deceased") bits.push('<span title="Deceased">🖤</span>');
    if (m.age) bits.push('<span title="Age/year">🎂 ' + esc(m.age) + "</span>");
    return bits.length ? '<div class="icons">' + bits.join(" ") + "</div>" : "";
  }

  function personCard(name, meta, cls) {
    var livingCls = "";
    var m = regIndex()[String(name || "").toLowerCase()];
    if (m && m.living === "deceased") livingCls = " deceased";
    if (!name) {
      return '<div class="card-p ' + (cls || "") + '" style="opacity:.4"><div class="av">·</div><div class="nm">—</div></div>';
    }
    return '<div class="card-p ' + (cls || "") + livingCls + '"><div class="av">' + esc(initials(name)) +
      '</div><div class="nm">' + esc(name) + '</div>' +
      (meta ? '<div class="meta">' + esc(meta) + '</div>' : '') +
      iconsFor(name) + '</div>';
  }

  function paint() {
    var t = collectTree();
    var self = (t["uft-self"] || "").trim() || "You";
    var host = $("uft-pedigree");
    if (!host) return;
    var hh = '<div class="hh gen" aria-label="Household">' +
      personCard(t["uft-spouse"], "Spouse", "") +
      splitNames(t["uft-siblings"]).slice(0, 8).map(function (n) { return personCard(n, "Sibling", ""); }).join("") +
      splitNames(t["uft-children"]).slice(0, 10).map(function (n) { return personCard(n, "Child", ""); }).join("") +
      splitNames(t["uft-grandchildren"]).slice(0, 8).map(function (n) { return personCard(n, "Grandchild", ""); }).join("") +
      "</div>";
    var focus = '<div class="gen">' + personCard(self, "Focus", "focus") + "</div>";
    var parents = '<div class="gen">' + personCard(t["uft-father"], "Father", "pat") + personCard(t["uft-mother"], "Mother", "mat") + "</div>";
    var gp = '<div class="gen">' +
      personCard(t["uft-pgf"], "Paternal GF", "pat") + personCard(t["uft-pgm"], "Paternal GM", "pat") +
      personCard(t["uft-mgf"], "Maternal GF", "mat") + personCard(t["uft-mgm"], "Maternal GM", "mat") + "</div>";
    host.innerHTML = gp + parents + focus + hh;
    applyZoom();
    status("Pedigree painted · zoom " + Math.round(zoom * 100) + "%.");
  }

  function applyZoom() {
    var ped = $("uft-pedigree");
    if (ped) ped.style.transform = "scale(" + zoom + ")";
    var z = $("uft-zoom-reset");
    if (z) z.textContent = Math.round(zoom * 100) + "%";
  }
  function setSkin(name) {
    var vp = $("uft-viewport");
    if (vp) vp.setAttribute("data-skin", name || "green");
  }

  function pack() {
    return {
      version: 2,
      kind: "clarity-uft-pack",
      at: new Date().toISOString(),
      tree: collectTree(),
      registry: loadReg()
    };
  }

  function download(filename, mime, text) {
    try {
      var blob = new Blob([text], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = d.createElement("a");
      a.href = url; a.download = filename; a.style.display = "none";
      d.body.appendChild(a); a.click();
      setTimeout(function () { try { URL.revokeObjectURL(url); a.remove(); } catch (e) {} }, 400);
      return true;
    } catch (e) { return false; }
  }

  function downloadJson() {
    if (download("clarity-family-tree-pack.json", "application/json", JSON.stringify(pack(), null, 2)))
      ioStatus("JSON pack downloaded · tree + registry (age/living).");
  }

  function downloadCsv() {
    var rows = [["section", "role", "name", "living", "age", "phone", "city", "note"]];
    var t = collectTree();
    FIELD_IDS.forEach(function (id) {
      var role = id.replace(/^uft-/, "");
      if (/siblings|children|grandchildren/.test(id)) {
        splitNames(t[id]).forEach(function (n) { rows.push(["tree", role, n, "", "", "", "", ""]); });
      } else if (t[id]) rows.push(["tree", role, t[id], "", "", "", "", ""]);
    });
    loadReg().forEach(function (m) {
      rows.push(["registry", m.role, m.name, m.living, m.age, m.phone, m.city, m.note]);
    });
    var csv = "\ufeff" + rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\n");
    if (download("clarity-family-tree.csv", "text/csv;charset=utf-8", csv)) ioStatus("CSV downloaded.");
  }

  function snapshotPng() {
    var ped = $("uft-pedigree");
    if (!ped) return;
    try {
      var wdt = Math.max(ped.scrollWidth, 900), hgt = Math.max(ped.scrollHeight, 400);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + wdt + '" height="' + hgt + '">' +
        '<foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="background:#0a1410;color:#e8f0ec;font-family:system-ui;padding:16px">' +
        ped.innerHTML + "</div></foreignObject></svg>";
      var url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      var img = new Image();
      img.onload = function () {
        try {
          var c = d.createElement("canvas"); c.width = wdt; c.height = hgt;
          var ctx = c.getContext("2d"); ctx.fillStyle = "#0a1410"; ctx.fillRect(0, 0, wdt, hgt); ctx.drawImage(img, 0, 0);
          c.toBlob(function (blob) {
            if (!blob) { ioStatus("PNG unavailable — use JSON."); return; }
            var a = d.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "clarity-pedigree-snapshot.png"; a.click();
            ioStatus("PNG snapshot downloaded.");
          });
        } catch (e) { ioStatus("PNG limited — use JSON pack."); }
        URL.revokeObjectURL(url);
      };
      img.onerror = function () { ioStatus("PNG failed — use JSON."); URL.revokeObjectURL(url); };
      img.src = url;
    } catch (e) { ioStatus("PNG not supported — use JSON."); }
  }

  function mergeReg(list) {
    var cur = loadReg();
    (list || []).forEach(function (m) {
      m = normalizeMember(m);
      if (!m.name) return;
      var key = (m.name + "|" + (m.role || "")).toLowerCase();
      var found = -1;
      for (var i = 0; i < cur.length; i++) {
        if ((cur[i].name + "|" + (cur[i].role || "")).toLowerCase() === key) { found = i; break; }
      }
      if (found >= 0) cur[found] = Object.assign({}, cur[found], m);
      else cur.push(m);
    });
    saveReg(cur);
  }

  function importJsonFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || "{}"));
        var tree = data.tree || data;
        var reg = data.registry || data.members || tree.registry || [];
        applyTree(tree);
        if (Array.isArray(reg)) mergeReg(reg);
        saveTree(); paint(); paintReg();
        ioStatus("JSON loaded · " + (file.name || "file"));
      } catch (e) { ioStatus("Invalid JSON."); }
    };
    reader.readAsText(file);
  }

  function importCsvFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var text = String(reader.result || "").replace(/^\ufeff/, "");
        var lines = text.split(/\r?\n/).filter(Boolean);
        if (lines.length < 2) { ioStatus("CSV empty."); return; }
        var headers = lines[0].split(",").map(function (h) { return h.replace(/^"|"$/g, "").toLowerCase().trim(); });
        var members = [];
        for (var i = 1; i < lines.length; i++) {
          var cols = lines[i].match(/("([^"]|"")*"|[^,]*)/g) || [];
          cols = cols.map(function (c) { return c.replace(/^"|"$/g, "").replace(/""/g, '"').trim(); });
          var row = {};
          headers.forEach(function (h, j) { row[h] = cols[j] || ""; });
          var name = row.name || row.fullname || "";
          if (!name) continue;
          var section = (row.section || "").toLowerCase();
          var role = row.role || row.relation || "";
          if (section === "tree" || FIELD_IDS.indexOf("uft-" + role) >= 0) {
            var id = "uft-" + role.replace(/\s+/g, "");
            // map common roles
            var map = { self: "uft-self", focus: "uft-self", father: "uft-father", mother: "uft-mother", spouse: "uft-spouse",
              siblings: "uft-siblings", children: "uft-children", grandchildren: "uft-grandchildren",
              pgf: "uft-pgf", pgm: "uft-pgm", mgf: "uft-mgf", mgm: "uft-mgm" };
            id = map[role] || map[role.replace(/^uft-/, "")] || null;
            if (id && $(id)) {
              if (/siblings|children|grandchildren/.test(id)) {
                var prev = $(id).value; $(id).value = prev ? prev + ", " + name : name;
              } else if (!$(id).value) $(id).value = name;
            }
          }
          members.push({
            name: name, role: role, living: row.living || row.status || "", age: row.age || row.year || "",
            phone: row.phone || "", city: row.city || "", note: row.note || ""
          });
        }
        mergeReg(members);
        saveTree(); paint(); paintReg();
        ioStatus("CSV imported · " + members.length + " rows merged.");
      } catch (e) { ioStatus("CSV parse failed."); }
    };
    reader.readAsText(file);
  }

  function importLegacy() {
    try {
      var raw = localStorage.getItem(LEGACY_KEY) || localStorage.getItem(TREE_KEY);
      if (!raw) { ioStatus("No legacy UFT key on this device."); return 0; }
      var o = JSON.parse(raw);
      applyTree(o);
      if (Array.isArray(o.registry)) mergeReg(o.registry);
      saveTree(); paint(); paintReg();
      ioStatus("Legacy UFT imported.");
      return 1;
    } catch (e) { ioStatus("Legacy import failed."); return 0; }
  }

  function importCards() {
    try {
      var raw = localStorage.getItem(CARDS_KEY);
      if (!raw) { ioStatus("No member cards key found."); return 0; }
      var o = JSON.parse(raw);
      var list = Array.isArray(o) ? o : (o.cards || o.members || []);
      mergeReg(list);
      // try assign focus if empty
      if (list[0] && $("uft-self") && !$("uft-self").value) $("uft-self").value = list[0].name || list[0].fullname || "";
      saveTree(); paint(); paintReg();
      ioStatus("Member cards imported · " + list.length);
      return list.length;
    } catch (e) { ioStatus("Cards import failed."); return 0; }
  }

  function importHeirs() {
    try {
      var raw = localStorage.getItem(HEIRS_KEY);
      if (!raw) { ioStatus("No Heirs data on this device."); return 0; }
      var h = JSON.parse(raw);
      if (h["ahr-fullname"] && $("uft-self") && !$("uft-self").value) $("uft-self").value = h["ahr-fullname"];
      if (h["ahr-spouse"] && $("uft-spouse")) $("uft-spouse").value = h["ahr-spouse"];
      if (h["ahr-children"] && $("uft-children")) $("uft-children").value = h["ahr-children"];
      if (h["ahr-siblings"] && $("uft-siblings")) $("uft-siblings").value = h["ahr-siblings"];
      if (h["ahr-parents"] && $("uft-father") && !$("uft-father").value) {
        var parts = String(h["ahr-parents"]).split(/[,&/]+/).map(function (x) { return x.trim(); }).filter(Boolean);
        if (parts[0]) $("uft-father").value = parts[0];
        if (parts[1] && $("uft-mother") && !$("uft-mother").value) $("uft-mother").value = parts[1];
      }
      var mem = [];
      ["ahr-fullname", "ahr-spouse", "ahr-parents", "ahr-children", "ahr-siblings", "ahr-other-heirs"].forEach(function (k) {
        splitNames(h[k] || "").forEach(function (n) {
          mem.push({ name: n, role: k.replace("ahr-", ""), living: "unknown" });
        });
      });
      mergeReg(mem);
      saveTree(); paint(); paintReg();
      ioStatus("Heirs outline imported.");
      return 1;
    } catch (e) { ioStatus("Heirs import failed."); return 0; }
  }

  function importFiqh() {
    try {
      var raw = localStorage.getItem(FIQH_KEY);
      if (!raw) { ioStatus("No Farāʾiḍ outline on this device."); return 0; }
      var o = JSON.parse(raw);
      applyTree({
        "uft-self": o.focus || o.self,
        "uft-spouse": o.spouse,
        "uft-father": o.father,
        "uft-mother": o.mother,
        "uft-children": (o.children || []).join(", "),
        "uft-siblings": (o.siblings || []).join(", "),
        "uft-grandchildren": (o.grandchildren || []).join(", "),
        "uft-pgf": (o.paternal_grandparents || [])[0],
        "uft-pgm": (o.paternal_grandparents || [])[1],
        "uft-mgf": (o.maternal_grandparents || [])[0],
        "uft-mgm": (o.maternal_grandparents || [])[1]
      });
      saveTree(); paint(); paintReg();
      ioStatus("Farāʾiḍ outline imported.");
      return 1;
    } catch (e) { ioStatus("Fiqh import failed."); return 0; }
  }

  function importAll() {
    var n = 0;
    n += importLegacy() ? 1 : 0;
    n += importCards() > 0 ? 1 : 0;
    n += importHeirs() ? 1 : 0;
    n += importFiqh() ? 1 : 0;
    ioStatus("Import all sources finished · " + n + " source(s) applied.");
    paint(); paintReg();
  }

  function clearAll(fresh) {
    FIELD_IDS.forEach(function (id) { var el = $(id); if (el) el.value = ""; });
    if (!fresh) saveReg([]);
    try {
      localStorage.removeItem(TREE_KEY);
      if (!fresh) localStorage.removeItem(REG_KEY);
    } catch (e) {}
    paint(); paintReg();
    ioStatus(fresh ? "Fresh tree." : "Cleared tree + registry.");
  }

  function filteredReg() {
    var q = (($("flt-q") || {}).value || "").trim().toLowerCase();
    var role = (($("flt-role") || {}).value || "").trim().toLowerCase();
    var living = (($("flt-living") || {}).value || "").trim().toLowerCase();
    return loadReg().filter(function (m) {
      if (role && String(m.role || "").toLowerCase() !== role) return false;
      if (living && m.living !== living) return false;
      if (!q) return true;
      return [m.name, m.role, m.phone, m.city, m.note, m.age].join(" ").toLowerCase().indexOf(q) >= 0;
    });
  }

  function fillRoleFilter() {
    var sel = $("flt-role");
    if (!sel) return;
    var roles = {};
    loadReg().forEach(function (m) { if (m.role) roles[m.role] = true; });
    var cur = sel.value;
    sel.innerHTML = '<option value="">All roles</option>';
    Object.keys(roles).sort().forEach(function (r) {
      sel.innerHTML += '<option value="' + esc(r) + '">' + esc(r) + "</option>";
    });
    sel.value = cur;
  }

  function paintReg() {
    fillRoleFilter();
    var host = $("reg-table-host");
    if (!host) return;
    var list = filteredReg();
    if (!list.length) {
      host.innerHTML = "<p class='hint'>No members match filters · Pull from tree or import sources.</p>";
      return;
    }
    var html = "<table><thead><tr><th></th><th>Name</th><th>Role</th><th>Living</th><th>Age/yr</th><th>Phone</th><th>City</th><th></th></tr></thead><tbody>";
    list.forEach(function (m) {
      var ic = (m.living === "living" ? "💚" : m.living === "deceased" ? "🖤" : "⚪") +
        (m.age ? " 🎂" : "");
      html += "<tr><td>" + ic + "</td><td>" + esc(m.name) + "</td><td>" + esc(m.role) +
        "</td><td>" + esc(m.living) + "</td><td>" + esc(m.age) + "</td><td>" + esc(m.phone) +
        "</td><td>" + esc(m.city) +
        "</td><td><button type='button' class='btn soft' data-reg-del='" + esc(m.name) + "|" + esc(m.role) + "'>Remove</button></td></tr>";
    });
    html += "</tbody></table>";
    host.innerHTML = html;
  }

  function upsertMember(m) {
    m = normalizeMember(m);
    if (!m.name) return;
    var cur = loadReg();
    var key = (m.name + "|" + (m.role || "")).toLowerCase();
    var found = -1;
    for (var i = 0; i < cur.length; i++) {
      if ((cur[i].name + "|" + (cur[i].role || "")).toLowerCase() === key) { found = i; break; }
    }
    if (found >= 0) cur[found] = Object.assign({}, cur[found], m);
    else cur.push(m);
    saveReg(cur);
    paintReg();
    paint();
  }

  function pullFromTree() {
    var t = collectTree();
    var pairs = [
      [t["uft-self"], "focus"], [t["uft-spouse"], "spouse"],
      [t["uft-father"], "father"], [t["uft-mother"], "mother"],
      [t["uft-pgf"], "paternal grandfather"], [t["uft-pgm"], "paternal grandmother"],
      [t["uft-mgf"], "maternal grandfather"], [t["uft-mgm"], "maternal grandmother"]
    ];
    splitNames(t["uft-siblings"]).forEach(function (n) { pairs.push([n, "sibling"]); });
    splitNames(t["uft-children"]).forEach(function (n) { pairs.push([n, "child"]); });
    splitNames(t["uft-grandchildren"]).forEach(function (n) { pairs.push([n, "grandchild"]); });
    var n = 0;
    pairs.forEach(function (p) {
      if (!p[0]) return;
      upsertMember({ name: p[0], role: p[1], living: "unknown" });
      n++;
    });
    status("Pulled " + n + " name(s) into registry.");
  }

  function sendToFiqh() {
    var t = collectTree();
    var outline = {
      at: new Date().toISOString(),
      focus: t["uft-self"] || "", spouse: t["uft-spouse"] || "",
      father: t["uft-father"] || "", mother: t["uft-mother"] || "",
      children: splitNames(t["uft-children"]), siblings: splitNames(t["uft-siblings"]),
      paternal_grandparents: [t["uft-pgf"], t["uft-pgm"]].filter(Boolean),
      maternal_grandparents: [t["uft-mgf"], t["uft-mgm"]].filter(Boolean),
      grandchildren: splitNames(t["uft-grandchildren"]),
      registry: loadReg()
    };
    try { localStorage.setItem(FIQH_KEY, JSON.stringify(outline)); } catch (e) {}
    try {
      var h = {};
      try { h = JSON.parse(localStorage.getItem(HEIRS_KEY) || "{}"); } catch (e2) {}
      if (outline.spouse) h["ahr-spouse"] = outline.spouse;
      if (outline.children.length) h["ahr-children"] = outline.children.join(", ");
      var parents = [outline.father, outline.mother].filter(Boolean).join(", ");
      if (parents) h["ahr-parents"] = parents;
      if (outline.siblings.length) h["ahr-siblings"] = outline.siblings.join(", ");
      if (outline.focus) h["ahr-fullname"] = h["ahr-fullname"] || outline.focus;
      localStorage.setItem(HEIRS_KEY, JSON.stringify(h));
    } catch (e3) {}
    status("Outline sent to Farāʾiḍ + Heirs.");
  }

  function wire() {
    $("uft-paint") && $("uft-paint").addEventListener("click", paint);
    $("uft-save") && $("uft-save").addEventListener("click", function () { saveTree(); paint(); });
    $("uft-zoom-in") && $("uft-zoom-in").addEventListener("click", function () { zoom = Math.min(1.8, zoom + 0.1); applyZoom(); });
    $("uft-zoom-out") && $("uft-zoom-out").addEventListener("click", function () { zoom = Math.max(0.55, zoom - 0.1); applyZoom(); });
    $("uft-zoom-reset") && $("uft-zoom-reset").addEventListener("click", function () { zoom = 1; applyZoom(); });
    d.querySelectorAll("[data-skin]").forEach(function (btn) {
      btn.addEventListener("click", function () { setSkin(btn.getAttribute("data-skin")); });
    });
    $("uft-dl-json") && $("uft-dl-json").addEventListener("click", downloadJson);
    $("uft-dl-csv") && $("uft-dl-csv").addEventListener("click", downloadCsv);
    $("uft-dl-png") && $("uft-dl-png").addEventListener("click", snapshotPng);
    $("uft-upload-json") && $("uft-upload-json").addEventListener("change", function (ev) {
      importJsonFile(ev.target.files && ev.target.files[0]); ev.target.value = "";
    });
    $("uft-upload-csv") && $("uft-upload-csv").addEventListener("change", function (ev) {
      importCsvFile(ev.target.files && ev.target.files[0]); ev.target.value = "";
    });
    $("imp-legacy") && $("imp-legacy").addEventListener("click", importLegacy);
    $("imp-cards") && $("imp-cards").addEventListener("click", importCards);
    $("imp-heirs") && $("imp-heirs").addEventListener("click", importHeirs);
    $("imp-fiqh") && $("imp-fiqh").addEventListener("click", importFiqh);
    $("imp-all") && $("imp-all").addEventListener("click", importAll);
    $("uft-fresh") && $("uft-fresh").addEventListener("click", function () {
      if (w.confirm("Start a fresh tree? Registry can stay.")) clearAll(true);
    });
    $("uft-clear") && $("uft-clear").addEventListener("click", function () {
      if (w.confirm("Clear tree and registry?")) clearAll(false);
    });
    $("uft-to-fiqh") && $("uft-to-fiqh").addEventListener("click", sendToFiqh);
    $("reg-save") && $("reg-save").addEventListener("click", function () {
      var name = (($("reg-name") || {}).value || "").trim();
      if (!name) { status("Enter a name."); return; }
      upsertMember({
        name: name,
        role: (($("reg-role") || {}).value || "").trim(),
        living: (($("reg-living") || {}).value || "unknown"),
        age: (($("reg-age") || {}).value || "").trim(),
        phone: (($("reg-phone") || {}).value || "").trim(),
        city: (($("reg-city") || {}).value || "").trim(),
        note: (($("reg-note") || {}).value || "").trim()
      });
      status("Member saved · icons update on paint.");
    });
    $("reg-pull") && $("reg-pull").addEventListener("click", pullFromTree);
    ["flt-q", "flt-role", "flt-living"].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener("input", paintReg);
      if (el) el.addEventListener("change", paintReg);
    });
    $("flt-clear") && $("flt-clear").addEventListener("click", function () {
      if ($("flt-q")) $("flt-q").value = "";
      if ($("flt-role")) $("flt-role").value = "";
      if ($("flt-living")) $("flt-living").value = "";
      paintReg();
    });
    d.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.getAttribute) return;
      var del = t.getAttribute("data-reg-del");
      if (!del) return;
      var parts = del.split("|");
      saveReg(loadReg().filter(function (m) {
        return !((m.name || "") === parts[0] && (m.role || "") === (parts[1] || ""));
      }));
      paintReg(); paint();
    });
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener("change", paint);
    });
  }

  function boot() {
    var o = loadTree();
    if (o) applyTree(o);
    paint(); paintReg(); wire();
    status("Rich tree hub ready · multi-import · filters · living/age icons.");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAmanaTreeRich = {
    paint: paint, importAll: importAll, pack: pack, seal: "AMANA-TREE-RICH-20261224"
  };
})(window, document);

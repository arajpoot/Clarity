/*! amana-tree-flip-v1 · AMANA-TREE-FLIP-20261224
 * Free pan X/Y · horizontal/vertical layout · 3D flip vital cards
 * Educational only — not a fatwa · not a legal pedigree
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_FLIP_V1__ === "20261224") return;
  w.__AMANA_TREE_FLIP_V1__ = "20261224";

  var TREE_KEY = "clarity_uft_tree_v1";
  var REG_KEY = "clarity_uft_registry_v1";
  var LEGACY_KEY = "clarity_user_family_tree_v1";
  var CARDS_KEY = "clarity_uft_member_cards_v1";
  var HEIRS_KEY = "clarity_amana_heirs_v1";
  var FIQH_KEY = "clarity_amana_fiqh_outline_v1";
  var zoom = 1;
  var layout = "h"; // h | v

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
    o.layout = layout;
    try {
      localStorage.setItem(TREE_KEY, JSON.stringify(o));
      try { localStorage.setItem(LEGACY_KEY, JSON.stringify(o)); } catch (e2) {}
      status("Saved · " + new Date().toLocaleString());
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
      if (m.name) map[m.name.toLowerCase()] = m;
    });
    return map;
  }

  function flipCard(name, meta, cls) {
    if (!name) {
      return '<div class="ghost" aria-hidden="true">—</div>';
    }
    var m = regIndex()[String(name).toLowerCase()] || {};
    var living = m.living || "unknown";
    var dead = living === "deceased" ? " deceased" : "";
    var icons = "";
    if (living === "living") icons += '<span title="Living">💚</span>';
    if (living === "deceased") icons += '<span title="Deceased">🖤</span>';
    if (m.age) icons += '<span title="Age/year">🎂 ' + esc(m.age) + "</span>";
    var back =
      '<div class="bt">' + esc(name) + "</div>" +
      '<div class="rowi">Role: ' + esc(meta || m.role || "—") + "</div>" +
      '<div class="rowi">Status: ' + esc(living) + "</div>" +
      '<div class="rowi">Age / year: ' + esc(m.age || "—") + "</div>" +
      '<div class="rowi">Phone: ' + esc(m.phone || "—") + "</div>" +
      '<div class="rowi">City: ' + esc(m.city || "—") + "</div>" +
      (m.note ? '<div class="rowi">Note: ' + esc(m.note) + "</div>" : "") +
      '<div class="hint-flip">tap to flip back</div>';
    return (
      '<div class="flip ' + (cls || "") + dead + '" data-flip-card="1" role="button" tabindex="0" aria-label="' + esc(name) + ' · flip for vitals">' +
      '<div class="flip-inner">' +
      '<div class="face front">' +
      '<div class="av">' + esc(initials(name)) + "</div>" +
      '<div class="nm">' + esc(name) + "</div>" +
      (meta ? '<div class="meta">' + esc(meta) + "</div>" : "") +
      (icons ? '<div class="icons">' + icons + "</div>" : "") +
      "</div>" +
      '<div class="face back">' + back + "</div>" +
      "</div></div>"
    );
  }

  function applyZoom() {
    var world = $("uft-world");
    if (world) world.style.transform = "scale(" + zoom + ")";
    var z = $("uft-zoom-reset");
    if (z) z.textContent = Math.round(zoom * 100) + "%";
  }

  function paint() {
    var t = collectTree();
    var self = (t["uft-self"] || "").trim() || "You";
    var host = $("uft-pedigree");
    if (!host) return;
    host.className = "pedigree layout-" + layout;

    var hh =
      flipCard(t["uft-spouse"], "Spouse", "") +
      splitNames(t["uft-siblings"]).slice(0, 8).map(function (n) { return flipCard(n, "Sibling", ""); }).join("") +
      splitNames(t["uft-children"]).slice(0, 10).map(function (n) { return flipCard(n, "Child", ""); }).join("") +
      splitNames(t["uft-grandchildren"]).slice(0, 8).map(function (n) { return flipCard(n, "Grandchild", ""); }).join("");

    var focus = flipCard(self, "Focus", "focus");
    var parents = flipCard(t["uft-father"], "Father", "pat") + flipCard(t["uft-mother"], "Mother", "mat");
    var gp =
      flipCard(t["uft-pgf"], "Paternal GF", "pat") +
      flipCard(t["uft-pgm"], "Paternal GM", "pat") +
      flipCard(t["uft-mgf"], "Maternal GF", "mat") +
      flipCard(t["uft-mgm"], "Maternal GM", "mat");

    if (layout === "v") {
      host.innerHTML =
        '<div class="gen" data-gen="gp">' + gp + "</div>" +
        '<div class="gen" data-gen="parents">' + parents + "</div>" +
        '<div class="gen" data-gen="focus">' + focus + "</div>" +
        '<div class="hh gen" data-gen="hh">' + hh + "</div>";
    } else {
      host.innerHTML =
        '<div class="gen" data-gen="gp">' + gp + "</div>" +
        '<div class="gen" data-gen="parents">' + parents + "</div>" +
        '<div class="gen" data-gen="focus">' + focus + "</div>" +
        '<div class="hh gen" data-gen="hh">' + hh + "</div>";
    }
    applyZoom();
    status("Pedigree · layout " + (layout === "v" ? "vertical" : "horizontal") + " · zoom " + Math.round(zoom * 100) + "% · tap cards to flip.");
  }

  function setLayout(mode) {
    layout = mode === "v" ? "v" : "h";
    var bh = $("lay-h"), bv = $("lay-v");
    if (bh) bh.classList.toggle("is-on", layout === "h");
    if (bv) bv.classList.toggle("is-on", layout === "v");
    paint();
  }

  function centerFocus() {
    var vp = $("uft-viewport");
    var focus = vp && vp.querySelector(".flip.focus");
    if (!vp || !focus) return;
    var fr = focus.getBoundingClientRect();
    var vr = vp.getBoundingClientRect();
    var dx = fr.left + fr.width / 2 - (vr.left + vr.width / 2);
    var dy = fr.top + fr.height / 2 - (vr.top + vr.height / 2);
    vp.scrollLeft += dx;
    vp.scrollTop += dy;
    status("Centred on focus.");
  }

  /* Drag-to-pan (works with zoom) */
  function wirePan() {
    var vp = $("uft-viewport");
    if (!vp || vp.__panWired) return;
    vp.__panWired = true;
    var dragging = false, sx = 0, sy = 0, sl = 0, st = 0;
    vp.addEventListener("pointerdown", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-flip-card]")) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      sl = vp.scrollLeft; st = vp.scrollTop;
      try { vp.setPointerCapture(e.pointerId); } catch (err) {}
    });
    vp.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      vp.scrollLeft = sl - (e.clientX - sx);
      vp.scrollTop = st - (e.clientY - sy);
    });
    function end() { dragging = false; }
    vp.addEventListener("pointerup", end);
    vp.addEventListener("pointercancel", end);
  }

  function wireFlips() {
    var host = $("uft-pedigree");
    if (!host || host.__flipWired) return;
    host.__flipWired = true;
    host.addEventListener("click", function (e) {
      var card = e.target && e.target.closest && e.target.closest("[data-flip-card]");
      if (!card) return;
      e.preventDefault();
      card.classList.toggle("is-flipped");
    });
    host.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target && e.target.closest && e.target.closest("[data-flip-card]");
      if (!card) return;
      e.preventDefault();
      card.classList.toggle("is-flipped");
    });
  }

  /* ---- registry / import (same richness as prior) ---- */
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
  function pack() {
    return { version: 2, kind: "clarity-uft-pack", at: new Date().toISOString(), tree: collectTree(), registry: loadReg(), layout: layout };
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
      ioStatus("JSON pack downloaded.");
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
    var world = $("uft-world");
    if (!world) return;
    try {
      var wdt = Math.max(world.scrollWidth, 900), hgt = Math.max(world.scrollHeight, 500);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + wdt + '" height="' + hgt + '">' +
        '<foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="background:#0a1410;color:#e8f0ec;font-family:system-ui;padding:16px">' +
        world.innerHTML + "</div></foreignObject></svg>";
      var url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      var img = new Image();
      img.onload = function () {
        try {
          var c = d.createElement("canvas"); c.width = wdt; c.height = hgt;
          var ctx = c.getContext("2d"); ctx.fillStyle = "#0a1410"; ctx.fillRect(0, 0, wdt, hgt); ctx.drawImage(img, 0, 0);
          c.toBlob(function (blob) {
            if (!blob) { ioStatus("PNG unavailable."); return; }
            var a = d.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "clarity-pedigree-snapshot.png"; a.click();
            ioStatus("PNG downloaded.");
          });
        } catch (e) { ioStatus("PNG limited."); }
        URL.revokeObjectURL(url);
      };
      img.onerror = function () { ioStatus("PNG failed."); URL.revokeObjectURL(url); };
      img.src = url;
    } catch (e) { ioStatus("PNG not supported."); }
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
        if (data.layout) setLayout(data.layout);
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
          members.push({
            name: name, role: row.role || row.relation || "", living: row.living || row.status || "",
            age: row.age || row.year || "", phone: row.phone || "", city: row.city || "", note: row.note || ""
          });
        }
        mergeReg(members);
        saveTree(); paint(); paintReg();
        ioStatus("CSV imported · " + members.length + " rows.");
      } catch (e) { ioStatus("CSV parse failed."); }
    };
    reader.readAsText(file);
  }
  function importLegacy() {
    try {
      var raw = localStorage.getItem(LEGACY_KEY) || localStorage.getItem(TREE_KEY);
      if (!raw) { ioStatus("No legacy key."); return 0; }
      var o = JSON.parse(raw);
      applyTree(o);
      if (Array.isArray(o.registry)) mergeReg(o.registry);
      if (o.layout) setLayout(o.layout);
      saveTree(); paint(); paintReg();
      ioStatus("Legacy UFT imported.");
      return 1;
    } catch (e) { ioStatus("Legacy failed."); return 0; }
  }
  function importCards() {
    try {
      var raw = localStorage.getItem(CARDS_KEY);
      if (!raw) { ioStatus("No member cards key."); return 0; }
      var o = JSON.parse(raw);
      var list = Array.isArray(o) ? o : (o.cards || o.members || []);
      mergeReg(list);
      if (list[0] && $("uft-self") && !$("uft-self").value)
        $("uft-self").value = list[0].name || list[0].fullname || "";
      saveTree(); paint(); paintReg();
      ioStatus("Cards imported · " + list.length);
      return list.length;
    } catch (e) { ioStatus("Cards failed."); return 0; }
  }
  function importHeirs() {
    try {
      var raw = localStorage.getItem(HEIRS_KEY);
      if (!raw) { ioStatus("No Heirs data."); return 0; }
      var h = JSON.parse(raw);
      if (h["ahr-fullname"] && $("uft-self") && !$("uft-self").value) $("uft-self").value = h["ahr-fullname"];
      if (h["ahr-spouse"] && $("uft-spouse")) $("uft-spouse").value = h["ahr-spouse"];
      if (h["ahr-children"] && $("uft-children")) $("uft-children").value = h["ahr-children"];
      if (h["ahr-siblings"] && $("uft-siblings")) $("uft-siblings").value = h["ahr-siblings"];
      if (h["ahr-parents"]) {
        var parts = String(h["ahr-parents"]).split(/[,&/]+/).map(function (x) { return x.trim(); }).filter(Boolean);
        if (parts[0] && $("uft-father") && !$("uft-father").value) $("uft-father").value = parts[0];
        if (parts[1] && $("uft-mother") && !$("uft-mother").value) $("uft-mother").value = parts[1];
      }
      var mem = [];
      ["ahr-fullname", "ahr-spouse", "ahr-parents", "ahr-children", "ahr-siblings", "ahr-other-heirs"].forEach(function (k) {
        splitNames(h[k] || "").forEach(function (n) { mem.push({ name: n, role: k.replace("ahr-", ""), living: "unknown" }); });
      });
      mergeReg(mem);
      saveTree(); paint(); paintReg();
      ioStatus("Heirs imported.");
      return 1;
    } catch (e) { ioStatus("Heirs failed."); return 0; }
  }
  function importFiqh() {
    try {
      var raw = localStorage.getItem(FIQH_KEY);
      if (!raw) { ioStatus("No Farāʾiḍ outline."); return 0; }
      var o = JSON.parse(raw);
      applyTree({
        "uft-self": o.focus || o.self, "uft-spouse": o.spouse, "uft-father": o.father, "uft-mother": o.mother,
        "uft-children": (o.children || []).join(", "), "uft-siblings": (o.siblings || []).join(", "),
        "uft-grandchildren": (o.grandchildren || []).join(", "),
        "uft-pgf": (o.paternal_grandparents || [])[0], "uft-pgm": (o.paternal_grandparents || [])[1],
        "uft-mgf": (o.maternal_grandparents || [])[0], "uft-mgm": (o.maternal_grandparents || [])[1]
      });
      saveTree(); paint(); paintReg();
      ioStatus("Farāʾiḍ outline imported.");
      return 1;
    } catch (e) { ioStatus("Fiqh failed."); return 0; }
  }
  function importAll() {
    var n = 0;
    n += importLegacy() ? 1 : 0;
    n += importCards() > 0 ? 1 : 0;
    n += importHeirs() ? 1 : 0;
    n += importFiqh() ? 1 : 0;
    ioStatus("Import all · " + n + " source(s).");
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
    ioStatus(fresh ? "Fresh tree." : "Cleared.");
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
    var roles = {}, cur = sel.value;
    loadReg().forEach(function (m) { if (m.role) roles[m.role] = true; });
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
      host.innerHTML = "<p class='hint'>No members match · Pull from tree or import.</p>";
      return;
    }
    var html = "<table><thead><tr><th></th><th>Name</th><th>Role</th><th>Living</th><th>Age</th><th>Phone</th><th>City</th><th></th></tr></thead><tbody>";
    list.forEach(function (m) {
      var ic = (m.living === "living" ? "💚" : m.living === "deceased" ? "🖤" : "⚪") + (m.age ? " 🎂" : "");
      html += "<tr><td>" + ic + "</td><td>" + esc(m.name) + "</td><td>" + esc(m.role) + "</td><td>" + esc(m.living) +
        "</td><td>" + esc(m.age) + "</td><td>" + esc(m.phone) + "</td><td>" + esc(m.city) +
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
    paintReg(); paint();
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
    status("Pulled " + n + " name(s).");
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
    $("uft-zoom-in") && $("uft-zoom-in").addEventListener("click", function () { zoom = Math.min(2.2, +(zoom + 0.1).toFixed(2)); applyZoom(); status("Zoom " + Math.round(zoom * 100) + "% · drag to pan."); });
    $("uft-zoom-out") && $("uft-zoom-out").addEventListener("click", function () { zoom = Math.max(0.45, +(zoom - 0.1).toFixed(2)); applyZoom(); });
    $("uft-zoom-reset") && $("uft-zoom-reset").addEventListener("click", function () { zoom = 1; applyZoom(); });
    $("lay-h") && $("lay-h").addEventListener("click", function () { setLayout("h"); });
    $("lay-v") && $("lay-v").addEventListener("click", function () { setLayout("v"); });
    $("uft-center") && $("uft-center").addEventListener("click", centerFocus);
    d.querySelectorAll("[data-skin]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var vp = $("uft-viewport");
        if (vp) vp.setAttribute("data-skin", btn.getAttribute("data-skin") || "green");
      });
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
      if (w.confirm("Start a fresh tree?")) clearAll(true);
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
      status("Member saved · flip card to see vitals.");
    });
    $("reg-pull") && $("reg-pull").addEventListener("click", pullFromTree);
    ["flt-q", "flt-role", "flt-living"].forEach(function (id) {
      var el = $(id);
      if (el) { el.addEventListener("input", paintReg); el.addEventListener("change", paintReg); }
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
    wirePan();
    wireFlips();
  }

  function boot() {
    var o = loadTree();
    if (o) {
      applyTree(o);
      if (o.layout) layout = o.layout === "v" ? "v" : "h";
    }
    var bh = $("lay-h"), bv = $("lay-v");
    if (bh) bh.classList.toggle("is-on", layout === "h");
    if (bv) bv.classList.toggle("is-on", layout === "v");
    paint(); paintReg(); wire();
    status("Flip-card tree ready · drag to pan X/Y · tap cards for vitals.");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAmanaTreeFlip = { paint: paint, setLayout: setLayout, seal: "AMANA-TREE-FLIP-20261224" };
})(window, document);

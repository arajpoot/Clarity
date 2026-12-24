/*! amana-tree-pinnacle-v1 · AMANA-TREE-PINNACLE-20261224
 * Hub engine: pedigree chrome · JSON pack I/O · registry · Farāʾiḍ/Heirs bridge
 * Keys: clarity_uft_tree_v1 · clarity_uft_registry_v1 · legacy clarity_user_family_tree_v1
 * Educational only — not a fatwa · not a legal pedigree
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_PINNACLE_V1__ === "20261224") return;
  w.__AMANA_TREE_PINNACLE_V1__ = "20261224";

  var TREE_KEY = "clarity_uft_tree_v1";
  var REG_KEY = "clarity_uft_registry_v1";
  var LEGACY_KEY = "clarity_user_family_tree_v1";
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
      if (o[id] != null) el.value = o[id];
      else {
        // legacy short keys
        var short = id.replace(/^uft-/, "");
        if (o[short] != null) el.value = o[short];
        if (o.self && id === "uft-self") el.value = o.self;
        if (o.father && id === "uft-father") el.value = o.father;
        if (o.mother && id === "uft-mother") el.value = o.mother;
        if (o.spouse && id === "uft-spouse") el.value = o.spouse;
        if (Array.isArray(o.children) && id === "uft-children") el.value = o.children.join(", ");
        if (Array.isArray(o.siblings) && id === "uft-siblings") el.value = o.siblings.join(", ");
      }
    });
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
      // mirror compact legacy snapshot for older modules
      try { localStorage.setItem(LEGACY_KEY, JSON.stringify(o)); } catch (e2) {}
      status("Saved on this device · " + new Date().toLocaleString());
      return true;
    } catch (e) {
      status("Could not save.");
      return false;
    }
  }

  function loadReg() {
    try {
      var raw = localStorage.getItem(REG_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        return Array.isArray(o) ? o : (o.members || []);
      }
      var t = loadTree();
      if (t && Array.isArray(t.registry)) return t.registry;
    } catch (e) {}
    return [];
  }
  function saveReg(list) {
    try { localStorage.setItem(REG_KEY, JSON.stringify(list)); return true; }
    catch (e) { return false; }
  }

  function personCard(name, meta, cls) {
    if (!name) {
      return '<div class="card-p ' + (cls || "") + '" style="opacity:.4"><div class="av">·</div><div class="nm">—</div></div>';
    }
    return '<div class="card-p ' + (cls || "") + '"><div class="av">' + esc(initials(name)) +
      '</div><div class="nm">' + esc(name) + '</div>' +
      (meta ? '<div class="meta">' + esc(meta) + '</div>' : '') + '</div>';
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
    status("Pedigree painted · zoom " + Math.round(zoom * 100) + "% · scroll for ancestors.");
  }

  function applyZoom() {
    var ped = $("uft-pedigree");
    if (ped) ped.style.transform = "scale(" + zoom + ")";
    var z = $("uft-zoom-reset");
    if (z) z.textContent = Math.round(zoom * 100) + "%";
  }

  function setSkin(name) {
    var vp = $("uft-viewport");
    if (!vp) return;
    vp.setAttribute("data-skin", name || "green");
    status("Skin · " + (name || "green"));
  }

  function pack() {
    return {
      version: 1,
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
    var text = JSON.stringify(pack(), null, 2);
    if (download("clarity-family-tree-pack.json", "application/json", text))
      ioStatus("JSON pack downloaded · tree + registry.");
    else ioStatus("Download blocked.");
  }

  function downloadCsv() {
    var rows = [["section", "role", "name", "phone", "city", "note"]];
    var t = collectTree();
    FIELD_IDS.forEach(function (id) {
      var role = id.replace(/^uft-/, "");
      if (id.indexOf("siblings") >= 0 || id.indexOf("children") >= 0) {
        splitNames(t[id]).forEach(function (n) { rows.push(["tree", role, n, "", "", ""]); });
      } else if (t[id]) rows.push(["tree", role, t[id], "", "", ""]);
    });
    loadReg().forEach(function (m) {
      rows.push(["registry", m.role || "", m.name || "", m.phone || "", m.city || "", m.note || ""]);
    });
    var csv = "\ufeff" + rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\n");
    if (download("clarity-family-tree.csv", "text/csv;charset=utf-8", csv))
      ioStatus("CSV downloaded.");
  }

  function snapshotPng() {
    // Lightweight SVG foreignObject capture of pedigree strip
    var ped = $("uft-pedigree");
    var vp = $("uft-viewport");
    if (!ped || !vp) { ioStatus("Nothing to snapshot."); return; }
    try {
      var wdt = Math.max(ped.scrollWidth, 900);
      var hgt = Math.max(ped.scrollHeight, 400);
      var html = '<div xmlns="http://www.w3.org/1999/xhtml" style="background:#0a1410;color:#e8f0ec;font-family:system-ui,sans-serif;padding:16px">' +
        ped.innerHTML + "</div>";
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + wdt + '" height="' + hgt + '">' +
        '<foreignObject width="100%" height="100%">' + html + "</foreignObject></svg>";
      var url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      var img = new Image();
      img.onload = function () {
        try {
          var canvas = d.createElement("canvas");
          canvas.width = wdt; canvas.height = hgt;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#0a1410";
          ctx.fillRect(0, 0, wdt, hgt);
          ctx.drawImage(img, 0, 0);
          canvas.toBlob(function (blob) {
            if (!blob) { ioStatus("PNG unavailable in this browser — use JSON."); return; }
            var a = d.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "clarity-pedigree-snapshot.png";
            a.click();
            ioStatus("PNG snapshot downloaded.");
          });
        } catch (e) { ioStatus("PNG capture limited — download JSON pack instead."); }
        URL.revokeObjectURL(url);
      };
      img.onerror = function () { ioStatus("PNG snapshot failed — use JSON pack."); URL.revokeObjectURL(url); };
      img.src = url;
    } catch (e) { ioStatus("PNG not supported here — use JSON pack."); }
  }

  function importJsonFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || "{}"));
        var tree = data.tree || data;
        var reg = data.registry || tree.registry || [];
        applyTree(tree);
        if (Array.isArray(reg) && reg.length) saveReg(reg);
        saveTree();
        paint();
        paintReg();
        ioStatus("JSON pack loaded · " + (file.name || "file") + " · painted.");
      } catch (e) {
        ioStatus("Invalid JSON · could not import.");
      }
    };
    reader.onerror = function () { ioStatus("Could not read file."); };
    reader.readAsText(file);
  }

  function clearAll(fresh) {
    FIELD_IDS.forEach(function (id) { var el = $(id); if (el) el.value = ""; });
    if (!fresh) saveReg([]);
    try {
      localStorage.removeItem(TREE_KEY);
      if (!fresh) localStorage.removeItem(REG_KEY);
    } catch (e) {}
    paint();
    paintReg();
    ioStatus(fresh ? "Fresh tree · registry kept if any." : "Tree and registry cleared on this device.");
  }

  function paintReg() {
    var host = $("reg-table-host");
    if (!host) return;
    var q = (($("reg-search") || {}).value || "").trim().toLowerCase();
    var list = loadReg().filter(function (m) {
      if (!q) return true;
      return [m.name, m.role, m.phone, m.city, m.note].join(" ").toLowerCase().indexOf(q) >= 0;
    });
    if (!list.length) {
      host.innerHTML = "<p class='hint'>No members yet · Pull from tree or add a row.</p>";
      return;
    }
    var html = "<table><thead><tr><th>Name</th><th>Role</th><th>Phone</th><th>City</th><th>Note</th><th></th></tr></thead><tbody>";
    list.forEach(function (m) {
      html += "<tr><td>" + esc(m.name) + "</td><td>" + esc(m.role) + "</td><td>" + esc(m.phone) +
        "</td><td>" + esc(m.city) + "</td><td>" + esc(m.note) +
        "</td><td><button type='button' class='btn soft' data-reg-del='" + esc(m.name) + "|" + esc(m.role) + "'>Remove</button></td></tr>";
    });
    html += "</tbody></table>";
    host.innerHTML = html;
  }

  function upsertMember(m) {
    var list = loadReg();
    var key = (m.name + "|" + (m.role || "")).toLowerCase();
    var found = -1;
    for (var i = 0; i < list.length; i++) {
      if ((list[i].name + "|" + (list[i].role || "")).toLowerCase() === key) { found = i; break; }
    }
    if (found >= 0) list[found] = Object.assign({}, list[found], m);
    else list.push(m);
    saveReg(list);
    paintReg();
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
      upsertMember({ name: p[0], role: p[1], phone: "", city: "", note: "" });
      n++;
    });
    status("Pulled " + n + " name(s) into registry.");
  }

  function sendToFiqh() {
    var t = collectTree();
    var outline = {
      at: new Date().toISOString(),
      focus: t["uft-self"] || "",
      spouse: t["uft-spouse"] || "",
      father: t["uft-father"] || "",
      mother: t["uft-mother"] || "",
      children: splitNames(t["uft-children"]),
      siblings: splitNames(t["uft-siblings"]),
      paternal_grandparents: [t["uft-pgf"], t["uft-pgm"]].filter(Boolean),
      maternal_grandparents: [t["uft-mgf"], t["uft-mgm"]].filter(Boolean),
      grandchildren: splitNames(t["uft-grandchildren"])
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
      if (outline.focus) h["ahr-fullname"] = h["ahr-name"] || outline.focus;
      localStorage.setItem(HEIRS_KEY, JSON.stringify(h));
    } catch (e3) {}
    status("Outline sent to Farāʾiḍ + Heirs on this device.");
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
      var f = ev.target.files && ev.target.files[0];
      importJsonFile(f);
      ev.target.value = "";
    });
    $("uft-fresh") && $("uft-fresh").addEventListener("click", function () {
      if (w.confirm("Start a fresh tree? Registry can stay.")) clearAll(true);
    });
    $("uft-clear") && $("uft-clear").addEventListener("click", function () {
      if (w.confirm("Clear tree and registry on this device?")) clearAll(false);
    });
    $("uft-to-fiqh") && $("uft-to-fiqh").addEventListener("click", sendToFiqh);
    $("reg-save") && $("reg-save").addEventListener("click", function () {
      var name = (($("reg-name") || {}).value || "").trim();
      if (!name) { status("Enter a member name."); return; }
      upsertMember({
        name: name,
        role: (($("reg-role") || {}).value || "").trim(),
        phone: (($("reg-phone") || {}).value || "").trim(),
        city: (($("reg-city") || {}).value || "").trim(),
        note: (($("reg-note") || {}).value || "").trim()
      });
      status("Member saved.");
    });
    $("reg-pull") && $("reg-pull").addEventListener("click", pullFromTree);
    $("reg-search") && $("reg-search").addEventListener("input", paintReg);
    d.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.getAttribute) return;
      var del = t.getAttribute("data-reg-del");
      if (!del) return;
      var parts = del.split("|");
      saveReg(loadReg().filter(function (m) {
        return !((m.name || "") === parts[0] && (m.role || "") === (parts[1] || ""));
      }));
      paintReg();
    });
    FIELD_IDS.forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener("change", paint);
    });
  }

  function boot() {
    var o = loadTree();
    if (o) applyTree(o);
    paint();
    paintReg();
    wire();
    status("Tree hub ready · JSON pack · viewport chrome · Farāʾiḍ bridge.");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAmanaTreePinnacle = {
    paint: paint, saveTree: saveTree, pack: pack, importJsonFile: importJsonFile,
    seal: "AMANA-TREE-PINNACLE-20261224"
  };
})(window, document);

/*! amana-tree-viewport-fortify-v1 · AMANA-TREE-VP-FORTIFY-20261225
 * Fixes scale() scroll clipping · injects member-directory build panel
 * Does NOT replace amana-tree-flip-v1 core — patches after it
 * Educational only
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_VP_FORTIFY_V1__ === "20261225") return;
  w.__AMANA_TREE_VP_FORTIFY_V1__ = "20261225";

  var REG_KEY = "clarity_uft_registry_v1";
  var LOADED_KEY = "clarity_uft_member_cards_v1";
  var TREE_KEY = "clarity_uft_tree_v1";
  var LEGACY_KEY = "clarity_user_family_tree_v1";

  function $(id) { return d.getElementById(id); }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function norm(m) {
    m = m || {};
    return {
      name: String(m.name || m.fullname || m.n || "").trim(),
      role: String(m.role || m.relation || m.gen || "").trim()
    };
  }
  function loadReg() {
    try {
      var raw = localStorage.getItem(REG_KEY);
      if (!raw) return [];
      var o = JSON.parse(raw);
      return (Array.isArray(o) ? o : (o.members || [])).map(norm).filter(function (m) { return m.name; });
    } catch (e) { return []; }
  }
  function loadLoaded() {
    try {
      var raw = localStorage.getItem(LOADED_KEY);
      if (!raw) return [];
      var o = JSON.parse(raw);
      return (Array.isArray(o) ? o : (o.cards || o.members || [])).map(norm).filter(function (m) { return m.name; });
    } catch (e) { return []; }
  }
  function directory() {
    var map = {}, out = [];
    loadReg().concat(loadLoaded()).forEach(function (m) {
      var k = m.name.toLowerCase();
      if (!map[k]) { map[k] = m; out.push(m); }
    });
    out.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return out;
  }

  /* —— Viewport size-fix after CSS scale —— */
  function readZoom() {
    var world = $("uft-world");
    if (!world) return 1;
    var t = world.style.transform || "";
    var m = t.match(/scale\(([^)]+)\)/);
    if (m) return Math.max(0.3, parseFloat(m[1]) || 1);
    return 1;
  }
  function fortifyScrollMetrics() {
    var vp = $("uft-viewport");
    var world = $("uft-world");
    var ped = $("uft-pedigree");
    if (!vp || !world || !ped) return;
    vp.classList.add("uft-vp-fortified");
    world.classList.add("uft-world-fortified");
    world.style.transformOrigin = "0 0";

    var zoom = readZoom();
    // Layout size stays pre-transform; expand scroll room via margins
    var bw = ped.offsetWidth || ped.scrollWidth || 0;
    var bh = ped.offsetHeight || ped.scrollHeight || 0;
    var extraW = Math.max(0, bw * (zoom - 1));
    var extraH = Math.max(0, bh * (zoom - 1));
    world.style.marginRight = Math.ceil(extraW + 48) + "px";
    world.style.marginBottom = Math.ceil(extraH + 48) + "px";
    // Ensure world at least as wide as scaled content for horizontal scroll
    world.style.minWidth = Math.ceil(bw + 32) + "px";
    world.style.minHeight = Math.ceil(bh + 32) + "px";
  }
  function patchApplyZoom() {
    var api = w.ClarityAmanaTreeFlip;
    if (api && typeof api.paint === "function" && !api.__vpPatched) {
      var origPaint = api.paint;
      api.paint = function () {
        var r = origPaint.apply(this, arguments);
        setTimeout(fortifyScrollMetrics, 30);
        setTimeout(fortifyScrollMetrics, 120);
        return r;
      };
      api.__vpPatched = true;
    }
    // Hook zoom buttons to re-measure
    ["uft-zoom-in", "uft-zoom-out", "uft-zoom-reset", "lay-h", "lay-v", "uft-paint"].forEach(function (id) {
      var el = $(id);
      if (!el || el.__vpHook) return;
      el.__vpHook = true;
      el.addEventListener("click", function () {
        setTimeout(fortifyScrollMetrics, 40);
        setTimeout(fortifyScrollMetrics, 160);
      });
    });
    // Observe transform style changes
    var world = $("uft-world");
    if (world && w.MutationObserver && !world.__vpObs) {
      world.__vpObs = true;
      new MutationObserver(function () {
        setTimeout(fortifyScrollMetrics, 20);
      }).observe(world, { attributes: true, attributeFilter: ["style", "class"] });
    }
  }

  /* —— Directory build panel —— */
  function panelHtml() {
    return (
      '<div class="uft-dir-panel" id="uft-dir-panel" data-build-seal="AMANA-TREE-VP-FORTIFY-20261225">' +
      '<p class="kicker">Member directory · build pedigree</p>' +
      '<h2>Select from loaded / registry directory</h2>' +
      '<p class="disc" style="font-size:0.78rem;line-height:1.45;padding:0.45rem 0.6rem;border-radius:10px;border-left:3px solid rgba(212,180,90,0.55);background:rgba(0,0,0,0.22)">Search the on-device directory, pick focus and kin, then apply into the live pedigree fields. Uses registry + loaded member cards.</p>' +
      '<div class="uft-dir-grid">' +
      field("dir-self", "Focus *") + field("dir-spouse", "Spouse") +
      field("dir-father", "Father") + field("dir-mother", "Mother") +
      field("dir-pgf", "Paternal grandfather") + field("dir-pgm", "Paternal grandmother") +
      field("dir-mgf", "Maternal grandfather") + field("dir-mgm", "Maternal grandmother") +
      "</div>" +
      '<label for="dir-siblings" style="display:block;font-size:0.76rem;margin:0.35rem 0 0.1rem">Siblings (multi)</label>' +
      '<select id="dir-siblings" multiple size="3" style="width:100%;padding:0.35rem;border-radius:8px;border:1px solid rgba(212,180,90,0.3);background:#0c1c16;color:inherit"></select>' +
      '<label for="dir-children" style="display:block;font-size:0.76rem;margin:0.35rem 0 0.1rem">Children (multi)</label>' +
      '<select id="dir-children" multiple size="3" style="width:100%;padding:0.35rem;border-radius:8px;border:1px solid rgba(212,180,90,0.3);background:#0c1c16;color:inherit"></select>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin:0.5rem 0">' +
      '<button type="button" class="btn gold" id="dir-apply" style="padding:0.38rem 0.75rem;border-radius:999px;border:1px solid rgba(212,180,90,0.55);background:rgba(212,180,90,0.22);color:inherit;font-weight:700;cursor:pointer;font-size:0.76rem">Apply → pedigree</button>' +
      '<button type="button" class="btn soft" id="dir-auto" style="padding:0.38rem 0.75rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(0,0,0,0.28);color:inherit;font-weight:700;cursor:pointer;font-size:0.76rem">Auto from roles</button>' +
      '<button type="button" class="btn soft" id="dir-refresh" style="padding:0.38rem 0.75rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(0,0,0,0.28);color:inherit;font-weight:700;cursor:pointer;font-size:0.76rem">↻ Refresh directory</button>' +
      '<label class="btn soft" style="display:inline-block;cursor:pointer;margin:0;padding:0.38rem 0.75rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(0,0,0,0.28);font-weight:700;font-size:0.76rem">Import JSON cards<input type="file" id="dir-import" accept="application/json,.json" hidden/></label>' +
      "</div>" +
      '<p id="dir-status" style="font-size:0.76rem;opacity:0.9"></p>' +
      '<div class="uft-chips" id="dir-chips"></div>' +
      "</div>"
    );
  }
  function field(id, label) {
    return (
      '<div class="uft-search-wrap">' +
      '<label for="' + id + '" style="display:block;font-size:0.76rem;margin:0.2rem 0 0.08rem">' + label + "</label>" +
      '<input type="search" id="' + id + '-q" placeholder="Search…" style="width:100%;padding:0.35rem 0.45rem;border-radius:8px;border:1px solid rgba(212,180,90,0.3);background:#0c1c16;color:inherit;margin-bottom:0.2rem"/>' +
      '<div class="uft-search-res" id="' + id + '-res"></div>' +
      '<select id="' + id + '" style="width:100%;padding:0.35rem;border-radius:8px;border:1px solid rgba(212,180,90,0.3);background:#0c1c16;color:inherit"><option value="">Select…</option></select>' +
      "</div>"
    );
  }

  function fillSelect(sel, multi) {
    if (!sel) return;
    var dir = directory();
    var prev = multi
      ? Array.prototype.map.call(sel.selectedOptions || [], function (o) { return o.value; })
      : [sel.value];
    sel.innerHTML = multi ? "" : '<option value="">Select…</option>';
    dir.forEach(function (m) {
      var opt = d.createElement("option");
      opt.value = m.name;
      opt.textContent = m.name + (m.role ? " · " + m.role : "");
      sel.appendChild(opt);
    });
    if (multi) {
      Array.prototype.forEach.call(sel.options, function (o) {
        o.selected = prev.indexOf(o.value) >= 0;
      });
    } else if (prev[0]) sel.value = prev[0];
  }

  function refreshDir() {
    ["dir-self", "dir-spouse", "dir-father", "dir-mother", "dir-pgf", "dir-pgm", "dir-mgf", "dir-mgm"].forEach(function (id) {
      fillSelect($(id), false);
    });
    fillSelect($("dir-siblings"), true);
    fillSelect($("dir-children"), true);
    var dir = directory();
    var st = $("dir-status");
    if (st) st.textContent = dir.length ? dir.length + " people in directory (registry + loaded cards)" : "Directory empty — import JSON or add registry rows.";
    var chips = $("dir-chips");
    if (chips) {
      chips.innerHTML = dir.slice(0, 100).map(function (m) {
        return '<button type="button" class="uft-chip" data-dir-chip="' + esc(m.name) + '">' + esc(m.name) + (m.role ? " · " + esc(m.role) : "") + "</button>";
      }).join("");
    }
  }

  function wireSearch(base) {
    var inp = $(base + "-q"), res = $(base + "-res"), sel = $(base);
    if (!inp || !res || !sel) return;
    function run() {
      var q = (inp.value || "").trim().toLowerCase();
      if (!q) { res.style.display = "none"; return; }
      var hits = directory().filter(function (m) {
        return (m.name + " " + m.role).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 30);
      res.innerHTML = hits.map(function (m) {
        return '<button type="button" data-pick="' + esc(m.name) + '">' + esc(m.name) + (m.role ? " · " + esc(m.role) : "") + "</button>";
      }).join("") || '<button type="button" disabled>No matches</button>';
      res.style.display = "block";
    }
    inp.addEventListener("input", run);
    inp.addEventListener("focus", run);
    res.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pick]");
      if (!b) return;
      sel.value = b.getAttribute("data-pick");
      inp.value = b.getAttribute("data-pick");
      res.style.display = "none";
    });
    d.addEventListener("click", function (e) {
      if (!res.contains(e.target) && e.target !== inp) res.style.display = "none";
    });
  }

  function setField(id, val) {
    var el = $(id);
    if (el && val) el.value = val;
  }
  function applyToTree() {
    setField("uft-self", ($("dir-self") || {}).value);
    setField("uft-spouse", ($("dir-spouse") || {}).value);
    setField("uft-father", ($("dir-father") || {}).value);
    setField("uft-mother", ($("dir-mother") || {}).value);
    setField("uft-pgf", ($("dir-pgf") || {}).value);
    setField("uft-pgm", ($("dir-pgm") || {}).value);
    setField("uft-mgf", ($("dir-mgf") || {}).value);
    setField("uft-mgm", ($("dir-mgm") || {}).value);
    function multi(id) {
      var sel = $(id);
      if (!sel) return "";
      return Array.prototype.map.call(sel.selectedOptions, function (o) { return o.value; }).filter(Boolean).join(", ");
    }
    var sib = multi("dir-siblings");
    var kids = multi("dir-children");
    if (sib) setField("uft-siblings", sib);
    if (kids) setField("uft-children", kids);
    // trigger paint via core API or button
    if (w.ClarityAmanaTreeFlip && typeof w.ClarityAmanaTreeFlip.paint === "function") {
      try { w.ClarityAmanaTreeFlip.paint(); } catch (e) {}
    } else if ($("uft-paint")) $("uft-paint").click();
    if (w.ClarityAmanaTreeFlip && typeof w.ClarityAmanaTreeFlip.saveTree === "function") {
      try { w.ClarityAmanaTreeFlip.saveTree(); } catch (e2) {}
    } else if ($("uft-save")) $("uft-save").click();
    setTimeout(fortifyScrollMetrics, 50);
    var st = $("dir-status");
    if (st) st.textContent = "Applied directory selections → pedigree fields · painted.";
  }

  function autoRoles() {
    var dir = directory();
    function find(roles) {
      roles = roles.map(function (r) { return r.toLowerCase(); });
      for (var i = 0; i < dir.length; i++) {
        if (roles.indexOf((dir[i].role || "").toLowerCase()) >= 0) return dir[i].name;
      }
      return "";
    }
    function setSel(id, val) { var el = $(id); if (el && val) el.value = val; }
    setSel("dir-self", find(["focus", "self"]) || (dir[0] && dir[0].name));
    setSel("dir-spouse", find(["spouse"]));
    setSel("dir-father", find(["father"]));
    setSel("dir-mother", find(["mother"]));
    setSel("dir-pgf", find(["paternal grandfather", "pgf"]));
    setSel("dir-pgm", find(["paternal grandmother", "pgm"]));
    setSel("dir-mgf", find(["maternal grandfather", "mgf"]));
    setSel("dir-mgm", find(["maternal grandmother", "mgm"]));
    var sibs = dir.filter(function (m) { return /sibling|brother|sister/.test((m.role || "").toLowerCase()); });
    var kids = dir.filter(function (m) { return /child|son|daughter/.test((m.role || "").toLowerCase()) && !/grand/.test((m.role || "").toLowerCase()); });
    var ss = $("dir-siblings"), cs = $("dir-children");
    if (ss) Array.prototype.forEach.call(ss.options, function (o) {
      o.selected = sibs.some(function (m) { return m.name === o.value; });
    });
    if (cs) Array.prototype.forEach.call(cs.options, function (o) {
      o.selected = kids.some(function (m) { return m.name === o.value; });
    });
    applyToTree();
  }

  function importCards(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || "{}"));
        var list = data.registry || data.members || data.cards || (data.tree && data.tree.registry) || (Array.isArray(data) ? data : []);
        if (!Array.isArray(list)) list = [];
        var cur = loadLoaded();
        list.forEach(function (m) {
          m = norm(m);
          if (!m.name) return;
          var k = m.name.toLowerCase(), found = -1;
          for (var i = 0; i < cur.length; i++) if (cur[i].name.toLowerCase() === k) { found = i; break; }
          if (found >= 0) cur[found] = Object.assign({}, cur[found], m);
          else cur.push(m);
        });
        localStorage.setItem(LOADED_KEY, JSON.stringify(cur));
        refreshDir();
        var st = $("dir-status");
        if (st) st.textContent = "Imported " + list.length + " row(s) into loaded cards · directory refreshed.";
      } catch (e) {
        var st2 = $("dir-status");
        if (st2) st2.textContent = "Invalid JSON.";
      }
    };
    reader.readAsText(file);
  }

  function injectPanel() {
    if ($("uft-dir-panel")) return;
    var anchor = $("uft-edit") || $("uft-registry") || $("uft-workspace");
    if (!anchor) return;
    var wrap = d.createElement("div");
    wrap.innerHTML = panelHtml();
    var node = wrap.firstChild;
    if (anchor.id === "uft-workspace") anchor.insertAdjacentElement("afterend", node);
    else anchor.insertAdjacentElement("beforebegin", node);

    refreshDir();
    ["dir-self", "dir-spouse", "dir-father", "dir-mother", "dir-pgf", "dir-pgm", "dir-mgf", "dir-mgm"].forEach(wireSearch);
    $("dir-apply") && $("dir-apply").addEventListener("click", applyToTree);
    $("dir-auto") && $("dir-auto").addEventListener("click", autoRoles);
    $("dir-refresh") && $("dir-refresh").addEventListener("click", refreshDir);
    $("dir-import") && $("dir-import").addEventListener("change", function (ev) {
      importCards(ev.target.files && ev.target.files[0]);
      ev.target.value = "";
    });
    d.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.getAttribute) return;
      var chip = t.getAttribute("data-dir-chip");
      if (chip && $("dir-self")) {
        $("dir-self").value = chip;
        var st = $("dir-status");
        if (st) st.textContent = "Selected " + chip + " — assign other roles then Apply.";
      }
    });
  }

  function boot() {
    patchApplyZoom();
    fortifyScrollMetrics();
    injectPanel();
    setTimeout(fortifyScrollMetrics, 200);
    setTimeout(fortifyScrollMetrics, 600);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  // Late: flip engine may boot after us
  setTimeout(boot, 500);
  setTimeout(boot, 1200);

  w.ClarityAmanaTreeVpFortify = {
    fortifyScrollMetrics: fortifyScrollMetrics,
    refreshDir: refreshDir,
    seal: "AMANA-TREE-VP-FORTIFY-20261225"
  };
})(window, document);

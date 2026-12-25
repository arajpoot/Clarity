/*! amana-tree-housekeep-v5.js · AMANA-TREE-HK-20261225
 * Final tree pass: searchable select popup, Registry pill diet,
 * collapsed directory bar, auto-build completeness, JSON unload,
 * registry dedupe, vitals quick pill. Educational only.
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_HK_V5__ === "20261225") return;
  w.__AMANA_TREE_HK_V5__ = "20261225";

  var REG_KEY = "clarity_uft_registry_v1";
  var LOADED_KEY = "clarity_uft_loaded_cards_v1";
  var TREE_KEY = "clarity_uft_tree_v1";
  var LEGACY_TREE = "clarity_user_family_tree_v1";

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
    var name = String(m.name || m.fullName || "").trim();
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
  function loadList(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return [];
      var o = JSON.parse(raw);
      var arr = Array.isArray(o) ? o : (o.members || o.cards || []);
      return arr.map(normMember).filter(Boolean);
    } catch (e) { return []; }
  }
  function saveList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); return true; } catch (e) { return false; }
  }
  function directory() {
    var map = {}, out = [];
    loadList(REG_KEY).concat(loadList(LOADED_KEY)).forEach(function (m) {
      var k = m.name.toLowerCase();
      if (!map[k]) { map[k] = Object.assign({}, m); out.push(map[k]); }
      else {
        var cur = map[k];
        ["role", "gender", "living", "age", "phone", "city", "note"].forEach(function (f) {
          if ((!cur[f] || cur[f] === "unknown") && m[f]) cur[f] = m[f];
        });
      }
    });
    out.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return out;
  }

  /* ---------- ROLE MAP (wider than v4) ---------- */
  var ROLE_MAP = {
    self: ["self", "focus", "you", "me", "deceased", "testator"],
    spouse: ["spouse", "wife", "husband", "zawj", "zawja"],
    father: ["father", "dad", "abu", "walid"],
    mother: ["mother", "mom", "ummi", "walida"],
    pgf: ["paternal grandfather", "pgf", "father's father", "dada", "grandfather paternal"],
    pgm: ["paternal grandmother", "pgm", "father's mother", "dadi", "grandmother paternal"],
    mgf: ["maternal grandfather", "mgf", "mother's father", "nana"],
    mgm: ["maternal grandmother", "mgm", "mother's mother", "nani"],
    sibling: ["sibling", "brother", "sister", "bhai", "behn", "full brother", "full sister"],
    child: ["child", "son", "daughter", "beta", "beti", "kid", "offspring"],
    grandchild: ["grandchild", "grandson", "granddaughter", "nawasa", "nawasi"]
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

  /* ---------- 1. Registry pill diet ---------- */
  function dietRegistryPills() {
    var triggers = $$(".amana-reg-trigger");
    if (!triggers.length) return;
    // Keep at most one trigger per .amana-card / section
    var seen = new WeakMap();
    triggers.forEach(function (btn) {
      var section = btn.closest(".amana-card, section, details, form, fieldset") || btn.parentElement;
      if (!section) return;
      if (seen.get(section)) {
        btn.style.display = "none";
        btn.setAttribute("data-hk-deduped", "1");
      } else {
        seen.set(section, true);
        btn.textContent = "🔎 Registry";
        btn.style.display = "";
      }
    });
    // Hide triggers next to pure action buttons row
    $$(".amana-reg-trigger").forEach(function (btn) {
      var prev = btn.previousElementSibling;
      if (prev && (prev.tagName === "BUTTON" || prev.tagName === "A") && /download|upload|import|clear|send|open/i.test(prev.textContent || "")) {
        btn.style.display = "none";
      }
    });
  }

  /* ---------- 2. Searchable select popup (with search field) ---------- */
  var activePop = null;
  function closePop() {
    if (activePop && activePop.parentNode) activePop.parentNode.removeChild(activePop);
    activePop = null;
  }
  function ensurePopCss() {
    if ($("uft-hk-pop-css")) return;
    var s = d.createElement("style");
    s.id = "uft-hk-pop-css";
    s.textContent =
      ".uft-hk-pop{position:fixed;z-index:10050;max-width:92vw;width:320px;max-height:60vh;display:flex;flex-direction:column;" +
      "background:#0c1612;border:1px solid rgba(212,180,90,0.5);border-radius:14px;box-shadow:0 12px 36px rgba(0,0,0,0.55);}" +
      ".uft-hk-pop .hd{padding:0.45rem 0.55rem;border-bottom:1px solid rgba(212,180,90,0.2);font-size:0.75rem;color:#d4b45a;font-weight:700}" +
      ".uft-hk-pop input[type=search]{width:100%;box-sizing:border-box;padding:0.5rem 0.6rem;border:0;border-bottom:1px solid rgba(212,180,90,0.25);" +
      "background:#0a1210;color:#e8f0ec;font-size:0.9rem}" +
      ".uft-hk-pop .list{overflow:auto;flex:1;min-height:120px}" +
      ".uft-hk-pop button.opt{display:block;width:100%;text-align:left;padding:0.45rem 0.6rem;border:0;background:transparent;color:#e8f0ec;" +
      "font-size:0.82rem;cursor:pointer;border-bottom:1px solid rgba(212,180,90,0.08)}" +
      ".uft-hk-pop button.opt:hover{background:rgba(30,125,94,0.35)}" +
      ".uft-hk-pop .meta{opacity:0.65;font-size:0.72rem}" +
      ".uft-hk-pop .ft{padding:0.35rem 0.5rem;border-top:1px solid rgba(212,180,90,0.2);display:flex;gap:0.35rem;flex-wrap:wrap}" +
      ".uft-hk-pop .ft button{font-size:0.72rem;padding:0.25rem 0.5rem;border-radius:999px;border:1px solid rgba(212,180,90,0.35);" +
      "background:rgba(30,125,94,0.3);color:inherit;cursor:pointer}" +
      ".uft-dir-fold{margin:0.4rem 0;border-radius:12px;border:1px solid rgba(212,180,90,0.28);background:rgba(0,0,0,0.16);padding:0.35rem 0.5rem}" +
      ".uft-dir-fold>summary{cursor:pointer;font-weight:700;color:#d4b45a;font-size:0.82rem;list-style:none}" +
      ".uft-dir-fold .preview{font-size:0.72rem;opacity:0.85;margin:0.2rem 0 0.35rem;line-height:1.35}" +
      ".uft-hk-bar{display:flex;flex-wrap:wrap;gap:0.35rem;margin:0.5rem 0;align-items:center}" +
      ".uft-hk-bar button{font-size:0.75rem;font-weight:700;padding:0.35rem 0.65rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);" +
      "background:rgba(30,125,94,0.35);color:inherit;cursor:pointer}" +
      ".uft-hk-bar button.warn{background:rgba(120,50,50,0.35)}" +
      "select.uft-hk-searchable{cursor:pointer}";
    d.head.appendChild(s);
  }

  function openSearchableSelect(sel, multi) {
    ensurePopCss();
    closePop();
    var dir = directory();
    var pop = d.createElement("div");
    pop.className = "uft-hk-pop";
    pop.innerHTML = '<div class="hd">Search directory · ' + (multi ? "multi" : "single") + "</div>";
    var search = d.createElement("input");
    search.type = "search";
    search.placeholder = "Type name, role, city…";
    search.setAttribute("aria-label", "Search members");
    pop.appendChild(search);
    var list = d.createElement("div");
    list.className = "list";
    pop.appendChild(list);
    var ft = d.createElement("div");
    ft.className = "ft";
    var btnClear = d.createElement("button");
    btnClear.type = "button";
    btnClear.textContent = multi ? "Clear selection" : "Clear";
    var btnClose = d.createElement("button");
    btnClose.type = "button";
    btnClose.textContent = "Done";
    ft.appendChild(btnClear);
    ft.appendChild(btnClose);
    pop.appendChild(ft);

    var selected = {};
    if (multi) {
      Array.prototype.forEach.call(sel.selectedOptions || [], function (o) {
        if (o.value) selected[o.value.toLowerCase()] = true;
      });
    } else if (sel.value) selected[sel.value.toLowerCase()] = true;

    function render(q) {
      q = String(q || "").toLowerCase().trim();
      list.innerHTML = "";
      var n = 0;
      dir.forEach(function (m) {
        var hay = (m.name + " " + m.role + " " + m.city + " " + m.living).toLowerCase();
        if (q && hay.indexOf(q) < 0) return;
        n++;
        if (n > 60) return;
        var b = d.createElement("button");
        b.type = "button";
        b.className = "opt";
        var mark = selected[m.name.toLowerCase()] ? "✓ " : "";
        b.innerHTML = mark + esc(m.name) + ' <span class="meta">' + esc([m.role, m.living, m.gender].filter(Boolean).join(" · ")) + "</span>";
        b.addEventListener("click", function () {
          if (multi) {
            var k = m.name.toLowerCase();
            if (selected[k]) delete selected[k];
            else selected[k] = true;
            // sync select options
            ensureOption(sel, m.name);
            Array.prototype.forEach.call(sel.options, function (o) {
              o.selected = !!selected[o.value.toLowerCase()];
            });
            render(search.value);
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          } else {
            ensureOption(sel, m.name);
            sel.value = m.name;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
            closePop();
          }
        });
        list.appendChild(b);
      });
      if (!n) list.innerHTML = '<div style="padding:0.6rem;opacity:0.7;font-size:0.8rem">No matches</div>';
    }
    function ensureOption(sel, name) {
      var found = false;
      Array.prototype.forEach.call(sel.options, function (o) {
        if (o.value === name) found = true;
      });
      if (!found) {
        var o = d.createElement("option");
        o.value = name;
        o.textContent = name;
        sel.appendChild(o);
      }
    }
    btnClear.addEventListener("click", function () {
      selected = {};
      if (multi) Array.prototype.forEach.call(sel.options, function (o) { o.selected = false; });
      else sel.value = "";
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      render(search.value);
    });
    btnClose.addEventListener("click", closePop);
    search.addEventListener("input", function () { render(search.value); });
    render("");

    var rect = sel.getBoundingClientRect();
    pop.style.left = Math.min(Math.max(8, rect.left), w.innerWidth - 340) + "px";
    pop.style.top = Math.min(rect.bottom + 4, w.innerHeight - 80) + "px";
    d.body.appendChild(pop);
    activePop = pop;
    search.focus();
  }

  function wireSearchableSelects() {
    ensurePopCss();
    $$("select").forEach(function (sel) {
      if (sel.dataset.hkSearch === "1") return;
      if (!sel.id || !/^dir-/.test(sel.id)) return;
      sel.dataset.hkSearch = "1";
      sel.classList.add("uft-hk-searchable");
      sel.addEventListener("mousedown", function (e) {
        e.preventDefault();
        openSearchableSelect(sel, !!sel.multiple);
      });
      sel.addEventListener("touchstart", function (e) {
        e.preventDefault();
        openSearchableSelect(sel, !!sel.multiple);
      }, { passive: false });
    });
  }

  /* ---------- 3. Collapse directory chips + duplicate member sections ---------- */
  function foldDirectoryChips() {
    var chips = $("dir-chips");
    if (!chips || chips.dataset.hkFold === "1") return;
    var buttons = $$("button, .uft-chip", chips);
    if (buttons.length < 8) return;
    chips.dataset.hkFold = "1";
    var previewNames = buttons.slice(0, 5).map(function (b) {
      return (b.textContent || "").split("·")[0].trim();
    }).filter(Boolean);
    var det = d.createElement("details");
    det.className = "uft-dir-fold";
    det.open = false;
    var sum = d.createElement("summary");
    sum.textContent = "Directory members (" + buttons.length + ") — expand full list";
    var prev = d.createElement("div");
    prev.className = "preview";
    prev.textContent = previewNames.join(" · ") + (buttons.length > 5 ? " · …" : "");
    var parent = chips.parentNode;
    parent.insertBefore(det, chips);
    det.appendChild(sum);
    det.appendChild(prev);
    det.appendChild(chips);
  }

  function foldMemberSections() {
    // Fold "MEMBER REGISTRY" and similar if duplicate long blocks
    $$(".amana-card, section").forEach(function (card) {
      var h = card.querySelector("h2, h3, .kicker");
      var title = (h && h.textContent) || "";
      if (!/member registry|unique people|build tree from member/i.test(title)) return;
      if (card.tagName === "DETAILS" || card.dataset.hkSectionFold === "1") return;
      // wrap body in details if very tall
      var textLen = (card.textContent || "").length;
      if (textLen < 800) return;
      card.dataset.hkSectionFold = "1";
      // add collapse control at top if not present
      if (!card.querySelector(":scope > details.uft-dir-fold")) {
        var inner = d.createElement("details");
        inner.className = "uft-dir-fold";
        inner.open = /build tree from member/i.test(title); // keep build panel open by default
        var sum = d.createElement("summary");
        sum.textContent = title.trim() + " — fold / expand";
        // move children except heading into details
        var nodes = Array.prototype.slice.call(card.childNodes);
        card.insertBefore(inner, h ? h.nextSibling : card.firstChild);
        inner.appendChild(sum);
        nodes.forEach(function (n) {
          if (n === h || n === inner) return;
          if (n.nodeType === 1 || (n.nodeType === 3 && String(n.textContent).trim())) {
            try { inner.appendChild(n); } catch (e) {}
          }
        });
      }
    });
  }

  /* ---------- 4. Auto-build fix — pull ALL directory members into best slots ---------- */
  function setField(id, val) {
    var el = $(id);
    if (el) {
      el.value = val || "";
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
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
    // Prefer living for single slots
    function first(list) {
      if (!list || !list.length) return "";
      var living = list.filter(function (m) { return m.living === "living"; });
      return (living[0] || list[0]).name;
    }
    function names(list) {
      return (list || []).map(function (m) { return m.name; }).filter(Boolean);
    }
    // Unmapped with child-like empty role → children if not already used as self/spouse
    var used = {};
    function mark(n) { if (n) used[n.toLowerCase()] = true; }

    var self = first(buckets.self);
    if (!self) {
      // try focus from tree field
      self = (($("uft-self") || {}).value || "").trim();
    }
    mark(self);
    var spouse = first(buckets.spouse); mark(spouse);
    var father = first(buckets.father); mark(father);
    var mother = first(buckets.mother); mark(mother);

    var children = names(buckets.child).filter(function (n) { return !used[n.toLowerCase()]; });
    children.forEach(mark);
    var siblings = names(buckets.sibling).filter(function (n) { return !used[n.toLowerCase()]; });
    siblings.forEach(mark);
    var grandchildren = names(buckets.grandchild).filter(function (n) { return !used[n.toLowerCase()]; });
    grandchildren.forEach(mark);

    // Remaining unmapped → children (common for bulk imports tagged only as name)
    unmapped.forEach(function (m) {
      if (used[m.name.toLowerCase()]) return;
      if (/spouse|wife|husband/i.test(m.role)) return;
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
    Object.keys(map).forEach(function (id) { if (map[id]) setField(id, map[id]); });

    // mirror dir selects
    ["self", "spouse", "father", "mother", "pgf", "pgm", "mgf", "mgm"].forEach(function (k) {
      var sel = $("dir-" + k);
      var val = map["uft-" + (k === "self" ? "self" : k)];
      if (sel && val) {
        var opt = d.createElement("option");
        opt.value = val; opt.textContent = val;
        var has = false;
        Array.prototype.forEach.call(sel.options, function (o) { if (o.value === val) has = true; });
        if (!has) sel.appendChild(opt);
        sel.value = val;
      }
    });

    // call fortify persist if present
    if (w.ClarityAmanaTreeFortify && typeof w.ClarityAmanaTreeFortify.persistAll === "function") {
      try { w.ClarityAmanaTreeFortify.persistAll("hk auto-build"); } catch (e) {}
    }
    if (typeof w.uftPaint === "function") try { w.uftPaint(); } catch (e) {}
    // trigger existing auto if any
    if (w.ClarityAmanaTreeFortify && typeof w.ClarityAmanaTreeFortify.autoBuildTree === "function") {
      /* already did fuller build */ 
    }
    status("Auto-build (HK): " + dir.length + " directory → children " + children.length + ", siblings " + siblings.length);
    return map;
  }

  function status(msg) {
    var el = $("uft-status") || $("dir-status");
    if (el) el.textContent = msg;
  }

  /* ---------- 5. Unload JSON / dedupe registry / vitals ---------- */
  function unloadLoadedJson() {
    try { localStorage.removeItem(LOADED_KEY); } catch (e) {}
    status("Unloaded imported JSON cards (registry kept).");
    refreshUI();
  }

  function dedupeRegistry() {
    var list = loadList(REG_KEY);
    var map = {}, out = [];
    var removed = 0;
    list.forEach(function (m) {
      var k = m.name.toLowerCase();
      if (!map[k]) {
        map[k] = Object.assign({}, m);
        out.push(map[k]);
      } else {
        removed++;
        var cur = map[k];
        ["role", "gender", "living", "age", "phone", "city", "note"].forEach(function (f) {
          if ((!cur[f] || cur[f] === "unknown") && m[f] && m[f] !== "unknown") cur[f] = m[f];
        });
      }
    });
    saveList(REG_KEY, out);
    status("Registry deduped: " + list.length + " → " + out.length + " (removed " + removed + " dupes)");
    refreshUI();
    return out;
  }

  function openVitalsPill() {
    ensurePopCss();
    closePop();
    var dir = directory();
    var pop = d.createElement("div");
    pop.className = "uft-hk-pop";
    pop.style.width = "340px";
    pop.innerHTML = '<div class="hd">Vitals for member cards</div>';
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
        if (q && m.name.toLowerCase().indexOf(q) < 0) return;
        var o = d.createElement("option");
        o.value = m.name;
        o.textContent = m.name + (m.role ? " · " + m.role : "");
        sel.appendChild(o);
      });
    }
    fillNames("");
    search.addEventListener("input", function () { fillNames(search.value); });
    sel.addEventListener("change", function () {
      var m = dir.filter(function (x) { return x.name === sel.value; })[0];
      if (!m) return;
      form.querySelector("#hk-vit-living").value = m.living || "unknown";
      form.querySelector("#hk-vit-gender").value = m.gender || "";
      form.querySelector("#hk-vit-age").value = m.age || "";
      form.querySelector("#hk-vit-role").value = m.role || "";
    });
    if (sel.options.length) sel.dispatchEvent(new Event("change"));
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
      status("Vitals saved for " + name);
      closePop();
      refreshUI();
    });
    pop.style.left = "12px";
    pop.style.top = "72px";
    d.body.appendChild(pop);
    activePop = pop;
    search.focus();
  }

  /* ---------- Toolbar ---------- */
  function injectToolbar() {
    if ($("uft-hk-bar")) return;
    var bar = d.createElement("div");
    bar.id = "uft-hk-bar";
    bar.className = "uft-hk-bar";
    bar.setAttribute("data-build-seal", "AMANA-TREE-HK-20261225");
    bar.innerHTML =
      '<button type="button" id="hk-auto">⚡ Auto-build all</button>' +
      '<button type="button" id="hk-dedupe">🧹 Dedupe registry</button>' +
      '<button type="button" id="hk-vitals">💚 Vitals</button>' +
      '<button type="button" id="hk-unload" class="warn">⏏ Unload JSON</button>' +
      '<button type="button" id="hk-fold">▤ Fold lists</button>';
    var anchor =
      $("uft-workspace") ||
      d.querySelector(".amana-card") ||
      d.querySelector("main") ||
      d.body;
    anchor.insertAdjacentElement("afterbegin", bar);
    $("hk-auto").addEventListener("click", function () {
      autoBuildAll();
      // also click original if present
      var b = $$("button").filter(function (x) { return /auto-build tree/i.test(x.textContent || ""); })[0];
      if (b) try { b.click(); } catch (e) {}
      setTimeout(autoBuildAll, 100);
    });
    $("hk-dedupe").addEventListener("click", dedupeRegistry);
    $("hk-vitals").addEventListener("click", openVitalsPill);
    $("hk-unload").addEventListener("click", function () {
      if (w.confirm("Unload imported JSON member cards from this device? Registry entries stay.")) unloadLoadedJson();
    });
    $("hk-fold").addEventListener("click", function () {
      foldDirectoryChips();
      foldMemberSections();
      dietRegistryPills();
      status("Lists folded · Registry pills trimmed.");
    });
  }

  function refreshUI() {
    wireSearchableSelects();
    foldDirectoryChips();
    dietRegistryPills();
    if (typeof w.ClarityAmanaTreeFortify === "object" && w.ClarityAmanaTreeFortify.refreshDir) {
      try { w.ClarityAmanaTreeFortify.refreshDir(); } catch (e) {}
    }
    // trigger fortify refreshDir via button
    $$("button").forEach(function (b) {
      if (/^↻?\s*Refresh$/i.test((b.textContent || "").trim())) {
        try { b.click(); } catch (e) {}
      }
    });
  }

  function patchAutoBuildButton() {
    $$("button").forEach(function (b) {
      if (!/auto-build tree/i.test(b.textContent || "") || b.dataset.hkAuto === "1") return;
      b.dataset.hkAuto = "1";
      b.addEventListener("click", function () {
        setTimeout(autoBuildAll, 30);
      });
    });
  }

  d.addEventListener("click", function (e) {
    if (activePop && !activePop.contains(e.target)) {
      // allow toolbar
      if (!(e.target && e.target.closest && e.target.closest("#uft-hk-bar"))) closePop();
    }
  });

  function boot() {
    ensurePopCss();
    injectToolbar();
    dietRegistryPills();
    wireSearchableSelects();
    foldDirectoryChips();
    foldMemberSections();
    patchAutoBuildButton();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 500);
  setTimeout(boot, 1400);
  setTimeout(function () { dietRegistryPills(); foldDirectoryChips(); }, 2200);

  w.ClarityAmanaTreeHK = {
    autoBuildAll: autoBuildAll,
    dedupeRegistry: dedupeRegistry,
    unloadLoadedJson: unloadLoadedJson,
    directory: directory,
    seal: "AMANA-TREE-HK-20261225"
  };
})(window, document);

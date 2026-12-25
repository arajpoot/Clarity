/*! amana-registry-search-popup-v1 · searchable member registry for inputs
 * Educational Amānah · on-device only
 */
(function (w, d) {
  "use strict";
  if (w.__AMANA_REG_POPUP_V1__ === "20261225") return;
  w.__AMANA_REG_POPUP_V1__ = "20261225";

  var REG_KEYS = ["clarity_uft_registry_v1", "clarity_uft_member_cards_v1"];
  var TREE_KEYS = ["clarity_uft_tree_v1", "clarity_user_family_tree_v1"];

  function loadMembers() {
    var list = [];
    var seen = {};
    function add(name, meta) {
      name = String(name || "").trim();
      if (!name) return;
      var k = name.toLowerCase();
      if (seen[k]) return;
      seen[k] = true;
      list.push({ name: name, meta: meta || "" });
    }
    REG_KEYS.forEach(function (key) {
      try {
        var raw = localStorage.getItem(key);
        if (!raw) return;
        var o = JSON.parse(raw);
        var arr = Array.isArray(o) ? o : (o.members || o.cards || []);
        arr.forEach(function (m) {
          if (!m) return;
          add(m.name, [m.role || m.relation || "", m.gender || "", m.living || m.status || ""].filter(Boolean).join(" · "));
        });
      } catch (e) {}
    });
    TREE_KEYS.forEach(function (key) {
      try {
        var t = JSON.parse(localStorage.getItem(key) || "{}");
        ["spouse","father","mother","self","uft-self","uft-spouse","uft-father","uft-mother"].forEach(function (k) {
          if (t[k]) add(t[k], k);
        });
        ["children","siblings","uft-children","uft-siblings"].forEach(function (k) {
          String(t[k] || "").split(/[\n,;]+/).forEach(function (n) { add(n.trim(), k); });
        });
        if (Array.isArray(t.registry)) t.registry.forEach(function (m) { if (m) add(m.name, m.role || ""); });
      } catch (e) {}
    });
    list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function ensureStyle() {
    if ($("amana-reg-popup-css")) return;
    var s = d.createElement("style");
    s.id = "amana-reg-popup-css";
    s.textContent =
      ".amana-reg-pop{position:absolute;z-index:9999;min-width:min(100%,280px);max-height:220px;overflow:auto;" +
      "background:#0c1612;border:1px solid rgba(212,180,90,0.45);border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,0.45);}" +
      ".amana-reg-pop input{width:100%;box-sizing:border-box;padding:0.45rem 0.55rem;border:0;border-bottom:1px solid rgba(212,180,90,0.25);" +
      "background:#0a1210;color:#e8f0ec;border-radius:12px 12px 0 0;font-size:0.85rem}" +
      ".amana-reg-pop button{display:block;width:100%;text-align:left;padding:0.4rem 0.55rem;border:0;background:transparent;color:#e8f0ec;" +
      "font-size:0.8rem;cursor:pointer;border-bottom:1px solid rgba(212,180,90,0.08)}" +
      ".amana-reg-pop button:hover,.amana-reg-pop button:focus{background:rgba(30,125,94,0.35)}" +
      ".amana-reg-pop .meta{opacity:0.65;font-size:0.72rem}" +
      ".amana-reg-trigger{margin-left:0.25rem;font-size:0.72rem;padding:0.15rem 0.45rem;border-radius:999px;" +
      "border:1px solid rgba(212,180,90,0.35);background:rgba(30,125,94,0.3);color:inherit;cursor:pointer}";
    d.head.appendChild(s);
  }
  function $(id) { return d.getElementById(id); }

  var activePop = null;
  function closePop() {
    if (activePop && activePop.parentNode) activePop.parentNode.removeChild(activePop);
    activePop = null;
  }

  function openPop(input) {
    ensureStyle();
    closePop();
    var members = loadMembers();
    var pop = d.createElement("div");
    pop.className = "amana-reg-pop";
    pop.setAttribute("role", "listbox");
    var search = d.createElement("input");
    search.type = "search";
    search.placeholder = "Search registry…";
    search.setAttribute("aria-label", "Search members");
    pop.appendChild(search);
    var list = d.createElement("div");
    pop.appendChild(list);

    function render(q) {
      q = String(q || "").toLowerCase().trim();
      list.innerHTML = "";
      var n = 0;
      members.forEach(function (m) {
        if (q && m.name.toLowerCase().indexOf(q) < 0 && (m.meta || "").toLowerCase().indexOf(q) < 0) return;
        n++;
        if (n > 40) return;
        var b = d.createElement("button");
        b.type = "button";
        b.innerHTML = m.name.replace(/</g, "") + (m.meta ? ' <span class="meta">' + m.meta.replace(/</g, "") + "</span>" : "");
        b.addEventListener("click", function () {
          var cur = input.value || "";
          // multi-line / comma fields: append
          if (input.tagName === "TEXTAREA" || /children|sibling|parent|heir|family|child/i.test(input.id + input.name + (input.getAttribute("placeholder") || ""))) {
            var parts = cur.split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
            if (parts.map(function (x) { return x.toLowerCase(); }).indexOf(m.name.toLowerCase()) < 0) parts.push(m.name);
            input.value = parts.join(", ");
          } else {
            input.value = m.name;
          }
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
          closePop();
          input.focus();
        });
        list.appendChild(b);
      });
      if (!n) list.innerHTML = '<div style="padding:0.5rem;font-size:0.78rem;opacity:0.7">No matches in on-device registry</div>';
    }
    render("");
    search.addEventListener("input", function () { render(search.value); });

    // position
    var rect = input.getBoundingClientRect();
    pop.style.position = "fixed";
    pop.style.left = Math.max(8, rect.left) + "px";
    pop.style.top = rect.bottom + 4 + "px";
    pop.style.width = Math.max(rect.width, 260) + "px";
    d.body.appendChild(pop);
    activePop = pop;
    search.focus();
  }

  function decorate(input) {
    if (!input || input.dataset.regDecorated === "1") return;
    if (input.type === "hidden" || input.type === "checkbox" || input.type === "radio") return;
    input.dataset.regDecorated = "1";
    var btn = d.createElement("button");
    btn.type = "button";
    btn.className = "amana-reg-trigger";
    btn.textContent = "Registry";
    btn.title = "Search on-device member registry";
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openPop(input);
    });
    // place after input
    if (input.parentNode) {
      if (input.nextSibling) input.parentNode.insertBefore(btn, input.nextSibling);
      else input.parentNode.appendChild(btn);
    }
    input.addEventListener("focus", function () {
      // optional light open on long lists — skip auto to avoid noise
    });
  }

  function scan() {
    ensureStyle();
    var nodes = d.querySelectorAll(
      "input[type='text'], input:not([type]), textarea, #ahr-spouse, #ahr-children, #ahr-parents, #ahr-siblings, #ahr-family, " +
      "#we-family, #we-executor, #we-bequests, [id^='uft-'], [id^='ahr-'], [id^='we-']"
    );
    nodes.forEach(decorate);
  }

  d.addEventListener("click", function (e) {
    if (activePop && !activePop.contains(e.target) && !(e.target && e.target.classList && e.target.classList.contains("amana-reg-trigger"))) {
      closePop();
    }
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", scan);
  else scan();
  setTimeout(scan, 600);
  setTimeout(scan, 1600);
  w.ClarityAmanaRegPopup = { scan: scan, open: openPop, members: loadMembers, seal: "AMANA-REG-POP-20261225" };
})(window, document);

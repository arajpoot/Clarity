
/*! companion-mount-text-leak-guard-v1 · removes orphan JS text nodes after tab mount
 * Root cause guard: broken tab HTML can leave "function foo(){...}" as visible text under cs-mount.
 * Educational only — not a fatwa.
 */
(function(w,d){
  "use strict";
  if (w.__COMPANION_MOUNT_TEXT_LEAK_GUARD_V1__) return;
  w.__COMPANION_MOUNT_TEXT_LEAK_GUARD_V1__ = true;

  function looksLikeLeakedJs(text){
    var t = String(text || "").trim();
    if (t.length < 24) return false;
    if (/^ARDEN_|^__\w+__\s*=/.test(t)) return true;
    if (/^function\s+\w+\s*\(/.test(t)) return true;
    if (/\}\)\(window\s*,\s*document\)\s*;?\s*$/.test(t) && t.indexOf("function") >= 0) return true;
    if (/getElementById\s*\(|querySelectorAll\s*\(/.test(t) && /function\s+/.test(t)) return true;
    return false;
  }

  function scrub(root){
    if (!root) return 0;
    var removed = 0;
    var walker = d.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function(node){
      if (!looksLikeLeakedJs(node.nodeValue)) return;
      // don't touch text inside SCRIPT/STYLE (should not appear as text nodes there in DOM)
      var p = node.parentNode;
      if (!p) return;
      var tag = (p.nodeName || "").toLowerCase();
      if (tag === "script" || tag === "style") return;
      p.removeChild(node);
      removed++;
    });
    return removed;
  }

  function onMount(){
    var mount = d.getElementById("cs-mount");
    if (!mount) return;
    try { scrub(mount); } catch(e){}
  }

  d.addEventListener("clarity:tab-mounted", function(){ setTimeout(onMount, 0); setTimeout(onMount, 50); });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onMount);
  else onMount();
  [100, 400, 1200].forEach(function(ms){ setTimeout(onMount, ms); });
})(window, document);

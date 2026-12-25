/*! amana-tree-registry-collapse-v1 · collapse long member registry */
(function (w, d) {
  "use strict";
  if (w.__AMANA_TREE_REG_COLLAPSE__ === "20261225") return;
  w.__AMANA_TREE_REG_COLLAPSE__ = "20261225";

  function collapse() {
    var lists = d.querySelectorAll("#uft-reg-list, #directory-list, .uft-reg, [data-registry-list]");
    lists.forEach(function (list) {
      if (list.dataset.collapseDone === "1") return;
      var items = list.children.length;
      if (items < 10) return;
      list.dataset.collapseDone = "1";
      var det = d.createElement("details");
      det.open = false;
      det.style.cssText = "margin:0.4rem 0;padding:0.4rem;border-radius:12px;border:1px solid rgba(212,180,90,0.28);background:rgba(0,0,0,0.15)";
      var sum = d.createElement("summary");
      sum.style.cssText = "cursor:pointer;font-weight:700;color:#d4b45a;font-size:0.85rem";
      sum.textContent = "Member registry (" + items + ") — expand / collapse";
      var parent = list.parentNode;
      parent.insertBefore(det, list);
      det.appendChild(sum);
      det.appendChild(list);
    });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", collapse);
  else collapse();
  setTimeout(collapse, 900);
  setTimeout(collapse, 2000);
  // observe fortify re-renders
  var obs = new MutationObserver(function () { setTimeout(collapse, 200); });
  if (d.body) obs.observe(d.body, { childList: true, subtree: true });
})(window, document);

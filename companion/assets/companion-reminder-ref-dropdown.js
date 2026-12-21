/*! companion-reminder-ref-dropdown.js · CALM · cmd-only · BUILD_SEAL NOISE-DIET-20261221 · not a fatwa
 * Verse + Samiʿnā selects owned by Qurʾān path / Peak — do not wrap those libs.
 */
(function(w,d){
  "use strict";
  if (w.__RP_REF_DD_V2__) return;
  w.__RP_REF_DD_V2__ = "CALM-CMD-ONLY-20261221";

  var MAP = [
    { lib: "rp-cmd-lib", label: "Choose āyah reference", aria: "Command library: choose Qur’an āyah reference" }
  ];

  function hideLib(lib){
    if (!lib) return;
    /* keep pills available for accessibility; only hide if dropdown built */
    lib.setAttribute("data-dd-backed", "1");
  }

  function syncSelect(lib, sel){
    if (!lib || !sel) return;
    var btns = lib.querySelectorAll("button");
    if (!btns.length) return;
    if (sel.options.length === btns.length + 1) return; /* already synced */
    var cur = sel.value;
    sel.innerHTML = "";
    var opt0 = d.createElement("option");
    opt0.value = "";
    opt0.textContent = "— Choose —";
    sel.appendChild(opt0);
    btns.forEach(function(b, i){
      var opt = d.createElement("option");
      opt.value = String(i);
      opt.textContent = (b.textContent || "").trim() || ("Item " + (i + 1));
      sel.appendChild(opt);
    });
    if (cur && sel.querySelector('option[value="'+cur+'"]')) sel.value = cur;
  }

  function wire(libId, label, aria){
    var lib = d.getElementById(libId);
    if (!lib) return;
    hideLib(lib);
    var wrapId = libId + "-dd";
    var wrap = d.getElementById(wrapId);
    if (!wrap) {
      wrap = d.createElement("div");
      wrap.id = wrapId;
      wrap.className = "rp-ref-dd";
      wrap.innerHTML =
        '<label id="'+wrapId+'-lbl" for="'+wrapId+'-sel">'+label+'</label>' +
        '<select id="'+wrapId+'-sel" aria-label="'+(aria||label)+'"></select>';
      if (lib.parentNode) lib.parentNode.insertBefore(wrap, lib);
      var sel = wrap.querySelector("select");
      ["pointerdown","mousedown","click"].forEach(function(evName){
        sel.addEventListener(evName, function(e){ e.stopPropagation(); }, true);
      });
      sel.addEventListener("change", function(){
        var i = parseInt(sel.value, 10);
        var btns = lib.querySelectorAll("button");
        if (btns[i]) {
          try { btns[i].click(); } catch (e) {}
        }
      });
    }
    syncSelect(lib, wrap.querySelector("select"));
  }

  var last = 0;
  function boot(){
    var now = Date.now();
    if (now - last < 600) return;
    last = now;
    MAP.forEach(function(m){ wire(m.lib, m.label, m.aria); });
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var tab = (ev && ev.detail && ev.detail.tab) || "";
      if (tab && String(tab).toLowerCase() !== "reminder") return;
    } catch (e) {}
    setTimeout(boot, 200);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 120); });
  else setTimeout(boot, 120);
})(window, document);

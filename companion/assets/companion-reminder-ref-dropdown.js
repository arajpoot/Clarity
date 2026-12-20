/*! companion-reminder-ref-dropdown.js · Reminder L2 extract · educational only — not a fatwa */
/*! Reminder dropdown-only · shell-safe taps · aria · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RP_REF_DD_V2__) return; w.__RP_REF_DD_V2__ = true;

  var MAP = [
    { lib: "rp-cmd-lib", label: "Choose āyah reference", aria: "Command library: choose Qur’an āyah reference" },
    { lib: "rp-sam-lib", label: "Choose report", aria: "Samiʿnā library: choose ḥadīth or report" },
    { lib: "rp-verse-lib", label: "Choose verse", aria: "Verse path library: choose āyah" }
  ];

  function hideLib(lib){
    if (!lib) return;
    lib.setAttribute("hidden", "");
    lib.setAttribute("aria-hidden", "true");
    lib.style.setProperty("display", "none", "important");
    lib.querySelectorAll("button").forEach(function(b){
      b.setAttribute("tabindex", "-1");
      b.style.setProperty("display", "none", "important");
    });
  }

  function syncSelect(lib, sel){
    if (!lib || !sel) return;
    var btns = lib.querySelectorAll("button");
    if (!btns.length) return;
    var cur = sel.value;
    sel.innerHTML = "";
    btns.forEach(function(b, i){
      var opt = d.createElement("option");
      opt.value = String(i);
      opt.textContent = (b.textContent || "").trim() || ("Item " + (i + 1));
      if (b.classList.contains("is-active")) opt.selected = true;
      sel.appendChild(opt);
    });
    if (cur && sel.querySelector('option[value="'+cur+'"]')) sel.value = cur;
    hideLib(lib);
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
      var ariaLabel = aria || label || "Choose reference";
      wrap.innerHTML =
        '<label id="'+wrapId+'-lbl" for="'+wrapId+'-sel">'+label+'</label>' +
        '<select id="'+wrapId+'-sel" aria-label="'+ariaLabel+'" aria-labelledby="'+wrapId+'-lbl"></select>';
      lib.parentNode.insertBefore(wrap, lib);
      var sel = wrap.querySelector("select");
      /* prevent shell capture */
      ["pointerdown","mousedown","touchstart","click"].forEach(function(evName){
        sel.addEventListener(evName, function(e){ e.stopPropagation(); }, true);
        wrap.addEventListener(evName, function(e){ e.stopPropagation(); }, true);
      });
      sel.addEventListener("change", function(){
        var i = parseInt(sel.value, 10);
        var btns = lib.querySelectorAll("button");
        if (btns[i]) {
          try { btns[i].click(); } catch (e) {}
          btns.forEach(function(b, j){ b.classList.toggle("is-active", j === i); });
        }
        hideLib(lib);
      });
    }
    syncSelect(lib, wrap.querySelector("select"));
    if (w.MutationObserver && !lib.__ddObs) {
      lib.__ddObs = new MutationObserver(function(){
        syncSelect(lib, wrap.querySelector("select"));
        hideLib(lib);
      });
      lib.__ddObs.observe(lib, { childList: true, subtree: true });
    }
  }

  function boot(){ MAP.forEach(function(m){ wire(m.lib, m.label, m.aria); }); }
  function onMount(ev){
    try {
      var tab = (ev && ev.detail && ev.detail.tab) || "";
      if (tab && String(tab).toLowerCase() !== "reminder") return;
    } catch (e) {}
    setTimeout(boot, 40);
    setTimeout(boot, 400);
    setTimeout(boot, 1200);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 100); });
  else setTimeout(boot, 100);
})(window, document);

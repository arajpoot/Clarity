/*! companion-reminder-pillar-deep.js · BUILD_SEAL PILLARS-SECTION-FINAL · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  var VER = "20261220PILLARS";
  var KEY = "clarity_rp_pillar_deep_v1";
  function load() {
    try {
      var raw = w.localStorage && localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.v === 1) return o;
      }
    } catch (e) {}
    return { v: 1, last: "shahadah", opened: {} };
  }
  function save(o) {
    try {
      if (w.localStorage) localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  }
  function open(name) {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    name = name || "shahadah";
    var st = load();
    st.last = name;
    st.opened[name] = (st.opened[name] || 0) + 1;
    save(st);
    root.querySelectorAll("[data-pd-desk]").forEach(function (c) {
      var on = c.getAttribute("data-pd-desk") === name;
      c.classList.toggle("is-open", on);
      if (on) c.removeAttribute("hidden");
      else c.setAttribute("hidden", "");
    });
    root.querySelectorAll("[data-pd]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-pd") === name ? "true" : "false");
    });
    var el = d.getElementById("pd-status");
    if (el) el.textContent = "Desk · " + name + " · banked on device";
  }
  function wire() {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    root.setAttribute("data-build-seal", "PILLARS-SECTION-FINAL-20261220");
    root.setAttribute("data-wire-live", "1");
    if (!root.__pdDelegate) {
      root.__pdDelegate = true;
      root.addEventListener(
        "click",
        function (ev) {
          var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-pd]") : null;
          if (!btn || !root.contains(btn)) return;
          try {
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            else ev.stopPropagation();
          } catch (e0) {}
          open(btn.getAttribute("data-pd"));
        },
        true
      );
    }
    if (root.getAttribute("data-pd-wired") === VER) {
      open(load().last || "shahadah");
      return;
    }
    root.setAttribute("data-pd-wired", VER);
    open(load().last || "shahadah");
  }
  function boot() {
    wire();
  }
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "").toLowerCase();
    } catch (e) {}
    if (t && t !== "reminder") return;
    setTimeout(boot, 90);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 40); });
  else setTimeout(boot, 40);

  w.ClarityPillarDeep = {
    open: open,
    wire: wire,
    boot: boot,
    section: "five-pillars-desks",
    seal: "PILLARS-SECTION-FINAL-20261220"
  };
  w.clarityReminderPillarDeep = w.ClarityPillarDeep;
  w.__RP_PILLAR_DEEP__ = VER;
})(window, document);

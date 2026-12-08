/*! companion-reflection-noise-diet-v1 · quiet cross-module noise on Reflection
 * Educational only — not a fatwa · Companion Reflection only
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_REFLECTION_NOISE_DIET_V1__) return;
  w.__COMPANION_REFLECTION_NOISE_DIET_V1__ = "20261208R1";

  function root() {
    return d.getElementById("cs-mount") || d;
  }

  function fold(el, summary) {
    if (!el || el.closest && el.closest("details.cs-noise-fold")) return;
    var det = d.createElement("details");
    det.className = "cs-noise-fold";
    det.setAttribute("data-noise-runtime", "1");
    var sum = d.createElement("summary");
    sum.className = "cs-noise-sum";
    sum.textContent = summary || "More · optional";
    var parent = el.parentNode;
    if (!parent) return;
    parent.insertBefore(det, el);
    det.appendChild(sum);
    det.appendChild(el);
  }

  function diet() {
    var r = root();
    if (!r) return;
    var tab = (d.body && d.body.getAttribute("data-active-tab")) || "";
    if (tab && tab !== "reflection") return;

    /* tajweed card is cross-module — keep collapsed unless user opens */
    var tj = r.querySelector("#tajweed-live-card");
    if (tj && !tj.closest("details")) fold(tj, "Daily tajweed (optional · Action/Craft)");

    /* path notes open stacks — close them */
    r.querySelectorAll("details").forEach(function (det) {
      var lab = (det.querySelector("summary") && det.querySelector("summary").textContent) || "";
      if (/path notes/i.test(lab)) det.open = false;
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = (ev && ev.detail && ev.detail.tab) || "";
    if (!t || t === "reflection") setTimeout(diet, 60);
  });
  setTimeout(diet, 400);
})(window, document);

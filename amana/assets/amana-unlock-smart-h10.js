/*! amana-unlock-smart-h10 · banking-style mode router · educational only — not a fatwa */
(function (w) {
  "use strict";
  if (w.__AMANA_UNLOCK_SMART_H10__) return;
  w.__AMANA_UNLOCK_SMART_H10__ = true;
  if (!/\/amana\/unlock\/?/.test(location.pathname || "")) return;
  var META_KEY = "clarity_amana_gate_meta_v1";
  function $(id) { return document.getElementById(id); }
  function hasVaultMarker() {
    try {
      var raw = localStorage.getItem(META_KEY);
      if (!raw) return false;
      var o = JSON.parse(raw);
      return !!(o && (o.hasMarker || o.ts));
    } catch (e) {
      try { return !!localStorage.getItem(META_KEY); } catch (e2) { return false; }
    }
  }
  function isUnlocked() {
    try {
      if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.isUnlocked)
        return !!w.ClarityAmanaEngine.isUnlocked();
    } catch (e) {}
    try { return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1"; } catch (e2) { return false; }
  }
  function setStatus(msg) {
    var el = $("amana-smart-status");
    if (el) el.textContent = msg || "";
    var legacy = $("amana-gate-status");
    if (legacy && msg) legacy.textContent = msg;
  }
  function ensureShell() {
    var shell = $("amana-smart-unlock-shell");
    if (shell) return shell;
    shell = document.createElement("section");
    shell.id = "amana-smart-unlock-shell";
    shell.setAttribute("data-gov-section", "AMANA-H10-SMART-GATE");
    shell.innerHTML =
      '<h2 id="amana-smart-title">Passphrase gate</h2>' +
      '<p class="sus-note" id="amana-smart-lead">On this device only · educational only — not a fatwa · not a bank.</p>' +
      '<div class="sus-mode" role="tablist">' +
      '<button type="button" data-mode="unlock" id="amana-smart-tab-unlock">I have a vault</button>' +
      '<button type="button" data-mode="create" id="amana-smart-tab-create">Create vault</button>' +
      '<button type="button" data-mode="reset" id="amana-smart-tab-reset">Reset vault</button></div>' +
      '<div id="amana-smart-panel-unlock" hidden>' +
      '<label for="amana-smart-pass-unlock">Vault passphrase</label>' +
      '<input id="amana-smart-pass-unlock" type="password" autocomplete="current-password" />' +
      '<div class="sus-actions"><button type="button" class="primary" id="amana-smart-btn-unlock">Open vault</button></div></div>' +
      '<div id="amana-smart-panel-create" hidden>' +
      '<label for="amana-smart-pass-new">New vault passphrase</label>' +
      '<input id="amana-smart-pass-new" type="password" autocomplete="new-password" />' +
      '<label for="amana-smart-pass-confirm">Confirm</label>' +
      '<input id="amana-smart-pass-confirm" type="password" autocomplete="new-password" />' +
      '<div class="sus-actions"><button type="button" class="primary" id="amana-smart-btn-create">Create &amp; open vault</button></div>' +
      '<p class="sus-note">Prefer 12+ characters. Never reuse banking passwords. Clarity cannot recover a lost passphrase.</p></div>' +
      '<div id="amana-smart-panel-reset" hidden>' +
      '<p class="sus-note">Clears the local vault marker on this browser only. Type <code>RESET VAULT</code> to confirm.</p>' +
      '<label for="amana-smart-reset-type">Confirmation</label>' +
      '<input id="amana-smart-reset-type" type="text" autocomplete="off" placeholder="RESET VAULT" />' +
      '<div class="sus-actions">' +
      '<button type="button" class="primary" id="amana-smart-btn-reset">Reset on this device</button>' +
      '<button type="button" class="ghost" id="amana-smart-btn-reset-cancel">Cancel</button></div></div>' +
      '<div id="amana-smart-panel-open" hidden>' +
      '<p class="sus-note">Session unlocked on this device.</p>' +
      '<div class="sus-actions">' +
      '<a href="/amana/dayn/" style="text-decoration:none;padding:.5rem 1.1rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.45);color:#fff8e7;font-weight:700">Dayn</a>' +
      '<a href="/amana/" style="text-decoration:none;padding:.45rem .9rem;border-radius:999px;border:1px solid rgba(212,180,90,.35);color:#e8d5a3">Desk</a>' +
      '<button type="button" class="ghost" id="amana-smart-btn-lock">Lock session</button></div></div>' +
      '<p class="sus-status" id="amana-smart-status" role="status"></p>' +
      '<p class="sus-note">Educational readiness only — not a fatwa, not a will, not legal or financial advice.</p>';
    var host = $("amana-passphrase-panel") || $("amana-vault-gate") || document.querySelector(".unlock-wrap") || document.querySelector("main") || document.body;
    if (host.firstChild) host.insertBefore(shell, host.firstChild); else host.appendChild(shell);
    document.body.classList.add("amana-smart-unlock-on");
    return shell;
  }
  function setMode(mode) {
    ["unlock","create","reset","open"].forEach(function (m) {
      var panel = $("amana-smart-panel-" + m);
      if (panel) panel.hidden = m !== mode;
    });
    ["unlock","create","reset"].forEach(function (m) {
      var tab = $("amana-smart-tab-" + m);
      if (tab) tab.setAttribute("aria-pressed", m === mode ? "true" : "false");
    });
    var title = $("amana-smart-title"), lead = $("amana-smart-lead");
    if (mode === "unlock") { if (title) title.textContent = "Open your vault"; if (lead) lead.textContent = "Returning on this device · enter the passphrase you created here."; }
    if (mode === "create") { if (title) title.textContent = "Create a vault passphrase"; if (lead) lead.textContent = "New on this device · passphrase never leaves this browser."; }
    if (mode === "reset") { if (title) title.textContent = "Reset vault on this device"; if (lead) lead.textContent = "Destructive · local marker only · educational — not a fatwa."; }
    if (mode === "open") { if (title) title.textContent = "Vault session open"; if (lead) lead.textContent = "Unlocked for this browser session · lock when you leave a shared device."; }
    var create = $("amana-gate-create"), unlock = $("amana-gate-unlock");
    if (create) create.hidden = mode !== "create";
    if (unlock) unlock.hidden = mode !== "unlock";
  }
  function syncPasswords() {
    var map = [
      ["amana-smart-pass-unlock","amana-pass-unlock"],
      ["amana-smart-pass-new","amana-pass-new"],
      ["amana-smart-pass-confirm","amana-pass-confirm"],
      ["amana-smart-reset-type","amana-reset-type"]
    ];
    map.forEach(function (pair) {
      var a = $(pair[0]), b = $(pair[1]);
      if (a && b) b.value = a.value;
    });
  }
  function clickLegacy(id) {
    syncPasswords();
    var btn = $(id);
    if (btn) { btn.click(); return true; }
    return false;
  }
  function wire() {
    ensureShell();
    document.body.classList.add("amana-smart-unlock-on");
    $("amana-smart-tab-unlock") && $("amana-smart-tab-unlock").addEventListener("click", function () { setMode("unlock"); });
    $("amana-smart-tab-create") && $("amana-smart-tab-create").addEventListener("click", function () { setMode("create"); });
    $("amana-smart-tab-reset") && $("amana-smart-tab-reset").addEventListener("click", function () { setMode("reset"); });
    $("amana-smart-btn-unlock") && $("amana-smart-btn-unlock").addEventListener("click", function () {
      if (!clickLegacy("amana-btn-unlock")) setStatus("Unlock control not ready — refresh.");
    });
    $("amana-smart-btn-create") && $("amana-smart-btn-create").addEventListener("click", function () {
      var a = ($("amana-smart-pass-new") || {}).value || "";
      var b = ($("amana-smart-pass-confirm") || {}).value || "";
      if (a.length < 8) { setStatus("Use at least 8 characters (12+ recommended)."); return; }
      if (a !== b) { setStatus("Passphrases do not match."); return; }
      if (!clickLegacy("amana-btn-create")) setStatus("Create control not ready — refresh.");
    });
    $("amana-smart-btn-reset") && $("amana-smart-btn-reset").addEventListener("click", function () {
      var t = (($("amana-smart-reset-type") || {}).value || "").trim();
      if (t !== "RESET VAULT") { setStatus("Type RESET VAULT exactly to confirm."); return; }
      var legacy = $("amana-btn-reset-vault") || $("amana-btn-reset");
      if (legacy) {
        var lr = $("amana-reset-type"); if (lr) lr.value = t; legacy.click();
      } else {
        try { localStorage.removeItem(META_KEY); } catch (e) {}
        try {
          if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.setUnlocked) w.ClarityAmanaEngine.setUnlocked(false);
          else sessionStorage.removeItem("clarity_amana_session_unlocked_v1");
        } catch (e2) {}
        setStatus("Local marker cleared on this device only · create a new passphrase.");
        setMode("create");
      }
    });
    $("amana-smart-btn-reset-cancel") && $("amana-smart-btn-reset-cancel").addEventListener("click", function () {
      setMode(hasVaultMarker() ? "unlock" : "create");
    });
    $("amana-smart-btn-lock") && $("amana-smart-btn-lock").addEventListener("click", function () {
      try {
        if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.setUnlocked) w.ClarityAmanaEngine.setUnlocked(false);
        else sessionStorage.removeItem("clarity_amana_session_unlocked_v1");
      } catch (e) {}
      setStatus("Session locked on this device.");
      setMode(hasVaultMarker() ? "unlock" : "create");
    });
    if (isUnlocked()) setMode("open");
    else if (hasVaultMarker()) setMode("unlock");
    else setMode("create");
    if (!$("amana-smart-hide-legacy")) {
      var style = document.createElement("style");
      style.id = "amana-smart-hide-legacy";
      style.textContent = "body.amana-smart-unlock-on #amana-gate-create,body.amana-smart-unlock-on #amana-gate-unlock{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;overflow:hidden!important}";
      document.head.appendChild(style);
    }
  }
  function boot() {
    wire();
    setTimeout(wire, 250);
    setTimeout(function () { if (isUnlocked()) setMode("open"); }, 600);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () {
    setTimeout(function () {
      if (isUnlocked()) setMode("open");
      else setMode(hasVaultMarker() ? "unlock" : "create");
    }, 80);
  });
})(window);

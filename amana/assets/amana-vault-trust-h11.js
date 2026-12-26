/*! amana-vault-trust-h11
 * Passphrase = root of trust · WebAuthn = optional daily convenience
 * On-device email hint (mailto self) · shared-device honesty · idle lock respect
 * Educational only — not a fatwa · not a bank · not legal advice
 */
(function (w) {
  "use strict";
  if (w.__AMANA_VAULT_TRUST_H11__) return;
  w.__AMANA_VAULT_TRUST_H11__ = true;
  if (!/\/amana\/unlock\/?/.test(location.pathname || "")) return;

  var META_KEY = "clarity_amana_gate_meta_v1";
  var HINT_EMAIL_KEY = "clarity_amana_hint_email_v1";
  var WEBAUTHN_KEY = "clarity_amana_webauthn_cred_v1";
  var SHARED_KEY = "clarity_amana_shared_device_v1";
  var IDLE_DEFAULT_MS = 12 * 60 * 1000;
  var IDLE_SHARED_MS = 3 * 60 * 1000;

  function $(id) { return document.getElementById(id); }
  function status(msg) {
    var el = $("amana-trust-status");
    if (el) el.textContent = msg || "";
  }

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
    try {
      return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1";
    } catch (e2) { return false; }
  }

  function setUnlocked(on) {
    try {
      if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.setUnlocked) {
        w.ClarityAmanaEngine.setUnlocked(!!on);
        return;
      }
    } catch (e) {}
    try {
      if (on) sessionStorage.setItem("clarity_amana_session_unlocked_v1", "1");
      else sessionStorage.removeItem("clarity_amana_session_unlocked_v1");
    } catch (e2) {}
    try {
      document.dispatchEvent(new CustomEvent("clarity-amana-unlock-change", { detail: { unlocked: !!on } }));
    } catch (e3) {}
  }

  function sharedMode() {
    try { return localStorage.getItem(SHARED_KEY) === "1"; } catch (e) { return false; }
  }

  function setShared(on) {
    try {
      if (on) localStorage.setItem(SHARED_KEY, "1");
      else localStorage.removeItem(SHARED_KEY);
    } catch (e) {}
  }

  function b64url(buf) {
    var str = "";
    var bytes = new Uint8Array(buf);
    for (var i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
    return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function fromB64url(s) {
    s = (s || "").replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }

  function webauthnAvailable() {
    return !!(w.PublicKeyCredential && navigator.credentials && navigator.credentials.create);
  }

  function loadCred() {
    try { return JSON.parse(localStorage.getItem(WEBAUTHN_KEY) || "null"); } catch (e) { return null; }
  }
  function saveCred(obj) {
    try { localStorage.setItem(WEBAUTHN_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function clearCred() {
    try { localStorage.removeItem(WEBAUTHN_KEY); } catch (e) {}
  }

  async function registerWebAuthn() {
    if (sharedMode()) {
      status("Shared-device mode is on — biometrics disabled (honest limit).");
      return;
    }
    if (!hasVaultMarker()) {
      status("Create a passphrase vault first — passphrase is the root of trust.");
      return;
    }
    if (!webauthnAvailable()) {
      status("This browser does not support device unlock (WebAuthn).");
      return;
    }
    try {
      var challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);
      var userId = new Uint8Array(16);
      crypto.getRandomValues(userId);
      var cred = await navigator.credentials.create({
        publicKey: {
          challenge: challenge,
          rp: { name: "Clarity Amānah", id: location.hostname },
          user: {
            id: userId,
            name: "amana-vault@" + location.hostname,
            displayName: "Amānah vault (this device)"
          },
          pubKeyCredParams: [
            { type: "public-key", alg: -7 },
            { type: "public-key", alg: -257 }
          ],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required",
            residentKey: "preferred"
          },
          timeout: 60000,
          attestation: "none"
        }
      });
      if (!cred) {
        status("Device unlock cancelled.");
        return;
      }
      saveCred({
        id: cred.id,
        rawId: b64url(cred.rawId),
        ts: Date.now()
      });
      status("Device unlock enrolled on this browser · passphrase remains recovery root.");
      paint();
    } catch (err) {
      status("Could not enroll device unlock: " + (err && err.name ? err.name : "error"));
    }
  }

  async function unlockWithWebAuthn() {
    if (sharedMode()) {
      status("Shared-device mode: use passphrase only.");
      return;
    }
    var stored = loadCred();
    if (!stored || !stored.rawId) {
      status("No device unlock enrolled yet.");
      return;
    }
    if (!webauthnAvailable()) {
      status("WebAuthn unavailable.");
      return;
    }
    try {
      var challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);
      var assertion = await navigator.credentials.get({
        publicKey: {
          challenge: challenge,
          timeout: 60000,
          userVerification: "required",
          allowCredentials: [{
            type: "public-key",
            id: fromB64url(stored.rawId)
          }]
        }
      });
      if (!assertion) {
        status("Device unlock cancelled.");
        return;
      }
      // Daily convenience: opens session only. Passphrase remains root of trust / recovery.
      setUnlocked(true);
      status("Unlocked with device · educational only — not a bank.");
      paint();
    } catch (err) {
      status("Device unlock failed: " + (err && err.name ? err.name : "error"));
    }
  }

  function saveHintEmail() {
    var input = $("amana-trust-email");
    var v = (input && input.value || "").trim();
    if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      status("Enter a valid email or leave blank.");
      return;
    }
    try {
      if (v) localStorage.setItem(HINT_EMAIL_KEY, v);
      else localStorage.removeItem(HINT_EMAIL_KEY);
    } catch (e) {}
    status(v ? "Hint email saved on this device only · never uploaded by Clarity." : "Hint email cleared.");
    paint();
  }

  function mailSelfHint() {
    var email = "";
    try { email = localStorage.getItem(HINT_EMAIL_KEY) || ""; } catch (e) {}
    if (!email) {
      status("Save a hint email first (on this device only).");
      return;
    }
    // Write-to-Clarity style: user-owned mail client · no passphrase in body
    var subject = encodeURIComponent("Clarity Amānah · vault reminder (this device)");
    var body = encodeURIComponent(
      "This is a reminder you requested from Clarity Amānah on this device.\n\n" +
      "• You have (or had) an on-device vault marker in this browser.\n" +
      "• Clarity does not store your passphrase and cannot recover it.\n" +
      "• This message is only a hint — it does not contain your passphrase.\n" +
      "• Open: " + location.origin + "/amana/unlock/\n\n" +
      "Educational only — not a fatwa, not a bank, not legal advice.\n" +
      "Time (local): " + new Date().toString()
    );
    w.location.href = "mailto:" + encodeURIComponent(email) + "?subject=" + subject + "&body=" + body;
  }

  function ensurePanel() {
    if ($("amana-trust-h11")) return;
    var sec = document.createElement("section");
    sec.id = "amana-trust-h11";
    sec.setAttribute("data-gov-section", "AMANA-H11-TRUST");
    sec.innerHTML =
      "<h2>Trust · device unlock · hint</h2>" +
      '<p class="th-note"><strong>Root of trust:</strong> your passphrase (recovery). ' +
      "<strong>Daily convenience:</strong> optional device biometric / platform unlock. " +
      "Session idle-locks. Educational only — <strong>not a fatwa</strong> · not a bank.</p>" +
      '<div class="th-row">' +
      '<button type="button" id="amana-trust-bio-enroll">Enroll device unlock</button>' +
      '<button type="button" id="amana-trust-bio-unlock" class="ghost">Unlock with device</button>' +
      '<button type="button" id="amana-trust-bio-remove" class="ghost">Remove device unlock</button>' +
      "</div>" +
      '<p class="th-note" id="amana-trust-bio-state"></p>' +
      "<details><summary>Shared device honesty</summary>" +
      '<p class="th-note">On a shared phone, another enrolled fingerprint or face can open a biometric unlock. ' +
      "Turn on shared-device mode to disable biometrics and use a shorter idle lock.</p>" +
      '<div class="th-row"><button type="button" id="amana-trust-shared-toggle">Toggle shared-device mode</button></div>' +
      '<p class="th-note" id="amana-trust-shared-state"></p></details>' +
      "<details open><summary>Hint email (on this device only)</summary>" +
      '<p class="th-note">Like Write to Clarity: your own mail app sends a reminder to yourself. ' +
      "Clarity does not receive the email or your passphrase.</p>" +
      '<label for="amana-trust-email">Email for self-hint</label>' +
      '<input id="amana-trust-email" type="email" autocomplete="email" placeholder="you@example.com" />' +
      '<div class="th-row">' +
      '<button type="button" id="amana-trust-email-save">Save hint email</button>' +
      '<button type="button" class="ghost" id="amana-trust-email-mail">Mail myself a reminder</button>' +
      "</div></details>" +
      '<p class="th-status" id="amana-trust-status" role="status"></p>' +
      '<p class="th-note">Idle lock still applies after unlock. Export / reset should use passphrase discipline. Mistakes remain ours.</p>';

    var host =
      $("amana-smart-unlock-shell") ||
      $("amana-passphrase-panel") ||
      $("amana-vault-gate") ||
      document.querySelector("main") ||
      document.body;
    if (host && host.parentNode && host.id === "amana-smart-unlock-shell") {
      if (host.nextSibling) host.parentNode.insertBefore(sec, host.nextSibling);
      else host.parentNode.appendChild(sec);
    } else if (host) {
      host.appendChild(sec);
    }

    $("amana-trust-bio-enroll").onclick = function () { registerWebAuthn(); };
    $("amana-trust-bio-unlock").onclick = function () { unlockWithWebAuthn(); };
    $("amana-trust-bio-remove").onclick = function () {
      clearCred();
      status("Device unlock removed from this browser.");
      paint();
    };
    $("amana-trust-shared-toggle").onclick = function () {
      setShared(!sharedMode());
      status(sharedMode() ? "Shared-device mode on · biometrics off · shorter idle." : "Shared-device mode off.");
      applyIdlePolicy();
      paint();
    };
    $("amana-trust-email-save").onclick = saveHintEmail;
    $("amana-trust-email-mail").onclick = mailSelfHint;
  }

  function paint() {
    ensurePanel();
    var cred = loadCred();
    var bioState = $("amana-trust-bio-state");
    if (bioState) {
      if (sharedMode()) bioState.textContent = "Shared-device mode: use passphrase only.";
      else if (!webauthnAvailable()) bioState.textContent = "WebAuthn not available in this browser.";
      else if (!hasVaultMarker()) bioState.textContent = "Create passphrase vault first (root of trust).";
      else if (cred && cred.id) bioState.textContent = "Device unlock enrolled · passphrase remains recovery.";
      else bioState.textContent = "Device unlock not enrolled yet.";
    }
    var sh = $("amana-trust-shared-state");
    if (sh) sh.textContent = sharedMode() ? "Shared-device mode is ON." : "Shared-device mode is OFF.";
    var em = $("amana-trust-email");
    if (em && !em.value) {
      try { em.value = localStorage.getItem(HINT_EMAIL_KEY) || ""; } catch (e) {}
    }
    var unlockBtn = $("amana-trust-bio-unlock");
    if (unlockBtn) unlockBtn.disabled = sharedMode() || !loadCred() || !hasVaultMarker();
    var enrollBtn = $("amana-trust-bio-enroll");
    if (enrollBtn) enrollBtn.disabled = sharedMode() || !hasVaultMarker();
  }

  var idleTimer = null;
  var lastActive = Date.now();
  function idleMs() {
    return sharedMode() ? IDLE_SHARED_MS : IDLE_DEFAULT_MS;
  }
  function touch() { lastActive = Date.now(); }
  function applyIdlePolicy() {
    if (idleTimer) clearInterval(idleTimer);
    idleTimer = setInterval(function () {
      if (!isUnlocked()) return;
      if (Date.now() - lastActive > idleMs()) {
        setUnlocked(false);
        status("Session locked after idle · educational only.");
        paint();
      }
    }, 15000);
  }

  function boot() {
    ensurePanel();
    paint();
    applyIdlePolicy();
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
      document.addEventListener(ev, touch, { passive: true });
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && isUnlocked() && sharedMode()) {
        setUnlocked(false);
        status("Locked on tab hide (shared-device mode).");
        paint();
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  document.addEventListener("clarity-amana-unlock-change", function () { setTimeout(paint, 50); });
  setTimeout(paint, 400);
  setTimeout(paint, 1200);
})(window);

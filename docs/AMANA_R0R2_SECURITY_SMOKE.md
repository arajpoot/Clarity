# Amānah R0–R2 Security Smoke · 20261225AMANA-R0R2

**Educational only — not a fatwa · not legal advice.**

## R0 Truth map
See `amana/LOAD_MAP.json` — live HTML, sealed dayn chain, archive candidates.

## R1 Baseline
- `amana-security-baseline-v1.js`
- `visibilitychange` / `pagehide` → lock session
- `ClarityVaultGate.allowDaynVault` / `allowDaynLanding` require unlock

## R2 Sealed dayn
On `/amana/dayn/` when unlocked, load in order:
1. dayn-ensure-s45.js
2. dayn-mount-adapter-v2.js
3. dayn-ledger-v3.js
4. dayn-section-bridge-v3.js

Slots: `#clarity-landing-slot-dayn`, `#clarity-vault-slot-dayn`

## Manual smoke
1. Open dayn locked → no ledger paint / gate required
2. Unlock → sealed scripts load → slots fill
3. Hide tab → session locks
4. Return → locked until unlock again

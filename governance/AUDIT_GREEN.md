# Companion Reminder · CM01-REMINDER-SEAL2 · BUILD_SEAL · GREEN

**Bismillah.** Live crawl verified SEAL1 deployed but mount still failed. Root cause found and fixed.

## Live verification (before SEAL2)
- Shell wires SEAL1 assets: yes
- Reminder closed document: yes
- **Blocking error:** `#rp-asma-ux-fix` inline script  
  `data-src="..." src="about:blank"+encodeURIComponent(...)` → **Invalid left-hand side in assignment**
- Global error fence recorded fails → after 2 faults → soft-reset plaque (even when HTML had mounted)

## Multi-cycle sim (8/8 GREEN)
1. All 15 inline scripts syntax OK  
2. Asma list src assignment fixed  
3. Document closed  
4. Fortify sanitize + syntaxSafe  
5. syntaxSafe rejects bad code  
6. Sandbox ERROR_FENCE_SEAL2  
7. No plaque when tab body present  
8. Body payload `#rp-root` present  

## Deploy (required)
- `companion/tabs/reminder/index.html` — asma JS fix  
- `companion/assets/companion-tab-sandbox-v1.js` — SEAL2 fence  
- `companion/assets/companion-mount-fortify-v1.js` — syntaxSafe gate  
- `companion/assets/companion-reminder-stabilize-v1.js`  
- `companion/index.html` — `?v=20261208SEAL2`  

Hard-refresh `/companion/`. If plaque persists once: **Retry tab** (clears quarantine).

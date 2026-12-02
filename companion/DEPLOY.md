# Companion calm + tab integrity · GREEN

**Bismillāh.** Refresh keeps the active tab. Reality / Reflection / Action media noise softened (not deleted).

## Fixes
1. **Refresh → Reminder** — `companion-tab-persist-v2.js` syncs hash · session · local · legacy `clarity_active_tab`; bridges `switchTab` → shell `mountTab`; full-path `history.replaceState`
2. **Tab noise** — `companion-tab-calm-v1.js` lazy iframes; 3rd+ embeds wait for “Load media” (enrichment held)

## Deploy (no hand-edit required)
1. Upload `assets/companion-tab-persist-v2.js` → `companion/assets/`
2. Upload `assets/companion-tab-calm-v1.js` → `companion/assets/`
3. Replace `companion/index.html` with pack `index.html`
4. Purge CDN · hard-refresh

## Verify
```js
__COMPANION_TAB_PERSIST_V2__  // "20261201C1"
__COMPANION_TAB_CALM_V1__     // "20261201C1"
// Open #action · refresh · stay on Action
```

## Sim
`reports/CALM_SIM.json` · **5/5 GREEN** · campus isolation PASS

Other rooms untouched · Craft links held · body HTML not stripped

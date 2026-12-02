# Companion FINAL rail F1 — adhkār + quiet

**Bismillāh — one final try.**

## Why earlier packs failed in browser
- Adhkār markup existed but could stay **covered / not re-applied** after resilient mount
- Reflection quiet depended on events that sometimes never fired
- Script order lost to later chrome hydrate

## This pack (aggressive)
`companion-final-rail-v1.js` loaded **last** before `</body>`:
1. **Force-visible** `#cs-tab-adhkar` (inline !important + sticky above door)
2. **Wraps `mountTab`** so every tab switch updates adhkār
3. Rail click + `clarity:tab-mounted` + hashchange + interval re-assert
4. Reflection: defers iframe 2+ behind “Load media”

## Deploy (must do all three)
1. Upload `assets/companion-final-rail-v1.js` → **`companion/assets/`**
2. Replace **`companion/index.html`** with pack index (script is **last**)
3. **Purge Cloudflare cache** for `/companion/` and `/companion/assets/*`
4. Phone: close tab fully → reopen (or clear site data once)

## Verify on device
```js
__COMPANION_FINAL_RAIL_V1__  // "20261202F1"
document.getElementById('cs-tab-adhkar').getBoundingClientRect()
// height > 0 and visible above bottom rail
ClarityFinalRail.apply('action')  // Arabic should change
```

Educational wording only — not a fatwa.

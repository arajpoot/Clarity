# Companion fortify F2 · full deploy (no manual editing)

**Bismillāh.** Drop-in package. Other rooms untouched. Tab **bodies** not modified (`enrichment: held`).

## Package contents

| Path | Action |
|------|--------|
| `index.html` | **Replace** live `companion/index.html` (fortify already wired after mount-fortify) |
| `assets/companion-foundation-fortify-v1.js` | Upload to `companion/assets/` |
| `assets/companion-tab-sandbox-v1.js` | Upload to `companion/assets/` |

Optional same-folder copies of shell/boot scripts are for offline completeness; live already has them.

## Deploy steps

1. Upload the two fortify JS files → `companion/assets/`
2. Upload `index.html` → `companion/index.html` (overwrite)
3. Purge CDN / hard-refresh `https://clarity-dawah.fyi/companion/`

**No snippet pasting. No hand-editing.**

## Verify

```js
__COMPANION_TAB_SANDBOX_V1__           // "20261201F2"
__COMPANION_FOUNDATION_FORTIFY_V1__    // "20261201F2"
ClarityTabSandbox.fails()
```

- Tab rail still switches  
- Craft links still open `/craft/`  
- Campus / Yawm / Amānah unchanged  

## Sandbox audit

`reports/LIVE_SIM.json` — **5/5 GREEN** · campus isolation **PASS** · boom faults recorded · shell survives

## Governance

- Companion isolation held  
- Craft **links** intact  
- Body richness held (tabs not rewritten in this pack)

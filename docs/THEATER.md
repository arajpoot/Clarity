# Clarity Companion · §S1 Democracy package

## Deploy (GitHub / Cloudflare)
1. Copy `companion/index.html` → repo `companion/index.html`
2. Copy `companion/assets/companion-shell-v1.js` → repo `companion/assets/companion-shell-v1.js`
3. Hard refresh. Shell script query should be `?v=20261211S1SKEL` (already in index).

## Two-tier powers
- `ClarityShellPowers` — federal: route, mount, runAllScripts, dispatchMounted, chrome
- `ClarityTabPowers` — provincial: curriculum, drawers, engines, memeStudio, quiz, …

## Smoke
- Reminder hierarchy + drawers
- Notes meme studio
- Banner embed
- Console: `ClarityShellPowers.tier === 1` and `ClarityTabPowers.tier === 2`

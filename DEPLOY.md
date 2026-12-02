# Asmāʾ FAQ expand + link harden · ASMA6

## Fixes
1. **Questions expand** — native `<details>` was unreliable under mobile/shell CSS; replaced with **button accordion** (`aria-expanded`, one open at a time).
2. **External links** — Qurʾān / Sunnah / Falah:
   - `https://` only
   - `target="_blank"` + `rel="noopener noreferrer nofollow"`
   - click opens via `window.open(..., "noopener,noreferrer")` so shell capture cannot swallow the navigation
3. **pointer-events** forced auto on FAQ + source links

## Deploy
1. Upload overwrite:
   - `companion/assets/companion-asma-shell-v1.js`
   - `companion/assets/companion-asma-deep-v1.css`
2. Optional: replace `companion/index.html` (cache-bust `?v=20261202ASMA6`)
3. Purge CDN · hard-close tab · reopen Reminder

## Verify
- Tap a question → answer panel opens  
- Tap again (or another) → toggles  
- Falah / Quran.com open in a new tab  

```js
__COMPANION_ASMA_SHELL_V1__  // "20261202ASMA6"
```

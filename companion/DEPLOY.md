# Baseline fortify B1 — protect path + adhkār

**Bismillāh.** Additive only. Does **not** replace shell, path-gov, or adhkār owners.

## Protects
1. **Learning path** — `section.cs-path` + `[data-cs-path]` stay visible & clickable  
2. **Adhkār** — `#cs-tab-adhkar` not hidden (does **not** overwrite dhikr text owners)  
3. **Isolated status banner** `#cs-status-banner` above door rail:
   - Path chip  
   - Tab · Adhkār chip  
   - Meme status chip (`clarity_meme_status_v1` / Craft idle)

## Deploy
1. Upload `companion-baseline-fortify-v1.js` → `companion/assets/`
2. Replace `companion/index.html` **or** add after foundation-fortify:
   ```html
   <script src="/companion/assets/companion-baseline-fortify-v1.js?v=20261202B1"></script>
   ```
3. Soft purge CDN · hard-refresh  

## Do not
- Deploy final-rail / wire-adhkar packs on top of this baseline  
- Remove existing `#cs-tab-adhkar` markup  

## Verify
```js
__COMPANION_BASELINE_FORTIFY_V1__  // "20261202B1"
document.getElementById('cs-status-banner')
document.getElementById('cs-tab-adhkar')  // still present
```

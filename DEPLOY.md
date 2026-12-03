# Companion housekeep HK2 + theme scope

## 1. YouTube / 99 Names embeds
- Live scrub hides `#asma-names-lecture-card` and asma lecture details on **Reality / Reflection**
- Blanks iframes whose parent text is 99 Names / Asmāʾ lectures
- Optional: deploy `tabs-reality-index.html` / `tabs-reflection-index.html` for static removal

## 2. Tab persistence (refresh)
- Writes `#tab` + session/local keys on every rail click and mount
- Restores last tab after reload (not forced Reminder)

## 3. Furnish Your Grave · the real path
- Hidden when `data-active-tab` ≠ `reminder` (CSS + text scrub)

## 4. Day / Night / Auto → whole Companion
- `companion-theme-scope-v1.css` applies light/dark tokens to:
  - body, path grid, mount plaques, Asmāʾ / Prophet cards, adhkār, status chips, door rail, inputs
- Watches `data-theme` and system preference when Auto is selected

## Deploy
1. Upload:
   - `companion/assets/companion-housekeep-v2.js`
   - `companion/assets/companion-theme-scope-v1.css`
2. Replace `companion/index.html` (pack) or add the link+script after baseline-fortify
3. Optional tab HTML replacements for Reality/Reflection
4. Purge CDN · hard-close · reopen

```js
__COMPANION_HOUSEKEEP_V2__  // "20261202HK2"
document.documentElement.getAttribute('data-theme')
```

Test: Day mode on Reminder plaques · Notes without Furnish · Reality refresh stays Reality.

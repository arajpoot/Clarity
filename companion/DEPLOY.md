# Companion housekeep HK1

## Fixes
1. **Furnish Your Grave · the real path** — hidden on every tab except **Reminder** (CSS + DOM scrub)
2. **Tab refresh** — writes `#hash` + session/local keys; restores tab after load (not forced Reminder)
3. **99 Names lectures** — Reality tab file strips `#asma-names-lecture-card` (now on Reminder Asmāʾ); Reflection asma-lecture details commented; live CSS hides leftovers

## Deploy
1. Upload `companion/assets/companion-housekeep-v1.js`
2. Replace `companion/index.html` **or** add script after baseline-fortify
3. Replace optional:
   - `companion/tabs/reality/index.html` ← pack `tabs-reality-index.html`
   - `companion/tabs/reflection/index.html` ← pack `tabs-reflection-index.html`
4. Purge CDN · hard-close · reopen

```js
__COMPANION_HOUSEKEEP_V1__  // "20261202HK1"
```

Open Notes — Furnish plaque should not appear. Refresh on Reality — stay on Reality.

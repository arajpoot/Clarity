# Asmāʾ SHELL owner ASMA5 — one-try fix

## Root cause (honest)
Reminder **tab** HTML includes asma scripts, but Companion `mountTab` injects tab HTML via **innerHTML**. Browsers **do not execute** those `<script src>` tags. The card stayed on **static defaults** (“Loading reflection…”, meta “—”).

## Fix
Load **`companion-asma-shell-v1.js` from the shell** (`companion/index.html`), not only from the tab:
- Listens `clarity:tab-mounted`
- **MutationObserver** on `#cs-mount`
- Retries paint 0–3500ms
- Same Falah-depth sections (ayat · faq · nearby)

## Deploy (required)
1. Upload:
   - `companion/assets/companion-asma-shell-v1.js`
   - `companion/assets/companion-asma-deep-v1.css` (same CSS)
2. Replace **`companion/index.html`** with pack index **or** add before `</body>`:
   ```html
   <link rel="stylesheet" href="/companion/assets/companion-asma-deep-v1.css?v=20261202ASMA5"/>
   <script src="/companion/assets/companion-asma-shell-v1.js?v=20261202ASMA5"></script>
   ```
3. Purge CDN · hard-close tab · reopen Companion → Reminder

## Verify
```js
__COMPANION_ASMA_SHELL_V1__  // "20261202ASMA5"
document.getElementById('rp-name-deep').textContent  // not "Loading…"
document.getElementById('rp-name-ayat')  // verse cards
```

Path / adhkār baseline untouched.

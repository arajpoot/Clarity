# Live verification report (2026-12-04)

## Static crawl (cache-busted)
- Live `tabs/reminder/index.html` **===** package v3 (same SHA, 180707 bytes).
- Markers present in live HTML: `rp-yt-fold-play-js`, `quiz-seeker-advance` (1), `rp-char-taj-fold`, `data-src` YT, `__RP_REMINDER_BOOT_V1__`.

## Why UI looked "unchanged"
Live shell loads **`companion-shell-v1.js`**, which mounts tabs as:

```js
wrap.innerHTML = body.innerHTML
```

**Inline `<script>` inside the Reminder tab is NOT executed** after mount.  
`companion-super-mount-v1.js` has `runScripts`, but it is **not** on the live shell index.

So tab-only JS (boot, YT fold play, seeker once) never ran in the browser.

## Live sim limitation
Headless Chrome CDP was SIGTERM'd in this environment; verification is from HTTP identity + shell source analysis.

## Fix in this package
1. Keep Reminder **v3 markup** (seeker, folds, taj iframe).
2. Add **`rp-reminder-shell-runtime-v1`** to **`companion/index.html`** so logic runs in the shell after `clarity:tab-mounted` / mount mutations.

## Deploy both
```
companion/index.html
companion/tabs/reminder/index.html
```
Purge CDN + unregister SW if needed + hard close.

```js
__RP_REMINDER_SHELL_RUNTIME__  // "20261204R1"
```

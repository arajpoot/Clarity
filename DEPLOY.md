# Reminder tab-only v2

**Only file:** `companion/tabs/reminder/index.html`

## Why live Edge differed from the direct link
- Direct URL loads the full tab document.
- Companion shell mounts only `[data-cs-tab-body]` via `innerHTML` (no tab scripts).
- Native `<details>` toggles were unreliable in the shell (pills looked present but did not open players).

## v2 (still tab HTML only)
1. **Tafsīr embeds** — CSS **checkbox accordion** (`label for=` + `:checked`), named pills (Fātiḥah 1–3, 4–7, Class orientation). No JS. Tap label → panel with live iframe.
2. **Tajalliyāt** — always-visible player under Prophetic character (same as the direct view you liked).
3. **Seeker** — one full card at top of quiz + CSS hide of duplicates.
4. Real `iframe src=` everywhere (no `data-src`).

## Deploy
Upload `companion/tabs/reminder/index.html` · purge CDN · fully close Edge tab · reopen Companion → Reminder.

Direct check: `…/companion/tabs/reminder/?cb=2`  
Shell check: Companion → Reminder → Tafsīr pills should expand; Character shows Tajalliyāt video.

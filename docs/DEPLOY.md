# Reminder fix · self-contained HTML only

**Scope:** `companion/tabs/reminder/index.html` only. Other tabs/rooms untouched.

## Fixes included
1. **Post-mount boot** (`__RP_REMINDER_BOOT_V1__`) — re-paints seerah, stories, timeline, asma, prophet names, quiz after shell mount
2. **Broken YouTube link fixed** — orientation link + **iframe kept/enriched** (no YT removal)
3. **Tajalliyāt embed** in Prophetic character — CSS + runtime force **visible** (`#rp-char-tajalliyat`)
4. **Quiz seeker card deduped** — only `#quiz-seeker-advance` shown; extras removed/hidden
5. **Beacon dedupe** — single Cloudflare insight tag
6. Peak painters **exported to `window`** for boot

## Deploy
Upload only:
```
companion/tabs/reminder/index.html
```
Purge CDN · hard-close · open Reminder.

```js
__RP_REMINDER_BOOT_V1__  // "20261204B1"
document.querySelector('#rp-char-tajalliyat iframe').src  // s17YH8xrCS8
document.querySelectorAll('#fiqh-quiz-card .quiz-seeker-card:not([hidden])').length
```

Educational only — not a fatwa.

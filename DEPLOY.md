# Reminder fix v2 · self-contained HTML

**Only file:** `companion/tabs/reminder/index.html`

## Fixes vs live report
1. **Double Seeker card** — one `#quiz-seeker-advance` only, placed **after** daily quiz answers (not duplicated above tabs). CSS + JS remove any second path card without stages.
2. **Tajalliyāt in Prophetic character** — collapsible fold (`open` by default) + contained 16:9 iframe (`s17YH8xrCS8`). YouTube link kept. Not removed.
3. **Tafsīr YouTube over card** — each lecture wrapped in `<details class="ts-yt-fold">` with summary pill to **collapse/expand**. Iframes contained so they cannot cover the whole card.

## Deploy
Upload `tabs/reminder/index.html` · purge CDN · hard refresh Reminder.

```js
document.querySelectorAll('#fiqh-quiz-card .quiz-seeker-card').length // 1
document.getElementById('rp-char-taj-iframe').src
document.querySelectorAll('#tafseer-studio-card details.ts-yt-fold').length // >= 1
```

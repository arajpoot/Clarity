# Reminder fix v3

**File:** `companion/tabs/reminder/index.html` only

## Fixes
1. **Seeker card restored** — full `#quiz-seeker-advance` (stages Seeker→Guide) back **at top of quiz** (before Daily Fiqh tabs). Only that card kept.
2. **Embeds play in pills** — Tafsīr videos use `data-src` + load **on expand**; collapsed uses `about:blank`. No `display:none` on iframes (that blocked play). Character Tajalliyāt stays **open** with live `src` so it plays immediately.

Deploy · purge CDN · hard refresh.

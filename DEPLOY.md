# Reminder tab-only v4 — Tafsīr script-leak fix

**File:** `companion/tabs/reminder/index.html` only

## Fix
- Removed **all** inline `onclick="…"` handlers from Tafsīr studio (those were the visible “script leaks”).
- Tabs are **CSS-only** radio + label (works under shell `innerHTML`, no tab JS).
- **Three** lecture embeds always visible under the studio (Fātiḥah 1–3, 4–7, Class orientation).
- Teacher shelf restored with playlist/channel links.
- Character Tajalliyāt + Seeker one-card kept.

Deploy · purge CDN · fully close Edge · reopen.

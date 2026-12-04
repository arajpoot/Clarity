# Tafsīr & Quiz pills · root cause

## Root cause

1. **Shell mount** injects tab HTML with `innerHTML` (see `companion-shell-v1.js` / SOS recover).
2. **`innerHTML` does not execute `<script>`** unless `companion-mount-fortify-v1.js` re-inserts them.
3. **Quiz engine** `bind()` did:
   ```js
   if (!r || r._quizSealV3) return;
   r._quizSealV3 = true;
   ```
   After a failed/partial first bind, or when listeners were lost without a full node replace, **tabs never rebound**.
4. **Tafsīr** depended on long inline `onclick` + external `tafseer-studio-v1.js` boot; if external boot missed `#cs-mount` timing, only onclick remained — and any overlay/CSS `display` fight could hide panels.

## Fix (this package)

| Layer | Change |
|-------|--------|
| Quiz engine | Removed `r._quizSealV3` early skip |
| Tafsīr buttons | Short `onclick` sets `display` with `!important` |
| Quiz tabs | Explicit `onclick` panel switch |
| Hydrator | `reminder-pills-rootfix-v1` always rebinds on `clarity:tab-mounted` (no permanent skip) |
| Fallback | `paintQuizIfEmpty` paints one on-device question if engine blank |

**Audit: GREEN**

Educational only — not a fatwa.

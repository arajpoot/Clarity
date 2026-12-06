# Companion YouTube embed engine YT1

## Deploy
```
companion/assets/companion-yt-embed-engine-v1.js
companion/index.html
companion/tabs/reality/index.html
```

## What it does
- Central registry of educational playlists/videos by `data-embed-id`
- Lazy-load iframe **only when** a lecture drawer opens (no black empty box)
- Re-scans after every `clarity:tab-mounted` and mount mutations
- Works with `.clarity-embed-fold`, `.cs-yt-collapse`, `.cs-yt-slot`

## Smoke
Reality → Daily Seerah Moment → open each “Open lecture video” drawer → player appears.
Yaqeen / Urdu selectors still use loadYaqeenPlayer etc. + slots.

Educational only — not a fatwa.

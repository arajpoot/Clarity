# Craft Tajweed · C20TJ-DECK1G · MULTI-CYCLE ALL GREEN

**Bismillah.** Educational only — not an ijāzah / fatwa.

## Multi-cycle sim
- **20/20** scripts load (including vendor practice-coach)
- 3× DOMContentLoaded + load boots — no hard soft errors
- APIs: speak · recite · sample deck · curriculum · playMaster

## Fixes this pass
1. `practice-coach.js` — null-safe `parentNode.removeChild`
2. `studio-ux` — guard `sel.options && sel.options.length`
3. Voice recite — clean everyayah → alquran.cloud fallback (no empty URL)
4. Sample deck inject — fallback host if curriculum root missing

## Features retained
- Spoken sample deck L0–L1 (makhārij · words · āyah seeds)
- Natural Arabic Hear/Slow · Alafasy Reciter
- Full LMR / score / journal / curriculum shell

## Site-level deps (already on live host)
- `/assets/room-nav/clarity-room-nav-v1.js`
- `/craft/assets/clarity-craft-banner.jpg`

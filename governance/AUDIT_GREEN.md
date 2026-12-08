# Companion Banner · C5BANNER-SEAL1 · BUILD_SEAL · ALL GREEN

**Bismillah.** Scope: `/companion/banner/` only. Other rooms/tabs untouched.

## Governance reviewed
- `docs/GOVERNANCE_CONTRACT.md` — Companion job protected; enrichment hold; visibility; no false green
- `docs/COMPANION_FOUNDATION.md`
- `companion/GOVERNANCE_CONTRACT.md` — Companion-only path; banner AV retained
- `companion/C5_BANNER.md`

## Surface inventory (retained)
- Hijrī calendar grid · next event
- Local ṣalāh list · next prayer
- Makkah / Madinah temps
- Ḥaramain live controls (Makkah / Madinah stream)
- Still image fallback
- Rabbana cycle
- Surah listen (combo / search / play / stop)
- Educational seal: *educational only — not a fatwa · prayer times are approximate*

## Pass fixes
| Issue | Action |
|-------|--------|
| 8× Cloudflare beacon tags in source | Removed (CF injects live) |
| Missing fatwa-line seal | Footer added |
| Build stamp | `data-banner-build="C5BANNER-SEAL1"` |
| Asset cache | `?v=20261208SEAL1` |

## Audit checks
- Required DOM ids present
- 7 local script tags · 8 JS files on disk · 0 missing
- `node --check` all banner JS: pass
- 0 Craft/quiz/meme leaks
- `data-clarity-room="companion-banner"`
- **GREEN → BUILD_SEAL**

## Deploy
Replace on host:
- `companion/banner/index.html`
- `companion/banner/assets/css/*`
- `companion/banner/assets/js/*`
Hard-refresh `/companion/` (iframe) or open `/companion/banner/` directly.

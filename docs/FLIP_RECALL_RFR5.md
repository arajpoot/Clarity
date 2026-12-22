# Flip recall · RFR5 repair

## Errors found (live scan)
1. **Option text unreadable** — `.rfr-opts li` had no dedicated contrast CSS (dark-on-dark bars).
2. **No dedicated RFR stylesheet** — 404 for any `.css`; styles depended on ambient theme.
3. **Thin bank** — 8 cards; guides lacked collection · number · grade · URL.
4. **Flashcard back weak** — answer without structured source block.
5. **Grade panel** — not reliably shown after flip.
6. **Tab loader** — engine mainly from shell list; Reminder lacked local fallback.

## Phases
| Phase | Work |
|-------|------|
| F1 | CSS contrast + card faces |
| F2 | JS version RFR5 · inject CSS |
| F3 | Authentic bank (12) · Sunnah.com / Quran.com |
| F4 | Flashcard back source block · grade on flip |
| F5 | Reminder local loader fallback |
| F6 | Bismillāh audit |

## Deploy
1. Upload `companion/assets/companion-reminder-flip-recall.js`
2. Upload `companion/assets/companion-reminder-flip-recall.css`
3. Upload `companion/tabs/reminder/index.html` (loader only addition)
4. Bump shell asset query to `?v=20261221RFR5` if listed in shell boot
5. Purge CDN `/companion/assets/companion-reminder-flip-recall*` and `/companion/tabs/reminder/`

Educational only — not a fatwa.

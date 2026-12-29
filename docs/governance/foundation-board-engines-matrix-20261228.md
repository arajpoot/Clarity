# Companion Foundation Board · tab engines matrix (GOV repair 2026-12-28)

Educational only — not a fatwa. Inherits Master Contract §F1 §M1 §M2.

## Shell load venue (added this seal)

| Engine | Path | Tab |
|--------|------|-----|
| Hajj ihram panel | companion-hajj-ihram-panel-v1.js | action |
| Hajj steps | companion-hajj-steps-v1.js | action |
| Hajj video fix | companion-hajj-video-fix-v1.js | action |
| Action phase3–6 / hygiene / LMR / tajweed daily / hereafter-path | companion-action-*.js | action |
| Commanders desk | companion-action-commanders-desk-v1.js | action (existing) |
| Reminder seerah / tawheed | companion-reminder-*.js | reminder (existing) |
| Reflection desks | companion-reflection-*.js | reflection (existing) |
| Notes meme callig | companion-notes-meme-callig-v1.js | notes (existing) |

## Authority venue = tab HTML

Markup, desks, data-section remain tab-owned. Shell engines soft-noop when DOM absent.

## Notes paint owner

`window.__CLARITY_NOTES_PAINT_OWNER__ = "tab"` set by notes-ownership-guard-v1.

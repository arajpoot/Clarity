# Flip noise · live root cause · RFR7

## Live sim (not static)
1. Loaded `/companion/?tab=reminder`
2. Observed `#rfr-card` mutations on Flip
3. Style forced repeatedly:
   `display: block !important; visibility: visible !important; opacity: 1 !important`
4. Asset scan found owner: **`companion-path-curriculum-v1.js`**
   - `querySelectorAll("[id$='-card']")` → `show(node)` with `setProperty(..., "important")`
   - `click` capture → `paint` at 25ms + 120ms
   - `MutationObserver` on `#cs-mount` subtree → `paint` at 35ms

## Root cause
`#rfr-card` matches `[id$='-card']`. Every flip click re-runs curriculum paint and rewrites the card’s inline style → flicker / noise.

## Fix (RFR7)
Rename **`#rfr-card` → `#rfr-flash`** in HTML / JS / CSS so curriculum skips it.
Keep RFR6 quiet scene (gradients by default, no `Date.now()` image bust on flip).

## Verdict
ALL_GREEN · Companion Reminder only · educational only — not a fatwa.

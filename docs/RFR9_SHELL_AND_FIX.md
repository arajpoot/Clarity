# RFR9 · shell + question load + symmetry

## Root cause of "…" / 1/1
`resolveCard()` was recursively calling itself (`return resolveCard() || …`) → render crashed → placeholder "…" and default `1 / 1` stayed.

## Fixes
1. `resolveCard()` → `$("rfr-flash") || $("rfr-card")`
2. Shell pin `?v=20261221RFR9` (was `20261220L3`)
3. Reminder single CSS+JS load at RFR9
4. Centered symmetrical card (max-width 28rem, centered rails)

Educational only — not a fatwa.

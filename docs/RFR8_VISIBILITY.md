# RFR8 · flash card visibility

## Live evidence
- `#rfr-flash` present, text content present (question + options)
- Computed **height: 0px** · **minHeight: 0px**
- CSS on live was still RFR5 targeting **`.rfr-card` only** after rename to `.rfr-flash`

## Fix
- CSS targets `.rfr-card`, `.rfr-flash`, `#rfr-card`, `#rfr-flash`
- `min-height: 16rem !important` on flash desk
- opts/grid forced visible
- JS `resolveCard()` + inline minHeight safety on render

Educational only — not a fatwa.

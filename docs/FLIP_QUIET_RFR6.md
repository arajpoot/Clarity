# Flip recall quiet pass · RFR6

## Noise sources fixed
1. **Cache-bust `Date.now()` on every scene load** — forced new Unsplash fetches and flash on paint.
2. **`loadScene("auto")` on every `render()`** — rotated photo pool when changing cards / after grade.
3. **Duplicate grade `hidden` toggles** in `setFlipped`.
4. **Abrupt face swap** without soft opacity.

## Quiet defaults
- Auto / Soft scenes use **gradients only** (no network image noise on flip).
- Named scene chips may load **one stable photo** (no cache-bust).
- Flip only toggles `is-flipped` + grade panel — **no scene reload**.

Educational only — not a fatwa.

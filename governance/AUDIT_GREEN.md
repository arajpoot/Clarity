# Craft Calligraphy · C19CALLIG12-STROKE · ALL GREEN

**Bismillah.** Educational only — not an ijāzah / fatwa.

## Root cause
`drawStroke` used `var w = lineWidth`, which **shadowed** the window `w` and broke brush lookup / stroke drawing.

## Fixed
- Stroke drawing restored (`lw` for line width)
- Brush styles still drive width + smooth via `setBrush` / `__calBrush`
- Clear still hard-wipes bitmap + empties stroke list

## Sim
draw → strokes≥1 · clear → 0 · finger brush cfg=8.5 · draw again · GREEN

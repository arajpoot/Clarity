# Notes script seal v1

**Audit: GREEN (15/15)**

## Root cause
Repair scripts were injected **inside** `notes-meme-full-engine`. The first `</script>` closed the engine early; the remaining engine source rendered as **visible page text**.

## Fix
- Reassembled full-engine (head + tail after injection)
- Escaped `</script>` / `<script` inside engine body
- Script order: greet → full-engine → bg-repair → richness → fix-v2 → wire
- Build `CM01-NOTES-SCRIPT-SEAL-V1`

## Deploy
```
companion/tabs/notes/index.html
```
Purge Notes · hard refresh · **no JS flood**; try Download PNG + greeting.

Educational only — not a fatwa.

# Notes housekeeping · CM-NOTES-HK1 · BUILD_SEAL · GREEN

**Bismillah.** Notes tab only.

## Root causes (live)
1. **Directory stuck on Waiting** — Overpass could hang; promise never settled; lists never updated.
2. **Share desk not in meme studio** — `injectDesks` only appended/inserted relative to watermark; often appeared **below** directory at page bottom.

## Fixes
| Item | Fix |
|------|-----|
| Overpass hang | `fetchTimeout` + AbortController (~16s) per mirror |
| Empty results | **Nominatim** viewbox fallback for mosque / ḥalāl grocery / food |
| UX | Clear status when falling back or when both fail (point to Maps category buttons) |
| Share desk | **Static HTML** inside `#meme-section` (after enrich banner) |
| injectDesks | Wires existing static desk; does not create a second copy at bottom |
| Pins / categories | Restored (DIR4) |

## Deploy
Replace `companion/tabs/notes/index.html` only. Hard-refresh Notes.

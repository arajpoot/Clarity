# Craft Meme · Session enrich pack · C19MEME27-SESSION1

**Bismillah.** Educational only — not a fatwa.

## Scope
- **Touched:** `/craft/meme/index.html` · `/craft/assets/craft-meme-session-enrich-v1.js`
- **Untouched:** Companion, Campus, Yawm, Amānah, other Craft benches

## Deploy
1. Upload `craft/assets/craft-meme-session-enrich-v1.js` to the repo path of the same name.
2. Replace `craft/meme/index.html` with the pack file (or merge the session section + script tags).
3. Confirm these already exist on `main` (do not delete):
   - `craft-meme-shariah-scan-v1.js`
   - `craft-meme-bridge-v1.js`
   - `craft-meme-ratio-v1.js`
4. Hard-refresh `/craft/meme/`.

## What was missing on live (scan)
| Item | Live before | Pack |
|------|-------------|------|
| `clarityShariahScanUrl` script on page | Not in index script list | Linked |
| `craft-meme-bridge-v1.js` | Not linked | Linked |
| Hear meme audio | Absent | 🔊 Hear meme + Hear again |
| Calligraphy chips | Absent | Naskh · Kufi · Ruqʿah · Thuluth · Diwani · Nastaliq |
| Urdu greetings | Partial urdu-fetch only | صبح بخیر · شب بخیر · سلام |
| Upload / Blank | Absent on UI | 📁 Upload · ⬛ Blank |
| Holy / flowers / spiritual / night / dynamic | Partial scenery set | Added chips |
| One-tap verse+scene+hear | Surprise split only | ✨ Barakah pack |
| Reflection line → canvas | Absent | Labeled not-revelation |

## Governance checklist
- rooms_touched: **craft** (meme bench only)
- P1 educational stamp: held
- P2 free-type = reflection only: stamped in UI
- P4 isolation: no Companion/Campus/Amānah engines
- P6 Shariah scan script linked; fail-closed when API present
- enrichment: **added** (session inventory)
- visibility: **seen** (controls above desks, next to canvas)

## Smoke
- [ ] Canvas non-zero after load
- [ ] 🔊 Hear meme speaks (or default reminder lines)
- [ ] Calligraphy chip changes status line
- [ ] Upload stays on-device
- [ ] Barakah pack triggers surprise controls
- [ ] X/FB desks still open compose only

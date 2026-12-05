# Path harden · isolation + quiz rite link

## Issues (from live)
1. Script fight when forcing **Seeker** / tapping locked path tiles (multiple path listeners).
2. **Preview rite · Craft · Quiz (seeker bank)** fails when advancing (next door selected/locked).
3. Path tiles lacked isolated curriculum summaries.

## Package
| File | Change |
|------|--------|
| `companion/index.html` | Path tile isolation CSS; curriculum line on each door; `__CS_PATH_HARDEN_V1__` restores absolute Craft quiz/tajweed/meme links + Companion fallback; soft-lock tile clicks de-conflicted |
| `companion/tabs/reminder/index.html` | Current live Reminder (path syllabus) |

## Smoke
1. Companion · Seeker active → **Preview rite · Craft · Quiz** opens `clarity-dawah.fyi/craft/quiz/?from=path&rite=seeker`  
2. If needed, **Open quiz via Companion (fallback)**  
3. Locked tiles show message without UI thrash; **Study without path lock** still works  

Educational only — not a fatwa · not a grade of īmān.

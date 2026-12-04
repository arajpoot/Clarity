# Notes phased repair plan · live verify 2026-12-04

## Live verify (pre-repair)
| Check | Result |
|-------|--------|
| Hygiene V1 deployed | PASS (build id + arabic plaque) |
| Beacon free in source | FAIL — 1 CF beacon still present (edge/HTML) |
| index-old public | FAIL — junk still 200 |
| Orphan JS still served | Expected — quarantine only |
| BG chips present | PASS markup |
| BG reliability | RISK — Unsplash CORS / silent empty pool fail |

## Phase 1 — BG spine + beacon (THIS PACKAGE)
- Strip beacon lines from tab HTML
- Authoritative `memeFetchBg` repair (cycle pool, cache-bust, onerror → blank gradient)
- Tag scene chips with expected button ids
- `#meme-fetch-status` live region
- Build `CM01-NOTES-REPAIR-V1`

## Phase 2 — Unpublish junk (manual on GitHub)
- Delete or 404 `companion/tabs/notes/index-old.html`
- Optional: stop serving obvious orphan quiz-seal if Reminder fully owns quiz

## Phase 3 — Ownership calm
- Decide: tab inline engine **or** shell `companion-notes-meme-callig-v1` as single owner
- Prefer tab body authoritative (already stated in hygiene comment)

## Phase 4 — Quality
- Reduce `undefined` string noise in inline engine
- Replace remaining alert() fail paths with status line only

## Deploy Phase 1
```
companion/tabs/notes/index.html
```
Purge `/companion/tabs/notes/*` · hard refresh · tap Nature / Holy / Blank.

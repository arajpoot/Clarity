# Notes orphan manifest · hygiene v1

**Rule:** Do not link these from `companion/tabs/notes/index.html` without a dedicated smoke.
Enrichment stays in the Notes tab index only.

| Path | Reason |
|------|--------|
| `companion/assets/companion-notes-fix-v1.js` | legacy parallel stack |
| `companion/assets/companion-notes-island-v1.js` | legacy parallel stack |
| `companion/assets/companion-notes-lean-v1.js` | legacy parallel stack |
| `companion/assets/companion-notes-surface-v1.js` | legacy parallel stack |
| `companion/assets/notes-meme-host-guard-v1.js` | legacy parallel stack |
| `companion/assets/notes-path-progress-graph-v1.js` | path graph not mounted on Notes solo |
| `companion/assets/notes-path-progress-graph-v1.css` | path graph not mounted on Notes solo |
| `companion/assets/notes-quiz-seal-v4.js` | quiz moved to Reminder · L4 |
| `companion/modules/notes/companion-callig-notes-v1.js` | legacy parallel stack |
| `companion/modules/notes/companion-callig-notes-v1.css` | legacy parallel stack |
| `companion/modules/notes/companion-meme-isolate-v1.js` | legacy parallel stack |
| `companion/modules/notes/companion-meme-isolate-v1.css` | legacy parallel stack |
| `companion/modules/notes/companion-notes-housekeep-v1.js` | legacy parallel stack |
| `companion/modules/notes/companion-notes-housekeep-v1.css` | legacy parallel stack |
| `companion/modules/notes/notes-quiz-seal-v3.js` | quiz moved to Reminder · L4 |
| `companion/modules/notes/notes-quiz-seal-v4.js` | quiz moved to Reminder · L4 |
| `companion/modules/clarity-notes-recovery-v1.js` | recovery fossil — verify before delete |
| `companion/tabs/notes/index-old.html` | legacy tab snapshot — unpublish when smoke green |

## Keep (referenced)
- `companion/assets/companion-shell-v1.css` (tab)
- `companion/assets/companion-about-notes-v1.css` (tab)
- Shell assist: `companion-notes-meme-callig-v1.js` + `.css` (mount only — tab body authoritative)

## Hygiene applied
- Strip Cloudflare beacon scripts from Notes tab HTML (edge may still inject once)
- Build id → `CM01-NOTES-HYGIENE-V1`
- Ownership comment in `<head>`

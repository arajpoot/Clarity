# Reminder live sim · phased repair plan

## Live sim findings (sandbox crawl)

| Finding | Severity | Notes |
|---------|----------|--------|
| HTTP 200, ~110KB, build `CM01-REMINDER-ASMA-UX` | OK | Hygiene package not yet deployed |
| Script tags balanced 16/16 (live) | OK | Inline engines brace-ok |
| Beacon ×2 | P0 | Edge noise; strip from package |
| All harmony/asma **CSS in head** | P0 | Mount may drop head → plaques unstyled |
| Core engines **inside article** | OK | Better than Notes desk-outside bug |
| Asset JS/CSS 200 | OK | peak, fetch-guard, asma, tafseer, harmony |
| `index-old.html` still 200 | P1 | Junk surface; do not ship |
| `fragment.html` 200 | P1 | Partial 8 sections vs 25; confusion risk |
| Empty YT `src` in **JS strings** | Info | Not live DOM breakage |
| Curriculum sections 25 present | OK | No missing L0–L5 cores |

## Phases

### Phase 0 — Hygiene seal (this package)
- Strip CF beacon blocks
- Inject mount-safety CSS **inside** `<article>` (critical plaque/chip visibility)
- Echo minimal harmony tokens if head CSS absent
- Build `CM01-REMINDER-REPAIR-V1` + `data-reminder-repair="v1"`
- Curriculum text/order **unchanged**

### Phase 1 — Surface hygiene (docs + manual GH)
- Unpublish `index-old.html`, review `fragment.html` role
- Other tabs/rooms untouched

### Phase 2 — Functional (later, only if user reports)
- Quiz draw / asma deep / tafseer panels device QA
- Not in this package unless sim shows hard fail

## Scope
`companion/tabs/reminder/index.html` + docs only.

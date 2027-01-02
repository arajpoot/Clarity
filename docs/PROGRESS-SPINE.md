# Campus Progress Spine (cu_progress_spine_v1)

Educational study mirror only — **not a grade of īmān**, not an ijāzah, not a fatwa.

## Research notes (design influences, not imported products)
- Ordered path before volume (Clarity charter: Seeker → Practice → Consistency → Transmission).
- Habit / mutābaʿah style self-checks rather than GPA ranking.
- Spaced return (conductor) over streak theatre.
- Hifz literature separates *new* vs *review* streams — Campus keeps desk adab separate from lab drills.
- New-Muslim progress sheets use level gates with teacher sign-off — our soft "nothing before its time" echoes that without claiming authority.

## Schema (localStorage)
Key: `cu_progress_spine_v1`
```json
{
  "v": 1,
  "note": "Educational only — not a grade of īmān",
  "updated": "ISO-8601",
  "desks": {
    "practice": { "done": 2, "total": 5, "flags": {}, "at": "..." }
  },
  "events": [{ "t": "...", "desk": "practice", "done": 2, "total": 5 }]
}
```

## API
`CUProgressSpine.report(deskId, flags, meta)`
`CUProgressSpine.pathHint()`
`CUProgressSpine.snapshot()`
`CUProgressSpine.migrateLegacy()`

## Deploy
- `/campus/assets/js/cu-progress-spine-v1.js`
- `/campus/grading/index.html`
- desk pages: practice, consistency, transmission, amanah (reporters)

# Named-area path isolation · Reminder tab only

Middle ground: CSS Grid **named areas** inside the tab (not shell path-tile JS).

- Syllabus cards → `path-seeker | path-new | path-daily | path-dai`
- Curriculum door cards → `door-seeker | door-new | door-daily | door-dai`
- `minmax(0,1fr)` + `isolation: isolate` + `contain: layout paint`
- Viewer pills still filter one path; template areas collapse to that single slot

Deploy: `companion/tabs/reminder/index.html` only.

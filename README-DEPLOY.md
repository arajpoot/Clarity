# Reminder · Tafsīr studio assets (modules/tafseer-studio)

## Assets
- `companion/modules/tafseer-studio/studio-full.fragment.html` — original full studio
- `companion/modules/tafseer-studio/studio-clean.fragment.html` — onclicks removed
- `companion/modules/tafseer-studio/tafseer-studio-v1.css` — night theme
- Mounted inside Reminder `#door-tafseer` (closed by default)

## Studio tabs
1 Live āyah · 2 Learning path · 3 Reflect & act · 4 Teacher shelf · 5 Tools

Rotation: offline TF_BANK via core (live-tafsir-new / deep-path-new / tf-another).
Notes: on-device localStorage only.

## Deploy
```bash
rsync -av companion/modules/tafseer-studio/ /path/to/site/companion/modules/tafseer-studio/
rsync -av companion/tabs/reminder/index.html /path/to/site/companion/tabs/reminder/index.html
rsync -av companion/modules/reminder/companion-reminder-core-v1.js /path/to/site/companion/modules/reminder/
rsync -av companion/index.html /path/to/site/companion/index.html
```
Hard-refresh. Open Tafsīr door only when you want depth.

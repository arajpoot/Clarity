# Honest Reminder source fix · 20261129SRC

## Diagnosis
Runtime calm JS could not win: tab ships ~15KB Tafsīr + ~7KB SIQ always in the DOM, and shell fetch failures wipe the mount.

## Fix (source-level only)
`companion/tabs/reminder/index.html`
- Hero: Reminder · remember & obey
- Open: path map · Names · Commands · Samiʿnā · Spark · Prophet name
- Closed `<details>`: Tafsīr studio · Sharia IQ
- Full width (no 42rem clamp)

## Deploy
rsync -av companion/tabs/reminder/index.html /path/to/site/companion/tabs/reminder/index.html

Hard-refresh. Does not change shell fetch reliability.

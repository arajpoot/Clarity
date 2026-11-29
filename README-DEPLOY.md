# Reminder tab rebuild RB1 · shell-linked

## Scope
Only: `companion/tabs/reminder/index.html`
Other rooms / shell / path tiles: untouched.

## Shell contract
- `body data-cs-tab="reminder"`
- `div data-cs-tab-body="reminder"`
- Shell fetch: `/companion/tabs/reminder/?path=…` → DOMParser → mounts body into `#cs-mount`

## Default scroll (calm)
1. Hero
2. Slim path map
3. Beautiful Names
4. Commands
5. Samiʿnā
6. Prophetic spark (grade · collection · number)
7. Prophet’s name

## Closed doors
- Tafsīr — short one-āyah path + Quran.com
- Sharia IQ — max 3 practice questions (not the old deck)

## Deploy
```bash
rsync -av companion/tabs/reminder/index.html /path/to/site/companion/tabs/reminder/index.html
```
Hard-refresh Reminder tab.

Optional later: remove CALM5 script tags from companion/index.html (no longer needed).

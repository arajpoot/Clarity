# Notes fetch visible v1

**Audit: GREEN**

Root cause: fetch-desk script was **outside** `<article>` so Companion mount never ran it; hide CSS was only in `<head>`.

## Fix
- Static **Source desk** in HTML (always visible when mounted)
- CSS + desk script **inside** `<article>`
- Top/Middle/Bottom free-type labels removed; hidden textareas kept for engine
- Fixed `notes-doors` attribute leak
- Hard PNG retained

Deploy:
```
companion/tabs/notes/index.html
```
Hard refresh Notes — you should see Source desk pills, not Top/Middle/Bottom boxes.

Educational only — not a fatwa.

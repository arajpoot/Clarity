# Reminder visibility fix V1 · 20261207

## Cause
`rp-reminder-boot-v1` and other boots lived **after** `</article data-cs-tab-body>`, so Companion shell never mounted them. Content needed refreshes until side effects partially appeared.

## Fix
1. Move boot + yt-fold **inside** tab body
2. Boot re-paints on every `clarity:tab-mounted` (forceVisible + peak painters)
3. Shell collects scripts from **full document**
4. Path-visibility re-applies on tab-mounted

## Deploy
```
companion/tabs/reminder/index.html
companion/assets/companion-shell-v1.js
companion/assets/companion-path-visibility-v1.js
companion/index.html
```

Educational only — not a fatwa.

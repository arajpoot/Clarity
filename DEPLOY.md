# Live Action · full Tajweed kept · deferred load · 20261207TJ2

Built from **live** companion (not a prior undeployed pack).

## Enrichment
- Full Action DOM: tajweed-live-card, path, deep studio, LMR, phases content
- All 22 enrich scripts (Craft Tajweed stack + Action phases) load **async after mount**

## Freeze fix
- Shell does **not** sync-load external `src` on tab mount
- Action deferred chain · 50ms yield between files · idle start
- Cloudflare beacons not in tab HTML

## Deploy
```
companion/tabs/action/index.html
companion/assets/companion-shell-v1.js
companion/index.html
```

Educational only — not a fatwa.

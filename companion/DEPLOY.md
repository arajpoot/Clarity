# Companion integral repair R1 · GREEN

**Bismillāh.** Addresses live “Could not load tab / Failed to fetch”, tab-switch races, integrity script war, Notes empty surface.

## Live diagnosis
| Symptom | Cause |
|---------|--------|
| Failed to fetch plaque | Rapid tab switch aborts in-flight fetch; shell had no retry |
| Bounce / cross-wiring | `tab-integrity` `showDefault` → Reminder + split tab keys |
| Reflection “script war” | Shell + integrity both owning switch; path-gov + SIQ on shared boot |
| Notes empty cards | Mount race before notes-fix hydrate |

Tabs themselves return **HTTP 200** + `data-cs-tab-body` (bodies OK).

## Phases implemented
| Phase | Asset |
|-------|--------|
| **P0** | `companion-mount-resilient-v1.js` — serialize mounts, AbortController, 2 retries, Retry button, ignore stale |
| **P1** | `companion-tab-integrity-soft-v1.js` — switchTab → shell only; no force-Reminder |
| **P2** | `companion-notes-surface-v1.js` — rehydrate vault after notes mount |

## Deploy
1. Upload all three JS files → **`companion/assets/`**
2. Replace **`companion/index.html`** with pack copy (already wired)
3. Purge CDN · hard-refresh

## Verify
```js
__COMPANION_MOUNT_RESILIENT_V1__     // "20261201R1"
__COMPANION_TAB_INTEGRITY_SOFT_V1__  // "20261201R1"
// Rapid-switch Reality → Reflection → Action — no stuck Failed to fetch
// Refresh on Action stays Action (persist C1)
```

## Sim
`reports/INTEGRAL_SIM.json` · **5/5 GREEN**

Other rooms untouched · Craft links held · tab HTML not stripped

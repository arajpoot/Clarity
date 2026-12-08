# Companion STICKY2 · CM-REFLECT-STICKY2 · BUILD_SEAL · GREEN

**Bismillah.** Live crawl confirmed STICKY1 assets deployed; bounce still possible via legacy race.

## Persistent root cause (bounce → Reminder)
1. `companion-tab-integrity-v1.js` `showDefault()` wrote `clarity_active_tab = reminder` when that key was empty.
2. `companion-housekeep-v2.js` `earlyPersist()` at ~350ms called `mountTab(readTab())`, which could read the integrity key and **remount Reminder** over Reflection/Action/etc.

## Persistent noise
- Duplicate **path notes** blocks (×2 pairs) in Reflection HTML.
- Cross-module tajweed card still competing unless folded at runtime.

## Fixes (STICKY2)
| Module | Change |
|--------|--------|
| tab-integrity | No `showDefault` force when `ClarityCompanionShell` owns tabs; `switchTab` delegates to `mountTab`; writes all tab keys |
| housekeep-v2 | Skip remount if healthy non-reminder body present and readTab is reminder |
| reflection HTML | Deduped path notes |
| noise-diet | Runtime dedupe + fold |

## Deploy
- `companion/index.html` (`?v=20261208STICKY2`)
- `companion/assets/companion-tab-integrity-v1.js`
- `companion/assets/companion-housekeep-v2.js`
- `companion/assets/companion-shell-v1.js`
- `companion/assets/companion-reflection-noise-diet-v1.js`
- `companion/tabs/reflection/index.html`

Hard-refresh. Open Reflection → full refresh → stay on Reflection.

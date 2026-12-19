# Companion · Engine ownership & self-contained tabs
## Phased plan (start: Reminder) · BUILD_SEAL · educational only — not a fatwa

### Problem
Links, dropdowns, and in-page jumps often work in **standalone** `tabs/*/index.html` but fail or desync under **shell mount** (`companion/index.html` → `#cs-mount`). Cause classes:

1. **Shell capture** — click/hash handlers on document (nav, path, polish)
2. **Engine dual-bind** — shell `companion-tab-engines-v1.js` + tab inline peak-r3 both paint the same nodes
3. **Lazy map** — `companion-lazy-engines-v1.js` injects extra scripts only when rail tab is active
4. **Path visibility** — shell path scripts soft-hide shelves (`data-path-min`) so targets exist but are not visible
5. **Missing in-tab** — engines only registered on shell `clarity:tab-mounted`, never on bare file open

### Principle (Ottawa / §S1 + SEM-TOPO)
| Tier | Owns | Must not own |
|------|------|----------------|
| **Shell** | route, mount, runAllScripts, chrome, path federal, adhkār rail | curriculum engines, plaque paint, fetch educational corpora |
| **Tab** | plaque engines, localStorage tab keys, fetchEducational, drawers | bottom rail, banner, door routing |

### Live inventory (shell ~78 script tags)

#### A. Permanent shell (never port into tabs)
- `companion-boot-v2.js`
- `companion-shell-v1.js`
- `companion-mount-fortify-v1.js`
- `companion-mount-text-leak-guard-v1.js`
- `companion-nav-polish-v1.js`
- `companion-ux-restore-v1.js`
- `companion-path-visibility-v1.js` (+ path-governance family) — **federal path**
- Core island / rail / adhkār (C1)

#### B. Shared media / educational engines (port **copy** into each tab that needs them, then stop shell from double-binding)
- `companion-tab-engines-v1.js` — Quran API sparks, ḥadīth sparks, dhikr, seerah rotation
- `companion-yt-collapse-v1.js` / embed helpers
- `companion-prophet-name-v1.js` (if used on Reminder Name shelf)
- `companion-deep-shelf-v1.js` (if shelf open/close shared)

#### C. Tab-specific (port fully into that tab HTML; remove from shell when stable)
- **Reminder:** `companion-reminder-stabilize-v1.js` + inline `companion-reminder-peak-r3-inline` (already in tab)
- **Reflection:** reflection-hold / deep-hold / order / quiet family
- **Action:** action-wiring, hifz-engine, craft-studios (via lazy map)
- **Notes:** notes-meme-callig
- **About:** about-mount, quiz governance pieces

#### D. Noise / legacy (do not port; neutralize on shell)
- smoke, housekeep orchestrators, phase05, tweet-desk, archive hydrate, soak, polish emptyStates fighters

### Phased plan

#### Phase 0 — Inventory seal (this document) · **DONE when committed**
- Freeze classification A/B/C/D
- Add clause **GOV-ENG-OWN-1** (engine ownership) under governance
- Green audit: list only, no behavior change required

#### Phase 1 — Reminder self-contain (first cut)
1. Ensure Reminder HTML already embeds peak-r3 + dropdown + TOC scroll (done in prior packs)
2. **Inline or link inside Reminder** (tab-owned):
   - minimal **Quran/ḥadīth spark adapter** subset from tab-engines (only selectors under `#rp-root`)
   - `companion-reminder-stabilize-v1.js` as `<script src>` **inside tab** with `data-tab-owned`
3. On `clarity:tab-mounted` + on `DOMContentLoaded` (standalone), call same `boot()`
4. Shell: **guard** tab-engines so it skips nodes with `data-tab-owned="reminder"` / `#rp-root[data-shell-hands-off]`
5. Smoke: standalone file open + shell mount — Commands dropdown, Prev/Next, Fetch, shelves menu, internal anchors

#### Phase 2 — Cut cord (Reminder)
- Shell stops loading reminder-stabilize globally (only tab provides it)
- Shell tab-engines no-ops inside `#rp-root`
- BUILD_SEAL Reminder green under shell + standalone

#### Phase 3 — Reflection (same pattern)
- Port reflection-* scripts into reflection HTML
- Shell hands-off `# reflection` root

#### Phase 4 — Action / Notes / About
- Port lazy-map targets into Action HTML directly
- Notes meme/calligraphy engines into Notes HTML
- About/quiz mounts into About

#### Phase 5 — Shell diet
- Remove neutralized noise scripts
- Keep only A-class + thin mount
- Re-run full Companion BUILD_SEAL

### Link failures — quick matrix
| Symptom | Likely owner | Fix phase |
|---------|--------------|-----------|
| Hash TOC dead in shell | Shell click capture | 1 (capture-phase scroll in tab) |
| Dropdown opens standalone, not shell | overflow / pointer / capture | 1 (already partially fixed) |
| Fetch works standalone, dead in shell | tab-engines not re-bound after mount | 1 re-bind on tab-mounted |
| Plaque empty in shell only | path-visibility | federal path — soft show seeker |
| Double paint / flicker | dual engines | 2 hands-off |

### Success criteria (Reminder Phase 1–2)
- [ ] Standalone `tabs/reminder/index.html` : all shelf engines work
- [ ] Shell `?tab=reminder` : same without console errors
- [ ] No duplicate peak-r3 binds on remount
- [ ] Shell script count trending down after Phase 5


## P1 COMPLETE · 20261218
- Reminder embeds `rm-tab-engines-subset-v1` (Qur’an/ḥadīth data-* only inside tab root)
- Peak-r3 remains sole owner of Commands/Names/etc. plaques
- Click fortify + pill live CSS retained
- Shell `ClarityShellPowers.shouldSkipNode` + `__REMINDER_TAB_OWNS_PLAQUES__`
- Dual boot: DOMContentLoaded + clarity:tab-mounted
- Next: **P2 cut cord** — stop shell from executing plaque paint inside #rp-root (patch tab-engines entry)

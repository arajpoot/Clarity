# Pre-deploy audit · Seerah consolidate (self-contained HTML)

**Bismillah.** Baseline: live `clarity-dawah.fyi/companion/tabs/*` at crawl time + `docs/GOVERNANCE_CONTRACT.md` (GitHub main / live docs).

## 1. Live baseline
| Tab | Live bytes (crawl) | Package | Delta |
|-----|-------------------|---------|-------|
| reminder | 109593 | ~170k | +seerah home (inline) |
| reality | 192715 | ~128k | −seerah blocks (moved) |
| action | 94332 | ~90k | −seerah tools (moved) |
| reflection | 67445 | 67445 | unchanged |

Work was performed on **live tab HTML**, not an old session library.

## 2. Four learning paths — GREEN
Reminder path curriculum (identical four doors in package):
1. **Seeker · Wake the heart**
2. **New Muslim · Establish pillars**
3. **Daily Muslim · Craft & consistency** (copy updated: seerah mirror → seerah home on this tab)
4. **Aspiring Daʿi · Transmit light**

`data-path-min` tokens on Reminder (live pattern preserved): `seeker` · `new_muslim` · `practicing`  
(Ported blocks that used `dai` normalized to `practicing` to match live Reminder governance.)

Ilm pathway + `rp-path-curriculum` **present** on Reminder package.

## 3. Hierarchy ladder — GREEN on Reminder
| Marker | Live Reminder | Package Reminder |
|--------|---------------|------------------|
| cs-ladder | 20 | 20 |
| data-arch-level | 17 | 17 |
| L1 / L2 / L3 / L4 chips | 8 / 9 / 2 / 0 | 8 / 13 / 4 / 5 |

L2+ on package rises because Reality/Action seerah depth was **migrated in**, not deleted without destination (contract: continuity of deep learning).

Reality ladder counts drop only on moved seerah plaques; non-seerah Reality body retained + pointer note.

## 4. Governance contract alignment

| Clause theme | Status |
|--------------|--------|
| Educational only — not a fatwa | GREEN (disclaimers retained/increased on Reminder) |
| Enrichment hold / no silent strip | GREEN (seerah **moved** to Reminder + pointer notes on Reality/Action) |
| Body richness / continuity of deep learning | GREEN (Reminder gained consolidated shelf) |
| Higher Arch ladder L1–L4 guidance | GREEN (chips + arch-level preserved on Reminder) |
| Self-contained / no new asset pipeline for this change | GREEN (inline `<style>` + `<script>` only) |
| Room jobs — Companion multi-hub | GREEN (Reminder owns sīrah depth; other tabs not hollowed of non-seerah jobs) |
| Visibility of enrichment | AMBER until operator confirms on device after deploy (`visibility: seen`) |

## 5. Critical Reminder IDs (package)
`rp-path-curriculum`, `rp-ilm`, `rp-commands`, `rp-names`, `rp-verse`, `rp-spark`, `rp-seerah-block`, `rp-seerah-timeline-card`, `rp-seerah-family`, `rp-prophet-block`, `rp-seerah-lecture`, `rp-char`, **`rp-seerah-home`** (new).

## 6. Deploy order
1. `companion/tabs/reminder/index.html`
2. `companion/tabs/reality/index.html`
3. `companion/tabs/action/index.html`
4. Reflection optional (byte-identical to live crawl)

Soft-purge CDN · hard-close tab · reopen Reminder → confirm Seerah home + four path cards.

```js
__RP_SEERAH_CONSOLIDATE__  // "20261204SC1"
document.querySelectorAll('#rp-path-curriculum .rp-path-card').length  // 4
```

**Overall gate: GREEN for deploy** with post-deploy visibility smoke on mobile viewport.

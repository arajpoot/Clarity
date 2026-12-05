# Companion Foundation Architecture (binding companion clause)

**Status:** Companion-wide · middle-ground model · educational only — not a fatwa  
**Version:** 20261205F1  

This clause is **injected into the Companion governance surface** alongside the main Governance Contract enrichment hold (§3 / §3A / §7).

## 1. Tab identity & refresh integrity

| Rule | Requirement |
|------|-------------|
| Active tab persist | Shell **must** persist tab via `?tab=` **and** `#hash` **and** session/local storage |
| Refresh | Reload of `/companion/` **must** restore last active tab — **not** force Reminder unless that was the active tab |
| Rail | Six doors: `reminder` · `reality` · `reflection` · `action` · `notes` · `about` |
| Shell build | `companion-shell-v1.js` **≥ 20261205F1** |

**Fail:** refresh on Reality/Reflection/Action/Notes/About lands on Reminder without user choice.

## 2. Foundation components (every tab)

Each tab body (`[data-cs-tab-body]`) **should** include:

1. **Hero / entry frame** — Bismillah or room title · educational disc  
2. **Hierarchy ladder** — L1–L6 (or tab-scaled) with **CSS Grid named areas** (`l1`…`l6`)  
3. **Learning path architecture** — four doors with **named areas**:  
   `rpa-seeker` · `rpa-new` · `rpa-daily` · `rpa-dai`  
4. **Section naming** — stable `id` on plaques · optional `data-arch-level` · path-align chips  
5. **Isolation** — `minmax(0,1fr)` · `isolation: isolate` · `contain: layout paint` on foundation cards  

Shared CSS: `/companion/assets/companion-foundation-v1.css`

## 3. Enrichment hold (unchanged force)

- Path may **emphasize**; must **not** delete primary educational plaques by default  
- Soft path governance may hide craft-only surfaces per existing path policy  
- Visibility claims follow Governance Contract §3A  

## 4. Naming conventions

| Kind | Pattern |
|------|---------|
| Tab body | `data-cs-tab-body data-tab="{tab}"` |
| Ladder map | `id="{tab}-map"` |
| Path architecture | `id="{tab}-path-arch"` |
| Hero | `id="{tab}-hero"` or `.cs-tab-hero` |
| Path track card | `data-path-track="seeker\|new_muslim\|practicing\|dai"` |
| Hierarchy step | `data-ladder="1"…"6"` · `data-arch-level` |

## 5. Smoke (foundation green)

1. Open Reality → refresh → still Reality (`?tab=reality` or `#reality`)  
2. Each tab shows path architecture grid (four named doors)  
3. Ladder slots do not collapse neighbors on long text  
4. Reminder / Reality existing deep modules still present  

**Changelog tag:** `foundation: unified` · `tab-persist: dual` · `enrichment: held`

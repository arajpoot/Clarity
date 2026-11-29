# Reminder load fix + first-session card · 20261129FS1

## Root cause
1. Index `#cs-mount` held SSR "What Allah taught" while shell showed "Loading reminder…".
2. If mount/`</main>` structure raced, SSR stayed and tab never fully replaced status.
3. First-session content lived only as pre-paint, not in tab architecture.

## Fix
- **First-session** is a permanent top **section card** inside `tabs/reminder/`.
- Index mount is a **status placeholder only** (shell replaces with tab HTML).
- Status clearer script hides "Loading…" when `[data-cs-mounted]` appears.
- Redundant thin Reminder hero removed (first-session is the intro).
- Tafsīr studio remains **section card** with tabs.
- SIQ remains closed door.

## Sim
Structure + index wiring: GREEN

# Notes Local Directory DIR2 · BUILD_SEAL · GREEN

**Bismillah.** Notes tab only · self-contained HTML.

## Fixes
1. **IP default, GPS fallback** — auto + primary button = IP (`ipwho.is` → `geojs` → `ipapi.co`); GPS is explicit fallback.
2. **Self-contained** — directory CSS+JS **inlined in Notes body** so shell mount still runs logic (head scripts often do not re-exec).
3. **Section at bottom** of Notes tab body.
4. **Path identifiers remain early** (Deep shelf / path-arch after hero); directory no longer sits under the hero.
5. Multi-mirror Overpass retained.

## Deploy
Replace only:
- `companion/tabs/notes/index.html`
Optional safety net:
- `companion/assets/companion-notes-directory-v1.js`

Hard-refresh Notes. Status should show “Locating via IP…” then results or a clear error.

# §SEM-TOPO · HTML5 living enrichment (binding addendum)

**Clause:** GOV-SEM-TOPO-1 · **Invoke:** SEM_TOPO  
Educational only — not a fatwa.

## Why close tags
Unclosed `details`, `button`, and mismatched `section`/`div` trees cause empty shells, dead in-page links, and assistive-tech confusion under shell mount. Balance is required for BUILD_SEAL.

## Baseline-friendly must (all Companion tabs)
1. `meta name="color-scheme" content="dark light"`
2. `theme-color` for dark and light
3. Exactly one `<main role="main">` with `data-cs-tab-body` and `data-gov-clause="GOV-SEM-TOPO-1"`
4. `<header>` when a tab hero exists
5. Major shelves as `<section aria-labelledby="…">` pointing at `h2` ids
6. Real navigation as `<nav>` (shelf/path jump), not every button row
7. Optional `<footer role="contentinfo">` educational disclaimer
8. `decoding="async"` on content images
9. Open/close tag balance for `details`, `section`, `button`, `main`

## Progressive (optional, enhance only)
- `popover="auto"` shelf jump menus
- `details name="…"` exclusive accordions
- `dialog` + `closedby` for true modals later
- Invoker Commands when widely available

## CSS
Load `/companion/assets/css/cs-sem-topo-v1.css` after surface CSS.

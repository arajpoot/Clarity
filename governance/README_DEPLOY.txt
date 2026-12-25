Deploy:
1. amana/tree/index.html  (live flip page + fortify hook)
2. amana/assets/amana-tree-viewport-fortify-v1.js  (NEW)
3. Keep existing amana-tree-flip-v1.js on server (do not remove)

Viewport fix: CSS scale() does not expand scrollWidth; fortify adds margin-right/bottom
proportional to (zoom-1)*content size so pan X/Y works at 150%+.

Directory panel: search + dropdowns + multi siblings/children + auto roles + JSON import.

Deploy:
1. amana/tree/index.html
2. amana/assets/amana-tree-viewport-fortify-v2.js  (NEW — replaces v1 if present)
3. KEEP amana/assets/amana-tree-flip-v1.js

Fixes:
- Layout H/V persisted to clarity_uft_layout_v1 + tree blob (auto-save on toggle)
- Registry merged from tree pack on boot so refresh does not drop contacts
- Field edits debounced auto-save
- × on pedigree cards removes name from slot + saves + repaints
- Directory build panel + tutorial restored
- Viewport scale scroll metrics fortified

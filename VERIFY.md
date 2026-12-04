# Tab-only verify notes
- Shell `companion-shell-v1.js` uses `wrap.innerHTML = body.innerHTML` (no `runScripts`).
- Therefore session rule: **tab HTML = markup + CSS only** for behaviour.
- Live origin previously had v3 markup; this pack hardens it for no-JS execution path.

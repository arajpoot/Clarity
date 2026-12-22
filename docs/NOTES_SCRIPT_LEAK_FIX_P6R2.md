# Notes tab script leakage fix · P6R2

## Root cause
Phase P3 inject used `replace('</body>', …)` on the Notes HTML.
`hajjPrintChecklist()` builds a print document string containing literal `</body></html>`, so the inject **split a JavaScript string**, closed the real `<script>` early (via injected markup), and painted the rest of the JS as page text.

## Fix
1. Restore `h+='</ol></body></html>';` inside `hajjPrintChecklist`.
2. Strip misplaced visibility/act-line nodes from inside script bodies.
3. Re-append act-line + `companion-notes-visibility-v1.js` only at the **true** end of `</body>` (after all scripts).

## Deploy
Overwrite `companion/tabs/notes/index.html` only. Purge CDN `/companion/tabs/notes/`.

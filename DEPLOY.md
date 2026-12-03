# Notes quiz clean · FULL package

## Folder tree (upload under site `companion/`)

```
companion/
  modules/notes/notes-quiz-seal-v4.js    ← REQUIRED quiz engine
  assets/notes-quiz-seal-v4.js           ← mirror copy
  tabs/notes/index.html                  ← Notes tab (calligraphy removed)
  index.html                             ← optional shell (loads quiz from modules)
```

## Deploy steps
1. Upload **`companion/modules/notes/notes-quiz-seal-v4.js`**  
   (create `modules/notes/` on the server if missing)
2. Upload **`companion/tabs/notes/index.html`**
3. Optional: upload **`companion/index.html`**
4. Soft-purge CDN · hard-close browser tab · reopen Notes

## Verify
```js
__NOTES_QUIZ_SEAL_V4__  // "20261202Q4"
document.getElementById('callig-lab-card')  // null
document.getElementById('quiz-seal-question').textContent  // not "Loading…"
```

Educational only — not a fatwa.

# Notes Meme Studio + Calligraphy · MC1

Ported from the enriched Clarity one-pager (`index (5).html`) into Companion **Notes**.

## What lands
- **Meme Studio** workbench (Surprise, Urdu greetings, scenes, download/share/copy, canvas)
- **Calligraphy** glyph guide (scripts, guide, undo/clear, stylus-friendly canvas)
- CSS workbench layout from the rich build
- Shell-level script load so tab `innerHTML` mount still boots the studio

## Deploy
1. Upload to `companion/assets/`:
   - `companion-notes-meme-callig-v1.js`
   - `companion-notes-meme-callig-v1.css`
2. Replace `companion/tabs/notes/index.html` with pack `tabs-notes-index.html`
3. Replace or patch `companion/index.html` (pack wires assets before `</body>`)
4. Purge CDN · open **Notes**

```js
__COMPANION_NOTES_MEME_CALLIG_V1__  // "20261202MC1"
ClarityNotesMemeCallig.boot()
```

Educational only — not a fatwa. Local-first canvas tools.

# Notes HK2 · CM-NOTES-HK2 · BUILD_SEAL · GREEN

## Fixes
1. **Share desk** moved **below canvas** (after watermark note; before Source desk).
2. **Size/ratio** — no duplicate `meme-size` / `meme-ratio` controls in file.
3. **Directory radius** = **25 km**.
4. **GPS stored** in `localStorage` (`clarity_notes_gps_v1`) until user taps **Use GPS** again; boot prefers saved GPS, else IP.
5. **Pin map links** — validate numeric lat/lon; show coords on card; Google/OSM hrefs use coordinate-first URLs + `noopener noreferrer`.

Deploy: `companion/tabs/notes/index.html` only.

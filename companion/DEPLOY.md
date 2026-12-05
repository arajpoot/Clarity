# Companion foundation harmony · 20261205H2

## Fixes
1. **Dedupe Bismillah** — hide entry basmala strip above hero (`stripDupBasmala` + CSS); hero keeps one line  
2. **Hero palette** — gold border/glow matched to bottom rail active pill (`--cs-rail-gold`)  
3. **Standard hero** — shared foundation CSS for all tabs  
4. **Refresh stick** — shell `20261205H2`: `?tab=` + hash + session + local + body attr  

## Deploy
```
companion/index.html
companion/assets/companion-shell-v1.js
companion/assets/companion-foundation-v1.css
companion/tabs/*/index.html
```
Purge CDN · fully close browser · reopen.

Smoke: Reality → one Bismillah in hero only · gold hero edge · refresh stays on Reality.

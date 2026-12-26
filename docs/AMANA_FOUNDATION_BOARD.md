# Amānah Foundation Board · 20261225AMANA-P0P7

**Invoke:** Bismillāh  
**Room:** Amānah (`/amana/`)  
**Educational only — not a fatwa · not a will · not legal advice.**

## Live HTML (do not remove)

| Path | Chamber |
|------|---------|
| `/amana/` | Desk · gate · intake |
| `/amana/dayn/` | Dayn ledger |
| `/amana/heirs/` | Heirs |
| `/amana/wasiyyah/` | Wasiyyah notes |
| `/amana/fiqh/` | Fiqh · Farāʾiḍ study |
| `/amana/tree/` | Family tree registry |
| `/amana/notes/` | Notes |
| `/amana/unlock/` | Unlock session |

Redirects only: `/amana/desk/`, `/amana/welcome/` → `/amana/`.

## Load order (desk)

1. room-nav CSS/JS  
2. am-critical · room-harmony · desk-welcome CSS  
3. `amana-islamic-topo-v1.css`  
4. desk-welcome · isolation-guard · desk-landing · affairs JS  

## Tree allowlist

- `amana-tree-flip-v1.js`  
- `amana-tree-viewport-fortify-v4.js` (not v1–v3)  
- `amana-tree-housekeep-v6.js` (not older)  
- registry collapse + search popup  

**Do not** dual-load `clarity-uft-full-restore-v1.js` with `clarity-amana-uft-v1.js`.

## Governance stamps

- `data-gov-build`  
- `data-invocation-key="Bismillāh"`  
- `data-gov-section` on map / disc / seal  

## Security posture (summary)

- On-device vault framing · passphrase optional  
- Chambers guarded when locked · educational tools only  
- See root `AMANA_SECURITY_AUDIT.md` / engine docs  

## Thanks · transparency

Sources for farāʾiḍ literacy and classical outlines are educational summaries. Mistakes remain ours. Prefer a local teacher and qualified counsel.


## NurOS v3 · 20261225AMANA-FINAL-HARMONY
- Room nav + chamber doors use `/assets/css/nuros-icons-v3.css`
- Chrome harmonize: `amana/assets/css/amana-chrome-harmonize-v1.css`
- Icons: vault, companion, today, campus, callig, shield, scroll, hands, legacy, quran, tree, seed


## R0–R2 · 20261225AMANA-R0R2
- LOAD_MAP includes sealed dayn chain + archive candidates
- Security baseline: visibility/pagehide lock · ClarityVaultGate
- Dayn loads sealed ledger-v3 only when unlocked

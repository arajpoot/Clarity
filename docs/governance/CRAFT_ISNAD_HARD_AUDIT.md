# Craft Isnād Graph — Hard audit (pre-deploy)

**Bismillāh.**  
**Status:** GREEN · **Version:** 20261229ISNAD1-H  
**Scope:** `craft/` only — Authentic Ḥadīth · Isnād Graph desk  

## Verdict
All hard-pass checks green. Package is open to deploy on GitHub under the Craft tree only.

## Cycles run
1. Structure / JSON / graph referential integrity  
2. JS logic / fail-closed / forbidden imports  
3. Master governance 20/20  
4. Gap fix (a11y + zoom/pan)  
5. Full re-audit  
6. **H1 adversarial** (URLs, XSS surface, path rules, types, disclaimer)  
7. **H2** orphans / report–edge coverage / onclick surface  

## Hard pass (summary)
| Check | Result |
|-------|--------|
| Node types whitelist | OK |
| No self-edges / dup edge ids | OK |
| Edge endpoints exist | OK |
| sunnah.com HTTPS citations only | OK |
| escapeHtml on side panel | OK |
| No eval / Function / document.write | OK |
| Absolute `/craft/assets/` paths | OK |
| No companion-inline / Amānah vault / Campus desk | OK |
| Disclaimer visible (not CSS-hidden) | OK |
| Provenance meta complete | OK |
| JS `node --check` | OK |
| Package isolation | OK |
| Other six plaques held | OK |
| Zoom / pan / reset | OK |
| Fail-closed data miss | OK |
| No tracking | OK |
| Every report has edges | OK |

## Craft contract alignment
- Workbench lives only under `/craft/isnad/`  
- Does not boot Companion shell or companion-inline  
- Assets under `/craft/assets/`  
- Educational only — not a fatwa  
- No free-type scripture-as-revelation surface  
- Meme Shariah-scan rules N/A (no canvas background paint on this desk)  

## Castle enrichment hold
Meme · Tajweed · Calligraphy · Quiz · Notes · Institute plaques remain on landing.  
No files for Companion, Yawm, Campus, Amānah, or Port in this package.

## Deploy gate
See `CRAFT_ISNAD_HARD_AUDIT.json` → `deploy_gate.status`: **OPEN_TO_DEPLOY**

Machine mirror: `docs/governance/CRAFT_ISNAD_HARD_AUDIT.json`  
Smoke: `SMOKE_CHECKLIST.md`  
Prior green receipt: `GOVERNANCE_AUDIT_GREEN.json`

Educational only — not a fatwa. Verify every report on sunnah.com and with a qualified local teacher.

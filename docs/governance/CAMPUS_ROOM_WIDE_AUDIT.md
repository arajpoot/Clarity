# Campus (University) room–wide audit · Master Fortress clauses

**Bismillāh.**  
**Seal:** `20261231-CAMPUS-AUDIT1`  
**Master:** `GOV-20261228-TAWHEED-FORTRESS`  
**Castle:** `docs/GOVERNANCE_CONTRACT.md`  
**Board draft:** `campus/CAMPUS_CONTRACT.md` · `20261231CAMPUS-FORTRESS1`  
**Method:** Live fetch of **29** Campus/University HTML surfaces (2026-12-31); automated + manual honesty/isolation review.  
**Prior room board on live site:** **missing** (`/campus/CAMPUS_CONTRACT.md` → 404)

Educational only — not a fatwa.

---

## 1 · Surface inventory (live)

| Path | HTTP | Visible text (approx) | Core stamps |
|------|------|----------------------|-------------|
| `/campus/` | 200 | rich | not fatwa · not grade of īmān · not seminary |
| `/campus/charter/` | 200 | rich | full charter limits |
| `/campus/desk/` + 8 stages | 200 | ok | educational path |
| `/campus/journey/` | 200 | ok | not ijāzah |
| `/campus/grading/` | 200 | ok | **study mirror** · not ijāzah |
| `/campus/portal/` | 200 | ok | educational |
| `/campus/orientation/` | 200 | ok | — |
| `/campus/faculty/` | 200 | ok | not a fatwa service |
| `/campus/library/` | 200 | ok | — |
| `/campus/lab/` + studios | 200 | varies | mixed stamp completeness |
| `/campus/vault/` | 200 | ok | distinguishes cloud īmān scores |
| `/university/` | 200 | **thin (~262)** | bridge page |

**No forbidden engine boot detected** (Companion inline, Amānah unlockVault, Craft isnād/meme runtime) on scanned HTML.

---

## 2 · Clause results (room-wide)

| ID | Result | Evidence / gap |
|----|--------|----------------|
| **§T0** Tawḥīd axis | **PASS** soft | Path framed as study toward worship; branding “University” needs continued humility |
| **§T1** Shahādah gate | **PASS** | Home, charter, grading deny grade of īmān / ijāzah; diploma office stamped educational only |
| **§T2** Worship-first | **PASS** soft | Progress mirror present; watch diploma UX so it never becomes vanity core |
| **§1** Identity | **PASS** | Strong “not seminary / not fatwa” on gate & charter |
| **§S1–§S2** Sources | **PARTIAL** | Primary links strong on home/charter/grading footer; **weak on many lab studios** (only ~7/29 pages had quran.com/sunnah.com) |
| **§N1** Niyyah | **PASS** soft | Admission / charter language present on gate |
| **§L1** Living teacher | **PARTIAL** | Explicit on home/charter/some desks; **absent string on most lab studios, portal, vault, several desk stages** |
| **§A1** Privacy | **PASS** with care | Progress on-device; `/campus/vault/` must stay ≠ Amānah — copy mostly careful |
| **§H1** Heart-safety | **PASS** soft | “Acceptance is with Allah” on grading; no explicit shame UX found |
| **§V** Visibility | **PASS** | Stages return real HTML; `/university/` thin but 200 |
| **§R1–§R2** Richness / hold | **PASS** soft | Islands live; **curriculum freeze** must be respected on future edits |
| **§U1 / §F1** | **PASS** | Inherits master |
| **§C1** Topography | **PASS** soft | Campus chrome CSS family present |
| **§CH1** Charter | **PASS** | `/campus/charter/` aligned |
| **§M1–§M2** Mount | **PASS** | Campus-owned scripts dominate; no cross-room engine boot found |
| **§I1** Named islands | **PARTIAL** | Islands exist but **no published room board** listing them; lab markers incomplete |
| **§X1** Cross-wire | **PASS** soft | Grading says not Companion streak — keep that invariant in JS |
| **§G1** Offline dignity | **PASS** soft | On-device progress language |
| **§D1** Daʿwah honesty | **PASS** | No foreign campus certificate claims; admission checkboxes |
| **§E1** Error ownership | **PARTIAL** | Not consistently stamped on every lab footer |
| **§P1** Build Seal | **GAP** | No prior Campus green seal found; this audit starts the seal trail |
| **§B1** Binding | **GAP** | Live `CAMPUS_CONTRACT.md` **404** — room board missing |

---

## 3 · Gap register (actionable)

### G0 · Governance publication (blocker for “board complete”)
- **Gap:** No `campus/CAMPUS_CONTRACT.md` on live site.  
- **Fill:** Publish FORTRESS1 board (this package).

### G1 · Room markers on Lab studios
- **Gap:** Lab studio HTML often lacks `data-clarity-room` / `__CLARITY_ROOM__`.  
- **Fill:** Add room marker to lab shell template.

### G2 · Universal honesty footer (Lab + Faculty)
- **Gap:** `/campus/lab/calligraphy/` missing “not a fatwa” string; Faculty missing exact “educational only”.  
- **Fill:** Shared `cu-edu-stamp` partial on lab shell + faculty.

### G3 · Living teacher line (§L1)
- **Gap:** Majority of desk stages + labs lack “living teacher / qualified teacher” phrase.  
- **Fill:** One shared footer line on campus chrome.

### G4 · Primary source footers (§S2)
- **Gap:** Lab studios rarely link quran.com / sunnah.com.  
- **Fill:** Lab shell footer with verify links where curriculum cites text.

### G5 · `/university/` thin bridge (§V / §R2)
- **Gap:** ~262 visible chars — risk of looking like empty SoT.  
- **Fill:** Ensure hard redirect or equal gate content + link to `/campus/`.

### G6 · Diploma office optics (§T1 · §H1)
- **Gap:** Feature is carefully stamped but high-risk if copy drifts.  
- **Fill:** Contract §5 + periodic sim that diploma strings still deny ijāzah / īmān grade.

### G7 · Campus vault vs Amānah (§A1)
- **Gap:** Naming “vault” invites confusion.  
- **Fill:** Contract §6 + visible “not Amānah passphrase vault” (already partial — harden).

### G8 · Lab vs Craft overlap (§R2)
- **Gap:** Tajweed/calligraphy exist under both Campus lab and Craft.  
- **Fill:** Document dual-door policy: Campus = path-adjacent practice; Craft = L5 atelier; neither silently removed.

### G9 · Castle docs table
- **Gap:** Master room-jobs row is high-level only.  
- **Fill:** Optional docs update pointing to Campus board islands (docs ticket).

---

## 4 · Phased plan to fill gaps

### Phase 0 — Board & seal (1 pass, no UX risk)
1. Deploy `campus/CAMPUS_CONTRACT.md` + this audit under `docs/governance/`.  
2. Link board from Campus charter or home footer (“Campus governance”).  
3. Seal: `20261231-CAMPUS-AUDIT1` (this document).

### Phase 1 — Chrome honesty (low risk, high coverage)
1. Extend shared campus footer / lab-shell:  
   - Educational only — not a fatwa · not a grade of īmān · not an ijāzah  
   - Prefer a living teacher for personal rulings  
   - quran.com · sunnah.com  
2. Set `__CLARITY_ROOM__ = 'campus'` + `data-clarity-room="campus"` on lab shell.  
3. Faculty: add “Educational only” next to existing “not a fatwa service”.  
4. Calligraphy lab: add not-a-fatwa stamp.  
**Exit:** Re-crawl labs → 100% not-fatwa + room marker + §L1 line.

### Phase 2 — Bridge & vault clarity
1. `/university/` → canonical `/campus/` (redirect or parity content).  
2. Harden `/campus/vault/` banner: curriculum notes only · Amānah for dayn/heirs/passphrase.  
**Exit:** No thin university SoT; vault confusion test passes.

### Phase 3 — Diploma & progress sim (governance hardening)
1. Automated string tests on grading + diplomas.js outputs.  
2. Confirm no Companion streak coupling in progress JS.  
3. Heart-safety copy review (incomplete ≠ spiritual failure).  
**Exit:** CI or smoke checklist green for §T1/§H1/§X1.

### Phase 4 — Lab ↔ Craft map (enrichment hold)
1. One “Where to practice” note: Campus lab vs Craft atelier.  
2. No removal of either without `enrichment: migrated` + link.  
**Exit:** Documented dual-door; both still live.

### Phase 5 — Optional deep curriculum audit
1. Module-by-module source chips vs §S2.  
2. Curriculum freeze compliance log for any stage edits.  
**Exit:** Only with explicit Campus ticket (castle freeze).

---

## 5 · Surprise — Campus compass

> Clarity University is a **path**, not a minaret of rank.  
> Desks order knowledge; labs train the tongue and hand; the library shelves light;  
> progress is a **mirror on this device**, never a grade of īmān, never an ijāzah.  
> Faculty pages point to resources — living scholars remain outside the screen.  
> Amānah keeps trusts; Craft keeps ateliers; Campus keeps the ordered walk.

---

## 6 · Verdict

| Scope | Verdict |
|-------|---------|
| Isolation (no cross-room engines) | **GREEN** |
| Core honesty (gate, charter, grading) | **GREEN** |
| Lab studio stamp uniformity | **YELLOW** (gaps G1–G4) |
| Room board published | **RED → filled in package** (G0) |
| **Overall room (with Phase 0 board)** | **GREEN with residuals** — safe to publish board; Phase 1 recommended next |

**Seal:** `20261231-CAMPUS-AUDIT1`  
**Runtime changes required for board existence:** publish `CAMPUS_CONTRACT.md` only.  
**Runtime changes for residual close-out:** Phase 1–2.

Errors in this audit remain ours (§E1).  
Educational only — not a fatwa · not a grade of īmān · not a seminary.

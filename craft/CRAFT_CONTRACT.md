# CRAFT_CONTRACT · room board · Craft isolation

**Bismillāh.**  
**Inherits:** Master Foundation Contract · Tawḥīd Fortress  
`GOV-20261228-TAWHEED-FORTRESS` · seal `20261228-GOV-TAWHEED-FORTRESS`  
**Also inherits:** Castle-wide `docs/GOVERNANCE_CONTRACT.md` (enrichment hold §3 / §3A, room jobs, BUILD_SEAL).  
**Room board may be stricter, never weaker** (§B1).

**Build of this board:** `20261230CRAFT-FORTRESS1`  
**Arch:** L5 · tools_craft (serves L1–L4 study; never claims to replace them)

Educational only — **not a fatwa** · not a court · not a bank · **not a grade of īmān** · not a seminary certificate.

---

## 0 · Identity of Craft (§1 refined)

**Is:** the soft fifth room — ateliers and workbenches for practice and pure-daʿwah craft tools.  
**Is not:** fatwa desk · authenticity tribunal · Companion shell · Amānah vault · Campus curriculum engine · social network · ad marketplace.

Path root: `/craft/` only.

---

## 1 · Named islands · Craft inventory (§I1 · §R2)

These **named islands** must remain operable after hard-refresh unless a changelog documents `enrichment: migrated` with a live link:

| Island | Path | Notes |
|--------|------|--------|
| Craft home / landing | `/craft/` | Center-keep layout; Isnād as heart plaque when present |
| Meme Studio | `/craft/meme/` | Scenery-only · Shariah scan mandatory on remote backgrounds |
| Tajweed | `/craft/tajweed/` | Practice desk |
| Calligraphy / line | `/craft/calligraphy/` | Practice desk |
| Quiz | `/craft/quiz/` | Study mirror only — not a grade of īmān |
| Notes | `/craft/notes/` | On-device personal library |
| **Authentic Ḥadīth · Isnād Graph** | `/craft/isnad/` | Educational visualisation · Analysis desk · not a site authenticity ruling |
| **Dawah Vocational Institute** | `/craft/institute/` | App Building Lab · curricula outlines · Grok Lab plaque |
| Grok Lab walkthrough | `/craft/institute/lab/` | Teaching artefact · points to live Isnād + Grok tile |

**Enrichment hold:** upgrading one island must not silently thin another. Default for out-of-scope islands: `enrichment: held`.

---

## 2 · Mount isolation (§M1 · §M2 · §X1)

1. Craft **must not** load Companion shell, `companion-inline`, Amānah passphrase/vault engines, or Campus desk JS.
2. Companion / Port may **link** into Craft; they must not boot full station engines after the port.
3. Assets prefer `/craft/assets/`. Shared room-nav and fonts only.
4. Storage keys: `clarity.craft.*` (or documented shared **read-only**). Isnād: `clarity.craft.isnad.*`.
5. **Cross-wire ban:** one clear owner for UI events per control; no multi-handler chaos across rooms.
6. Tab/engine authority stays on the Craft surface that owns the desk.

---

## 3 · Tawḥīd axis & honesty (§T0 · §T1 · §T2 · §D1)

1. Tools serve worship of Allah alone — not product metrics, path badges, or the builder’s ego (§T0).
2. No certificate-of-īmān framing; quiz scores and “analysis” chips are **study aids only** (§T1).
3. **Worship-first test:** if a feature does not help remembrance, learning with honesty, or adab of daʿwah, do not ship it as Craft core (§T2).
4. Public copy: **Educational only — not a fatwa.** Prefer primary texts and a living teacher for personal rulings (§L1 · §D1).

---

## 4 · Sources & citation integrity (§S1 · §S2)

1. **Hierarchy:** Qurʾān and established, multiply-attested Sunnah first; then classical scholarly grades labelled as such; then desk-structural / computational observations clearly labelled as **not** classical rulings.
2. Scripture lines on canvases / chips: **section packs or primary links only** (quran.com / sunnah.com). Free-type = personal reflection — **never** presented as revelation.
3. Ḥadīth surfaces (Isnād and any future ḥadīth desk): **collection · number · grade (when known)** + outbound verify URL. Never invent isnāds or grades.
4. Analysis / graph heuristics: stamp **structural observation on desk data** — not ittiṣāl / irṣāl / authenticity rulings by the site.
5. Translations are approximate aids; errors in packaging remain ours (§E1).

---

## 5 · Meme-specific (stricter)

1. **Shariah scan mandatory** on every remote background URL before canvas paint (`clarityShariahScanUrl`). Fail closed if scan API missing.
2. Scenery-only backgrounds (nature / sky / water / solid) — no figurative people lists as default scenery banks.
3. Every export / desk post carries the educational stamp.

---

## 6 · Privacy & offline dignity (§A1 · §G1)

1. Drafts, notes, device banks, and Lab outlines stay **on this device** unless the user explicitly exports.
2. No new account walls, no external tracking for Craft desks.
3. Offline / sparse data: show honest empty or “insufficient data” states — do not invent content to look complete (§G1).

---

## 7 · Heart-safety (§H1)

1. No despair farming, no riyāʾ streaks as spiritual rank, no shame UX for incomplete study.
2. Isnād Analysis and quiz results must not imply the user is “failing īmān.”

---

## 8 · Visibility (§V1–§V4 · castle §3A)

1. Mounted enrichment must be **screenshot-visible after hard-refresh** (no accidental `display:none`, zero height, or sole “Loading…” as main content when SSR/static body exists).
2. Grok Lab plaque and Isnād center-keep must remain operable without DevTools after deploy of this board’s scope.

---

## 9 · Institute / App Building Lab (stricter)

1. Generated external apps are **outside** Clarity core — do not import their code into Companion / Campus / Amānah.
2. Lab stays under Craft isolation; stamp educational-only on prompts and one-pagers.
3. Grok Lab plaque may credit development help; it must not claim scholarly authority or site authenticity rulings.

---

## 10 · Build Seal (§P1 · §E1)

1. Claim green only after BUILD_SEAL: crawl / sim / fix / snapshot / audit with honest pass/fail.
2. Seals name contract id, scope (`craft/` only unless stated), and pack id (e.g. `20261230ISNAD71`, `20261230DVI-GROKLAB2`).
3. Broken islands after a “green” claim require a **new seal**, not quiet-only edits.

---

## 11 · Upgrade checklist (Craft)

Copy from fortress model + Craft deltas:

- [ ] §T0–§T2 worship / no īmān certificate / worship-first  
- [ ] §1 not a fatwa desk  
- [ ] §S1–§S2 sources named; ḥadīth collection·number·grade; heuristics labelled  
- [ ] §L1 living teacher deferred for personal rulings  
- [ ] §H1 no despair / riyāʾ farm  
- [ ] §R2 / §I1 named islands held or migrated with link  
- [ ] §V visibility after hard-refresh  
- [ ] §M1–§M2 / §X1 no Companion/Amānah/Campus engines; no cross-wire  
- [ ] §G1 offline / sparse dignity  
- [ ] §E1 / §P1 errors owned; seal honest  
- [ ] Meme scan fail-closed if meme in scope  
- [ ] Isnād: no invented chains; Analysis not a fatwa  

**Invoke:** `Bismillāh` = apply this whole board + fortress model, not a partial list.

---

## Binding

Violations of G-isolation, free-type-as-revelation, silent de-enrichment, or fatwa-framed Analysis are **not deployable** until amended in the same change.

Machine mirrors: `docs/governance/CRAFT_FORTRESS_CLAUSE_AUDIT.json` · parent `docs/governance/GOVERNANCE.json`.

Educational only — not a fatwa.

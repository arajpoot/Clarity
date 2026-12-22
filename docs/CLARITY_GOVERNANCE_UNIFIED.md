# Clarity — Unified Governance Contract

**Version:** 20261221U1  
**Invocation key:** **Bismillāh** (aliases: Bismillah · بسم الله)  
**Machine key:** [`/docs/contracts/BISMILLAH_KEY.json`](./BISMILLAH_KEY.json)  
**Status:** Binding for Port, Companion, Yawm (`/daily/`), University/Campus, Amānah, and Craft.

**Bismillāh.**

Educational only — **not a fatwa**, **not legal advice**, **not a bank**.  
Acceptance is with Allah.

---

## 0. How this contract is invoked

Saying or writing **Bismillāh** as the execution key means:

1. This document and `BISMILLAH_KEY.json` are **in force** for the task.
2. Work is **room-scoped** unless the task explicitly says castle-wide.
3. **Enrichment hold** and **visibility** gates cannot be skipped for phase exit.
4. Default changelog: `enrichment: held` · `visibility: seen` · named-room scope.

---

## 1. Purpose

Help users **furnish the grave** through daily practice and private amānah / legacy preparation — with calm, sourced, on-device-friendly tools.

---

## 2. Castle principle

Each room has a **job**. Faster offline ≠ fewer educational surfaces. Prefer cache, lazy-load, and progressive disclosure over deletion.

Infrastructure (SW, caching, digests) may **support** rooms; it may **not** empty rooms to chase metrics.

---

## 3. Rooms

### 3.1 Isolation domains (hard)

| Room | URL | Job |
|------|-----|-----|
| **Companion** | `/companion/` | Reminder · path · multi-hub tools · six-tab shell |
| **Yawm** | `/daily/` | Calm today’s portion (daily SoT) |
| **University** | `/campus/` | Ordered curriculum |
| **Amānah** | `/amana/` | Trust · legacy desk · optional vault |

### 3.2 Soft surface

| Surface | URL | Job |
|---------|-----|-----|
| **Craft** | `/craft/` | Atelier — meme · tajweed · calligraphy |

Craft is a **soft fifth chrome tile**, not a fifth isolation domain. Campus Lab links from Craft are **optional bridges** only.

### 3.3 Port

| | |
|--|--|
| **Port** | `/` — wayfinding · five-room map · PWA entry |

---

## 4. Chrome & navigation

- **Five-room rail** (Port optional + Companion · Yawm · University · Amānah · Craft).
- **Single rail only** — upgrade in place; never insert a second room rail when one exists.
- Selectors: `.clarity-room-nav` · `.cs-room-nav` · `[data-clarity-room-nav]`.
- **No cross-room module imports** of another room’s SoT or mutators.
- Amānah primary UX remains `/amana/`. Yawm SoT remains `/daily/`.

---

## 5. Enrichment hold (§)

1. Do **not** strip room enrichment without an explicit written decision.
2. Moving a tool between rooms requires destination **≥ capability** and a **clear link** at the source — never silent thinning.
3. Changelog must name migrations: `enrichment: migrated:X→Y (linked)`.

---

## 6. Visibility (§)

Mounted work must be **seeable and operable**:

| ID | Rule |
|----|------|
| V1 | Mounted work is seeable on screen |
| V2 | No hard wipe of active markup |
| V3 | Media/canvas minimum height |
| V4 | Disclosure (`details`) remains user-openable |

Phase exit requires **both** enrichment hold **and** visibility (`seen` or intentional `fold-open`).

---

## 7. Sources & Shariah posture

- Prefer **Quran.com** and **Sunnah.com** (collection · number · **grade**).
- Arabic on top for Qur’an text; translation is a bridge, not a replacement.
- Practice cards need citation; do not blanket-label “the Sunnah” without a report.
- Follow-ups: **One way to act — not a ruling.**
- No free-type scripture presented as revelation.
- No Productive Muslim (or similar blog) as primary source under governed rooms when Quran.com/Sunnah.com suffice.

---

## 8. Privacy

- **On-device first.**
- No server vault passphrases.
- Educational screens are not court filings.

---

## 9. Upgrades (U1)

| Must | Must not |
|------|----------|
| Additive first | Silent de-enrichment |
| Soft no-op over delete | Weaker contract replacing stricter |
| No work loss | Cross-room SoT theft |

---

## 10. Companion (shell + tabs)

- Foundation seal · governance stamp as shipped (`GOV-20261213` lineage).
- **Shell owns:** door rail · adhkār rail · help map · learning-path chrome · mount host · top chrome · room-nav.
- **Tabs:** Reminder · Reality · Reflection · Action · Notes · About — tabs own deep curriculum engines.
- Mount lifecycle: bootstrap → mount → unmount; never thin tab HTML for “diet.”
- Path governance **emphasizes**; it does not hard-hide enrichment by default (soft path).

---

## 11. Yawm

- Owns `/daily/` and `/daily/modules/*`.
- No Amānah mutators; vault only as link to `/amana/` with not-legal-advice label.
- No live calculator presented as a mosque timetable.
- Graded report or “verify with a teacher” + Sunnah.com/Quran.com on practice surfaces.

---

## 12. Amānah

- Other rooms may **link**; they must not host Dayn mutators or passphrase unlock logic.
- Educational will / inheritance content is not a fatwa and not legal advice.

---

## 13. Craft

- Self-contained atelier under `/craft/` preferred.
- Companion may host tools with a clear bridge to `/craft/`.
- Soft fifth tile on shared chrome only.

---

## 14. Phase exit checklist

When **Bismillāh** opened a phase, exit only if:

- [ ] Enrichment hold OK  
- [ ] Visibility OK  
- [ ] Isolation OK  
- [ ] Sources OK  
- [ ] Smoke green  
- [ ] Other rooms untouched (unless castle-wide was named)

---

## 15. Document map

| File | Role |
|------|------|
| **This file** | Human binding unified contract |
| `BISMILLAH_KEY.json` | Machine execution key |
| `/docs/governance/` | Board · seals · C1 · mount protocol |
| `GOVERNANCE_CONTRACT.md` | Legacy long-form (still valid; unified supersedes on conflict for U1+) |

**On conflict:** `20261221U1` unified contract + JSON key win for new work.

---

*Clarity · educational only — not a fatwa · not legal advice · acceptance is with Allah.*

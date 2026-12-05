# Live verify report · path curriculum (2026-12-05)

## Crawl (cache-busted)
- Live `tabs/reminder/index.html` **===** path-syllabus package (sha match, 181265 B) at first check.
- Markers present in **mount fragment**: `rp-path-syllabus`, 4× `rps-card`, `rp-path-focus-wrap`, 4× `data-cs-path-only`.

**Deployment of syllabus markup: GREEN.**

## Why rail path switch did not “verify” on device
1. **Enrichment hold / soft visibility** — primary Reminder plaques stay open on every door; modules do not swap away.
2. **All four syllabus cards were always listed** under Path curriculum (full map) — switching Seeker→Daʿī did not hide three outlines.
3. **`data-cs-path-only` is treated by path-visibility as a minimum stage**, not exclusive membership — on **Daʿī / unlockedAll**, every focus strip can show together.
4. Focus tip text in the shell bar (`cs-focus-msg`) may change while the **card body looks the same**.

So live not “feeling different” ≠ file missing; the **interaction model** did not isolate one curriculum at a time.

## Fix in this pack (path-verify)
In-tab **Path viewer pills** (CSS-only, no tab JS):
- All four | ① Seeker | ② New Muslim | ③ Daily | ④ Daʿī  
Tap one → **only that path’s deep outline** displays. Verifiable on direct tab URL and in shell.

## Smoke
1. Reminder → Path curriculum · four doors  
2. Tap **① Seeker** → only Seeker outline  
3. Tap **④ Aspiring Daʿī** → only Daʿī outline  
4. Tap **All four** → full map  

Educational only — not a fatwa · not a grade of īmān.

# Reminder Seerah enrich S1 · from live Reality

## Live scan summary (2026-12-04)

### Reminder (already had shells)
- `rp-seerah-block` — thin deep-learning shell
- `rp-seerah-timeline-card` — milestones shell
- `rp-seerah-family` — lineage
- `rp-prophet-block` — stories of the prophets
- `rp-seerah-lecture` — Tajalliyāt link only
- `rp-spark` / `rp-pname` / `rp-char` — related

### Reality (richer sources used)
- `reality-seerah-daily` — Daily Seerah Moment + **seerahMoments** bank
- `reality-seerah-hadith` — large study stack + playlists
- Sealed Nectar + Tajalliyāt embeds
- Study links: Sunnah.com · Prophetic biography · IslamQA

## This pack ports into Reminder
1. **Daily Seerah Moment** into `#rp-seerah-block` (6 educational moments from Reality)
2. **Study stack pills** (Sunnah.com, biography notes, IslamQA)
3. **In-card lecture embeds** into `#rp-seerah-lecture` (Sealed Nectar, Tajalliyāt intro, playlists)
4. Shell-level boot (survives tab innerHTML)

Does **not** move Janāzah/burial tools or duplicate entire Reality tab.

## Deploy
1. Upload to `companion/assets/`:
   - `companion-reminder-seerah-enrich-v1.js`
   - `companion-reminder-seerah-enrich-v1.css`
2. Pack `index.html` or add link+script before `</body>`
3. Purge CDN · open **Reminder** · scroll to Seerah plaques

```js
__COMPANION_REMINDER_SEERAH_V1__  // "20261204S1"
ClarityReminderSeerah.paintMoment(0)
```

Educational only — not a fatwa.

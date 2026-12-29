# Smoke checklist · Authentic Ḥadīth Isnād Graph · Craft only

**Bismillāh.** Educational only — not a fatwa.

## Scope proof
- [ ] Package contains files **only** under `craft/`
- [ ] No edits to `/companion/`, `/daily/`, `/campus/`, `/amana/`, Port root, or shared room-nav source

## Craft landing `/craft/`
- [ ] Existing plaques still present: Meme, Tajweed, Calligraphy, Quiz, Notes, Institute
- [ ] New plaque: **Authentic Ḥadīth · Isnād Graph** → `/craft/isnad/`
- [ ] Room nav still single rail; Craft marked current
- [ ] Write-to-Clarity + footer still render

## Desk `/craft/isnad/`
- [ ] Disclaimer visible without scrolling on mobile
- [ ] Graph loads from `/craft/assets/data/isnad-curated-v1.json`
- [ ] Click report in side list → path highlights + sunnah.com links
- [ ] Click node → side card with type / note
- [ ] Search filters narrator labels
- [ ] Reset restores full curated view
- [ ] If JSON 404, empty state message — no console crash of other desks

## Other Craft stations (unchanged)
- [ ] `/craft/meme/`
- [ ] `/craft/tajweed/`
- [ ] `/craft/calligraphy/`
- [ ] `/craft/quiz/`
- [ ] `/craft/notes/`
- [ ] `/craft/institute/`

## Other rooms (unchanged)
- [ ] `/` Port
- [ ] `/companion/`
- [ ] `/daily/`
- [ ] `/campus/`
- [ ] `/amana/`

## Authenticity rules
- [ ] No AI-invented chains in pack
- [ ] Every report has collection + number + sunnah.com URL
- [ ] meta.last_verified present in UI status or side panel

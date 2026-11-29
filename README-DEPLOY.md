# Tafsīr studio TS3 · enriched section card (meme-studio shape)

## Change
- Removed `<details id="door-tafseer">` pill
- Studio is a **visible section card** on Reminder scroll
- Internal tabs: Live · Path · Reflect · Shelf · Tools
- Default tab: Live āyah only
- SIQ remains a closed door

## Deploy
```bash
rsync -av companion/modules/tafseer-studio/ /path/to/site/companion/modules/tafseer-studio/
rsync -av companion/tabs/reminder/index.html /path/to/site/companion/tabs/reminder/index.html
rsync -av companion/modules/reminder/companion-reminder-core-v1.js /path/to/site/companion/modules/reminder/
rsync -av companion/index.html /path/to/site/companion/index.html
```

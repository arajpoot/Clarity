# Reminder v5 — why deploy still looked “same”

## What live had after your last install
Origin `tabs/reminder/index.html` was **not** tab-only v4.
It was still the **older** body (~181 KB): `ts-yt-fold` + **8 onclick handlers**, **no** `rp-tab-only-css`, **no** CSS Tafsīr tabs.

Likely the zip used was `companion-reminder-live-runtime` (shell + old Reminder), not the later tab-only v4 file.

Shell **does** mount CSS/markup from `[data-cs-tab-body]`. Scripts inside the tab still do not run (`shell-v1` = `innerHTML` only).

## This package (v5)
Deploy **both** files:

| Path | Role |
|------|------|
| `companion/tabs/reminder/index.html` | Markup + CSS: one Seeker, CSS Tafsīr tabs, 3 embeds always on, Tajalliyāt, **0 onclick** |
| `companion/index.html` | Shell runtime `__RP_REMINDER_SHELL_RUNTIME__ = "20261205R5"` removes **second Seeker clones** path scripts inject after mount |

## After upload
1. Purge CDN  
2. Fully close Edge (not only refresh)  
3. Optional: site settings → clear data for clarity-dawah.fyi  
4. Open Companion → Reminder  

**Confirm correct file is live:**
```
https://clarity-dawah.fyi/companion/tabs/reminder/?cb=v5
```
Page source must contain: `rp-tab-only-css` and `ts-rad-live` and **must not** contain long `onclick="var r=document.getElementById('tafseer-studio-card')`.

If those strings are missing, the new Reminder file never landed on the server.

# Quiz rite restore H6

## Problem
Learning path progress card (Preview rite · Craft · Quiz) missing after rail merge.

## Fix
1. Static `#cs-path-progress-p0` panel with quiz link embedded in `#cs-path-progress-host`
2. CSS forces panel + actions visible
3. Script re-ensures panel, absolute quiz URL, click navigates to Craft quiz

## Deploy
companion/index.html
companion/assets/companion-foundation-v1.css

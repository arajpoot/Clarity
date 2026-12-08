# Notes Local Directory · CM-NOTES-DIR1 · BUILD_SEAL · GREEN

**Bismillah.** Scope: Companion **Notes** tab only.

## Feature
**Near you · masjid & ḥalāl** directory:
- 🕌 Masjid / Islamic centres  
- 🛒 Ḥalāl grocery  
- 🍽️ Restaurants & takeout  

## Location
1. **Use my location** — browser GPS  
2. **Use IP area** — `ipwho.is` (HTTPS, no key)  
3. Auto IP on Notes open  

## Places data
OpenStreetMap via **Overpass** mirrors (no API key):
- `amenity=place_of_worship` + `religion=muslim` / `building=mosque`
- shops & restaurants with `diet:halal`, cuisine/name ḥalāl tags  

## Honesty
Educational convenience only — **not a fatwa**, not a ḥalāl certification authority. OSM tags vary; verify locally.

## Deploy
- `companion/tabs/notes/index.html`
- `companion/assets/companion-notes-directory-v1.js`
- `companion/assets/companion-notes-directory-v1.css`
- `companion/index.html` (wire)

Other tabs/rooms untouched.

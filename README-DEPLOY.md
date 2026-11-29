# Reminder untangle · GREEN

## Root cause
`/companion/tabs/reminder/` was a full document with map chip → `#quiz-moved-pointer`, atelier pointers, and fragile inline Tafsīr tab handlers. Shell mounts `body.innerHTML` into `#cs-mount`, but pointer cards and order noise broke mental model and wiring.

## Repair
### A. Replace tab HTML (recommended)
```bash
rsync -av companion/tabs/reminder/ /path/to/site/companion/tabs/reminder/
rsync -av companion/modules/reminder/companion-reminder-untangle-v1.* /path/to/site/companion/modules/reminder/
# plus index wire for untangle js
rsync -av companion/index.html /path/to/site/companion/index.html
```

### Flat order
1. path map · 2. hero (Beautiful Names) · 3. commands · 4. Samiʿnā · 5. prophetic spark · 6. Prophet’s name · 7. **Tafsīr studio** · 8. **Sharia IQ**

### Runtime JS
- Flatten nested plaques · reorder · remove moved-pointers · rebind Tafsīr tabs

Educational only — not a fatwa.

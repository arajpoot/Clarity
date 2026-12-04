# Why Tajalliyāt kept “vanishing”

Not because upgrades deleted the card body every time.

**Primary cause:** the section had `data-path-min="practicing"`.

Companion path visibility soft-hides plaques below the visitor’s path.  
On **Seeker** (default), L2 Listen / Tajalliyāt was filtered out — looked “taken down” after path/UI upgrades.

**Secondary:** embed lived inside `<details>` with weak iframe CSS — easy to look empty on mobile.

## Harden (this package)
- `data-path-min="seeker"` + `data-visibility="required"` + `data-harden="tajalliyat-v1"`
- Always-visible iframe (no details)
- CSS + boot force display

## Quiz advance
Restored on-device **Seeker practice path** card at **top** of Sharia IQ section:
- counts correct answers in `localStorage` (`clarity_reminder_quiz_seeker_v1`)
- goal **15** → “Student practice path” label on device only
- not a certificate · not a fatwa · not a grade of īmān

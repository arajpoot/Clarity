Companion SAFE A–D + path curriculum preserved
Deploy:
  companion/index.html
  companion/assets/companion-boot-v2.js
  companion/assets/companion-phase05-orchestrator-v1.js
  companion/assets/companion-spine-dedupe-v1.js
  companion/assets/companion-core-path-fix-v1.js
  companion/assets/companion-phase-d-craft-isolation-v1.js
  companion/assets/companion-shell-v1.js (if newer than live)
  companion/assets/companion-mount-fortify-v1.js
  companion/assets/companion-tab-integrity-v1.js
  companion/assets/companion-banner-owner-v3.js
  companion/assets/companion-path-phase4-v1.js
  companion/assets/companion-phase-b-noise-diet-v1.js
  companion/assets/companion-phase-c-path-visibility-v1.js  (SAFE patch)
  companion/assets/companion-smoke-phase5-v1.js
  companion/assets/companion-path-visibility-v1.js (if included — force-hide stamp)
Purge CDN · hard-refresh /companion/
Verify: ClarityPhaseC.safe === true; path soft-lock still works; notes path graph; no craft flood on network

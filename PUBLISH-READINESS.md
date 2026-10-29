# PUBLISH-READINESS - HUD Teleprompter (glass-teleprompter)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3 (ISSUES.md).

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 34 tests, 34 pass.
- `node --check` on teleprompter-utils.js, build.js, sw.js and tests: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-teleprompter); working tree has untracked AGENTS.md, ASSET-PROMPTS.md, source-of-truth.htm, and now PRD.md
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `store-listing.md`, ten locale files with Arabic RTL, PWA manifest and service worker, `dist/` build, `filter-test.html`
- Clipboard and file import, word highlighting tied to scroll position, mirror mode, 3-2-1 countdown, speed and size sliders, camera preview, 3-session free counter
- A Capacitor phone-shell pilot in `GLASS/_ports/phone-shell` (Android and iOS projects generated, not archived)

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only)
- Demo video (queued for Hermes per ISSUES.md)
- PRD.md existed only as a gap until today (now written)
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- ISSUES.md says the repo is public with a live Pages listing at av-lab-01.github.io; SHIP.md (2026-10-22) says all 16 repos are private and Pages is off. Not checked on GitHub here. Treat the Pages URL as unverified.
- Listing says 'automatic word highlighting'. The highlight follows scroll progress (`wordIndexForProgress`), not the speaker's voice. Do not describe it as following your speech.
- The in-app paywall text promises 'priority support'. No support address or channel is set in privacy-policy.html or terms.html.
- Price: SOUL.md says $0.99 a month; Stripe is a placeholder so nothing can be bought. Do not state a price in copy yet.
- No Google Analytics in this app (the only Glass V3 page without it), so the analytics concern raised for the others does not apply.

## Single next human step
Test reading comfort and pause controls on the Ray-Ban Display through Developer Mode, then confirm on GitHub whether the repo and Pages are public or private.

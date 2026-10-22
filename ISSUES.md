# glass-teleprompter — Issues

## CRITICAL
- [x] V3 build complete — all features shipped

## HIGH (V3 — RESOLVED)
- [x] Polish UX: clipboard/file import, word highlighting, mirror mode, 3-2-1 countdown, pause/resume gestures (tap/keyboard)
- [x] Supabase auth CDN + login screen (placeholders)
- [x] Stripe $0.99/mo paywall (3 free sessions)
- [x] i18n 10 locales (en/es/fr/de/ja/ko/zh/pt/it/ar) + RTL
- [x] PWA manifest + enhanced sw.js
- [x] privacy-policy.html + terms.html + GDPR cookie banner
- [x] SEO meta + Open Graph + JSON-LD
- [x] marketing.html responsive landing
- [x] AGENT-LOCK.md (Grok)

## MEDIUM
- [x] Service Worker offline (v3)
- [x] Test on Chrome 600px fallback + mobile
- [x] Git remote `AV-LAB-01/glass-teleprompter` (public) + GitHub Pages
- [x] Live listing packet: https://av-lab-01.github.io/glass-teleprompter/listing.html
- [ ] Create demo video (queue Hermes)
- [ ] Human: GlassApps submit with the Pages listing URL
- [ ] Apply for Meta Ray-Ban open store when available
- [ ] Real backend checkout session for Stripe (post-V3)
- [ ] Replace placeholder keys + Supabase project before launch

## Notes
V3 delivered by Grok per SPRINT-TRACKER. All vanilla, no build tools. Ready for production keys + deploy.

## V3+ (agent)
- [x] Add unit tests (tests/teleprompter-utils.test.js) — 10/10 pass
- [x] Extract TeleprompterUtils (teleprompter-utils.js) + wire into index.html (countdownLabel, tokenizeWords, scrollProgress, wordIndexForProgress)
- [x] Generate PWA icons icon-192.png / icon-512.png (were missing from repo)

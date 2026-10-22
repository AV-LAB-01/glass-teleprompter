# glass-teleprompter
> Floating speech/presentation notes while maintaining eye contact

## Identity
- **Hub:** WEARABLES
- **Stage:** V3
- **Type:** Smart Glasses Web App
- **Platform:** Meta Ray-Ban Display (600x600 HUD)
- **Deploy:** aeternusvita.io/wearables/teleprompter
- **Price:** $0.99/mo
- **ROI Score:** 9/10

## Tech
- HTML/CSS/JS (vanilla, no framework, no npm)
- 600x600 viewport, high-contrast HUD
- Camera API for vision pass-through
- Offline-first (Service Worker + PWA manifest)
- Supabase auth (CDN)
- Stripe payments (CDN, 3 free → paywall)
- i18n 10 locales (en,es,fr,de,ja,ko,zh,pt,it,ar) + RTL

## V3 Scope (COMPLETE)
- Polish UX: script import (clipboard + file), live word highlighting during scroll, mirror mode (horizontal flip), 3-2-1 countdown before start, pause/resume via tap/gesture/keyboard/space
- Supabase auth screen with email/password + Google SSO (placeholders)
- Stripe $0.99/mo subscription gate (3 free sessions/month)
- Full i18n with language selector and Arabic RTL
- PWA manifest + enhanced service worker (stale-while-revalidate, all locales + legal)
- GDPR cookie banner + privacy-policy.html + terms.html
- SEO meta tags, Open Graph, Twitter cards, JSON-LD structured data
- Responsive marketing.html landing page (hero, features grid, pricing, FAQ)
- Vanilla only — works in any modern browser + Ray-Ban HUD

## Files
- index.html — Full 600x600 HUD app (auth, paywall, setup, teleprompter engine, i18n)
- marketing.html — Conversion landing page
- privacy-policy.html — GDPR legal
- terms.html — Subscription & usage ToS
- manifest.json — PWA
- sw.js — Offline + cache v3
- locales/*.json — 10 languages
- AGENT-LOCK.md — Grok build lock
- SOUL.md, BRAND.md, ISSUES.md

## Status
V3 COMPLETE — Ready for Meta developer preview testing + deploy to aeternusvita.io

## Notes
- Replace YOUR_SUPABASE_URL / YOUR_SUPABASE_ANON_KEY and Stripe key before production
- Camera and scripts are 100% on-device (no uploads)
- Test viewport at exactly 600×600px
- Hermes promo video queued after V3
- Agent pass: added teleprompter-utils.js (countdown/scroll/highlight/word helpers, 10/10 tests), wired into index.html, generated missing PWA icons.

# glass-teleprompter — AGENTS.md

## 1. What it is
No `README.md` and no `PRD.md` exist. The brief lives in `SOUL.md`: a floating speech/presentation-notes HUD for the Meta Ray-Ban Display (600×600) that scrolls a script while the wearer keeps eye contact. Features per `SOUL.md`/`ISSUES.md`: script import (clipboard + file), live word highlighting, mirror mode, 3-2-1 countdown, pause/resume (tap/keyboard), 10-locale i18n with RTL, Supabase auth screen and a Stripe $0.99/mo paywall after 3 free sessions (both placeholders), PWA manifest + service worker, privacy/terms pages, GDPR cookie banner, SEO/OG/JSON-LD, and a responsive `marketing.html` landing page.

## 2. Stack and layout
Vanilla HTML/CSS/JS PWA. No framework, no npm dependencies, no build tools beyond a Node copy script.
- Entry point: `index.html` (the whole app: auth, paywall, setup, teleprompter engine, i18n).
- `teleprompter-utils.js` — extracted pure logic (countdown label, word tokenising, scroll progress, speed clamp, mirror scale).
- `build.js` — copies the app into `dist/` and verifies it.
- `locales/` — 10 language JSON files. `assets/`, `store-art/`.
- `marketing.html`, `listing.html`, `privacy-policy.html`, `terms.html`, `demo.html`, `manifest.json`, `sw.js`.
- `tests/` — `app.test.js`, `offline.test.js`, `teleprompter-utils.test.js` (node:test).
- `v101glass-teleprompter/`, `v201…`, `v301…` — Unreal stub folders, excluded from tests/build (unverified contents).
- Status sources: `GLASS-LOOP-STATUS.json`, `ISSUES.md`, `AGENT-LOCK.md` (Grok), `SOUL.md`, `BRAND.md`.

## 3. Run, build, test
- `npm test` — `node --test tests/*.test.js`. Verified 2026-10-26: 34 pass, 0 fail.
- `npm run build` — `node build.js`. Verified 2026-10-26: "Built and verified dist/index.html and dist/demo.html".
No dev-server script exists in package.json.

## 4. Current state
- Git repo: yes. Remote: `origin git@github.com:AV-LAB-01/glass-teleprompter.git`. Working tree clean at time of writing.
- V3 complete per `ISSUES.md` (all CRITICAL/HIGH V3 items ticked). `GLASS-LOOP-STATUS.json` round 3: tests 34/34, build ok, demo ok.
- Auth and subscription checkout are placeholders; entitlement state is local only, not real payment verification.
- Pages listing live per ISSUES.md: https://av-lab-01.github.io/glass-teleprompter/listing.html (unverified — not fetched in this pass).
- No on-device (Ray-Ban Display) test recorded; phone layout verified only via source review and Node VM checks.

## 5. Next 3 steps
1. Human replaces placeholder Supabase/Stripe keys and configures the Supabase project + Stripe price (blocks real checkout).
2. Build a real backend checkout session (Supabase edge function or equivalent) so the paywall is enforced server-side.
3. Human device test on Ray-Ban Display (or 600px Chrome fallback), then GlassApps submit with the Pages listing URL.

## 6. Human-only
- GlassApps submit and any Meta store application.
- Real device testing on Ray-Ban Display / companion phone.
- Creating/configuring Supabase and Stripe accounts, keys and prices; any spend.
- Publishing, deploying or pushing (agent may push to the existing AV-LAB-01 remote only under the hub workflow's GIT stage).

## 7. Rules
- Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`.
- Hub rules: `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md` (600×600 HUD constraints, secrets never committed, human gates for store/device/spend).
- Log changes in `BUILD_LOG.md`/`JOURNAL.md` and append `D:\JOURNAL.md` (human/wrapper appends the hub journal).

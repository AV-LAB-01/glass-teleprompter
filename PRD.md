---
project: glass-teleprompter
hub: VRXR (GLASS range)
niche: teleprompter / speaker notes
stack: vanilla HTML/JS PWA (600x600 HUD), no framework
platforms: [meta-glasses, glassapps, web]
stage: V3
updated: 2026-10-29
---

# HUD Teleprompter

> Written 2026-10-29 from SOUL.md, BRAND.md, STORE-LISTING.md, ISSUES.md, the code in `index.html` and `teleprompter-utils.js`, and `GLASS/_research/GLASS-MARKET-2026-10.md`. Anything not on disk is marked [NEED]. This PRD records the product as built; section 1 is deliberately unconstrained.

## 1. The vision - no constraints

You walk on stage, or sit down at a camera, and your script is simply there in the air at the edge of your sight. It moves at the pace you speak, speeds up when you do, waits when you pause, and never makes you look down, glance aside or hold anything. Nobody in the audience can tell you are reading. You import a script in seconds from wherever you wrote it, and a second rehearsal run tells you which sentences you tripped over. It works in any language you speak, on any glasses, with no account and no fee for the first talk.

**The one-sentence version:** A teleprompter that lives in your line of sight, so you keep eye contact with the room.

## 2. Best in class - the thing to beat

| | |
|---|---|
| Benchmark | PromptSmart (voice-following phone teleprompter) [NEED: verify against current store charts; `GLASS/_research` names Brilliant Labs Frame, phone-companion teleprompters and the Meta web app route but no single leader] |
| Beat it on | Eyes-up reading: the script sits in the wearer's line of sight, so no phone, tablet or screen has to be held, propped or glanced at. Observable in a 3-minute read as fewer glances away from the audience. |
| Do NOT copy | Voice-following scroll powered by cloud speech, script libraries and cloud sync, video recording and editing, team features. |

## 3. What it is in one line

Floating speech notes on a smart-glasses display with word highlighting, mirror mode and a 3-2-1 countdown.

## 4. Core loop / core job

Paste or import a script, set the speed and text size, tap to start after a 3-2-1 countdown, and read as the text scrolls with the current word highlighted. Tap the centre to pause and resume.

Built (tests 34 of 34 pass): clipboard and file import, tokenising and word index from scroll progress, mirror mode, countdown, speed and size sliders, ten locales with Arabic right-to-left, camera preview element, offline service worker.

**Explicitly out of scope for V1:** voice-following scroll (highlighting follows scroll position, not speech), cloud script library, recording, accounts that gate the first run, team features.

## 5. Monetisation

| Product | Type | Price | Grants |
|---|---|---|---|
| Free tier | free | none | 3 sessions |
| HUD Teleprompter Pro | subscription | $0.99 a month (SOUL.md) | unlimited sessions |

Stripe and Supabase are placeholder-gated; nothing can be bought today. [NEED: confirm the price and currency for a UK launch.] The first run must reach the core action (a countdown and a scroll) before any sign-up or paywall; The app screen is the default first screen (index.html line 152) and sign-in is reachable but not forced, which meets the onboarding-first rule in HUB-DASHBOARD/AGENTS.md.

## 6. Milestones

Ladder: `D:\AV-HUB\HUB-DASHBOARD\milestones.json`. Unusual about this product:

- Stage today: V3 on disk (listing packet, tests, PWA, legal pages). It is the pilot for the Capacitor phone-shell in `GLASS/_ports/phone-shell` (appId `io.aeternusvita.glass.teleprompter`; Android and iOS projects generated; iOS cannot be archived without a Mac). Store wrapping is optional for GlassApps.
- No store build exists beyond the web HUD.

## 7. Human gates

- [ ] `GATE_DEVICE` - Ray-Ban Display Developer Mode: is the text readable at the chosen sizes in the optical window, do tap and keyboard pause work, is the camera preview useful or distracting.
- [ ] `GATE_SUBMIT` - GlassApps account and submission (human only; agents never submit).
- [ ] `GATE_PAYMENTS` - live Stripe and Supabase keys in `.env` only.

Record passes in `D:\AV-HUB\HUB-DASHBOARD\data\gates.json`.

## 8. Twelve-month promotional plan

| Month | Beat | Asset |
|---|---|---|
| 1 | launch (after device test and privacy page) | 30-second clip, 3 posts, listing screenshots from the device |
| 2 | first update from device-test findings | short capture and changelog post |
| 3 | seasonal hook (conference season, term start) | one themed short, no invented numbers |
| 6 | half-year build note | what changed, honestly |
| 12 | one-year note | what we learned |

**Evergreen angles:** eyes up, not down; no account to start; works offline once loaded; runs in any modern browser as well as on glasses.

## 9. Open questions

- Does the listing's camera permission wording ("situational awareness") match what the camera preview actually does on the headset?
- Is a "priority support" promise in the paywall text allowed when no support channel is set? (index.html paywall text mentions it.)
- Should voice-following ever be added, given it needs a speech service that may send audio off the device?
- ISSUES.md says the repo is public with GitHub Pages; GLASS/SHIP.md says all repos are private and Pages is off. Which is true today? [NEED: check on GitHub].

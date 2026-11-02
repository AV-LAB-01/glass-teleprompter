# glass-teleprompter — Store asset prompts

Generated 2026-10-28. Features below were read in the actual source (`index.html`, `teleprompter-utils.js`, `SOUL.md`, `manifest.json`, `AGENTS.md` in-project). Features not in the code are not described anywhere in this file.

## Device and HUD resolution

- **HUD viewport: 600×600.** Verified in code: `body` width `min(100%,600px)` / `max-height:600px` in `index.html`; `SOUL.md` "Meta Ray-Ban Display (600x600 HUD)"; `AGENTS.md` in-project states the platform.
- **Device from code: Meta Ray-Ban Display** — named in the `index.html` title, meta description and `manifest.json`.
- **Native display panel resolution: unverified** — no code states it. Frames are composed at the verified 600×600 viewport.

## Brand colours (verified from code, not just docs)

- `--accent: #8B5CF6` (violet), `--bg: #0F172A`, `--surface: #1E293B`, `--surface2: #334155`, `--text: #F8FAFC`, `--text2: #94A3B8`, theme colour `#8B5CF6` (`index.html`, `manifest.json`).
- `BRAND.md` carries two conflicting one-liners (teal `#00D4AA` line, then violet `#8B5CF6`); the shipped code uses **violet**. This file follows the code; `BRAND.md` should be tidied by a human.
- Over-scroll view runs white 28 px script text on black, violet highlight chip on the current word; countdown numerals are 120 px violet on black (70% black veil). Keep any suggested HUD text to ≤6 words.

## 1. App icon 1024×1024 (and 512×512)

- **File:** `store-art/generated/icon-1024.png` — **1024×1024** PNG (a file with that name already exists; if regenerated, back it up first as `icon-1024.png.bak-2026-10-04`). 512×512: downscale of the 1024 (`icon-512.png` already on disk, contents unverified).
- **Shows:** dark `#0F172A` tile, violet `#8B5CF6` speech-bubble outline containing three short horizontal script lines with the middle one emphasised — suggesting scrolling presenter notes.
- **ComfyUI prompt (SDXL/Flux), 1:1, seed note: fix one seed (e.g. 7) for the batch; vary only if a set is unusable:**
  - Positive: `flat vector app icon, dark navy tile, violet speech bubble outline containing horizontal script text lines of equal weight, minimal smart-glasses HUD style, high contrast, crisp edges, centred`
  - Negative: `photo, gradient noise, 3d bevel, multiple colours, brand logos, trademarked names, watermark, background clutter`
  - Aspect: 1:1.
- Status: 1024 exists (unverified content); 512 exists.

## 2. HUD mock frames — 600×600 captures

All frames render from the real app; use the demo-mode path (`document.body.dataset.demo='true'` is set by the in-project `filter-test.html`/`demo.html` wrappers, or open `demo.html` per store listing) so no keys or sign-in are needed. These are **captures, not ComfyUI prompts**. Shots:

- **File:** `store-art/hud-frame-01-setup.png`, **600×600**. **Setup screen.** Top bar "HUD Teleprompter", script textarea containing the sample script (tap Sample), speed 5 / size 32 sliders, word count and estimated minutes, Clipboard/File import buttons, language selector.
  Capture: open `demo.html` or index with demo flag → tap "Sample" → screenshot.
- **File:** `store-art/hud-frame-02-countdown.png`, **600×600**. **3-2-1 countdown.** Full black screen, violet 120 px "3" centred, faint pause-bar at bottom.
  Capture: set Speed 3, tap "▶ Start", screenshot within 0.7 s of countdown start. Requires scripted timing or a paused frame; alternatively capture "2" using the 700–1400 ms window.
- **File:** `store-art/hud-frame-03-scroll.png`, **600×600**. **Scrolling script.** White 28 px script at speed 3–4, current word wrapped in the violet highlight chip, bottom HUD: Pause / Stop / mirror / camera buttons and "5x" speed readout.
  Capture: after countdown, let ~2 s scroll, screenshot; ensure highlight visible.
- **File:** `store-art/hud-frame-04-mirror.png`, **600×600**. **Mirror mode.** Same frame with `scaleX(-1)` applied (script mirrored).
  Capture: tap mirror button (🪞) after frame-03 setup, screenshot.
- **File:** `store-art/hud-frame-05-passthrough.png`, **600×600**. **Camera pass-through behind the script.** Teleprompter view with the dimmed environment feed visible (app builds `#video-preview` at 22% opacity behind black; toggle via 📷).
  Capture: grant camera to `localhost` → in teleprompter view tap 📷 → screenshot. If no camera rig is available on the machine, mark this frame as human-capture on-device and use the pass-through stacking only as a mock.

Capture rig note: 600×600 exact window; system font rendering differs per OS, batch all frames in one session.

## 3. Lifestyle hero 1920×1080

- **File:** `store-art/generated/lifestyle-hero-1920x1080.png` — **1920×1080**.
- **Shows:** a presenter at a podium/window-lit room, wearing slim display smart glasses; a small floating violet-on-dark HUD strip holds a few highlighted script words; audience softly out of focus behind. This is a scene render, kept honest: the app scrolls and highlights a script while the wearer keeps eye contact (that is what `SOUL.md`/code do), and nothing else is implied.
- **ComfyUI prompt:**
  - Positive: `photorealistic speaking engagement, presenter mid-speech wearing slim black smart glasses, small floating minimal HUD showing three white script lines with one violet highlighted word, dark translucent panel, dim warm auditorium, shallow depth of field, 35mm documentary`
  - Negative: `readable brand logos, trademarked eyewear names, watermark, multi-coloured HUD, extra limbs, text paragraphs on screen`
  - Aspect: 16:9. Seed: same family as icon.
- Status pending.

## 4. Social card 1200×630

- **File:** `store-art/generated/social-card-1200x630.png` — **1200×630**.
- **Shows:** dark canvas, violet script lines with one highlighted word as the focal shape, small glasses glyph, generous margin. This file name slots straight into the existing Open Graph tags (`og-image.png` path stays untouched).
- **ComfyUI prompt:**
  - Positive: `flat minimal product graphic, dark navy background, violet horizontal text lines with one highlighted word block, small line-art smart glasses glyph, high contrast, negative space`
  - Negative: `photo textures, extra text beyond one highlighted word, logos, trademark names, watermark`
  - Aspect: 1200×630 direct (or 16:9 and crop 30 px top/bottom). Seed note: share seed family with §3.
- On-image words only: one highlighted word from the sample script (e.g. "presence" from the sample script in `index.html`). Status pending.

## 5. Page hero 1600×900 (aeternusvita.io)

- **File:** `store-art/generated/page-hero-1600x900.png` — **1600×900**.
- **Shows:** wide split composition: right = podium lifestyle crop (reuse §3 render); left = flat panel with violet script lines and the highlight chip. Headline space left blank for the site.
- **ComfyUI prompt:**
  - Positive: `wide flat editorial hero, dark navy left panel with violet script lines and one highlighted word, right half photographic presenter scene, thin violet accent rule, no headline text, high contrast`
  - Negative: `baked-in headlines, logos, trademark names, clutter, watermark`
  - Aspect: 16:9. Seed note: same family.
- Status pending.

## Summary table

| Asset | Size | Prompt or capture | Status |
|---|---|---|---|
| icon-1024.png | 1024×1024 | ComfyUI prompt §1 | Exists (unverified content) |
| icon-512.png | 512×512 | Downscale of 1024 | Exists |
| hud-frame-01-setup.png | 600×600 | Capture §2 (shot list) | Not captured |
| hud-frame-02-countdown.png | 600×600 | Capture §2 | Not captured |
| hud-frame-03-scroll.png | 600×600 | Capture §2 | Not captured |
| hud-frame-04-mirror.png | 600×600 | Capture §2 | Not captured |
| hud-frame-05-passthrough.png | 600×600 | Capture §2 (on-device fallback if no camera rig) | Not captured |
| lifestyle-hero-1920x1080.png | 1920×1080 | ComfyUI prompt §3 | Pending |
| social-card-1200x630.png | 1200×630 | ComfyUI prompt §4 | Pending |
| page-hero-1600x900.png | 1600×900 | ComfyUI prompt §5 | Pending |

Existing `store-art/hud-still.jpg`, `feature-graphic.jpg` and `ui-hero.png` are on disk; their contents were not inspected this pass (do not discard them; compare before overwriting). No trademarked names in any prompt.

Human left: nothing publishable from this file alone; downscales, captures, in-painted HUD overlays and device shots are the queue.

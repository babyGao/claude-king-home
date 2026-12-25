---
title: "Zero-Editor Code-to-Film: Directing 3D & Ink-Wash Short Films as a Deterministic Function render(t)"
date: 2026-12-25
category: AI Engineering
summary: "No Premiere, no diffusion video lottery, no stock footage — how we handed storyboards to a coding agent to render a 30s 3D macro culinary film and a 60s ink-wash / 3D dual-edition film purely via timeline.js, headless Chrome, Karplus-Strong synthesis, and ffmpeg (-14 LUFS) with 0ms AV drift."
cover: /posts/ai-code-to-film-pipeline/01_hero_code_film.jpg
tags: [Code-to-Film, Three.js, Canvas2D, Claude Code, Deterministic Rendering, ffmpeg]
featured: true
authors: [Claude King]
venue: December 2026 Engineering Case Study
links: [All Engineering Notes|/en/blog/, Back to Tooling Hub|/en/]
---

Without opening Premiere, After Effects, or a single diffusion video generator, we turned storyboard specs into two finished short films rendered entirely from JavaScript, headless Chromium, and `ffmpeg`: a 30-second 3D macro culinary short (*The Ultimate Instant Noodles*) and a 60-second dual-edition film (*Forging a Pill*, shipped in both vertical 3D studio and horizontal 24fps Chinese ink-wash).

The real takeaway flipped our assumption about AI filmmaking: **the bottleneck is never whether a model can synthesize a pretty clip — it is whether you can edit the specular highlight on noodle #3 or a simmering bubble at `t = 19.4s` like a `git diff`.** Diffusion video models trap you in a slot machine; turning a film into a pure deterministic function `frame = render(t)` hands directorial precision back to you.

![Deterministic JS-rendered 3D macro and impasto oil-painting film frames](/posts/ai-code-to-film-pipeline/01_hero_code_film.jpg)

*Figure 1 · Left: 30s Three.js macro noodle keyframes with 4-subframe motion blur; Right: impasto oil-painting poster rendered purely via code.*

## 1. Replacing the Video Slot Machine with `window.render(t)`

For explainers, macro product films, and stylized animation, diffusion generators break on three fronts: garbled typography, drifting prop geometry across cuts, and all-or-nothing regeneration on tiny tweaks.

Treating a film as a deterministic web page simplifies the entire contract to four globals:

```js
window.DUR = 60.0;                   // Total duration in seconds
window.render = (t) => { /* ... */ } // Pure, stateless frame renderer
window.READY = true;                 // Self-hosted fonts & textures loaded
window.EV = [{ t: 19.4, type: "bubble_pop" }]; // Event cues for the audio mixer
```

Three engineering rules keep the pipeline rock-solid:

1. **Zero Hidden State**: Ban `Date.now()` and unseeded `Math.random()`. Seed every particle and noise field with `mulberry32`. Frame 412 never depends on frame 411, enabling instant `--still=5,24,45` spot checks and multi-worker headless capture.
2. **Single-Timeline Source of Truth**: Every cut boundary (`CUT`), BPM section, caption, and foley hit lives in `timeline.js`. Compressing an act from 7.0s to 5.5s automatically scales internal animations, musical cues, and subtitles together.
3. **Defer Film Grain to `ffmpeg`**: Drawing per-pixel grain inside Canvas/WebGL destroys frame compression and multiplies capture I/O; adding subtle grain during final `ffmpeg` muxing doubles throughput.

![Single-timeline code-to-film pipeline and 3-way engineering comparison](/posts/ai-code-to-film-pipeline/02_pipeline_architecture.png)

*Figure 2 · Single-timeline architecture syncing picture, ASR-checked voiceover, physical string synthesis, and 0ms procedural foley.*

## 2. Real Failures & Surgical Fixes: From "Pale Worms" to Physical Gloss

The magic is never in prompt #1 — it is in how surgical iteration becomes once visual flaws map to code parameters:

- **Failure #1 (*Noodles looked like pale worms*)**: The initial 30s Three.js render had washed-out white strands. Instead of re-rolling prompts, we extracted a 3-state doneness table (`raw` / `soggy` / `al-dente`) at the top of `src/props/noodles.js`, tuned golden-amber subsurface coloration with chili-oil sheen, staged all three states side-by-side at `23.8–27.6s`, and enabled `--sub 4` four-subframe motion blur (20 min full render; 5 min preview at `--sub 1`).
- **Failure #2 (*Herbal film looked like a 1990s webpage*)**: Packing 21 traditional herbs into circular thumbnails fell completely flat. Rebuilding around an indigo thread-bound book palette (reserving terracotta-orange strictly for the furnace, embers, and paper-cut hands) plus a second horizontal ink-wash scroll edition — complete with a **0.8-second full audio silence at `t = 21.2s`** right before lifting the simmering honey off the heat — transformed the pacing from slides into cinema.

![Six real JS-rendered keyframes from the 30s noodle short](/posts/ai-code-to-film-pipeline/03_paomian_6shots_proof.jpg)

*Figure 3 · Six actual frames exported via `node tools/render.mjs --sheet 36` — macro lift, 70°C broth awakening, lid steam, cold-air drain, and side-by-side texture shaders.*

## 3. Locking Audio-Visual Sync to 0ms and `-14 LUFS`

Code-driven animation feels amateur the moment you slap on stock background music. Putting audio on the exact same timeline closes the gap:

1. **Physical Modeling Score**: In the ink-wash Five Elements sequence, a Karplus-Strong plucked-string synthesizer plays a D-pentatonic guqin score mapped 1:1 to each element (`D` Earth, `F#` Wood, `A` Fire, `E` Metal, `B` Water).
2. **Event-Driven 0ms Foley**: `window.EV` exports exact frame timestamps into `events.json` so every lid clink, bubble pop, and pill drop lands with zero drift.
3. **ASR Voice Verification**: Every neural TTS line is transcribed back through `faster-whisper` and diffed character-by-character against the script until exit code `0`.
4. **Broadcast Mastering**: Voice tracks are compressed and RMS-balanced ~10 dB above music, then mastered via two-pass `ffmpeg loudnorm` to `-14 LUFS` alongside `blackdetect` frame checks.

---

Treating a short film like software — where lighting, camera arcs, shaders, and musical beats live in clean diffable modules — shines for technical explainers, macro product demos, data stories, and stylized animation. For pairing long-context coding agents with a rock-solid setup, see our [2026 Frontier Model Comparison](/en/blog/big3-models-2026-review) and [Residential IP Anti-Ban Guide](/en/blog/claude-antiban-residential-ip).

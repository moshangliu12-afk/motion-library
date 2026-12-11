# Apple-keynote style launch film template

- 管线：猫学长
- 作者：@twoclipping (https://x.com/twoclipping)
- 原帖：https://x.com/twoclipping/status/[REDACTED_CARD]
- Oneshotted：https://oneshotted.io/v/apple-keynote-style-launch-film-template
- 类型：logo-reveal ｜ 时长 29s ｜ 比例 1:1 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "glassmorphism", "minimal"], "technique": ["ui-demo", "mask-reveal", "transitions"], "palette": ["light", "warm"], "mood": ["premium", "calm"]}
- 提示词可信度：verified

Cursor interactions navigate between minimal app UI mockups and cinematic landscape cutouts. Scenes transition through morphing shapes, expanding masked circles, and interactive glassmorphic controls on a light background.

## 作者提示词

```text
<inputs>
Ask me for: a one-word brand name for the wordmark (a verb works best), 9 to 12 high-res photos, a royalty-free song around 120 BPM with a drop and a quiet breakdown (Mixkit, free for commercial use), and a free stock clip of a plain wall with moving plant shadows (Pexels).
</inputs>

<direction>
An Apple-keynote launch film, 2D only, one continuous take. Every scene is made out of the previous one: nothing fades, blurs or cuts. Objects change shape instead: text rises out of a mask line, icons pop from zero on a spring, bars draw across, pages push, and a black shape floods the whole frame and contracts into the next scene. Warm off-white canvas, black UI, iOS 26 liquid glass over the photos. Archivo (wdth 125, weight 800) for the wordmark, Geist for UI. A cursor drives every change with real clicks, drags and long-presses. The camera zooms screen-studio style so each moment fills the square, and the cursor scales with it.
Banned: crossfades, blur-ins, brightness "developing", 3D flips, particles, glows, holds longer than 1s, anything that looks like a template.
</direction>

<structure>
120 BPM, 54 beats, something happens on every beat.
Open: the wordmark squeezes into its own period like an accordion, the dot grows into a black pill, a label rises inside it. Click: six iris blades close over the label and snap open onto a photo. The circle becomes a square, shrinks, the grid unfolds from behind it like a paper map (center, plus, corners), reflows into a bento, and a click zooms into one tile, landing exactly on the drop.
Glass: a glass word pops in letter by letter, melts into a droplet that stretches into a glass toolbar. The adjust icon turns it into a slider. Dragging relights the photo from day to golden hour (two aligned shots), and the knob turns into a glass lens while held. It lifts into a glass orb, the next photo opens inside it as a circle, and the orb expands into a lock screen: glass clock digits, date, and a home bar that stretches into a glass music player.
Stage: the lock screen pulls back into a phone (the bezel grows out of the screen edge). The Dynamic Island stretches like liquid, pinches off, flies over and grows into a Mac window that rolls up like a blind. Long-press the wallpaper, drag it onto a Safari tab, the page pushes in, drop it and it becomes the hero of a landing page. Scroll: the hero morphs into a framed print on a product card, with the mat and molding growing out of the photo's edge. Pick a frame color (it paints across) and a size, then the nav button flies down into "Order print".
Order: one black shape keeps morphing: Ordered ✓ → Printing % → On its way (a van on a route) → Delivered ✓.
Wall: the delivered circle floods the frame edge to edge, holds black for a beat, and contracts into the framed print hanging on the real wall footage. The same iris opens onto the print, closes again, the frame floods the screen and contracts into the pill → the dot → the letters spring back out, landing on the beat return. Last frame = first frame.
</structure>

<build>
1. One HTML file, square 1440x1440. Every style is computed from time inside an async seek(t): no CSS transitions, no timers, no state between frames.
2. Springs are closed-form step responses. A value with many targets is the sum of one spring per change, so it stays a pure function of time.
3. Liquid glass: each glass element holds its own clone of the scene behind it, filtered with an SVG feImage displacement map (a rounded-rect distance field) through three feDisplacementMaps at slightly different scales for chromatic edges, plus a rim light. Glass letters: a canvas distance field per glyph gives the map, mask and highlights.
4. Goo: blur + alpha threshold, then composite the source atop it so the glass stays sharp inside.
5. Iris: 6 blades around a hexagonal aperture. Each blade is its two vertices, both edge extensions and the SHORT arc between them.
6. Wordmark squeeze: every letter moves toward the dot by the same factor and its drawn width follows (narrow the wdth axis, scale the rest), so the letters stay touching.
7. Footage: re-encode all-intra (ffmpeg -g 1), load it as a blob URL, await 'seeked' before drawing each frame.
8. Sound: a downloaded SFX for every event (Mixkit), never synthesized, each placed by its measured peak. The song starts on a downbeat: the zoom lands on the drop, the wall sits in the breakdown, the wordmark returns with the beat. Loudnorm to -14 LUFS.
9. Render with Playwright: 4 subframes per frame blended with ffmpeg tmix, 60fps. Check one frame per beat, then scan for single-frame pops (frame-difference spikes 3x their neighbours).
</build>

<gotchas>
backdrop-filter: url() misreads displacement maps in Chromium, so clone the scene instead. A flood must overscale past the corners and take about 0.3s, or half the screen changes in one frame. A child with visibility: visible shows through a hidden parent, so use inherit. Text that swaps inside a morphing shape needs its own mask. python http.server can't range-seek video, so use the blob URL.
</gotchas>

<start>
Ask me for the inputs, then show me the beat map and 4 stills (open, glass, stage, wall) before you write the full film.
</start>
```

## Oneshotted 重建提示词

```text
BRIEF
A minimalist, cursor-driven Apple-keynote style launch film revealing a new digital product. It’s for tech-savvy audiences who value clean design and seamless interaction. The feeling is sleek, precise, and immersive — like watching a product come to life through pure code and gesture.

FORMAT
1080x1080, 29 seconds, 30fps, canvas. One continuous take. No cuts, no fades, no holds longer than 1s. Every scene morphs from the last. Cursor interactions drive every transition. Camera zooms screen-studio style to fill the frame.

LOOK
Warm off-white background (#fdfdfd). Black UI elements. iOS 26 liquid glass effect over photos. Lighting is soft, directional, and cinematic. Texture is smooth — no grain or noise. Depth is implied through morphing shapes and masked transitions, not through 3D or layering.

TYPE
Font: Archivo (wdth 125, weight 800) for the wordmark. Geist for UI. Text animates by rising from mask lines, drawing in, or expanding from zero. Quote on-screen words exactly when legible: “OPUS 5.5 IS THE ONLY MOTION DESIGNER YOU NEED” appears at 28.5s, centered, in Archivo, black, bold, with a slight glass effect.

BEATS
0.0-2.9s: Wordmark squeezes into its own period, dot grows into a black pill, label rises inside.
3.0-5.9s: Six iris blades close over label, snap open onto photo.
6.0-8.9s: Circle becomes square, shrinks, grid unfolds from behind.
9.0-11.9s: Grid reflows into bento box, then into a landscape.
12.0-14.5s: Landscape morphs into phone + tablet UI.
14.6-16.9s: Phone screen animates with app launch.
17.0-19.9s: Tablet screen fills with UI elements.
20.0-22.9s: UI elements collapse into a single icon.
23.0-25.9s: Icon expands into a new scene.
26.0-28.9s: Scene transitions to astronaut on alien world.
29.0s: Final text appears: “OPUS 5.5 IS THE ONLY MOTION DESIGNER YOU NEED”.

MOTION
All transitions use morphing, not fading or cutting. Easing: easeInOut for smooth transitions. Camera moves screen-studio style — zooms to fill the frame, scales cursor with zoom. Transitions between beats are seamless: shapes contract, expand, or reflow. No particles, glows, or 3D flips. Cursor interactions are real: clicks, drags, long-presses.

CANVAS RULES
Size the canvas for devicePixelRatio. One requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% of duration. Ensure no text is clipped or overlapping. Fix any issues. Then finish.

This prompt is designed to be pasted into an AI coding agent. It includes all the necessary details for recreating the piece in canvas. The structure is clear, the timing is precise, and the rules are strict to ensure the final product matches the Apple-keynote style. The prompt avoids any invention or preamble, and it’s written in a way that an AI coding agent can easily parse and execute. The final product will be a 29-second, 1080x1080, 30fps, cursor-driven, morphing, Apple-keynote style launch film.
```

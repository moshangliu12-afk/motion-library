# Beat-Synced Product Motion Ad

- 管线：青柠
- 作者：@twoclipping (https://x.com/twoclipping)
- 原帖：https://x.com/twoclipping/status/2102554209166000267
- Oneshotted：https://oneshotted.io/v/beat-synced-product-motion-ad
- 类型：product-launch ｜ 时长 20s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "ui-mockup", "kinetic-typography"], "technique": ["camera-move", "ui-demo", "text-animation", "charts"], "palette": ["dark"], "mood": ["premium", "technical"]}
- 提示词可信度：verified

Minimal text reveals transition into floating curved arrays of vertical video clips, followed by a mobile app mockup displaying social ads next to an analytics chart on a dark background.

## 作者提示词

```text
<inputs>
Ask me for: the product name and a one-line promise, 3 to 5 UI moments to show, one accent color, 10 to 20 real vertical clips I own, and a royalty-free song with a clear drop (e.g. Mixkit, free for commercial use).
</inputs>

<direction>
High-end minimal. One idea per shot, lots of empty space, one accent color, one clean sans (Geist or Inter) with tight tracking. Masked type reveals, match cuts, one smooth camera language. Real footage only, never placeholder cards. No full stops in on-screen text.
Banned: shockwave rings, particle bursts, RGB split, camera shake, lens flares, neon glows, grid floors, flashing backgrounds, bouncy easing.
</direction>

<structure>
10 bars at 120 BPM, 2 seconds each.
Bar 1: the hook lands word by word on the beats.
Bar 2: one hook word morphs into the product UI. A cursor types and clicks.
The drop: a circle opens out of the button into a dark scene.
Then one move per bar: a wall of real clips with a scan line and 3 winners, the key output as big type, a 3D carousel of real videos with floor reflections and a motion-blurred whip onto one hero clip, the hero in a phone next to a panel that flips into results, big stats on push cuts, a 3-word ticker, a logo reveal, a fade to black.
</structure>

<build>
1. One HTML file at 1920x1080. Every style is computed from time inside 
http://
window.seek(t): no CSS animations, no timers, no state between frames.
2. Real video: extract clips to 30fps JPEG sequences with ffmpeg and swap img sources per frame. seek awaits the image decodes.
3. Analyze the song with numpy: tempo, beat grid, energy per bar, the drop. Calibrate the grid to the real kick hits. Every cut sits on a downbeat, every UI hit on a beat.
4. Render with Playwright: 3 subframes per frame at t minus, at, and plus 1/240s, then blend with ffmpeg tmix for real motion blur at 60fps.
5. Place each sound effect so its measured peak, not its file start, lands on the event. Keep the effects quiet under the music. Loudnorm to -14 LUFS.
6. Probe 20 or more frames before the full render. Fix anything cluttered, overlapping or hard to read.
</build>

<gotchas>
Never set opacity or filter on a preserve-3d element, because it flattens and both faces show. Fade its wrapper instead. Measure element positions at runtime for match cuts. Only use music and sound effects whose license allows commercial use.
</gotchas>

<start>
Ask me for the inputs, then show me a storyboard with every timing on the beat grid before you write any code.
</start>
```

## Oneshotted 重建提示词

```text
BRIEF
A high-end, minimalist product launch ad for “Launched,” a tool that turns real user-generated content into social ads in seconds. Designed for marketers and creators who need speed and precision, it evokes calm confidence and technological elegance. The feeling is: effortless, powerful, and quietly revolutionary — your next campaign is already built.

FORMAT
1920x1080, 20 seconds, 30fps, other

LOOK
Background: soft gradient from cream to pale peach at 0s, then pure black from 10s onward. Palette: #F5F5F5 (background), #FF5A30 (accent), #2D2D2D (text). Lighting: soft, directional, no harsh shadows. Texture: smooth, glass-like surfaces with subtle reflections. Depth: shallow focus on UI elements, deep black voids for contrast.

TYPE
Font: Inter, 400 weight, tight tracking. Text animates via masked reveals and smooth opacity transitions. Quote on-screen words exactly when legible:
- 2.0s: “your next ad is one link away” — “link” is #FF5A30.
- 10.0s: “generating 24 / 24 ugc ads” — small, centered, white.
- 18.0s: “launched” — large, bold, #FF5A30. Below: “before your coffee gets cold” — smaller, white.

BEATS
0.0-2.0s: Text “your next ad” appears word by word on the beat.
2.0-4.0s: “is one” morphs into a UI button with cursor click.
4.0-6.0s: Button opens into a dark scene with a circle wipe.
6.0-8.0s: Wall of 24 real vertical clips with scan line, 3 winners highlighted.
8.0-10.0s: Key output “generating 24 / 24 ugc ads” appears.
10.0-12.0s: 3D carousel of real videos with floor reflections, motion-blurred whip to hero clip.
12.0-14.0s: Hero clip appears in phone mockup next to analytics panel that flips.
14.0-16.0s: Big stats on push cuts: “24 ads • 100% conversion • 0.5s avg.”
16.0-18.0s: 3-word ticker: “launched before your coffee gets cold.”
18.0-20.0s: Logo reveal: “launched” in #FF5A30, then fade to black.

MOTION
Easing: smooth, no bounce or spring. Camera moves: none — static shots with masked reveals and wipe transitions. Transitions: match cuts between UI and video, circle wipe from button to scene, push cuts for stats, fade to black.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform and opacity only. Set exact size, duration, and frame rate. Use seeded randomness for clip selection (e.g., seed 42). Render to video at the end and check frames at 10/50/90%. Ensure no text clipping or overlapping.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% to verify:
- Text appears exactly when legible.
- No overlapping or clipped elements.
- Transitions are clean and timed to the beat.
- Color and font consistency.
- No placeholder cards or fake footage.
- No banned effects (no lens flares, no neon, no grid floors).

Once verified, finalize and export. This is not a placeholder — every frame is real, every transition is timed, and every word is revealed with precision. The product is “Launched,” and the promise is: “before your coffee gets cold.” The motion is clean, the color is bold, and the result is a silent revolution in ad creation.
```

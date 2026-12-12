# Replay video of painting the Mona Lisa

- 管线：猫学长
- 作者：@ehsanik (https://x.com/ehsanik)
- 原帖：https://x.com/ehsanik/status/2102885216692162993
- Oneshotted：https://oneshotted.io/v/replay-video-of-painting-the-mona-lisa
- 类型：showreel ｜ 时长 31s ｜ 比例 2.05:1 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "retro"], "technique": ["ui-demo", "timeline-sequence"], "palette": ["warm", "dark"], "mood": ["technical", "educational"]}
- 提示词可信度：verified

A screen recording shows a retro digital paint program sequentially recreating the Mona Lisa from an image search reference. The interface logs keystrokes, brush actions, and step-by-step progress as round dab strokes gradually resolve into the finished portrait.

## 作者提示词

```text
can you search for the picture of Mona Lisa, then replicate it using mouse movement and brushes in JS paint using chrome?

Follow-up:
Ok now can you make a video of exactly what you just did? Showing every mouse movement and changes?
```

## Oneshotted 重建提示词

```text
BRIEF
A retro digital painting showreel where a JS paint program recreates the Mona Lisa using mouse movements and brush strokes, logged in real-time. Designed for art enthusiasts and tech lovers who appreciate the blend of classic art and modern digital tools. The feeling is meticulous, nostalgic, and slightly surreal — like watching a pixelated dream unfold.

FORMAT
1920x1080, 31 seconds, 30fps, canvas

LOOK
Background: A gray interface with a white canvas area on the left and a dark gray panel on the right showing logs and reference. Palette: Visible in the bottom left as a horizontal strip of 16 colors, including #000000, #FF0000, #00FF00, #0000FF, #FFFF00, #FF00FF, #00FFFF, #808080, #C0C0C0, #FFA500, #FF6347, #4682B4, #2F4F4F, #8B0000, #006400, #FFD700. Lighting: Flat, digital, no shadows. Texture: Pixelated brush strokes, smooth transitions between frames. Depth: 2D interface with a slight perspective on the reference panel.

TYPE
Font styles: Sans-serif, bold, 16px for UI text, 24px for headings. Text animation: Instant appearance at keyframes, no fade or motion. Quote on-screen words exactly when legible: “Painting the Mona Lisa in JS Paint”, “Clear image”, “Ctrl+Shift+N (clear image)”, “4 • Mixing the palette”, “5 • Painting”, “Brush 36 px”, “Brush 7 px”, “NumpadSubtract x 3”, “2 px dabs, final details”.

BEATS
0.0-3.1s: Google Images search results for “Mona Lisa painting” visible, with a black tooltip showing “Finding a reference”.
3.1-9.3s: Transition to the JS paint interface, showing a blank canvas and a reference panel with the Mona Lisa image.
9.3-15.5s: The paint program begins, with brush strokes appearing as round dabs in various colors.
15.5-21.7s: The painting progresses, with more detail and color added, including the Mona Lisa’s face and hands.
21.7-27.9s: The painting becomes more defined, with the brush size reduced to 7px for finer details.
27.9-31.0s: The painting is complete, with the reference image still visible on the right.

MOTION
Easing: Linear for brush strokes, slight spring for mouse movements. Camera moves: Static, no camera movement. Transitions between beats: Instant cut to the next frame, no fade or motion.

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render, look at frames at 10/50/90%, fix clipped or overlapping text, then finish.
```

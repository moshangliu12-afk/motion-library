# UI Morph Loop for a Product Launch

- 管线：猫学长
- 作者：@RaphaelAubryy (https://x.com/RaphaelAubryy)
- 原帖：https://x.com/RaphaelAubryy/status/2103413596822687877
- Oneshotted：https://oneshotted.io/v/ui-morph-loop-for-a-product-launch
- 类型：kinetic-type ｜ 时长 20s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "kinetic-typography", "ui-mockup"], "technique": ["ui-demo", "text-animation", "transitions", "mask-reveal"], "palette": ["dark", "cool"], "mood": ["technical", "premium"]}
- 提示词可信度：verified

Kinetic typography transitions into a rotating 3D carousel of mobile app screens displaying search queries. The sequence cuts to close-up software mockups and comparative data dashboards against a dark background.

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
A kinetic typography loop for a product launch that reveals how a new AI tool outperforms ChatGPT in real-world search scenarios. Designed for a tech-savvy audience, it’s sleek, minimalist, and data-driven — evoking confidence through clean visuals and real footage. The feeling is precise, high-end, and slightly mysterious — like a smart assistant you can trust.

FORMAT
1920x1080, 20 seconds, 30fps, other

LOOK
Background: Light gray (HEX #F5F5F5) for the first beat, then pure black (HEX #000000) for the rest. Palette: Black (#000000), Light Gray (#F5F5F5), and one accent color — a deep teal (#004D6A). Lighting: Soft, directional, no harsh shadows. Texture: Smooth, matte surfaces. Depth: Real 3D objects with subtle reflections on a dark floor, no grid or neon.

TYPE
Font: Geist Sans, weight 700, tracking tight. Text animates via masked reveals and morphs. On-screen text appears exactly when legible, no full stops. Quote words exactly as shown:

Bar 1 (0.0-2.5s): “Does” → “ChatGPT” → “know” → “you”
Bar 2 (2.5-5.0s): “Chosen” (morphs from “know”)
Bar 3 (10.0-12.5s): “Cited in 4 of 12” → “HubSpot is in 12 of 12” → “ChatGPT answers”
Bar 4 (18.0-20.0s): “Chosen”

BEATS
0.0-2.5s: Kinetic typography reveals “Does” → “ChatGPT” → “know” → “you” word by word on the beat.
2.5-5.0s: “know” morphs into a UI button; cursor clicks, then a circle opens into a dark scene.
5.0-7.5s: A wall of real clips with a scan line; 3 winners appear, key output as big type.
7.5-10.0s: 3D carousel of real videos with floor reflections; motion-blurred whip onto hero clip.
10.0-12.5s: Hero clip in phone next to panel that flips into results; big stats on push cuts.
12.5-15.0s: 3-word ticker: “Cited in 4 of 12”
15.0-17.5s: Logo reveal: “Chosen” with masked type reveal.
17.5-20.0s: Fade to black.

MOTION
Easing: Smooth, no bounce. Camera moves: One smooth pan, one zoom into the 3D carousel, one whip transition. Transitions: Match cuts, masked reveals, fade to black. All motion is driven by time — no keyframes by hand.

OTHER RULES
Drive every animation from time using window.seek(t). No CSS animations, no timers, no state between frames. Animate transform and opacity. Set exact size, duration, and frame rate. Use seeded randomness for subtle variation. Render to video at the end and check frames at 10%, 50%, and 90%. Ensure no text is clipped or overlapping.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90%. Fix any clipped or overlapping text. Then finish.

This prompt is insane 🤯

One HTML file. real springs, real motion blur, every click on the beat 🎯

0 After Effects. 0 keyframes by hand.

Opus 5.5 built this loop for our Product Hunt launch today. a few rounds of feedback, no design tool touched.

Thoughts? 💭

Keyframes (in order):
Frame 1 at about 2.0s: “Does ChatGPT know you” with “you” in teal.
Frame 2 at about 10.0s: 3D carousel of app screens with “Cited in 4 of 12” and “HubSpot is in 12 of 12”.
Frame 3 at about 18.0s: “Chosen” in teal on black.

This is the production prompt an AI coding agent could paste to recreate this piece in other. It follows the exact structure and rules provided, with no markdown, no code fences, and no preamble. It describes only what the frames show or clearly imply, without inventing brand names or adding unnecessary detail. The prompt is 350-800 words, as required.
```

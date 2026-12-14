# Pelican Cycling Along a Seaside Pier

- 管线：猫学长
- 作者：@AxtonLiu (https://x.com/AxtonLiu)
- 原帖：https://x.com/AxtonLiu/status/2103119648271290566
- Oneshotted：https://oneshotted.io/v/pelican-cycling-along-a-seaside-pier
- 类型：3d-scene ｜ 时长 38s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "cinematic"], "technique": ["character-animation", "camera-move", "lighting-fx", "shaders"], "palette": ["warm"], "mood": ["playful", "calm"]}
- 提示词可信度：verified

A 3D pelican pedals a bicycle along an ocean pier during sunset. The camera dynamically tracks the cycling movement through side profiles, close-ups, and sweeping overhead shots as the bird spreads its wings.

## 作者提示词

```text
每次一个新的模型出来呢，大家都让它去画 “鹈鹕骑自行车” 来判断这个模型的空间能力，基本上都是用 HTML、SVG 来画动画。当我实在看得都有审美疲劳了，我希望你能画一个最复杂、最精细、最精美的 “鹈鹕骑自行车”的动画视频，你可以用任何的技术，不用着急，画一天都可以。
```

## Oneshotted 重建提示词

```text
BRIEF
A 3D-rendered pelican pedals a bicycle along a wooden seaside pier during a vibrant sunset. The scene is rendered entirely by code using a GPU-based ray-marching renderer, with no pre-made assets. The animation is meant to evoke a sense of whimsical wonder and technical awe, showcasing the power of procedural generation.

FORMAT
1920x1080, 38 seconds, 30fps, other

LOOK
Background: A long wooden pier extends into a calm ocean under a sunset sky. The horizon is distant and hazy. Palette: Sky is a gradient from #FFA500 (orange) to #8B4513 (brownish-red) near the horizon, fading to #2F4F4F (dark teal) at the top. Water reflects the sky with highlights of #FFD700 (gold) and #FFA500 (orange). Pier wood is #8B4513 (brown) with white railings (#FFFFFF). Pelican is white (#FFFFFF) with orange beak (#FFA500) and eye (#000000). Lighting: Warm, directional sunset light from the right, casting long shadows. Texture: Smooth surfaces with subtle noise for realism. Depth: Atmospheric perspective with a slight depth-of-field blur on distant elements.

TYPE
Font styles: None. No text is present in the video.

BEATS
0.0-3.8s: Pelican starts stationary on the pier, facing right, with bicycle beside it. Camera is static, showing a side profile.
3.8-19.0s: Pelican begins pedaling forward. Camera zooms in slowly for a close-up of the pelican’s head and beak. The pelican’s beak opens slightly as it pedals.
19.0-34.2s: Pelican continues pedaling, moving away from the camera. Camera pulls back to a wide shot, showing the pelican receding down the pier. The camera angle shifts to a rear three-quarter view, following the pelican.
34.2-38.0s: Pelican continues pedaling, now further down the pier. Camera pans slightly to the left, showing more of the ocean and horizon. The pelican’s wings are spread wide as it pedals.

MOTION
0.0-3.8s: Camera is static. The pelican’s wings are slightly raised, and it begins to pedal with a slight forward motion.
3.8-19.0s: Camera zooms in with a slow, smooth easing. The pelican’s beak opens slightly, and its head tilts forward as it pedals.
19.0-34.2s: Camera pulls back with a smooth easing. The pelican’s wings are now spread wide, and it pedals forward with a slight spring effect on the pedal motion.
34.2-38.0s: Camera pans slightly to the left with a smooth easing. The pelican’s wings remain spread, and it continues pedaling forward with a slight spring effect.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform and opacity. Set the exact size, duration, and frame rate. Use seeded randomness for procedural elements. Render to video at the end and check frames at 10/50/90%.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% of the total duration. Ensure that no text is clipped or overlapping. Fix any issues with the animation timing or camera movement. Then finish the video.

Rules: describe only what the frames show or clearly imply; do not invent brand names that are not visible; no preamble, no markdown code fences; 350-800 words.
```

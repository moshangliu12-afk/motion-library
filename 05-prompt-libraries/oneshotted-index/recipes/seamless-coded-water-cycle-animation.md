# Seamless coded water-cycle animation

- 管线：青柠
- 作者：@higgsfield_ai (https://x.com/higgsfield_ai)
- 原帖：https://x.com/higgsfield_ai/status/2102781807179735211
- Oneshotted：https://oneshotted.io/v/seamless-coded-water-cycle-animation
- 类型：explainer ｜ 时长 32s ｜ 比例 1:1 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "cinematic"], "technique": ["split-screen", "camera-move", "3d-models", "seamless-loop"], "palette": ["cool", "colorful"], "mood": ["educational", "playful"]}
- 提示词可信度：verified

Split-screen comparative animation follows an anthropomorphic water droplet through various environments, including ponds, rivers, clouds, and snowy peaks. The camera tracks continuously forward across procedural landscapes with changing environmental lighting.

## 作者提示词

```text
Create a seamless looping animation of the water cycle, entirely in code.
```

## Oneshotted 重建提示词

```text
BRIEF
Create a seamless, looping 32-second animation of the water cycle, rendered entirely in code, for educational or artistic display. The animation follows an anthropomorphic water droplet through four distinct environments: a sunlit pond with koi fish, a dramatic stormy sky, a misty forest canopy, and a snowy mountain peak. The tone is whimsical and immersive, with soft lighting and fluid motion designed to evoke wonder and curiosity about nature’s cycles.

FORMAT
1080x1080, 32 seconds, 30fps, other

LOOK
The background transitions between four environments: a pond with lily pads and koi fish (top half, green and blue tones #2E8B57/#008080), a stormy sky with glowing clouds (purple and orange #800080/#FF6347), a forest canopy with dewdrops (green and gold #228B22/#FFD700), and a snowy mountain peak (white and blue #FFFFFF/#00BFFF). Lighting shifts from bright daylight to dramatic sunset to soft dawn. Textures are smooth and procedural, with depth created through parallax and camera zoom. The water droplet is a glossy, reflective sphere with subtle facial expressions.

TYPE
Font: “Arial” (size 24, weight 400). Text appears at the top right of each frame, animating in with a fade-in effect. The text “HIGGSFIELD CLAUDE OPUS 5.5” appears at 0.0s and fades out by 3.2s. The text “GPT-6 SOL” appears at 3.2s and fades out by 16.0s. The text “HIGGSFIELD CLAUDE OPUS 5.5” reappears at 16.0s and fades out by 28.8s. The text “GPT-6 SOL” reappears at 28.8s and fades out by 32.0s.

BEATS
0.0-3.2s: The droplet floats above a pond with lily pads and koi fish, camera slowly zooms out.
3.2-16.0s: The droplet ascends into a stormy sky with glowing clouds, camera pans upward.
16.0-28.8s: The droplet drifts through a forest canopy with dewdrops, camera zooms in.
28.8-32.0s: The droplet falls onto a snowy mountain peak, camera pans down.

MOTION
Camera moves smoothly with easing (easeInOutQuad) and spring (spring(0.3, 0.7, 0.3)) for transitions. Transitions between beats are seamless, with the camera moving continuously forward. The droplet’s motion is fluid and organic, with subtle bounces and rotations.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform and opacity. Set the exact size, duration, and frame rate. Use seeded randomness for procedural elements. Render to video at the end and check frames at 10/50/90%. Ensure text is legible and does not overlap.

SELF-CHECK
Render the animation and check frames at 10%, 50%, and 90% to ensure the droplet’s path is smooth and the text is legible. Fix any clipped or overlapping text, then finish.
```

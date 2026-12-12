# One-Minute Fight Animation

- 管线：猫学长
- 作者：@akokoi1 (https://x.com/akokoi1)
- 原帖：https://x.com/akokoi1/status/2103149275945517546
- Oneshotted：https://oneshotted.io/v/one-minute-fight-animation
- 类型：showreel ｜ 时长 60s ｜ 比例 21:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "neon-cyber"], "technique": ["3d-models", "character-animation", "camera-move", "lighting-fx"], "palette": ["neon", "dark"], "mood": ["energetic", "playful"]}
- 提示词可信度：verified

A stylized blue robot duels an orange boxy opponent across elevated platforms, trading blows before getting hit by an energy blast. Dynamic camera angles track the combat until the blue character is knocked out on a neon-lit arena floor.

## 作者提示词

```text
1. 先让Claude用Threejs生成人物形象，调整到满意为止；
2. 接下来的提示词：“按照这个建模，做一个60秒的炫酷打斗动画，想象力丰富一些，设计一些场景，需要有优秀的分镜，运镜，电影感”；
3. 给这个动画配上合适的音效并导出mp4。
```

## Oneshotted 重建提示词

```text
BRIEF
A stylized, high-energy 60-second fight animation featuring a blue, brain-shaped robot battling an orange, blocky opponent across neon-lit platforms. Designed for a showreel to showcase cinematic animation skills, it delivers a fast-paced, visually dynamic experience with a retro-futuristic vibe. The feeling is exhilarating, chaotic, and slightly absurd — like a glitchy arcade game meets a cyberpunk action sequence.

FORMAT
2560x1080, 60 seconds, 30fps, other

LOOK
Background: Starts with a soft, hazy sky with floating geometric shapes and platforms. Transitions to a dark, grid-patterned arena with glowing neon rings (pink and cyan). Lighting: Bright, high-contrast with strong highlights on the characters and surfaces. Texture: Smooth, stylized 3D surfaces with subtle reflections. Depth: Medium to high, with clear foreground and background separation. Palette: #0000FF (blue), #FF6B00 (orange), #00FFFF (cyan), #FF00FF (pink), #FFFFFF (white), #000000 (black).

TYPE
Font styles: Bold, sans-serif, with a slightly pixelated or retro feel. Sizes: Large for on-screen text, around 120px at 2560x1080. Weights: Heavy (900). Animation: Text appears with a quick fade-in and slight bounce. Quote on-screen words: “卧槽，瘫坐眩晕了！” appears at 59.0s, centered, with a quick fade-in and a slight pulse.

BEATS
0.0-6.0s: Blue robot stands on a platform, surrounded by floating cubes and geometric shapes.
6.0-30.0s: Blue robot and orange opponent face off on a neon-lit arena floor with glowing rings.
30.0-54.0s: Blue robot is hit by an energy blast, flying backward with a glowing impact effect.
54.0-60.0s: Blue robot is knocked out, lying on the floor with a “卧槽，瘫坐眩晕了！” text overlay.

MOTION
Easing: Ease-in-out for most movements. Spring: Used for the energy blast impact and the robot’s knock-out animation. Camera moves: Starts with a wide shot, then zooms in on the fight, follows the action with dynamic angles, and ends with a low-angle shot of the knocked-out robot. Transitions: Smooth transitions between beats with a quick fade or cut.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform and opacity. Set the exact size, duration, and frame rate. Seeded randomness: Use a seed value for the random movements of the floating cubes. Render to video at the end and check frames at 10/50/90%. Render the video at 30fps, 2560x1080, and check frames at 10/50/90%.

SELF-CHECK
Render the video and check frames at 10/50/90%. Fix any clipped or overlapping text, then finish. Ensure the text “卧槽，瘫坐眩晕了！” appears at 59.0s, centered, with a quick fade-in and a slight pulse. Check that the camera movements are smooth and follow the action. Verify that the lighting and textures are consistent throughout the animation.
```

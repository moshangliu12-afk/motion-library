# Opus 5.5 promo animation drawn in JavaScript

- 管线：猫学长
- 作者：@0xLogicrw (https://x.com/0xLogicrw)
- 原帖：https://x.com/0xLogicrw/status/2103053803386007607
- Oneshotted：https://oneshotted.io/v/opus-55-promo-animation-drawn-in-javascript
- 类型：kinetic-type ｜ 时长 52.8s ｜ 比例 16:9 ｜ 模型 gpt-6
- 标签：{"style": ["pixel-art", "retro", "kinetic-typography"], "technique": ["character-animation", "text-animation", "particles", "timeline-sequence"], "palette": ["dark", "warm"], "mood": ["playful", "energetic"]}
- 提示词可信度：verified

A retro 8-bit platformer game sequence displays level title cards before showing a pixelated character traversing stages, choosing doors, and battling a large bug boss. The gameplay alternates between cutscene title overlays and side-scrolling platform action ending on a celebratory clear screen with floating pixel particles.

## 作者提示词

```text
使用 JavaScript 去制作一个动画，主要是宣传 Opus 5.5/GPT 6 Sol 的动画。就是通过 JavaScript 去画出来，然后配上背景音乐
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 53-second retro 8-bit platformer animation promoting Opus 5.5 and GPT 6 Sol, rendered entirely in JavaScript. It’s designed to showcase the visual and narrative capabilities of these AI tools by depicting a pixelated character navigating a whimsical, text-heavy level with title cards, door choices, and a boss battle, culminating in a celebratory “ALL CLEAR!” screen. The feeling is nostalgic, playful, and slightly chaotic, with a sense of discovery and triumph.

FORMAT
1920x1080, 53 seconds, 30fps, other

LOOK
The background is a dark, starry night sky with a crescent moon, transitioning to a black screen for title cards. The palette includes dark blue (#000022), black (#000000), white (#FFFFFF), orange (#FF6B35), and yellow (#FFD700). Lighting is flat and pixelated, with no gradients or shadows. Texture is purely pixel art, with no depth or 3D effects. The world is 2D, with a clear foreground and background layer.

TYPE
Font styles are pixelated, blocky, and retro. Text animates with a fade-in effect, appearing fully legible at the specified time. The exact on-screen text is: “WORLD 1-1” (white, 24px), “迷之岔路” (orange, 32px), “SCORE 0036400” (white, 16px), “WORLD 1-3” (white, 16px), “TIME 293” (white, 16px), “ALL CLEAR!” (orange, 48px), “想得更深” (white, 24px), “THINK DEEPER” (white, 24px), “做得更快” (white, 24px), “SHIP FASTER” (white, 24px).

BEATS
0.0-5.3s: Black screen with “WORLD 1-1” and “迷之岔路” title cards, pixelated character appears below.
5.3-26.4s: Transition to night sky level with character on platform, three doors with icons.
26.4-47.5s: Character jumps and interacts with doors, then transitions to boss battle scene.
47.5-53.0s: “ALL CLEAR!” screen with floating particles, text “想得更深” and “做得更快” appear.

MOTION
All animations are driven by time, with easing set to “ease-in-out” for smooth transitions. Camera moves horizontally to follow the character’s movement. Transitions between beats are fade-ins and fade-outs. The character’s movement is a simple spring animation with a duration of 0.5 seconds.

OTHER RULES
Every animation is driven by time, with a fixed frame rate of 30fps. Text and character animations use transform and opacity for smooth transitions. Seeded randomness is applied to particle effects. The final output is rendered to video and checked at 10%, 50%, and 90% of the duration.

SELF-CHECK
Render the animation and check frames at 10%, 50%, and 90% of the duration. Fix any clipped or overlapping text, then finish.
```

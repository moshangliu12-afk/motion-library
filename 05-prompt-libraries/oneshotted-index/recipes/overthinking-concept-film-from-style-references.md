# "Overthinking" concept film from style references

- 管线：青柠
- 作者：@gizakdag (https://x.com/gizakdag)
- 原帖：https://x.com/gizakdag/status/2103566030916239768
- Oneshotted：https://oneshotted.io/v/overthinking-concept-film-from-style-references
- 类型：explainer ｜ 时长 15s ｜ 比例 9:16 ｜ 模型 opus-5-5
- 标签：{"style": ["retro", "illustrated"], "technique": ["text-animation", "transitions", "lighting-fx"], "palette": ["colorful", "dark"], "mood": ["dramatic", "emotional"]}
- 提示词可信度：verified

A surreal collage of retro visuals shifts through glowing celestial stars, psychedelic landscapes, and an indoor living room opening into cosmic space. Scenes progress with chromatic aberration, vintage textures, and introspective typography.

## 作者提示词

```text
Make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it’s your showreel exploring the concept of “Overthinking,” inspired by the attached graphics.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a surreal, introspective motion graphic exploring the concept of “Overthinking” through a collage of retro-futuristic visuals. It’s designed for a motion design portfolio or showreel, showcasing technical skill and conceptual depth. The feeling is dreamlike, slightly anxious, and visually rich — a mental landscape where logic and imagination collide under a psychedelic sky.

FORMAT
1080x1920, 15 seconds, 30fps, canvas

LOOK
Background: Starts with a deep black void, then shifts to a glowing celestial scene with a radiant yellow star, then a surreal garden under a starry sky, and finally a dark void with a circular portal. Palette: #FFD700 (glowing yellow), #000000 (deep black), #00FFFF (cyan), #FF6B6B (coral), #4A90E2 (violet-blue), #F39C12 (orange). Lighting: High contrast, neon glow, chromatic aberration on edges, vintage film grain overlay. Texture: Retro VHS noise, scanlines, and soft blur. Depth: Layered scenes with parallax, foreground elements slightly out of focus, background elements receding into cosmic space.

TYPE
Font styles: Sans-serif with a slightly rounded, retro feel. Sizes: Title text at 120px, subtitle at 60px, body text at 30px. Weights: Bold for titles, regular for body. Text animation: Fade in with a slight bounce on reveal. Quote on-screen words exactly when legible: “what if i took the other path” appears at 7.5s, “breathe.” at 13.5s, “OVERTHINKING” at 13.5s.

BEATS
0.0-1.5s: A bright yellow star with sharp rays pulses in a black void, surrounded by streaks of orange and pink light.
1.5-7.5s: The scene transitions to a surreal garden with a glowing fountain, a castle in the distance, and a radiant beam of light shooting upward. Text “what if i took the other path” appears at the bottom.
7.5-13.5s: The scene shifts to a circular portal with a yellow beam descending into a cosmic landscape. Text “breathe.” appears above the portal.
13.5-15.0s: The text “OVERTHINKING” appears in large, bold letters at the bottom of the screen.

MOTION
Easing: Ease-in-out for all transitions. Spring: Light spring effect on text reveal. Camera moves: Slow zoom out from the star, then a gentle pan across the garden, then a slow push-in on the portal. Transitions: Crossfade between scenes with a slight blur effect.

CANVAS RULES
Size the canvas for devicePixelRatio. One requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Seeded randomness for anything that must match between renders.

SELF-CHECK
Render, look at frames at 10/50/90%. Fix clipped or overlapping text, then finish.
```

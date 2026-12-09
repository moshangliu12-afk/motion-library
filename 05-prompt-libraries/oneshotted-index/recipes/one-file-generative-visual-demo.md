# One-File Generative Visual Demo

- 管线：猫学长
- 作者：@JustinPerea (https://x.com/JustinPerea)
- 原帖：https://x.com/JustinPerea/status/[REDACTED_CARD]
- Oneshotted：https://oneshotted.io/v/one-file-generative-visual-demo
- 类型：showreel ｜ 时长 43s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["abstract-generative", "3d-render", "cinematic"], "technique": ["shaders", "camera-move", "lighting-fx", "text-animation"], "palette": ["dark", "colorful"], "mood": ["dramatic", "technical"]}
- 提示词可信度：verified

A rapid sequence showcases distinct procedural scenes including a floating iridescent liquid blob, a mountain flyover, a neon cyberpunk street, and a glowing black hole accretion disk. Sweeping forward camera movements and dynamic shader lighting transition between each themed graphical demonstration.

## 作者提示词

```text
Create this in a new sub folder.

/goal Create the most impressive demo of Opus 5.5 (you) capabilities to be shown off on Twitter. Pick what you want to make, record it into a short video that can get attention, and have fun.
```

## Oneshotted 重建提示词

```text
BRIEF
A rapid-fire, one-file generative visual demo showcasing four distinct procedural scenes: a floating iridescent liquid blob, a neon cyberpunk city flyover, a glitchy text screen, and a glowing black hole accretion disk. Designed for social media virality, it’s a showcase of vanilla-js prowess, meant to impress with its scope and polish. The feeling is awe-inspiring, chaotic, and technically flawless — a digital art piece born entirely from code.

FORMAT
1920x1080, 43 seconds, 30fps, vanilla-js. No external libraries, no images, no audio files, no 3D models. All visuals and transitions are rendered procedurally using JavaScript and CSS transforms/opacity.

LOOK
Background: neutral gray for the blob scene, dark textured black for the text scene, and dynamic city lighting for the cyberpunk scene. Palette: #00f, #f00, #0ff, #fff for neon highlights; #333, #666, #999 for depth and contrast; #000 for black hole. Lighting: dynamic emissive highlights and reflections for the blob and city; ambient glow for the black hole. Texture: smooth gradients for the blob, pixel noise for the text screen, and grid-traced geometry for the city. Depth: camera zooms and parallax effects to simulate distance.

TYPE
Font: sans-serif, bold, 72pt for “EX NIHILo”, 24pt for “the code on this screen is the entire”, 18pt for “CITY” and “dda grid-traced city - emissive hags - wet reflections”. Text animates with fade-in and scale-up. “EX NIHILo” appears at 38.7s, “the code on this screen is the entire” appears at 39.0s, “CITY” appears at 21.5s, “dda grid-traced city - emissive hags - wet reflections” appears at 22.0s.

BEATS
0.0-4.3s: floating iridescent liquid blob with smooth reflections and subtle color shifts.
4.3-21.5s: neon cyberpunk city flyover with grid-traced buildings, emissive hags, and wet reflections.
21.5-38.7s: glitchy text screen with “CITY” and “dda grid-traced city - emissive hags - wet reflections”.
38.7-43.0s: glowing black hole accretion disk with dynamic particle trails and ambient glow.

MOTION
Easing: easeInOutQuad for smooth transitions. Camera moves: forward flyover for the city, zoom-in for the blob and black hole, and static for the text screen. Transitions: fade-in for text, smooth camera zoom for scenes, and abrupt cuts between scenes. No layout-changing properties mid-animation.

VANILLA-JS RULES
Use Web Animations API or one requestAnimationFrame loop on elapsed time. Animate transform and opacity only. Honour prefers-reduced-motion. No layout-changing properties mid-animation.

SELF-CHECK
Render, look at frames at 10/50/90%, fix clipped or overlapping text, then finish. Ensure text is legible and centered. Check for overlapping elements and adjust timing if needed. Ensure transitions are smooth and visually appealing. Verify that all scenes are properly timed and that the final frame is clean and complete.
```

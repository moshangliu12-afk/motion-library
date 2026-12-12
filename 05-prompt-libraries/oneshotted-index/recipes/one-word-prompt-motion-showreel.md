# One-Word Prompt Motion Showreel

- 管线：猫学长
- 作者：@sudo_kiran (https://x.com/sudo_kiran)
- 原帖：https://x.com/sudo_kiran/status/2103463886372696074
- Oneshotted：https://oneshotted.io/v/one-word-prompt-motion-showreel
- 类型：showreel ｜ 时长 15s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["flat-2d", "kinetic-typography", "ui-mockup"], "technique": ["transitions", "text-animation", "ui-demo", "charts"], "palette": ["colorful", "dark"], "mood": ["energetic", "technical"]}
- 提示词可信度：verified

A motion design showreel showcases various 2D animation styles, including rotating geometric arcs, a pulsing color grid, morphing typography over fluid shapes, and an animated dashboard interface. The sequences transition rhythmically within a clean camera viewfinder overlay frame.

## 作者提示词

```text
Go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
A high-energy, minimalist motion design showreel showcasing abstract, modern 2D animation techniques. Designed for motion designers and studios to demonstrate technical prowess and creative flair. The feeling is sleek, futuristic, and rhythmically dynamic — like a digital art gallery curated for tech-savvy creatives.

FORMAT
1920x1080, 15 seconds, 30fps, canvas

LOOK
Background: A dark, textured black with subtle grain and speckles, transitioning to a clean white for the second scene, then a hazy gray for the final scene. Palette: Primary colors (red #FF0000, yellow #FFFF00, blue #0000FF) for the first scene; warm gradient (orange #FFA500 to green #32CD32) for the second; muted gray for the third. Lighting: Ambient, flat, with no shadows. Texture: Grain overlay on dark scenes, smoothness on white and gray. Depth: Minimal, flat 2D space with no perspective.

TYPE
Font: Bold, sans-serif, all caps. First scene: “MOTION DESIGN REEL - 2026” in small white text centered. Second scene: “FLUID” in large, white, bold font with a black drop shadow, centered on a gradient blob. Third scene: No text. Text animation: Instant reveal on second scene, no fade or motion.

BEATS
0.0-1.5s: Opening frame with rotating geometric arcs.
1.5-7.5s: Transition to “FLUID” over a fluid shape.
7.5-13.5s: Transition to a pulsing, hazy circle.
13.5-15.0s: Final frame with a single, fading light.

MOTION
Easing: Linear for all transitions. Spring: None. Camera moves: Static, centered on the canvas. Transitions: Instant cut between beats, no fade or dissolve.

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render, look at frames at 10/50/90%, fix clipped or overlapping text, then finish.
```

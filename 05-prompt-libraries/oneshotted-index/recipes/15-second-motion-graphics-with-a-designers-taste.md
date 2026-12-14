# 15-second motion graphics with a designer's taste

- 管线：猫学长
- 作者：@ChatGptAstra (https://x.com/ChatGptAstra)
- 原帖：https://x.com/ChatGptAstra/status/2103834787647807540
- Oneshotted：https://oneshotted.io/v/15-second-motion-graphics-with-a-designers-taste
- 类型：kinetic-type ｜ 时长 15.1s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["kinetic-typography", "minimal", "infographic"], "technique": ["text-animation", "physics", "charts", "timeline-sequence"], "palette": ["light", "dark"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

A sequence visualizing core animation principles through bouncing ball mechanics, easing curve diagrams, and particle follow-through trails. Scenes alternate between light and dark backgrounds driven by animated timeline markers and bold kinetic typography.

## 作者提示词

```text
以动态设计师的高级审美，制作一段动态的15秒动态图形视频
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 15-second kinetic motion graphics sequence designed to visually explain core animation principles using a bouncing ball, easing curves, and particle trails. It’s for motion designers and animators seeking to understand or showcase animation fundamentals through a clean, modern, and highly stylized interface. The feeling is educational but playful, with a strong emphasis on visual hierarchy and kinetic typography that feels both precise and dynamic.

FORMAT
1920x1080, 15 seconds, 30fps, canvas

LOOK
The background alternates between a clean white and a deep charcoal gray, driven by the animated timeline markers at the bottom. The primary palette is minimalist: white (#FFFFFF), charcoal gray (#1A1A1A), and a vibrant blue (#007BFF) for key elements like the bouncing ball and text highlights. Lighting is flat and studio-like, with no shadows or gradients, emphasizing clarity. Texture is smooth and digital, with no visible grain. Depth is created through layering and perspective — text and graphics appear to float above the timeline, which acts as a grounding plane.

TYPE
Fonts are bold, geometric sans-serifs with high contrast. The main title “MOTION DESIGNER CLAUDE.” appears in a large, bold, black font (size 180px) with a slight 3D effect created by offsetting layers. The text animates with a dynamic tilt and scale, appearing at 13.6s. On-screen annotations like “slow in, slow out,” “squash!,” “linear = robotic,” “ease in-out ✓,” and “help” are rendered in smaller, clean sans-serif fonts (size 24px) with color-coded emphasis (blue for positive, red for negative). All text is centered and legible at the moment it appears.

BEATS
0.0-1.5s: Static white background with a timeline at the bottom and a single blue circle at rest.
1.5-7.5s: Transition to a diagram showing a bouncing ball with “squash!” and “stret” labels, then switch to an easing curve graph with “linear = robotic” and “ease in-out ✓” annotations.
7.5-13.6s: Transition to a dark background with a timeline, then reveal the title “MOTION DESIGNER CLAUDE.” with a blue dot.
13.6-15.1s: Final frame with the title fully rendered and the timeline marker at 15.1s.

MOTION
The bouncing ball uses “ease in-out” motion with a spring-like bounce, creating a sense of weight and momentum. The easing curve graph animates with a smooth “ease in-out” transition, with the curve drawing itself over time. The title text animates with a “spring” effect, tilting and scaling into view. Transitions between beats are abrupt cuts with no fade or dissolve, maintaining a kinetic, high-energy feel. Camera movement is none — the view is fixed, with all motion happening within the frame.

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render the sequence. At 10%, check that the ball and text are clearly visible and not clipped. At 50%, ensure the easing curve and text annotations are legible and properly aligned. At 90%, verify that the title “MOTION DESIGNER CLAUDE.” is fully rendered and the timeline marker is correctly positioned. Fix any overlapping or clipped text, then finish.
```

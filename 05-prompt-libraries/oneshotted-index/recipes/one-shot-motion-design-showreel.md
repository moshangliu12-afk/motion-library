# One-Shot Motion Design Showreel

- 管线：猫学长
- 作者：@jasonzhou1993 (https://x.com/jasonzhou1993)
- 原帖：https://x.com/jasonzhou1993/status/2103663364958515541
- Oneshotted：https://oneshotted.io/v/one-shot-motion-design-showreel
- 类型：showreel ｜ 时长 15s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "infographic", "abstract-generative"], "technique": ["timeline-sequence", "particles", "charts", "text-animation"], "palette": ["dark", "warm"], "mood": ["technical", "premium"]}
- 提示词可信度：verified

A motion design showreel transitions through varied animation exercises, starting with a bouncing dot along a ruler and progressing into rippling 2D tile grids and a rotating 3D particle sphere. The video moves through an animated metric dashboard with rising charts before resolving on a clean typographic logo reveal.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 15-second motion design showreel showcasing a motion designer’s range—from foundational principles to complex 3D spatial animation. It’s for a résumé or portfolio, designed to impress with clean, precise, and evolving visual storytelling. The feeling is minimalist, technical, and confident, with a sense of controlled chaos that resolves into a strong brand identity.

FORMAT
1920x1080, 15 seconds, 30fps, canvas

LOOK
The background starts as a deep, almost black void, subtly textured with a faint radial gradient that fades to a dark navy blue as the scene evolves. The palette shifts from warm orange (the bouncing dot) to cool purples and magentas in the 3D sphere, then to stark white text on black for the logo reveal. Lighting is minimal, relying on emissive particles and text glow. Depth is created through layered 2D grids and a camera zoom into the 3D sphere, giving the illusion of space.

TYPE
Font: “Helvetica Neue” or similar sans-serif, bold, clean, white. Text animates with a smooth fade-in and scale-up. The words “principles first.” appear at 1.5s, centered, small, then fade out. “claude” appears at 13.5s, large, centered, with the orange dot animating as a dot above the ‘e’. No other text appears.

BEATS
0.0-1.5s: Black screen with faint UI overlay: “CLAUSE / MOTION REEL *26” top left, “00:00:00:00” top right, “00 - INTRO” bottom left, “090 / 900” bottom right.
1.5-7.5s: A single orange dot bounces along a horizontal ruler, then the scene transitions to a 3D particle sphere rotating slowly.
7.5-13.5s: The sphere continues to rotate, particles ripple and fade, then the scene cuts to a clean black background.
13.5-15.0s: The word “claude” appears centered, with the orange dot animating as a dot above the ‘e’.

MOTION
The bouncing dot uses a spring easing for bounce, with a slight delay before the transition. The 3D sphere rotates with a smooth, continuous easing. The transition between beats is a hard cut, with no fade or dissolve. The camera zooms into the sphere with a slow, smooth easing, then cuts to black. The logo reveal uses a smooth scale-up and fade-in.

CANVAS RULES
Size the canvas for devicePixelRatio. Use one requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Use seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video. At 10%, check that the UI overlay is visible and correctly positioned. At 50%, check that the bouncing dot is visible and the transition to the 3D sphere is smooth. At 90%, check that the logo reveal is clean and the orange dot is correctly positioned. Fix any clipped or overlapping text, then finish.
```

# AjustaCV Pro: pricing in motion

- 管线：青柠
- 作者：@thayto_dev (https://x.com/thayto_dev)
- 原帖：https://x.com/thayto_dev/status/2104200591278739735
- Oneshotted：https://oneshotted.io/v/ajustacv-pro-pricing-in-motion
- 类型：product-launch ｜ 时长 15s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal", "editorial"], "technique": ["ui-demo", "text-animation", "transitions"], "palette": ["cool", "light"], "mood": ["technical", "educational"]}
- 提示词可信度：verified

UI cards and typographic pricing comparisons transition across clean light and dark backgrounds. Kinetic text and modular feature blocks sequence through value propositions before resolving on a solid brand outro.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a dynamic 15-second motion graphics video showcasing a SaaS product called “AjustaCV Pro,” designed to highlight its pricing tiers and features through kinetic text and modular UI elements. It’s built for a motion designer’s showreel, aiming to impress potential clients or employers with high-energy, polished animation. The feeling is sleek, modern, and confident — like a premium product launch — with a focus on clarity and visual rhythm.

FORMAT
1920x1080, 15 seconds, 30fps, other

LOOK
The background alternates between clean, minimalist white and solid, saturated blue. The palette includes #000000 (black), #0055FF (vibrant blue), #FFFFFF (white), and #F5F5F5 (light gray). Lighting is flat and studio-like, with no shadows or depth cues — everything is crisp and floating. Texture is zero; surfaces are perfectly smooth. Depth is implied only through layering and scale, not perspective.

TYPE
Font: “Inter” for body text, “Montserrat” for headings. Text animates with kinetic motion — sliding in, scaling, fading in/out. All text must be legible by the frame it appears. Exact on-screen text:

0.0–1.5s: “Quantas vagas você vai mandar até ser contratado?” (in black, bold, 48pt, centered top-left)
1.5s: “10 vagas” (in blue, 24pt, centered bottom-right, appears after 1.5s)
7.5s: “O que entra no Pro” (in white, bold, 64pt, centered top-left on blue card)
7.5s: “PDF sem a marca do AjustaCV” (in gray, 24pt, on white card, right-aligned)
7.5s: “Modelos premium liberados pra baixar” (in gray, 24pt, on white card, right-aligned)
13.5s: “AjustaCV” (in white, 72pt, centered, with logo to left)

BEATS
0.0–1.5s: Static white background with question text and stacked job cards fading in from right.
1.5–7.5s: Transition to blue background with modular UI cards sliding in from left and right.
7.5–13.5s: Cards animate into place, then fade out as logo and brand name appear.
13.5–15.0s: Logo and brand name remain static on blue background.

MOTION
All animations use “easeOutQuad” easing for smooth transitions. Camera remains static — no zoom or pan. Transitions between beats are hard cuts at 1.5s, 7.5s, and 13.5s. All elements animate from opacity 0 to 1, and scale from 0.5x to 1x. Use “spring” easing for card entries to feel bouncy and dynamic. Animate transform and opacity only — no rotation or skew. Use seeded randomness for card positioning (seed 42) to ensure deterministic results.

OTHER RULES
Drive every animation from time — no user input. Render to video at the end and check frames at 10%, 50%, and 90% completion. Fix any clipped or overlapping text before finalizing. No text should be cut off or obscured. Ensure all elements are properly layered and sized.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% — verify that text is fully legible, no overlaps, and all animations are synchronized. If any text is clipped or overlaps, adjust layer order or timing. Finalize only after all elements are correctly positioned and animated. Ensure the blue background is solid and the logo is centered. Render at 1920x1080, 30fps, and export as MP4.
```

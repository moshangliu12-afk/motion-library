# Motion-designer promo video for any website

- 管线：青柠
- 作者：@melvynx (https://x.com/melvynx)
- 原帖：https://x.com/melvynx/status/[REDACTED_CARD]
- Oneshotted：https://oneshotted.io/v/motion-designer-promo-video-for-any-website
- 类型：product-launch ｜ 时长 45.1s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "kinetic-typography", "ui-mockup"], "technique": ["text-animation", "ui-demo", "transitions"], "palette": ["light"], "mood": ["technical", "energetic"]}
- 提示词可信度：verified

Bold text statements and minimal software UI components slide and transition over an off-white background with red accent highlights. Sequences display animated dot grids, terminal mockups, and pricing counters to demonstrate an email tool.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are for <website url>
```

## Oneshotted 重建提示词

```text
BRIEF
This is a high-impact, minimalist motion graphics promo video for Lumail.io, showcasing its revolutionary email marketing model. It’s designed to grab attention with bold, clean visuals and kinetic transitions, targeting tech-savvy marketers frustrated by legacy tools. The feeling is confident, modern, and slightly disruptive — a visual punchline that says “we’ve solved the problem you didn’t even know you had.”

FORMAT
1920x1080, 45 seconds, 30fps, built with gsap. The video is structured as a single, continuous motion sequence with three distinct keyframe moments, each lasting approximately 15 seconds.

LOOK
The background is a clean, off-white (hex: #F8F8F0) canvas with subtle, almost imperceptible texture. The palette is minimalist: dark gray (#4A4A4A) for primary text, bold black (#000000) for emphasis, and vibrant red (#E71B2D) for accent highlights and calls to action. Lighting is flat and even, with no shadows or depth cues — everything is presented as a flat, digital interface. There’s no texture, no gradients, just crisp, vector-style elements.

TYPE
Fonts are clean, sans-serif (like Helvetica Neue or SF Pro Display). Text animates with smooth, controlled motion — often sliding in from the sides or fading in. All text is legible at the exact moment it appears. The quote “Email marketing tools haven’t really changed since 2026” appears at 4.5s. The terminal error message “Error: no API access. No MCP. No CLI. No agent support.” appears at 22.6s. The final message “Pay for emails you send. Never for contacts you store.” appears at 40.6s, with the numbers “25,884” and “$0” animating in after the text.

BEATS
0.0-4.5s: Static off-white background with no text or elements.
4.5s-22.6s: Bold text “2026” appears centered, with the quote “[Email marketing tools haven’t really changed since]” above it.
22.6s-40.6s: Terminal mockup with error message slides in from the left, and a “Email tool v6.2” interface slides in from the right, connected by a red “X”.
40.6s-45.1s: Final message “Pay for emails you send. Never for contacts you store.” appears, with animated counters for “Contacts stored” and “List-size fee.”

MOTION
All transitions are smooth, using easeOutExpo or easeInOutQuad for most movements. Camera remains static — no zoom or pan. Transitions between beats are seamless, using fade-ins and slide-ins with slight overlap to maintain momentum. The terminal and email tool mockups slide in with a slight perspective skew to imply depth, but the overall feel remains flat.

GSAP RULES
Each scene is built as a single gsap.timeline() with labels and position parameters. In React, use useGSAP() with a scope ref and contextSafe() for later handlers. Set explicit start states before .from() tweens. RegisterPlugin only what you use (e.g., ScrollTrigger, DrawSVG). Kill or revert tweens before re-targeting. ScrollTrigger needs explicit trigger/start/end and refresh() after images load. Animate transform and opacity.

SELF-CHECK
Render the video, then inspect frames at 10%, 50%, and 90% of the duration. Check for clipped or overlapping text — especially around the terminal mockup and the final pricing counter. Ensure the red “X” doesn’t obscure any text. If any elements are misaligned or clipped, adjust their position or timing. Once all frames are clean, finalize the animation.

This prompt is designed to be pasted directly into an AI coding agent’s interface, with all the necessary details to recreate the video. It avoids any invented brand names or concepts, and strictly follows the visual and timing cues provided. The result will be a dynamic, 45-second motion graphics video that effectively promotes Lumail.io’s email marketing tool with a bold, modern aesthetic.
```

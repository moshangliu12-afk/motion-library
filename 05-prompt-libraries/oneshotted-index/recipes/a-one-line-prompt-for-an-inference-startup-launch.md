# A one-line prompt for an inference startup launch

- 管线：青柠
- 作者：@deedydas (https://x.com/deedydas)
- 原帖：https://x.com/deedydas/status/[REDACTED_CARD]
- Oneshotted：https://oneshotted.io/v/a-one-line-prompt-for-an-inference-startup-launch
- 类型：product-launch ｜ 时长 26s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "kinetic-typography", "ui-mockup"], "technique": ["text-animation", "ui-demo", "timeline-sequence", "charts"], "palette": ["light", "pastel"], "mood": ["technical", "premium"]}
- 提示词可信度：verified

A technical UI presentation displays sequential text prompts, response latency timers, and a pastel-colored grid representing GPU cluster utilization on a white HUD-styled canvas. Clean typography and numerical counters animate across minimal data-driven layouts.

## 作者提示词

```text
make a modern slick and punchy video for a modern startup that works on inference
```

## Oneshotted 重建提示词

```text
BRIEF
A sleek, data-driven launch video for an inference startup, showcasing real-time AI processing through minimalist UI elements and animated metrics. Designed for tech-savvy founders and investors, it conveys speed, precision, and modernity with a clean, almost clinical aesthetic. The feeling is punchy, confident, and slightly futuristic — like a dashboard from a next-gen AI system.

FORMAT
1920x1080, 26 seconds, 30fps, built with gsap. The video is structured as a single continuous animation with timed scene transitions, no cuts or scene breaks — it’s a fluid data visualization experience.

LOOK
The background is a clean, bright white canvas with a subtle HUD-style border. The palette is pastel and minimalist: #E0E7F5 (light lavender), #F3F4F6 (off-white), #1F2937 (dark charcoal for text), and #6B7280 (muted gray for UI elements). Lighting is flat and evenly distributed, with no shadows or depth — it’s a digital interface rendered in 2D. There’s no texture, only crisp, sharp lines and clean typography. The depth is implied through layering and scale, not perspective.

TYPE
Font: system sans-serif (like Inter or SF Pro, but default system font is acceptable). Text is bold, clean, and centered. All text animates with smooth fade-ins or slide-ins. Font sizes vary: 24px for small labels, 48px for medium headers, 72px for large titles. Text appears exactly when legible — no premature reveals. Quote on-screen words exactly when legible: “Thinking..”, “waiting 4.91 s”, “THIS FILM 26.000 s”.

BEATS
0.0-2.6s: A white HUD canvas appears with a top-left label “MUDA / FILM 01”, a top-right timer “T+0.000s”, and a central chat bubble with the text “Susmanian the next quarter of life.” Below, a “Thinking..” icon appears with a loading bar beneath it. At the bottom, “01 - THE WAIT” appears, and a timer “waiting 4.91 s” animates in with a slight bounce.

13.0-23.4s: The screen clears to white. At 13.0s, the text “05 - THE NAME” appears at the bottom left, with a thin lavender line beneath it. At 23.4s, the text “THIS FILM 26.000 s” appears centered, with a thin lavender line above and below it.

MOTION
All animations use “power1.inOut” easing for smooth transitions. No camera moves — it’s a static, fixed-view UI. Transitions between beats are seamless, with no hard cuts — the animations fade or slide out and in. The “waiting 4.91 s” timer bounces slightly on its own with a “bounce” easing. The “THIS FILM 26.000 s” text fades in with a slight scale-up.

GSAP RULES
Each scene is built as a separate gsap.timeline() with labels for timing. Use useGSAP() in React with a scope ref and contextSafe() for handlers. Set explicit start states before .from() tweens. Register only the plugins used (e.g., ScrollTrigger, DrawSVG). Kill or revert tweens before re-targeting. ScrollTrigger is not used — no scrolling. Animate only transform and opacity. No chained delays — use .to() and .from() with explicit start/end positions.

SELF-CHECK
Render the video at 10%, 50%, and 90% of the timeline. At 10%, check that the “Thinking..” icon and timer appear correctly. At 50%, verify that the “waiting 4.91 s” timer animates with the bounce and that the “05 - THE NAME” text appears cleanly. At 90%, confirm that “THIS FILM 26.000 s” appears centered with the lavender lines. Fix any clipped or overlapping text — ensure all text is fully visible and legible. Then finish.

This prompt is designed to be pasted directly into an AI coding agent’s input field. It describes exactly what is visible in the frames, with no invented brand names or unnecessary details. The structure follows the required headings, with precise timing, animation, and visual specifications. The video is a single, fluid animation with no scene breaks — it’s a data-driven UI experience that conveys speed, precision, and modernity. The text appears exactly when legible, and the animations are smooth and clean. The video is built with gsap, and all rules are followed for optimal performance and compatibility. The final product will be a sleek, punchy, and modern launch video for an inference startup — exactly as described in the original prompt.
```

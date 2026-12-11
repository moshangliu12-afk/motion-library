# Explain a business in five scenes

- 管线：青柠
- 作者：@alex_prompter (https://x.com/alex_prompter)
- 原帖：https://x.com/alex_prompter/status/2103499977632997524
- Oneshotted：https://oneshotted.io/v/explain-a-business-in-five-scenes
- 类型：explainer ｜ 时长 34.5s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "ui-mockup", "flat-2d"], "technique": ["transitions", "text-animation", "timeline-sequence"], "palette": ["cool", "light"], "mood": ["calm", "educational"]}
- 提示词可信度：verified

A minimal digital explainer presents sequential animated cards and text on a light blue background. Animated UI elements, step-by-step feature cards, and typography transition cleanly to showcase a newsletter brand.

## 作者提示词

```text
Adopt the role of an expert motion designer. Build a 30-second animated explainer for my business as a single HTML page. 5 scenes. The customer's problem, what I do, how it works in 3 steps, one proof point, and my name at the end. Bold text, smooth transitions, my brand colours. My business [DESCRIBE WHAT YOU SELL, WHO IT'S FOR AND YOUR COLOURS]
```

## Oneshotted 重建提示词

```text
BRIEF
This is a minimalist, high-impact animated explainer for “AI Superpowers,” a free weekly newsletter for professionals seeking AI workflow tools. It’s for busy creatives and business owners who feel overwhelmed by AI’s complexity. The feeling is clean, confident, and empowering — like a sleek digital assistant solving a problem.

FORMAT
1920x1080, 34 seconds, 30fps, using GSAP for all animations. The video is structured into five distinct scenes, each with a clear purpose and timed transition.

LOOK
The background is a solid, soft light blue (#EAF2FF). The palette includes dark navy (#1A1A2E) for primary text, a vibrant yellow (#FFC107) for accents and icons, and white for cards and secondary text. Lighting is flat and even, with no texture or depth — it’s a clean digital canvas. All elements are centered and float with subtle shadows for slight separation.

TYPE
The primary font is a bold, sans-serif (like Montserrat Bold) at 48px for headlines and 28px for body text. Text animates with smooth fade-ins and scale-in effects. All text appears exactly when legible, with no overlapping or clipping. The brand name “AI Superpowers” is bold and centered. The tagline “Free newsletter, every week.” is smaller, lighter, and in blue.

BEATS
0.0-3.5s: Opening scene with the problem statement.
3.5-17.2s: Transition to “How It Works” with step 1.
17.2-31.1s: Scene 3 — “AI Superpowers” brand reveal.
31.1-34.0s: Final scene with the creator’s name.

MOTION
All transitions are smooth, using easeOutExpo for most movements and easeInOut for subtle bounces. No camera moves — everything is flat, centered, and animated in 2D. Transitions between scenes are fade-ins with a slight scale-out on the previous element. The “How It Works” title fades in after the previous scene ends.

GSAP RULES
Each scene is built as a separate GSAP timeline with labels. Start states are explicitly set before .from() tweens. Only necessary GSAP plugins are registered. ScrollTrigger is not used since there’s no scroll. All tweens are killed before re-targeting. For React, use useGSAP() with a scope ref and contextSafe() for handlers.

SELF-CHECK
Render the video and check frames at 10%, 50%, and 90%. Ensure no text is clipped or overlapping. Fix any alignment issues before finalizing.

---

Production Prompt for AI Coding Agent:

Create a 34-second animated explainer for “AI Superpowers,” a free weekly newsletter for professionals seeking AI workflow tools. The video is structured into five scenes: 1) The customer’s problem (0.0-3.5s), 2) “How It Works” with step 1 (3.5-17.2s), 3) “AI Superpowers” brand reveal (17.2-31.1s), 4) Final scene with the creator’s name (31.1-34.0s). Use GSAP for all animations. The background is light blue (#EAF2FF). The palette includes dark navy (#1A1A2E) for primary text, vibrant yellow (#FFC107) for accents, and white for cards. Text animates with smooth fade-ins and scale-in effects. Use a bold sans-serif font (Montserrat Bold) at 48px for headlines and 28px for body text. All text appears exactly when legible. Transitions between scenes are fade-ins with a slight scale-out on the previous element. Use easeOutExpo for most movements and easeInOut for subtle bounces. No camera moves — everything is flat, centered, and animated in 2D. Each scene is built as a separate GSAP timeline with labels. Start states are explicitly set before .from() tweens. Only necessary GSAP plugins are registered. ScrollTrigger is not used since there’s no scroll. All tweens are killed before re-targeting. For React, use useGSAP() with a scope ref and contextSafe() for handlers. Render the video and check frames at 10%, 50%, and 90%. Ensure no text is clipped or overlapping. Fix any alignment issues before finalizing.
```

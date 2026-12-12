# Opus 5.5 self-promotion promo

- 管线：青柠
- 作者：@slvDev (https://x.com/slvDev)
- 原帖：https://x.com/slvDev/status/2103569170075975986
- Oneshotted：https://oneshotted.io/v/opus-55-self-promotion-promo
- 类型：product-launch ｜ 时长 18s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal", "kinetic-typography"], "technique": ["ui-demo", "text-animation", "transitions", "charts"], "palette": ["colorful", "light"], "mood": ["playful", "premium"]}
- 提示词可信度：verified

Bold text transitions between clean, colorful UI mockups displaying business charts and web browser layouts. Interactive elements like mouse cursors move across rounded card interfaces before ending on a call-to-action screen.

## 作者提示词

```text
create 15+ sec self-promotion promo
```

## Oneshotted 重建提示词

```text
BRIEF
A sleek, modern motion design promo for Opus 5.5, showcasing its capabilities through clean UI mockups of a website and business charts. Designed for tech-savvy users and developers, it conveys confidence, precision, and cutting-edge performance. The feeling is polished, professional, and inviting — like a premium software launch that’s both powerful and easy to use.

FORMAT
1920x1080, 18 seconds, 30fps, gsap. The video is a single, fluid motion sequence with no cuts, designed to feel like a continuous reveal of digital interfaces.

LOOK
The background starts as a solid, saturated blue (#2E3B9B) that fades to a soft pink (#F8B195) as the website mockup appears. Lighting is bright and even, with subtle shadows under UI elements to create depth. Textures are smooth and minimalist, with rounded corners on all cards and interfaces. The palette includes blue (#2E3B9B), pink (#F8B195), white (#FFFFFF), black (#000000), and a muted red (#B84A3C) for the “Opus 5.5” text.

TYPE
Fonts are clean, sans-serif, with strong weights. The title “Claude” is large, bold, and centered. “Opus 5.5” is smaller, in a muted red, positioned beneath “Claude.” The call-to-action button “Try it at claude.ai →” is bold and centered, with a subtle arrow. Text animates with a smooth fade-in and scale-up. The words “a website” appear at the bottom right, in a smaller, lighter font, fading in after the website mockup is fully revealed.

BEATS
0.0-1.8s: Solid blue background.
1.8-9.0s: Website mockup slides in from the left, with a mouse cursor hovering over the “Get started” button.
9.0-16.2s: Transition to the “Claude” card with “Opus 5.5” and “Try it at claude.ai →” button.
16.2-18.0s: Final frame holds on the call-to-action screen.

MOTION
Easing is smooth and consistent, using “power3” for quick, punchy transitions and “power1” for subtle fades. Camera moves are minimal — a slight zoom-in on the website mockup and a gentle push-in on the “Claude” card. Transitions between beats are seamless, with no abrupt cuts. The mouse cursor moves naturally across the interface, adding a sense of interactivity.

GSAP RULES
Each scene is built as a separate gsap.timeline() with labels for easy navigation. Start states are explicitly set before .from() tweens. Only necessary plugins are registered (e.g., ScrollTrigger if used). Tweens are killed or reverted before re-targeting. ScrollTrigger is used with explicit trigger/start/end values and refreshed after images load. Transform and opacity are animated explicitly.

SELF-CHECK
Render the video and check frames at 10%, 50%, and 90% to ensure no text is clipped or overlapping. Adjust spacing or scale if needed. Final frame should hold the call-to-action screen with no motion. Ensure the “Claude” title and “Opus 5.5” are clearly legible and centered. The mouse cursor should be visible and positioned correctly on the “Try it at claude.ai →” button.
```

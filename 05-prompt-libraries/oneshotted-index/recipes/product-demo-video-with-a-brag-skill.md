# Product demo video with a /brag skill

- 管线：青柠
- 作者：@VisheshBaghell (https://x.com/VisheshBaghell)
- 原帖：https://x.com/VisheshBaghell/status/2103772327146119508
- Oneshotted：https://oneshotted.io/v/product-demo-video-with-a-brag-skill
- 类型：ui-walkthrough ｜ 时长 81s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal"], "technique": ["ui-demo", "text-animation", "transitions"], "palette": ["light", "cool"], "mood": ["technical", "calm"]}
- 提示词可信度：verified

A screen recording demonstrates an automated billing application interface, showing how technician notes are parsed into line-item charges. The view navigates through browser frames, interactive slider controls, and lists of blocked charges before ending on a typography card.

## 作者提示词

```text
build me a product demo for my site using /brag skill. make sure to emphasize on all features
```

## Oneshotted 重建提示词

```text
BRIEF
This is a sleek, high-impact UI walkthrough demo for an automated billing application, designed to impress potential clients or investors by showcasing its intelligent parsing of technician notes into precise charges. It’s for a tech-savvy audience familiar with SaaS tools, emphasizing efficiency, accuracy, and the elimination of manual billing errors. The feeling is confident, modern, and slightly playful — like a smart assistant that’s already done the hard work for you.

FORMAT
1920x1080, 81 seconds, 30fps, gsap. The video is a screen recording of a web application interface, with smooth transitions between views and animated text elements.

LOOK
The background is a clean, minimalist white with subtle, light gray abstract lines forming a stylized “#” symbol behind text. The palette is monochromatic with accents of dark gray and a bold red for emphasis. Lighting is flat and even, with no texture or depth — it’s a crisp, digital interface. The UI elements are modern and flat, with rounded corners and soft shadows.

TYPE
Font: “Inter” or similar sans-serif. Headings: 48pt, bold. Body text: 24pt, regular. Animated text appears with a fade-in and slight scale-up. Quote on-screen words exactly when legible: “Done. Never billed.” appears at 8.1s, “Read every note.” appears at 72.9s.

BEATS
0.0-8.1s: Black screen fades to the first frame showing a technician note and invoice.
8.1-40.5s: Transition to browser frame view showing “Blocked charges” list.
40.5-72.9s: Transition to the typography card with “Read every note.”
72.9-81.0s: Fade to black.

MOTION
Easing: “power2.inOut” for smooth transitions. Camera: no movement — it’s a screen recording. Transitions between beats are clean cuts with fade-ins/fade-outs. All animations are triggered by timeline labels.

GSAP RULES
Build each scene as one gsap.timeline() with labels and position parameters. In React, use useGSAP() with a scope ref and contextSafe() for later handlers. Set explicit start states before .from() tweens. RegisterPlugin only what you use. Kill or revert tweens before re-targeting. ScrollTrigger needs explicit trigger/start/end and refresh() after images load. Animate transform and opacity.

SELF-CHECK
Render the video, then check frames at 10%, 50%, and 90% of the total duration. Ensure no text is clipped or overlapping. Fix any alignment issues before finalizing.

—

BRIEF
This is a sleek, high-impact UI walkthrough demo for an automated billing application, designed to impress potential clients or investors by showcasing its intelligent parsing of technician notes into precise charges. It’s for a tech-savvy audience familiar with SaaS tools, emphasizing efficiency, accuracy, and the elimination of manual billing errors. The feeling is confident, modern, and slightly playful — like a smart assistant that’s already done the hard work for you.

FORMAT
1920x1080, 81 seconds, 30fps, gsap. The video is a screen recording of a web application interface, with smooth transitions between views and animated text elements.

LOOK
The background is a clean, minimalist white with subtle, light gray abstract lines forming a stylized “#” symbol behind text. The palette is monochromatic with accents of dark gray and a bold red for emphasis. Lighting is flat and even, with no texture or depth — it’s a crisp, digital interface. The UI elements are modern and flat, with rounded corners and soft shadows.

TYPE
Font: “Inter” or similar sans-serif. Headings: 48pt, bold. Body text: 24pt, regular. Animated text appears with a fade-in and slight scale-up. Quote on-screen words exactly when legible: “Done. Never billed.” appears at 8.1s, “Read every note.” appears at 72.9s.

BEATS
0.0-8.1s: Black screen fades to the first frame showing a technician note and invoice.
8.1-40.5s: Transition to browser frame view showing “Blocked charges” list.
40.5-72.9s: Transition to the typography card with “Read every note.”
72.9-81.0s: Fade to black.

MOTION
Easing: “power2.inOut” for smooth transitions. Camera: no movement — it’s a screen recording. Transitions between beats are clean cuts with fade-ins/fade-outs. All animations are triggered by timeline labels.

GSAP RULES
Build each scene as one gsap.timeline() with labels and position parameters. In React, use useGSAP() with a scope ref and contextSafe() for later handlers. Set explicit start states before .from() tweens. RegisterPlugin only what you use. Kill or revert tweens before re-targeting. ScrollTrigger needs explicit trigger/start/end and refresh() after images load. Animate transform and opacity.

SELF-CHECK
Render the video, then check frames at 10%, 50%, and 90% of the total duration. Ensure no text is clipped or overlapping. Fix any alignment issues before finalizing.

—

BRIEF
This is a sleek, high-impact UI walkthrough demo for an automated billing application, designed to impress potential clients or investors by showcasing its intelligent parsing of technician notes into precise charges. It’s for a tech-savvy audience familiar with SaaS tools, emphasizing efficiency, accuracy, and the elimination of manual billing errors. The feeling is confident, modern, and slightly playful — like a smart assistant that’s already done the hard work for you.

FORMAT
1920x1080, 81 seconds, 30fps, gsap. The video is a screen recording of a web application interface, with smooth transitions between views and animated text elements.

LOOK
The background is a clean, minimalist white with subtle, light gray abstract lines forming a stylized “#” symbol behind text. The palette is monochromatic with accents of dark gray and a bold red for emphasis. Lighting is flat and even, with no texture or depth — it’s a crisp, digital interface. The UI elements are modern and flat, with rounded corners and soft shadows.

TYPE
Font: “Inter” or similar sans-serif. Headings: 48pt, bold. Body text: 24pt, regular. Animated text appears with a
```

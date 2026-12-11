# Motion Design Showreel Reaction Video

- 管线：猫学长
- 作者：@thismacapital (https://x.com/thismacapital)
- 原帖：https://x.com/thismacapital/status/2103773635714375808
- Oneshotted：https://oneshotted.io/v/motion-design-showreel-reaction-video
- 类型：showreel ｜ 时长 15.1s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal", "flat-2d"], "technique": ["text-animation", "ui-demo", "transitions"], "palette": ["light", "cool"], "mood": ["premium", "calm"]}
- 提示词可信度：verified

A clean travel service promo featuring dynamic boarding passes, animated status cards stacked above a suitcase graphic, and city transitions. Smooth sliding sequences and kinetic typography guide the narrative to a final logo reveal.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a sleek, modern travel service promo designed to showcase motion design excellence. It’s for a résumé or showreel, meant to impress potential clients or employers with its polished, kinetic energy. The feeling is confident, efficient, and aspirational — like a seamless journey from planning to takeoff.

FORMAT
1920x1080, 15 seconds, 30fps, using GSAP for all animations.

LOOK
The background is a clean, light blue gradient with a subtle dot pattern, giving it a digital, airy feel. The palette is minimalist: #007BFF (vibrant blue for accents and logos), #1A1A1A (dark text), #F0F0F0 (light background), and #FFFFFF (white for highlights). Lighting is soft and even, with no harsh shadows. Depth is implied through layering — text and graphics float above the background, with subtle parallax or scale differences to suggest dimension.

TYPE
Fonts are clean, sans-serif, with bold weights for headings and lighter weights for supporting text. Text animates with kinetic typography: words appear with smooth fades or slides, and key phrases are emphasized with color or underline. The exact on-screen text must appear legible at the specified times: “Votre seule mission” (0.0s), “Réservrez votre vol.” (1.5s), “Posez vos valises.” (7.5s), “Tout est déjà lancé.” (7.5s), “Visas famille” (7.5s), “5/6 démarches réglées” (7.5s), “BlueVISA” (13.6s), and “Vous prenez l’avion.” (13.6s).

BEATS
0.0-1.5s: Static opening with text “Votre seule mission” and “Réservrez votre vol.” above a boarding pass.
1.5-7.5s: Transition to a suitcase with status cards and text “Posez vos valises.” and “Tout est déjà lancé.”.
7.5-13.6s: Status card animation and progress indicator “5/6 démarches réglées”.
13.6-15.0s: Logo reveal with “BlueVISA” and tagline “Vous prenez l’avion.”.

MOTION
Easing is smooth (power1, easeOut) for most transitions, with slight spring effects for emphasis. Camera remains static — no panning or zooming — to maintain focus on the motion graphics. Transitions between beats are clean cuts or smooth slides. The boarding pass slides in from the top, the suitcase appears with a subtle scale-up, and the logo fades in with a circular ripple effect.

GSAP RULES
Each scene will be a separate gsap.timeline() with labeled sections for easy editing. Use position parameters (x, y, scale, opacity) to control elements. Before any .from() tweens, set explicit start states (e.g., opacity: 0, x: -100). Register only the plugins needed (ScrollTrigger, DrawSVG, etc.). Kill or revert tweens before re-targeting to avoid conflicts. For ScrollTrigger, set explicit trigger, start, and end values and call refresh() after images load. Animate transform and opacity for smooth transitions.

SELF-CHECK
Render the video and check frames at 10%, 50%, and 90% of the timeline. Ensure no text is clipped or overlapping — adjust positions or scale if needed. Verify that all text appears legible at the specified times. Finalize once all elements are correctly timed and styled.

This prompt ensures the AI coding agent can recreate the motion design piece accurately, using GSAP to animate each scene with precision. The agent will build each scene as a separate timeline, using explicit position parameters and easing functions to match the visual style. The agent will also ensure that all text appears legible at the specified times and that no elements overlap or clip. The final output will be a polished, kinetic motion design piece that showcases the creator’s skill and attention to detail.
```

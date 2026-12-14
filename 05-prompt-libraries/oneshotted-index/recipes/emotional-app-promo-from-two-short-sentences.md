# Emotional app promo from two short sentences

- 管线：青柠
- 作者：@marklaunches (https://x.com/marklaunches)
- 原帖：https://x.com/marklaunches/status/2103811146411041046
- Oneshotted：https://oneshotted.io/v/emotional-app-promo-from-two-short-sentences
- 类型：ui-walkthrough ｜ 时长 44s ｜ 比例 4:5 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal", "kinetic-typography"], "technique": ["ui-demo", "text-animation", "lighting-fx", "map-animation"], "palette": ["dark", "neon"], "mood": ["dramatic", "emotional"]}
- 提示词可信度：verified

A promotional video showcases a gamified step-tracking app against a dark background, transitioning through race leaderboards, finish notifications, and a team mountain-climbing progress tracker. Bold glowing typography and UI cards animate smoothly between narrative titles and competitive gameplay metrics.

## 作者提示词

```text
build me an incredible video for my app. make it emotional.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 44-second emotional promotional video for a gamified step-tracking app called “StepRacers,” designed to motivate users by framing daily movement as a competitive, rewarding journey. It’s for fitness enthusiasts and casual users who crave a sense of achievement and community. The feeling is one of quiet determination, triumphant celebration, and the deep satisfaction of personal progress.

FORMAT
1080x1350, 44 seconds, 30fps, canvas

LOOK
The background is consistently dark, almost black, with subtle gradients to create depth. The palette is minimal, dominated by glowing neon green (#80FF00) and bold red (#FF3333) for UI elements and text. Lighting is high-contrast, with bright, glowing typography and UI cards that pop against the dark void. Texture is smooth and digital, with no grain or noise, emphasizing the clean, modern UI. Depth is created through layering: UI cards float slightly above the background, and text elements have subtle drop shadows.

TYPE
Font styles are bold, sans-serif, with varying weights and sizes for hierarchy. Text animates with smooth fade-ins and scale transitions. The exact on-screen words appear at these times:

- 0.0s–4.4s: “5:47 AM” in large white text, with “The whole world is still asleep.” below it in smaller white text.
- 22.0s–22.5s: “00:00.00 FINAL” in red, “1ST” in large glowing green, “WON BY 38 STEPS” in white, and user names and step counts in smaller white text.
- 39.6s–44.0s: “STEPRACERS” in small white text, “EVERY STEP” in large white, “COUNTS.” in large glowing green.

BEATS
0.0–4.4s: A dark screen with a glowing green dot at the top center, then the time “5:47 AM” appears in large white text, with “The whole world is still asleep.” below it.
4.4–22.0s: Transition to a race leaderboard UI with a glowing green “1ST” in the center, surrounded by user avatars and step counts.
22.0–39.6s: Transition to a mountain-climbing progress tracker with a glowing green stick figure and the text “EVERY STEP COUNTS.”
39.6–44.0s: Final screen with the app logo and tagline.

MOTION
Transitions are smooth, using easing functions like “easeInOutQuad” for text fade-ins and scale animations. Camera moves are minimal, with slight zooms to emphasize key UI elements. Transitions between beats are seamless, with text fading out and new elements fading in.

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video, then inspect frames at 10%, 50%, and 90% of the duration. Check for clipped or overlapping text, and adjust font sizes or positions if needed. Ensure the glowing green elements are bright and legible against the dark background. Once all frames are clean and properly timed, finalize the video.
```

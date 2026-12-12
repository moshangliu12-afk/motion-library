# 83 years of AI history in 172 seconds

- 管线：青柠
- 作者：@kloss_xyz (https://x.com/kloss_xyz)
- 原帖：https://x.com/kloss_xyz/status/2103652674336067876
- Oneshotted：https://oneshotted.io/v/83-years-of-ai-history-in-172-seconds
- 类型：explainer ｜ 时长 172s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["infographic", "kinetic-typography", "minimal"], "technique": ["timeline-sequence", "text-animation", "charts"], "palette": ["dark", "warm"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

A chronological dark-mode explainer displaying key computing and AI milestones through dynamic diagrams, interface mockups, and text layouts. The visuals progress sequentially across dates using animated timeline indicators, highlighted network nodes, and bold typography reveals.

## 作者提示词

```text
make a video highlighting key moments in the history of AI.
```

## Oneshotted 重建提示词

```text
BRIEF
A sleek, dark-mode chronological explainer tracing 83 years of artificial intelligence milestones from 1943 to 2026, designed for viewers seeking a visually engaging, high-impact summary. It’s for anyone curious about AI’s evolution, from foundational theory to modern dominance, delivered with a minimalist, tech-forward aesthetic that feels both precise and cinematic.

FORMAT
1920x1080, 172 seconds, 30fps, canvas. Each frame is rendered with a single requestAnimationFrame loop driven by elapsed time, clearing and redrawing the canvas each frame. State is managed in plain objects. Randomness is seeded for consistent rendering.

LOOK
The background is a solid, deep charcoal black (#121212). The palette is minimalist: white (#FFFFFF) for primary text and interface elements, and a vibrant orange (#FF6B00) for highlights, titles, and animated indicators. Lighting is flat and high-contrast, with no shadows or ambient glow, emphasizing the clean, digital feel. Texture is smooth and glass-like, with subtle particle effects for transitions. Depth is created through layered elements: background dates, mid-ground diagrams, and foreground text, with subtle parallax on animated elements.

TYPE
Fonts are clean, sans-serif, with bold weights for titles and lighter weights for body text. Text animates with a smooth fade-in and reveal effect. All on-screen text appears exactly as written, including quotes and labels, with no added styling beyond the specified font weights. Text size scales with screen size for legibility, but remains consistent in relative scale.

BEATS
0.0-17.2s: Frame 1: The artificial neuron diagram appears with animated connections and text. “A NEURON, WRITTEN IN LOGIC.” fades in. “WARREN MCCULLOCH + WALTER PITTS” and “Enough signals In, and it fires. The first artificial neuron.” appear below.
17.2-86.0s: Frame 2: The chessboard scene transitions in with animated pieces. “THE CHAMPION RESIGNS.” appears with “GAME 6 • MAY 11, 1997 • NEW YORK • DEEP BLUE 34 • KASPAROV 26” below. “The world chess champion resigns.” fades in.
86.0-154.8s: Frame 3: The “83 YEARS.” text appears with animated particles. “On-” fades in below with a subtle pulse.
154.8-172.0s: Frame 4: The final scene fades in with a static “83 YEARS.” and “On-” text, with a slow fade-out of particles.

MOTION
All animations use smooth easing (e.g., “easeInOutQuad”) for transitions. Camera moves are minimal, with slight zooms or pans only when necessary to highlight key elements. Transitions between beats are seamless fades or particle dissolves. Elements animate into view with a slight spring effect for emphasis.

CANVAS RULES
The canvas is sized for devicePixelRatio to ensure crisp rendering. Each frame is cleared and redrawn using requestAnimationFrame. State is stored in plain objects for easy manipulation. Randomness is seeded for consistent rendering across frames.

SELF-CHECK
Render the video at 10%, 50%, and 90% completion. Check for clipped or overlapping text, especially in the first and last frames. Ensure the “83 YEARS.” text is fully visible and centered. Adjust font sizes if necessary for legibility. Once verified, finalize the video.

This prompt ensures the AI coding agent can recreate the video with the exact visual and timing specifications, maintaining the dark-mode aesthetic, clean typography, and precise animations described in the original piece. The agent will render each frame with the specified text, animations, and transitions, ensuring a seamless, high-impact explainer that accurately reflects the 83-year journey of AI.
```

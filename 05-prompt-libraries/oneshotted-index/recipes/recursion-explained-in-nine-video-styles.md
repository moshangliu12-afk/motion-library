# Recursion explained in nine video styles

- 管线：青柠
- 作者：@emollick (https://x.com/emollick)
- 原帖：https://x.com/emollick/status/2103688362960019567
- Oneshotted：https://oneshotted.io/v/recursion-explained-in-nine-video-styles
- 类型：explainer ｜ 时长 74.9s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["flat-2d", "retro", "cinematic"], "technique": ["transitions", "text-animation", "timeline-sequence", "character-animation"], "palette": ["colorful", "dark"], "mood": ["playful", "educational"]}
- 提示词可信度：verified

The video cycles through nested visual genres representing an increasing call stack, moving from flat corporate motion graphics to nature documentary footage, retro CRT infomercials, and terminal screens. Each scene introduces animated typography, changing frame styles, and an evolving call stack tracker at the top.

## 作者提示词

```text
A video explaining recursion, where every explanation about recursion has a radically different video style, make this self-referential & clever & fast moving.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a fast-paced, self-referential explainer video teaching recursion through nine radically different visual genres, each representing a deeper level of the call stack. It’s for viewers who want to understand recursion without dry lectures, using humor, visual variety, and clever meta-commentary. The feeling is playful, chaotic, and intellectually satisfying — like watching a video about video styles that keeps evolving.

FORMAT
1920x1080, 75 seconds, 30fps, canvas

LOOK
Backgrounds shift dramatically: flat corporate pastel shapes, a retro TV set, a terminal screen, and nature footage. Palette includes #FFD166 (corporate yellow), #2E3440 (terminal green), #FF5F6D (infomercial pink), #000000 (terminal black). Lighting is flat in corporate scenes, warm and glowing in infomercials, and stark in terminal views. Texture is smooth in corporate, grainy in terminal, and analog in infomercials. Depth increases with each genre shift, shown via a call stack tracker at the top.

TYPE
Font styles: bold sans-serif for titles, clean sans-serif for body text. Sizes: 72px for main titles, 36px for subtitles. Weights: 700 for titles, 400 for body. Text animates with fade-ins and slide-ins. Quote on-screen words exactly when legible: “It’s Recursion is super simple!” at 7.5s, “recursion - a function that solves a problem by calling itself.” at 37.5s, “return explain(smaller(topic))” at 67.4s.

BEATS
0.0-7.5s: Corporate flat design intro with animated text “It’s Recursion is super simple!”
7.5-37.5s: Infomercial style with animated host and “CALL NOW! 1-800-RECURSE” banner
37.5-67.4s: Terminal screen with green text explaining recursion
67.4-75.0s: Nature documentary footage with animated text “Recursion is a function that solves a problem by calling itself.”

MOTION
Easing: easeInOut for text animations, easeOut for transitions. Camera moves: zoom in on the terminal screen, pan across the nature footage. Transitions: fade between genres, with a slight glitch effect during genre shifts.

CANVAS RULES
Size the canvas for devicePixelRatio. Use one requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Use seeded randomness for anything that must match between renders.

SELF-CHECK
Render, look at frames at 10/50/90%. Fix clipped or overlapping text, then finish.
```

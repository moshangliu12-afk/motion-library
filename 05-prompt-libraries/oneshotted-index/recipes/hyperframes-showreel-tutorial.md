# HyperFrames Showreel Tutorial

- 管线：青柠
- 作者：@gabrielbuzziv (https://x.com/gabrielbuzziv)
- 原帖：https://x.com/gabrielbuzziv/status/2103590703289057430
- Oneshotted：https://oneshotted.io/v/hyperframes-showreel-tutorial
- 类型：explainer ｜ 时长 15.1s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["isometric", "minimal", "flat-2d"], "technique": ["camera-move", "transitions", "text-animation"], "palette": ["pastel", "light"], "mood": ["calm", "playful"]}
- 提示词可信度：verified

A baby care promotional video transitions from an icon pattern grid to item cards, then zooms into an isometric 3D nursery model before ending on a swaddled infant logo.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a dynamic 15-second motion graphics showreel designed to showcase an incredible motion designer’s skillset, using a baby care product as a thematic anchor. It’s for a résumé or portfolio, aiming to impress with high-impact visual storytelling. The feeling is polished, playful, and professionally cinematic—starting with a grid of icons, transitioning to a 3D model, and ending with a minimalist logo reveal.

FORMAT
1920x1080, 15 seconds, 30fps, hyperframes

LOOK
The background begins as a deep purple grid of baby-related icons, each icon in a lighter purple with white outlines. The palette transitions to a soft lavender gradient as the scene evolves, with a bright white glow emerging during the transition. Lighting is soft and cinematic, with a subtle depth-of-field effect on the 3D model. The texture is clean and digital, with no grain or noise.

TYPE
Font: “Mil listas.” appears in a bold, sans-serif font (like Montserrat Bold) centered on screen. The text animates with a smooth fade-in and a slight bounce on the final frame. The text “Mil listas.” is visible at 1.5s and remains legible until 2.5s. The font size is 120px, and the color is white (#FFFFFF).

BEATS
0.0-1.5s: The video opens with a grid of baby-related icons on a deep purple background.
1.5-7.5s: The grid transitions to a white screen with a soft glow.
7.5-13.6s: A 3D isometric nursery model appears, zooming in on a swaddled infant logo.
13.6-15.0s: The logo remains centered on screen with a soft glow.

MOTION
The transition from the grid to the white screen uses a smooth fade-out with a slight spring effect. The 3D model zooms in with a gentle camera push, and the logo appears with a soft bounce. The transitions between beats are smooth, with a slight easing on all movements.

HYPERFRAMES RULES
Expose one paused GSAP timeline on window.__timelines and seek(0) before rendering. No CSS @keyframes or transitions. Animate transform and opacity only. Stable ids on every animated element. No Math.random, Date.now or network calls during the animated window. Preload fonts and images before the timeline starts.

SELF-CHECK
Render the video and check the frames at 10%, 50%, and 90%. Ensure that the text “Mil listas.” is fully legible and not clipped. Fix any overlapping elements or timing issues, then finish.
```

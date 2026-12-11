# Epic chronicle of Chinese civilization

- 管线：青柠
- 作者：@dotey (https://x.com/dotey)
- 原帖：https://x.com/dotey/status/2103964025683927166
- Oneshotted：https://oneshotted.io/v/epic-chronicle-of-chinese-civilization
- 类型：explainer ｜ 时长 217.3s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["line-art", "infographic", "minimal"], "technique": ["timeline-sequence", "text-animation", "transitions"], "palette": ["light", "warm"], "mood": ["educational", "calm"]}
- 提示词可信度：verified

A chronological progression illustrates Chinese history across parchment and dark backgrounds with clean line-art graphics, Chinese calligraphy, and an advancing bottom scroll timeline. Eras transition sequentially with stylized border patterns, schematic diagrams, and date markers.

## 作者提示词

```text
做一支史诗编年片《中华文明史》，可以写代码逐帧渲染，再用 ffmpeg 合成。
配乐当时钟：五声调式，乐器从骨笛、编钟一路演进到管弦，BPM 随年代加快，所有切点踩拍。
宣纸白描和玄底泥金两种画风交替；每卷一个主色和一套随时代演变的纹样（彩陶纹 → 饕餮纹 → 云气纹 → 卷草纹 → 缠枝纹 → 回纹）。
每镜一个按词组出现的书法大字关键词，配一幅线稿。全片 HUD：左上朱印卷号，右侧竖排朝代名，底部卷轴时间尺和年份计数。
卷交界用朱印盖下、鼓钟重击的冲击转场。先定拍点网格和分镜表，再渲染。
地图只画示意，不画近现代真实人物，年代核对后再交付。
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 217-second epic chronicle of Chinese civilization, rendered as a stylized, animated timeline using code-driven frame-by-frame visuals. It’s designed for viewers seeking a visually poetic, historically grounded journey through China’s eras, blending traditional aesthetics with modern animation. The feeling is one of reverence and rhythm — like a scroll unspooling to the beat of a clockwork orchestra, where each era’s essence is distilled into symbolic imagery and calligraphy.

FORMAT
1920x1080, 217 seconds, 30fps, other

LOOK
The background alternates between parchment-textured white (for “宣纸白描” style) and deep, matte black with subtle golden texture (for “玄底泥金” style). Palette: #F5F5F5 (parchment), #000000 (black), #FFD700 (golden accents), #8B4513 (terracotta), #FF6347 (crimson), #006400 (emerald). Lighting is flat and even, with no shadows — the “depth” is created by layering and opacity. Textures are clean line-art, with occasional subtle grain on parchment backgrounds. The timeline at the bottom is a thin red line with small markers, set against the background.

TYPE
Font: Main title text uses traditional Chinese calligraphy, rendered in bold, brush-stroke style. All text appears as a single word or phrase, animating in from the right or center with a fade-in. Text is always legible at the moment it appears. Font sizes vary: main title is 120pt, HUD text is 30pt, timeline markers are 18pt. Text animates with a smooth fade-in and slight scale-up.

BEATS
0.0-21.7s: Frame 1 — “肇始” (Origin) with bone flute illustration, “新石器时代” (Neolithic Era) text, and timeline marker at c. 7000 BCE.
21.7-108.7s: Frame 2 — “一统” (Unification) with “长乐” (Chang Le) seal, “西汉” (Western Han) text, and timeline marker at 202 BCE.
108.7-217.3s: Frame 3 — “新生” (Rebirth) with imperial yellow “中华人民共和国” (People’s Republic of China) text, and timeline marker at 1946 CE.

MOTION
All animations are driven by time. Camera remains static. Transitions between beats are hard cuts with a “朱印盖下、鼓钟重击” (seal stamp + gong strike) effect — a sudden fade to black with a visual stamp and a sound cue. All elements animate with linear easing (no springs). Text fades in with a 0.5s duration. The timeline scrolls slowly from left to right, with the current marker blinking.

OTHER RULES
All animations are time-driven. Every element’s position, opacity, and scale are set precisely. Use seeded randomness only for texture variation, not for content. Render to video at the end and check frames at 10%, 50%, and 90% of the total duration. Ensure no text is clipped or overlaps.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% — verify that all text is legible, no elements overlap, and the timeline markers are correctly positioned. If any text is clipped or overlaps, adjust the position or scale. Then, finish the render.

---

The video begins with a parchment background (#F5F5F5) and a timeline at the bottom. At 0.0s, the HUD appears: a red seal in the top-left corner labeled “卷一” (Volume 1), vertical text on the right reading “新石器时代” (Neolithic Era), and the timeline with a red marker at c. 7000 BCE. The bone flute illustration fades in with a 0.5s fade-in. At 21.7s, the scene cuts to a new parchment background with a new seal and vertical text “西汉” (Western Han). The “长乐” (Chang Le) seal fades in. At 108.7s, the scene cuts to a black background with golden texture (#000000 with #FFD700 accents). The “中华人民共和国” (People’s Republic of China) text appears with a 0.5s fade-in. At 217.3s, the video ends with the timeline marker at 1946 CE.

All text is rendered in traditional Chinese calligraphy, with the main title in bold, brush-stroke style. The HUD text is smaller and legible. The timeline scrolls slowly from left to right, with the current marker blinking. All transitions are hard cuts with a “朱印盖下、鼓钟重击” effect — a sudden fade to black with a visual stamp and a sound cue. The video is rendered at 30fps and 1920x1080 resolution.
```

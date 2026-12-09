# 10 GitHub Repos for AI Motion Graphics（Applied AI 盘点）

来源：https://www.its-applied-ai.com/r/mograph-repos （2026-12-09 存档，要点摘录）。每个仓配一条可直接给 Claude Code 的调用提示词，原文方括号 [] 处换成自己的题材。

| # | 仓库 | 作用 | 本库位置 |
|---|---|---|---|
| 1 | lemomo-ai/lemo-opuscar | 99 种成片风格指南 + 示范片 | 04-styles/lemo-opuscar |
| 2 | mrdoob/three.js | 真 3D（柱状图、粒子、飞行镜头） | 未收（通用库） |
| 3 | patch-gg/pixelfx | 244 个像素特效 + skill | 02-effects/pixelfx |
| 4 | ahujasid/mcp-for-blender | Claude 驱动 Blender | 未收（需装 Blender） |
| 5 | yihui-dev/awesome-opus5-5-videos、joeseesun/opus-video-prompts | 提示词包 | 05-prompt-libraries |
| 6 | JohnHeibel/ClaudeAnimationBase | 手绘吉祥物角色底座 | 02-effects/claude-animation-base |
| 7 | pmndrs/react-three-rapier | 真物理（多米诺、高尔顿板） | 未收（通用库） |
| 8 | pmndrs/react-postprocessing | 辉光、景深、颗粒、故障 | 未收（通用库） |
| 9 | librosa/librosa | 找节拍，剪辑卡点 | 未收（Python 库） |
| 10 | Vincentwei1021/video-shotcraft | 124 张 Remotion 宣传片镜头配方 + 卡点 + 音效 | 03-editing-recipes/video-shotcraft |

## 通用用法
把仓库链接和下面对应提示词一起贴给 Claude Code；或者直接说「用这个仓给我做一个关于 ___ 的视频」。

## 提示词（原文，1080×1350，6 秒）
1. Lemo Opuscar：Use this repo: https://github.com/lemomo-ai/lemo-opuscar Read its style list and follow the [isometric infographic] style guide (or pick the style that suits the topic best) to make a 6-second, 1080×1350 explainer of [how a message travels from your phone to a data centre]. Show the route as labelled stages: [phone → cell tower → fibre-optic cable → data centre], with a glowing packet moving along it and each label appearing as the packet reaches it. Follow the guide's rules for colour, lighting and camera moves, write the animation as code and render it to MP4.
2. Three.js：Using Three.js, make a 6-second, 1080×1350 3D bar chart titled "[Revenue by year]". Stacks of banknote bundles drop in and pile up to form each column. Years [2021 to 2025] with values [...]. Each value label appears above its column as it fills. Dark navy background, soft studio lighting, real shadows and a slow camera push-in. Drive every frame from a timeline (no random timing) so it renders the same every time, and export it to MP4.
3. PixelFX：Use this repo: https://github.com/patch-gg/pixelfx Read its catalog and skill, then make a 6-second, 1080×1350 pixel art scene: [...]. Use the library's effects for [a meteor strike, a firework burst and falling snow], timed one after another so each one gets its moment. Keep it crisp pixel art with no smoothing, a limited palette and a small character reacting to each effect. Render it to MP4.
4. MCP for Blender：I have MCP for Blender connected. In Blender, build a 6-second, 1080×1350 explainer titled "[...]". The camera moves in, then the object separates into its labelled layers stacked in the air, each label fading in as its layer lifts. Realistic materials, soft shadows, smooth camera move, render to MP4.
5. 提示词包：Browse these two prompt collections (yihui-dev/awesome-opus5-5-videos, joeseesun/opus-video-prompts). Find the [mosaic tile] style and use its prompt as the base for a 6-second video about [...]. Keep the style's rules (tile size, palette, motion) exactly as written, only swap the subject.
6. ClaudeAnimationBase：Clone the repo, read ANIMATION_GUIDE.md, then make a 6-second video of the character presenting [a chart]. Storyboard it first. The character walks in, points at the chart as it fills, reacts with [surprise] at the last fact. Use the built-in emotions and keep the hand-painted look, render to out/video.mp4.
7. React Rapier：Galton board: [300] balls drop from a funnel, bounce through pegs, pile into a bell curve. Real physics, cream background, soft shadows, slow push-in. Fix the random seed so it renders the same every time.
8. React Postprocessing：Atom explainer; halfway through, the [valence electron] orbit turns gold and glows with bloom, label appears. Subtle film grain and vignette on dark navy.
9. librosa：Analyse [my_track.mp3] for tempo, beats and strongest onsets; make a motion graphic where every cut and hit lands on a beat; small waveform with playhead along the bottom.
10. Video ShotCraft：Use this skill: https://github.com/Vincentwei1021/video-shotcraft Make a 15-second, 1080×1350 launch promo for [product]. Use screenshots of [site/app] as the source. Pick the shot recipes that fit best, show me the storyboard first, then build it in Remotion. Cut it to the beat of [track] (librosa) and render it to MP4.

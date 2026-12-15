# 去重记录（2026-12-11）

规则：同一条 X 原帖（按 status ID）全库只留一份。保留提示词最全的那份；长度相差不到 10% 时按优先级保留：oneshotted-index > opus-video-prompts > motiongit-956 > awesome-opus-5-5-motion-design > awesome-opus5-5-videos > awesome-claude-motion-graphics > awesome-ai-motion > awesome-opus-5.5-video。

提示词库：去重前 7,846 条记录，对应 5,298 个不同作品；共删 2,551 条重复。
- awesome-ai-motion 2,129 → 1,634
- awesome-opus-5.5-video 3,217 → 2,537
- motiongit-956 956 → 912
- awesome-opus5-5-videos 703 → 118
- awesome-opus-5-5-motion-design 468 → 16
- awesome-claude-motion-graphics 304 → 28
- opus-video-prompts 54 → 35（被删的提示词链接已改指 oneshotted-index）
- oneshotted-index、feishu-opus55-cases 不动（feishu 是中文译本，与英文原帖同作品但不同语言，保留）

代码副本：删掉合集里与独立文件夹重复的副本
- 01-video-pipelines/motion-tools-and-skills: starters/mg-styles-15、skills/video-shotcraft、skills/painted-animation → 用 04-styles/mg-styles-15、03-editing-recipes/video-shotcraft、02-effects/claude-animation-base
- 02-effects/vibe-motion-skills: colorize、fisheye-motion → 用 02-effects/colorize、02-effects/fisheye-motion

以后入库：先按 status ID 查 catalog 里各库，已有就不再收。

- 2026-12-15 hyperframes（索引）与 opus-motion-library 重叠：标注圈画（cursor-annotate ≈ scribble-circle-highlight）、点击波纹（≈ click-ripple-markers）、放大镜。重叠项用 opus 的 Remotion 版，hyperframes 只取 opus 没有的（录屏放大跟随、AI 光标、选字）。

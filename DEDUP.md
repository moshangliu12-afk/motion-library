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

## 2026-12-16 合集副本去重
- 01-video-pipelines/motion-tools-and-skills/starters/herk-edit-kit: 删 515 个与 01-video-pipelines/herk-edit-kit 相同的文件，独有 6 个挪到 01-video-pipelines/motion-tools-and-skills/_variants/herk-edit-kit/ → 用 01-video-pipelines/herk-edit-kit
- 01-video-pipelines/motion-tools-and-skills/skills/motion-design-principles: 删 18 个与 03-editing-recipes/lottie-motion-design-skill 相同的文件，独有 2 个挪到 01-video-pipelines/motion-tools-and-skills/_variants/motion-design-principles/ → 用 03-editing-recipes/lottie-motion-design-skill
- 01-video-pipelines/motion-tools-and-skills/docs/guides/howseen-motion-design: 删 5 个与 01-video-pipelines/claude-motion-design 相同的文件，独有 1 个挪到 01-video-pipelines/motion-tools-and-skills/_variants/howseen-motion-design/ → 用 01-video-pipelines/claude-motion-design
- 01-video-pipelines/motion-tools-and-skills/docs/guides/iart-motion-fundamentals: 删 11 个与 03-editing-recipes/iart-motion-design-skills 相同的文件，独有 8 个挪到 01-video-pipelines/motion-tools-and-skills/_variants/iart-motion-fundamentals/ → 用 03-editing-recipes/iart-motion-design-skills
- 01-video-pipelines/motion-tools-and-skills/docs/guides/motion-tokens: 删 3 个与 03-editing-recipes/awesome-motion-design-agent-skills 相同的文件，独有 2 个挪到 01-video-pipelines/motion-tools-and-skills/_variants/motion-tokens/ → 用 03-editing-recipes/awesome-motion-design-agent-skills
- 01-video-pipelines/motion-tools-and-skills/tools/headless-render: 删 3 个与 02-effects/claude-animation-base 相同的文件，独有 1 个挪到 01-video-pipelines/motion-tools-and-skills/_variants/headless-render/ → 用 02-effects/claude-animation-base
- 01-video-pipelines/motion-tools-and-skills/prompts/film-styles: 删 32 个与 04-styles/lemo-opuscar 相同的 STYLE 文件 → 用 lemo-opuscar
- 01-video-pipelines/motion-tools-and-skills/skills/cinetic（旧版 v1）整体挪到 01-video-pipelines/cinetic/_variants/cinetic-v1-from-motion-tools；同一作品只留 01-video-pipelines/cinetic 一个入口
- 没动：huanyu-skills / orencut / auto-motion 里内嵌的少量引用文件（属于它们工作流的一部分，删了会坏）。

- 2026-12-20：用户确认删除 01-video-pipelines/huanyu-skills（PPT 设计、GitHub 改造等，与做视频无关，授权未确认）。可从 06d74a1 找回。

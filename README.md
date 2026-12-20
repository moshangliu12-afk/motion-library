# motion-library

私有动效资料库，给 Claude Code / Codex / Antigravity 检索用。2026-12-09 建立。

大于 25 MB 的文件和较大的 mp4/mov/webm/wav 已移除（约 573 个），需要时到各自源仓库取；每个文件夹的 `_SOURCE.txt` 写了来源、commit 和移除清单。

| 文件夹 | 内容 | 用途 | Licence | 可用性 |
|---|---|---|---|---|
| `01-video-pipelines/xiaopu-motion-generator` | 小普动效生成器：一句话生成 Remotion 动效视频，50 种模板 | 整片生成 | MIT | 能直接用 |
| `01-video-pipelines/video-talkcraft` | 口播视频加工：字幕、版式、动效 | 口播加工 | 见 LICENSE + THIRD_PARTY_NOTICES | 能直接用 |
| `01-video-pipelines/auto-motion` | 自动从素材生成动效 | 整片生成 | 未找到 licence，复用前确认 | 只能参考 |
| `01-video-pipelines/remotion-starter` | Remotion 起步模板 + kit | 脚手架 | MIT | 能直接用 |
| `01-video-pipelines/remotion-code-motion-explainer` | 代码讲解动画 | 讲解 | MIT | 能直接用 |
| `01-video-pipelines/motion-tools-and-skills` | 多路线动效 skill 合集：Three.js+GSAP、HyperFrames、Remotion、Blender、ComfyUI，含发布片、新闻讲解等 | 整条管线 | MIT | 能直接用 |
| `01-video-pipelines/explainer-video` | 132 套科普解说风格模板（Vox、Kurzgesagt、3Blue1Brown 等），一句话出片 | 整片生成 | MIT | 能直接用 |
| `01-video-pipelines/herk-edit-kit` | Nate Herk 剪辑套件：剪气口、错句检测、字幕、B-roll，15 个 skill + 406 张 HyperFrames 动效卡片 | 口播剪辑 | MIT | 能直接用 |
| `01-video-pipelines/cinetic` | AI 导演发布片：故事→概念→节拍，192 个 Remotion 成品动效 | 整片生成 | MIT | 能直接用 |
| `01-video-pipelines/guizang-product-video-skill` | 归藏产品宣传片：代码库提卖点、白话文案、接原组件做动画、代码配乐+音效、交付检查 | 整片生成 | AGPL-3.0（默认样式 BSL） | 能直接用 |
| `01-video-pipelines/claude-motion-design` | 纯代码卡点动效片：Playwright 逐帧渲染、运动模糊、按节拍切镜、音效对齐峰值，含参考片复刻脚本 | 整片生成 | MIT | 能直接用 |
| `02-effects/pixelfx` | 244 个像素风特效（爆炸、天气、火焰、闪电、魔法），带 Claude Code skill | 单个动效 | MIT | 能直接用 |
| `02-effects/claude-animation-base` | 手绘卡通吉祥物底座（p5.js + p5.brush），带表情、ANIMATION_GUIDE.md 时间与分镜指南 | 角色动画 | MIT | 能直接用 |
| `03-editing-recipes/video-shotcraft` | 124 张 Remotion 宣传片镜头配方卡，带卡点和音效设计的 Claude Code skill | 剪辑配方 | 见 LICENSE | 能直接用 |
| `04-styles/lemo-opuscar` | 99 种成片风格（纸片、水墨、复古终端、等距等），每种有风格指南 + 代码示范片 | 风格 | NOASSERTION（自定义条款，商用前看 LICENSE） | 只能参考 |
| `05-prompt-libraries/awesome-opus-5.5-video` | Opus 5.5 视频作品索引，去重后 2,537 个作品，496 个链到外部提示词页 | 提示词库 | 未声明（仅参考） | 只能参考 |
| `05-prompt-libraries/awesome-opus-5-5-motion-design` | 10 个动效视频（一句话级已删，其余已并入 motiongit-956） | 提示词库 | NOASSERTION（仅参考） | 只能参考 |
| `05-prompt-libraries/motion-prompt-zh` | Motion Prompt 动效词典中文版，画廊 motion-prompt.2077tech.com | 提示词库 | MIT | 只能参考 |
| `05-prompt-libraries/opus-video-prompts` | 中文导读 + 35 个案例，7 份独立提示词（重复的已链到 oneshotted） | 提示词库 | 未声明（仅参考） | 只能参考 |
| `05-prompt-libraries/feishu-opus55-cases` | 飞书《Opus 5.5 动效大片案例》12 条中文提示词（一句话级已删），六类各 5 例 | 提示词库 | 未声明（仅参考） | 只能参考 |
| `05-prompt-libraries/applied-ai-mograph-repos` | Applied AI《10 GitHub Repos for AI Motion Graphics》摘录：10 个仓 + 每个的调用提示词 | 提示词库 | 摘录（注明出处） | 只能参考 |
| `02-effects/lottiefiles-index` | LottieFiles 免费动画入口，仅索引（许可禁止汇编） | 单个动效 | Lottie Simple License | 只能参考 |
| `02-effects/animista-keyframes` | Animista 670 个 CSS 关键帧（入场、出场、文字、强调、背景） | 单个动效 | FreeBSD | 能直接用 |
| `02-effects/opus-motion-library` | 616 个参数化 Remotion 动效、97 转场、148 风格（自带 catalog.json） | 单个动效 | MIT | 能直接用 |
| `02-effects/xiaxia-motion-library` | 夏夏 28 期 256 组 UI/交互动效（开关、进度条、音量等），每组带中文提示词 | 单个动效 | MIT | 能直接用 |
| `02-effects/orencut` | OrenCut 51 种剪辑动效（catalog.json 自带） | 单个动效 | MIT | 能直接用 |
| `02-effects/vibe-motion-skills` | vibe-motion 技能集：打字机、迪士尼动画原则、3D 克拉德尼等 | 单个动效 | 未找到 licence，复用前确认 | 只能参考 |
| `02-effects/colorize` | 上色/调色效果 | 单个动效 | 未找到 licence，复用前确认 | 只能参考 |
| `02-effects/fisheye-motion` | 鱼眼镜头动效 | 单个动效 | 未找到 licence，复用前确认 | 只能参考 |
| `02-effects/banana3-25d-parallax` | 一张平面图拆层做 60fps 2.5D 视差镜头（拆层要 Nano Banana 3） | 单个动效 | MIT | 只能参考 |
| `03-editing-recipes/naomi-cookbook` | 剪辑配方合集 | 剪辑配方 | 有版权声明，仅参考 | 只能参考 |
| `03-editing-recipes/remotion-official-skills` | Remotion 官方 12 个技能：字幕、配音对时、静音检测、转场、导出等写法 | 写法手册 | 未声明（仅参考） | 只能参考 |
| `03-editing-recipes/lottie-motion-design-skill` | LottieFiles 动效导演原则：节奏、缓动表、编排、质量清单 | 写法手册 | MIT | 能直接用 |
| `03-editing-recipes/pluviobyte-video-production-skills` | 4 个视频制作 skill：AI 动效导演（反 PPT 质检）、参考视频复刻质检脚本、暗色 SaaS 短片风格、黑底白字打字开场 | 导演方法/质检/片头 | 未找到 licence | 只能参考 |
| `03-editing-recipes/claude-remotion-skill` | Remotion 动效写法规则（弹簧、错峰、调色、颗粒、逐字字幕、音效）+ 渲染抽帧自检循环 + 6 个示例场景 | 写法手册 | MIT | 能直接用 |
| `03-editing-recipes/cut-flow` | 跨镜头衔接 22 条规则（动作踩拍、主体同位、运动延续、音效引导、J-cut、声音桥）+ 切点检查清单，整理自 @beegnyc 22 个剪辑教程 | 剪辑配方 | 自写整理 | 能直接用 |
| `03-editing-recipes/awesome-motion-design-agent-skills` | FrankX 动效 skill 合集：动效导演、Remotion 视频 agent 等 5 个 SKILL + 质量评分表 + 工具清单（偏网页动效） | 写法手册/质检 | CC0-1.0 | 只能参考 |
| `03-editing-recipes/iart-motion-design-skills` | iart 动效基础 9 个 skill：动画 12 原则与缓动、OKLCH 调色与渐变、构图与安全区、卡点剪辑、Logo 动画、动态背景、美术指导、Remotion、AE；附抽帧/联系表脚本 | 写法手册 | MIT | 只能参考 |
| `03-editing-recipes/hyperframes-motion-reel-skill` | HyperFrames 卡点展示片 skill：一句主题生成 120BPM/60fps 节拍对齐的 showreel，GSAP 时间线写法 | 写法手册/卡点片 | MIT（HyperFrames Apache-2.0） | 只能参考 |
| `03-editing-recipes/klik-anim-skills` | Klik 动效体系 3 个 skill：klik-anim（元素动效法则、视线路径、阅读停留、字体动效、特效配方 + 动效 lint 脚本）、klik-cam（镜头运动档位与语法）、klik-remotion-method（提问→SSOT→渲染静帧分镜→冻结执行计划→构建→新上下文质检） | 写法手册/导演流程 | 未找到 licence，复用前确认 | 只能参考 |
| `04-styles/mg-styles-15` | 15 种 MG 动画风格及示例 | 风格 | MIT | 能直接用 |
| `05-prompt-libraries/awesome-ai-motion` | 去重后 1,634 个 AI 动效作品，13 条带提示词 | 提示词库 | 脚本 MIT；提示词归作者 | 只能参考 |
| `05-prompt-libraries/awesome-opus5-5-videos` | 82 条 Opus 视频提示词（一句话级已删） | 提示词库 | MIT | 只能参考 |
| `05-prompt-libraries/awesome-claude-motion-graphics` | 11 个 Claude 动态图形案例（一句话级已删） | 提示词库 | MIT | 只能参考 |
| `05-prompt-libraries/motionface-replicate-112` | MotionFace 112 条复刻 prompt 索引（已脱敏，仅标题+片段页） | 提示词库 | MotionFace 条款，仅私用 | 只能参考 |
| `05-prompt-libraries/motiongit-956` | MotionGit 459 条社区作品完整提示词（一句话级已删）（全库主提示词库） | 提示词库 | 归原作者，仅私用 | 只能参考 |
| `05-prompt-libraries/oneshotted-index` | Oneshotted 405 个动效索引（青柠 149 / 猫学长 213 / 通用 43） | 提示词库 | oneshotted 条款：只存索引 | 只能参考 |
| `05-prompt-libraries/gpt-code-video-skills` | 拆片反推提示词脚本 + 662 个代码做视频技能链接清单 | 提示词参考 | MIT | 只能参考 |
| `06-sound/sound` | 音效技能：选音、混音；audio/ 附 160 条音效原件（16 类） | 音效 | 技能未找到 licence；音效 Mixkit/CC0 为主，5 条待核验 | 能直接用 |
| `02-effects/cursor-remotion` | 光标三件套 Remotion 版：录屏自动放大跟随点击、AI 光标带名字标签逐字打步骤、I 形光标选中文字加粗（已试跑） | 单个动效 | Apache-2.0（HyperFrames，见 NOTICE） | 能直接用 |
| `02-effects/hyperframes` | HyperFrames 462 个动效索引（转场 78、UI 模拟 62、字幕 29、镜头 21、光标 18 等 16 类），只收索引 | 单个动效 | Apache-2.0 | 只能参考 |
| `02-effects/remocn` | Remocn 935 个 Remotion 组件：动效、转场、背景、场景、UI、7 个整片模板 | 单个动效 | MIT | 能直接用 |
| `02-effects/agarwal-remotion-effects` | 92 个 Remotion 特效：字幕、图表、示意、调色、质感、转场、标题 | 单个动效 | MIT | 能直接用 |
| `06-sound/wyzowl-sfx-kit` | SFX Kit 69 条音效（whoosh、叮、点击、撞击、弹出、打字、翻纸等），带响度和人声下增益 | 音效 | CC0-1.0 | 能直接用 |
| `07-3d-models/objaverse-catalog` | 约 80 万个现成 3D 模型检索 + 下载，three.js 模型加载器，手表试镜例子 | 3D 模型 | 脚本自写；模型逐个授权（默认只列可商用） | 能直接用 |

## 规则
- 新动效链接按类别放进对应文件夹，并更新 catalog.json。
- 保留原 LICENSE 与署名；没有 licence 的只作参考。
- catalog.json 每条有「可用性」：能直接用（有代码、授权清楚）/ 只能参考（只有提示词或索引，或授权不清）。新增条目必须标。
- 不提交任何 API key、token、签名链接。
- 不收「一句话」提示词：提示词正文只有一两句、没有具体要求的（英文约 200 字符以下、中文约 90 字以下，或「同上」）不入库，2026-12-11 已清掉约 600 条。

# 光标三件套（Remotion，已试跑）

2026-12-15 从 HyperFrames 移植（经 PopostAI/popost 发现），每个都按帧算、任意帧可重复渲染，1920×1080 30fps 试跑通过，`demo/光标动效试跑.mp4` 是试跑样片。

| 组件 | 干什么 | 关键参数 | 默认时长 |
|---|---|---|---|
| `ScreenZoomFollow` | 录屏自动放大：镜头跟着点击推进、弹簧跟随、点击波纹，最后拉回全屏 | `src` 截图或录屏，`clicks:[{x,y,at}]`（百分比 + 秒，个数不限），`zoom` 1.2–2.6 | 跟着 clicks 走 |
| `AgentCursor` | AI 在操作：光标带名字标签，标签逐字打出当前步骤，逐个点目标，做完变对勾 | `src`，`name`，`steps`（第 0 条开场、每次点击一条、最后一条完成），`targets`，`accent` | 约 1.35 秒一次点击 |
| `TextSelect` | 选中文字：I 形光标逐字拖选、弹出 B/I/U/S 工具条、点 B 加粗 | `title`，`text`，`phrase`（必须在 text 里） | 4.2 秒 |

用法：把 `src/` 拷进 Remotion 工程，参考 `Root.example.tsx` 注册。中文用 Noto Sans SC / 苹方，渲染机要装中文字体。
适合：青柠、自牧的录屏教程和 AI 操作镜头。点击配 06-sound/wyzowl-sfx-kit 的 click，弹出配 pop。

授权：Apache-2.0。源 https://github.com/heygen-com/hyperframes （registry/components/cursor-zoom-follow、agent-cursor、cursor-text-select，commit a8332860），Copyright 2026 HeyGen, Inc.；每个文件头写了改动。

# HyperFrames 动效（只收索引）

- 源仓库：https://github.com/heygen-com/hyperframes （HeyGen 开源），本索引对应 commit `a8332860c396e9224d42b7ea2a9cc8f42918c961`
- 授权：Apache-2.0，可商用，复用时保留版权声明和改动说明
- 发现途径：PopostAI/popost 把其中 436 个移植成可按秒渲染的 HTML 场景（popost 自己另加的约 26 个走 Popost License，不收）
- 技术：HTML + GSAP / three.js。进 Remotion 管线要移植：多数场景已经是 `render(秒)` 写法，换成 `useCurrentFrame()/fps` 即可
- 已移植好的：`02-effects/cursor-remotion`（录屏放大、AI 光标、选中文字）

## 分类

| 类别 | 数量 | 适合做什么 |
|---|---|---|
| 转场 transition | 78 | 镜头切换 |
| UI 界面模拟 ui | 62 | ChatGPT/Claude 对话、代码 diff、手机/浏览器框 |
| 背景与光 background | 46 | 底板、氛围 |
| 文字动画 text | 37 | 标题、关键词 |
| 3D | 36 | 产品、物体 |
| 图表数字地图 chart | 31 | 数据讲解 |
| 字幕 caption | 29 | 逐词高亮等抖音字幕 |
| 动效基础元件 motion | 24 | 弹、甩、缩放 |
| 标注叠加 overlay | 23 | 圈重点、箭头 |
| 镜头运动 camera | 21 | 推拉、景深、手持抖动 |
| 图形与变形 shape | 21 | 线条、变形 |
| 光标与点击 cursor | 18 | 录屏教程 |
| Logo 片头片尾 logo | 16 | |
| 粒子 particles | 11 | |
| 音频律动 audio | 7 | |
| 口播配卡片 card | 2 | 要点卡逐条弹出、翻页 |

完整条目（名字｜一句话说明｜时长｜依赖库）见 `全部条目.md`。

## 怎么取
用哪个就去源仓库 `registry/` 里按名字找；或装 popost 后 `popost video scene example <名字> --sheet look.jpg` 先看帧图。
和 opus-motion-library 有重叠的（标注圈画、点击波纹、放大镜）优先用 opus 的 Remotion 版。

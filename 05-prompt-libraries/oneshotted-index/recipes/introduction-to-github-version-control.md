# Introduction to GitHub Version Control

- 管线：青柠
- 作者：@sundyme (https://x.com/sundyme)
- 原帖：https://x.com/sundyme/status/[REDACTED_CARD]
- Oneshotted：https://oneshotted.io/v/introduction-to-github-version-control
- 类型：explainer ｜ 时长 225.9s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["infographic", "flat-2d", "ui-mockup"], "technique": ["timeline-sequence", "text-animation", "transitions"], "palette": ["dark", "cool"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

A dark-themed motion graphic explainer displays animated diagrams, timelines, and UI cards to demonstrate Git commands and workflows. Elements animate into view sequentially with highlighted nodes, directional arrows, and terminal command prompts.

## 作者提示词

```text
我是非专业编码者，在用 Claude Code 做网站，请做个动画视频，讲解 GitHub 版本管理及如何使用
```

## Oneshotted 重建提示词

```text
BRIEF
This is a dark-themed, motion graphic explainer for non-technical users learning GitHub version control, specifically tailored for those using Claude Code to build websites. It’s designed to be intuitive, visually engaging, and educational, using animated diagrams and UI cards to illustrate Git workflows. The tone is calm, confident, and empowering, making complex concepts feel simple and achievable.

FORMAT
1920x1080, 226 seconds, 30fps, other

LOOK
The background is a solid, deep charcoal gray (#121212). The primary palette consists of bright cyan (#00F5FF) for interactive elements and highlights, warm yellow (#FFC107) for key actions and indicators, and white (#FFFFFF) for text. Lighting is flat and clean, with no shadows or gradients to maintain clarity. There is no texture or depth; all elements are flat 2D objects. The UI elements have a slight glow to make them pop against the dark background.

TYPE
All text uses a clean, sans-serif font (like Inter or SF Pro). Headings are large (72pt, bold), section titles are medium (48pt, bold), and body text is small (24pt, regular). Text animates in with a fade-in effect, appearing legible before the next element animates. All on-screen text is rendered exactly as shown in the keyframes. Terminal commands like “git push” are highlighted in yellow with a monospace font.

BEATS
0.0-22.6s: Frame 1: Show the title “你的文件夹，是不是这样？” with a timeline of four dots. Highlight the “index.html” file card. Add the subtitle “版本管理 只留一份文件，记住它的每一次变化。” and the bottom text “但它的每一次变化，都会被记下来”.
22.6-113.0s: Transition to Frame 2. Show the title “上传与下载存档”. Animate the laptop icon and the “git push ↑” command. Show the GitHub cloud icon. Add the bottom text “git push”.
113.0-203.3s: Transition to Frame 3. Show the title “每天这样用”. Animate the five-step workflow cards: “1 开工 拉取最新 git pull”, “2 修改 让 Claude 改 描述你要的效果”, “3 检查 预览确认 手机端也看看”, “4 存档 提交 git commit”, “5 备份 推送 git push”. Add the bottom text “再推送到 GitHub 备份”.
203.3-226.0s: Hold Frame 3. Fade out the bottom text and transition to a final screen with the GitHub logo and the text “你已经掌握了版本管理”。

MOTION
All animations are driven by time, with no randomness. Elements animate in with a smooth ease-in-out easing. Camera moves are none; the view is static. Transitions between beats are hard cuts with a 0.5-second fade-out on the previous frame and a 0.5-second fade-in on the next frame. All elements use transform (scale and translate) and opacity for animation.

OTHER RULES
All animations are time-driven. Use transform and opacity for all motion. Set exact size, duration, and frame rate. Use seeded randomness for non-critical elements. Render to video at the end and check frames at 10%, 50%, and 90% of the total duration.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% of the total duration. Fix any clipped or overlapping text. Ensure all elements are properly aligned and legible. Then finish.
```

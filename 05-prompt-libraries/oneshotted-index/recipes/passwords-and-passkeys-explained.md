# Passwords and Passkeys Explained

- 管线：青柠
- 作者：@Tz_2022 (https://x.com/Tz_2022)
- 原帖：https://x.com/Tz_2022/status/2102838830285898214
- Oneshotted：https://oneshotted.io/v/passwords-and-passkeys-explained
- 类型：explainer ｜ 时长 249.5s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["flat-2d", "infographic", "minimal"], "technique": ["timeline-sequence", "transitions", "text-animation"], "palette": ["light", "cool"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

Flat animated vector slides illustrate authentication concepts using metaphors like guards, stamps, cards, and house entry points. Clean transitions step through sequential diagrams, timelines, and UI card comparisons with synchronized subtitles.

## 作者提示词

```text
给我一个可互动交互动画页面，讲解清楚 password 和 passkey 到底有什么区别，也包括它们的历史沿革，把它制作成一个小白也能看懂的讲解视频
```

## Oneshotted 重建提示词

```text
BRIEF
A clean, metaphor-driven explainer video comparing passwords and passkeys using visual analogies like guards, stamps, and house entry points. Designed for beginners, it walks through the historical evolution and security trade-offs of each method with clear, sequential diagrams. The tone is educational and slightly humorous, using simple metaphors to demystify complex tech.

FORMAT
1920x1080, 250 seconds, 30fps, other

LOOK
Background is a consistent, flat, light gray (hex: #F5F7FA). Palette includes dark gray (#333333), muted blue (#4A5568), and accent yellow (#FFD700). Lighting is flat and even, no shadows or textures. Depth is minimal, with objects appearing in a 2D plane. All elements are vector-based and have no gradients.

TYPE
Font: Sans-serif, clean and modern. Text size: 24px for subtitles, 36px for on-screen titles. Text weights: Bold for titles, Regular for subtitles. Text animates in with a fade-in effect. All quote-on-screen words appear exactly when legible, synchronized with the audio. Subtitles are centered at the bottom.

BEATS
0.0-24.9s: Frame 1 — “密码的本质：对暗号” scene. A person labeled “你” whispers “天王盖地虎” to a guard labeled “守门人（网站）” standing by a castle door. Subtitle: “你把秘密说出来，守门人一核对，对上了”.
24.9-124.8s: Frame 2 — “通行密钥：盖章” scene. A smartphone with a stamp icon and QR code labeled “手机里：印章（私钥）” is shown. On the right, a browser window labeled “bank.example” with a blank square labeled “网站：只存印模（公钥）”. Subtitle: “网站只拿走这枚印章盖出来的印模”.
124.8-224.6s: Frame 3 — “风险搬家” scene. A house with a blue door labeled “正门：通行密钥” and a black square labeled “侧门：账号找回” on the side. A burglar labeled “从侧门进来了” is shown. Subtitle: “所以设置的时候，最好再备一台设备”.
224.6-250.0s: Frame 4 — “总结” scene. The house is shown again, with the burglar gone. Subtitle: “密码：你告诉守门人你的秘密。通行密钥：你用印章盖章，守门人只看印模”。

MOTION
All animations are driven by time, deterministic. Transitions are smooth fades or simple zooms. Camera moves are none; the view is static. Easing is linear for all movements. Transitions between beats are 2-second fades. All elements animate with transform and opacity changes.

OTHER RULES
All animations are driven by time. Use seeded randomness for minor variations. Render to video at the end and check frames at 10%, 50%, and 90% to ensure no text is clipped or overlapping. Animate all elements with transform and opacity. Set exact size, duration, and frame rate. Render to video at the end and check frames at 10/50/90%.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% to ensure no text is clipped or overlapping. Fix any issues and finish.

The video begins with a flat, light gray background. A person labeled “你” is shown whispering “天王盖地虎” to a guard labeled “守门人（网站）” standing by a castle door. The subtitle reads “你把秘密说出来，守门人一核对，对上了”. The scene transitions to a smartphone with a stamp icon and QR code labeled “手机里：印章（私钥）” and a browser window labeled “bank.example” with a blank square labeled “网站：只存印模（公钥）”. The subtitle reads “网站只拿走这枚印章盖出来的印模”. The scene transitions to a house with a blue door labeled “正门：通行密钥” and a black square labeled “侧门：账号找回” on the side. A burglar labeled “从侧门进来了” is shown. The subtitle reads “所以设置的时候，最好再备一台设备”. The final scene shows the house again, with the burglar gone. The subtitle reads “密码：你告诉守门人你的秘密。通行密钥：你用印章盖章，守门人只看印模”. The video ends.
```

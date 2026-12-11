# Punchy Promo for a Writing Tool

- 管线：青柠
- 作者：@shribuilds (https://x.com/shribuilds)
- 原帖：https://x.com/shribuilds/status/2102827288190689364
- Oneshotted：https://oneshotted.io/v/punchy-promo-for-a-writing-tool
- 类型：product-launch ｜ 时长 41s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal", "kinetic-typography"], "technique": ["ui-demo", "text-animation", "transitions"], "palette": ["dark", "cool"], "mood": ["premium", "technical"]}
- 提示词可信度：verified

Dark macOS UI cards animate dynamically alongside kinetic typography to demonstrate speech-to-text transcription features. Elements float and transition smoothly across a deep blue ambient background before resolving on the product logo and tagline.

## 作者提示词

```text
Make a modern slick and punchy video for wrapscribe, check the wholebase to learn more about the features
```

## Oneshotted 重建提示词

```text
BRIEF
A sleek, high-energy 41-second promo for WrapScribe, a macOS transcription tool that turns spoken words into typed notes. Designed for busy professionals and creatives who want to capture ideas instantly, it’s punchy, modern, and visually immersive. The feeling? Confident, efficient, and effortlessly cool — like your Mac just got smarter.

FORMAT
1920x1080, 41 seconds, 30fps, other

LOOK
Background: A deep, ambient blue gradient that subtly shifts from dark navy at the top to a rich indigo at the bottom. Palette: #0A0A1A (dark base), #1E1E2E (mid-tone), #3A3A5A (accent), #007AFF (accent blue for highlights), #FF4A4A (accent red for loading indicator). Lighting: Soft, cinematic glow around UI elements, with subtle lens flare on the logo. Texture: Smooth, glass-like UI cards with slight reflections. Depth: Elements float in 3D space with parallax, creating a sense of layered depth.

TYPE
Font: SF Pro Display (system font for macOS). Sizes: Headings at 72pt, body text at 36pt, UI text at 24pt. Weights: Bold for headings, Regular for body. Animations: Text appears with kinetic typography — words fly in, scale up, and settle with a slight bounce. Quote on-screen words exactly when legible:
- Frame 1 (4.1s): “Um, let’s launch on Thursday — no, Wednesday.”
- Frame 2 (20.5s): “Launch sync — Notes” (header), “Launch moves to Wednesday. Pricing page ships first.” (summary), “DECISIONS” and “ACTION ITEMS” (section headers).
- Frame 3 (36.9s): “WrapScribe” (logo text), “You talk. Your Mac types.” (tagline).

BEATS
0.0-4.1s: Black screen with a loading indicator and placeholder text.
4.1-20.5s: UI card animates in with speech-to-text transcription demo.
20.5-36.9s: Transition to “Meetings? Noted.” card with structured notes.
36.9-41.0s: Logo and tagline reveal with a final fade.

MOTION
Easing: All animations use “easeOutQuad” for smooth, natural motion. Camera: Static camera with subtle zoom-in on the logo at 36.9s. Transitions: Smooth fade-ins and float transitions between UI cards. Elements move with “spring” easing for a bouncy, kinetic feel.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform (position, scale, rotation) and opacity. Set exact size, duration, and frame rate. Use seeded randomness for subtle variations in element placement. Render to video at the end and check frames at 10%, 50%, and 90% to ensure no clipping or overlapping.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90% to verify that no text is clipped or overlapping. If any text is clipped, adjust the positioning or scale. If any elements overlap, adjust the z-index or timing. Once all frames are clean, finish the video.
```

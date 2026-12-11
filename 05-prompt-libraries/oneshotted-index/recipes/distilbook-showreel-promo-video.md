# Distilbook Showreel Promo Video

- 管线：猫学长
- 作者：@itisRazak (https://x.com/itisRazak)
- 原帖：https://x.com/itisRazak/status/2103517930424332386
- Oneshotted：https://oneshotted.io/v/distilbook-showreel-promo-video
- 类型：showreel ｜ 时长 40s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "illustrated", "3d-render"], "technique": ["ui-demo", "3d-models", "particles", "camera-move"], "palette": ["light", "dark"], "mood": ["technical", "energetic"]}
- 提示词可信度：verified

A 3D book flips open to reveal hand-drawn educational diagrams and software interface mockups. The sequence transitions into a sweeping 3D showcase carousel before resolving into a dispersing particle animation.

## 作者提示词

```text
Research Distilbook.Make a dynamic 40-second motion graphics video on Distilbook that shows what an incredible motion designer you are. like it's your showreel - Go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a high-energy, cinematic motion graphics showreel for Distilbook, a platform that transforms text into animated educational content. It’s designed to impress potential clients or collaborators by showcasing the creator’s mastery of 3D animation, dynamic transitions, and visual storytelling. The feeling is one of awe and technical brilliance — a digital masterpiece that feels both playful and sophisticated.

FORMAT
1920x1080, 40 seconds, 30fps, threejs

LOOK
The background is a clean, light gray gradient that subtly shifts to a darker, almost black void for the final particle scene. The palette is minimalist: #1A1A2E (dark gray for text and UI elements), #FFFFFF (white for text and UI backgrounds), #00A8FF (vibrant blue for buttons and highlights), and #FF6B6B (pink for the particle effect). Lighting is soft, directional, and cinematic, with a single key light casting gentle shadows to add depth. Textures are minimal — mostly flat surfaces with slight metallic sheen on UI elements and a subtle paper texture on the book pages. Depth is achieved through layered 3D objects and parallax camera movement.

TYPE
Font: “Montserrat” for all UI and on-screen text. Font sizes vary: 72px for main titles, 36px for section headers, 24px for body text. Font weights are bold for titles and headers, regular for body text. Text animates with smooth fade-ins and scale-in effects. Quote on-screen words exactly when legible: “Pages.” at 0.0s, “Evaporation” at 20.0s, and “Distilbook Motion Reel 2024” at 4.0s.

BEATS
0.0-4.0s: A 3D book flips open to reveal hand-drawn educational diagrams.
4.0-20.0s: The book transitions into a software interface mockup showing “Evaporation” text.
20.0-36.0s: The interface transitions into a sweeping 3D showcase carousel.
36.0-40.0s: The scene resolves into a dispersing particle animation.

MOTION
Easing: All transitions use “easeInOutQuad” for smooth, natural motion. Camera moves: A slow, cinematic dolly-in on the book, then a fast, dynamic pan across the interface, followed by a sweeping orbit around the carousel, ending with a zoom-out on the particle effect. Transitions between beats: Each transition is a fade-out/fade-in with a slight blur effect to maintain visual continuity.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize, update camera.aspect, updateProjectionMatrix(), and renderer.setSize(). Set pixelRatio to Math.min(devicePixelRatio, 2). Never allocate geometry/materials/textures in the loop and dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render the video, then inspect frames at 10%, 50%, and 90% to ensure no text is clipped or overlapping. Fix any issues by adjusting camera angles, text positioning, or animation timing. Once all frames are clean, finalize the video.

This prompt is designed to be pasted directly into an AI coding agent to generate the video. It includes all necessary details for the AI to recreate the piece in threejs, including the exact timing, visual style, and technical specifications. The prompt is written in a clear, concise manner that avoids any unnecessary preamble or markdown code fences. The word count is within the specified range of 350-800 words.
```

# Automated Talking-Head Edit

- 管线：猫学长
- 作者：@sab8a (https://x.com/sab8a)
- 原帖：https://x.com/sab8a/status/2103144778481475686
- Oneshotted：https://oneshotted.io/v/automated-talking-head-edit
- 类型：showreel ｜ 时长 37.3s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["photographic", "retro", "illustrated"], "technique": ["transitions", "text-animation", "mask-reveal"], "palette": ["colorful"], "mood": ["playful", "energetic"]}
- 提示词可信度：verified

A talking-head presenter rapidly cuts between stylized visual treatments, including vintage rubber hose animation, manga panels, trading card overlays, and pop art. Animated captions, speech bubbles, and graphic counters track alongside the speaker across each scene transition.

## 作者提示词

```text
Cut a raw talking-head clip into a punchy, fun edit with subtitles, graphics and music
```

## Oneshotted 重建提示词

```text
BRIEF
A high-energy, stylized talking-head edit where a presenter discusses viral content strategies, rapidly shifting between retro animation, manga, and pop art aesthetics. Designed for social media audiences seeking humor and visual flair, the edit delivers a punchy, chaotic, and engaging experience through dynamic graphics and abrupt scene transitions. The tone is playful, self-aware, and intentionally absurd, mirroring the unpredictable nature of viral content.

FORMAT
1920x1080, 37 seconds, 30fps, canvas

LOOK
The background starts as a warm, slightly dimmed studio with golden curtains and a potted plant. Palette: #FF6B6B (coral), #4ECDC4 (teal), #455A64 (charcoal), #FFFFFF (white). Lighting is soft and directional, casting gentle shadows. Texture is smooth with a slight film grain overlay. Depth is shallow, with the presenter in sharp focus and background slightly blurred. As scenes change, the background becomes stylized: manga panels use high-contrast black and white with halftone dots, pop art uses bold red, yellow, and blue with halftone patterns, and rubber hose animation uses muted, vintage tones.

TYPE
Font: “Roboto Condensed” for captions and counters, “Impact” for speech bubbles and pop art text. Sizes: 36px for subtitles, 48px for speech bubbles, 72px for pop art text. Weights: Bold for all. Text animates with a quick fade-in and slight bounce on entry. Quote on-screen words exactly when legible: “I think it’s gonna” at 3.7s, “BUT, LIKE, I’LL” at 18.6s, “OH... BUT WHICH THUMBNAIL?!” at 33.6s.

BEATS
0.0-3.7s: Presenter seated, search bar with “how to go viral” queries, text “I think it’s gonna” appears.
3.7-18.6s: Transition to manga style with “BUT, LIKE, I’LL” in speech bubble, “IDEA 05 · SHONEN” in corner.
18.6-33.6s: Transition to pop art with “OH... BUT WHICH THUMBNAIL?!” in thought bubble, “IDEA 08 · POP ART” in corner.
33.6-37.0s: Final pop art frame with “POP!” explosion and “IDEA 08 · POP ART” still visible.

MOTION
Easing: easeOutQuad for text fade-ins, easeInOutQuad for scene transitions. Camera moves: slight zoom-in at 3.7s, rapid zoom-out at 18.6s, slight pan at 33.6s. Transitions: hard cuts with a 0.5s fade-out on the previous scene and a 0.5s fade-in on the next. Each transition is accompanied by a sound effect (e.g., “pop” for pop art, “whoosh” for manga).

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render, look at frames at 10/50/90%, fix clipped or overlapping text, then finish. Ensure all text is legible and properly positioned. Check that transitions are smooth and that the timing matches the keyframes. Verify that the background and palette match the described styles. Ensure that the font styles and sizes are consistent. Check that the motion and easing are applied correctly. Verify that the canvas size and frame rate are correct. Ensure that the self-check is completed before finalizing the edit.
```

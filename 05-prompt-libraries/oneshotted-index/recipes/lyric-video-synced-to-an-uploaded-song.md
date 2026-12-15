# Lyric video synced to an uploaded song

- 管线：猫学长
- 作者：@samaote (https://x.com/samaote)
- 原帖：https://x.com/samaote/status/2103510974796124569
- Oneshotted：https://oneshotted.io/v/lyric-video-synced-to-an-uploaded-song
- 类型：kinetic-type ｜ 时长 29.6s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["kinetic-typography", "cinematic", "retro"], "technique": ["text-animation", "lighting-fx", "transitions"], "palette": ["warm", "dark"], "mood": ["dramatic", "emotional"]}
- 提示词可信度：verified

A cinematic kinetic lyric video featuring celestial imagery of glowing suns, orbital rings, and solar eclipses framed by minimalist camera HUD overlays. Animated typography shifts and scales synchronously across high-contrast luminous backgrounds and minimal graphic layouts.

## 作者提示词

```text
make a dynamic lyrics motion graphics video based on the attached music, perfectly syncing the lyrics and animation to the vocals and beat. make it feel like an incredible motion designer’s showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a cinematic, kinetic lyric video synced to a 29.6-second song, designed as a showreel for a motion designer’s résumé. It features celestial imagery — glowing suns, orbital rings, and solar eclipses — framed by minimalist camera HUD overlays. The animation is high-contrast, luminous, and dynamically synchronized with the vocals and beat, conveying a sense of cosmic grandeur and precision.

FORMAT
1920x1080, 30 seconds, 30fps, canvas

LOOK
The background transitions from a deep red-orange gradient at the start to a stark black void during the eclipse. The palette includes #8B0000 (dark red), #FFD700 (golden sun), #FFFFFF (white text), and #000000 (black void). Lighting is dramatic, with radiant sun flares and glowing edges on celestial bodies. Texture is smooth and cinematic, with depth created by layered orbital rings and atmospheric haze. The HUD overlays are minimalist, using thin white lines and small sans-serif text.

TYPE
Font: “Montserrat” for all text. Text animates with scale and position shifts synchronized to the beat. At 3.0s, “Nobody’s promised tomorrow” appears centered, with “tomorrow” slightly larger and italicized. At 14.8s, “I’d wanna be next” appears centered, with “next” slightly larger. At 26.6s, “And our time on Earth was” appears above “through,” which is bold and larger. All text is legible at the exact moment it appears.

BEATS
0.0-3.0s: Fade in from black with HUD overlays and red-orange gradient background.
3.0-14.8s: Transition to a glowing sun with orbital rings; text “Nobody’s promised tomorrow” appears and scales.
14.8-26.6s: Transition to a solar eclipse; text “I’d wanna be next” appears and scales.
26.6-30.0s: Text “And our time on Earth was through” appears with “through” bold and larger.

MOTION
Easing: Use “easeInOutQuad” for all text scale and position transitions. Camera moves: A slow zoom-out from the sun at 14.8s to reveal the eclipse at 26.6s. Transitions: Fade between scenes with a 0.5s duration. Camera HUD overlays remain static, with subtle pulsing to match the beat.

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video and inspect frames at 10%, 50%, and 90% completion. Ensure text is not clipped or overlapping. Adjust scale and position if necessary. Fix any timing mismatches between text and beat. Once verified, finalize the animation.
```

# Animated Splash Screen for a Mobile App

- 管线：青柠
- 作者：@modaalbuilder (https://x.com/modaalbuilder)
- 原帖：https://x.com/modaalbuilder/status/2103053680945868989
- Oneshotted：https://oneshotted.io/v/animated-splash-screen-for-a-mobile-app
- 类型：ui-walkthrough ｜ 时长 15s ｜ 比例 3:4 ｜ 模型 opus-5-5
- 标签：{"style": ["ui-mockup", "minimal"], "technique": ["ui-demo", "transitions", "text-animation", "mask-reveal"], "palette": ["dark", "colorful"], "mood": ["playful", "calm"]}
- 提示词可信度：verified

A mobile device mockup displays an animated app splash screen featuring a pulsing glowing orb with orbiting geometric shapes that resolves into title typography before a circle-wipe transition.

## 作者提示词

```text
build mobile app animated splash screen creation for ...
```

## Oneshotted 重建提示词

```text
BRIEF
This is a minimalist, high-contrast animated splash screen for a mobile app, designed to captivate users with a sense of modern, sleek technology. It’s intended for iPhone Duo users on Modaal, a cross-platform development tool, and evokes a feeling of anticipation and digital sophistication through its geometric transitions and pulsing light effects. The animation resolves from abstract shapes into a clean, branded title before a final wipe transition.

FORMAT
1080x1440, 15 seconds, 30fps, canvas

LOOK
The background is a solid black screen, which serves as a canvas for the glowing elements. The palette includes a warm yellow (#FFFF00) in the initial frame, transitioning to a bold red (#FF4500) in the second, and finally a stark white (#FFFFFF) against the black in the third. Lighting is entirely digital and emissive, with no external light sources; the glow emanates from the shapes themselves. Texture is smooth and glass-like, with subtle depth created by the phone’s rounded corners and slight perspective. The depth is implied through the phone’s frame and the screen’s surface, which remains flat but visually layered.

TYPE
The typography is not present in the given frames, but the animation implies a title that resolves from the geometric shapes. The font style is clean, sans-serif, likely bold and modern, with a size that fills the screen for legibility. The text animates by resolving from the geometric shapes, possibly fading in or morphing into place. The quote on-screen words are not visible in the frames, but the animation suggests a title that appears after the circle-wipe transition.

BEATS
0.0-1.5s: A glowing yellow orb pulses gently at the center of the screen.
1.5-7.5s: The orb transitions into a solid red circle, maintaining its central position.
7.5-13.5s: The red circle expands and transforms into a black circle that covers the screen, revealing a white background around its edges.
13.5-15.0s: A circle-wipe transition occurs, revealing the final title or branding.

MOTION
The easing is smooth and organic, with a slight spring effect on the pulsing orb and the expanding circle. The camera remains static, focusing on the phone’s screen. The transitions between beats are seamless, with the circle-wipe transition being the most dramatic, revealing the final title or branding.

CANVAS RULES
Size the canvas for devicePixelRatio; one requestAnimationFrame loop driven by elapsed time; clear and redraw each frame; keep state in plain objects; seeded randomness for anything that must match between renders.

SELF-CHECK
Render the animation and check the frames at 10%, 50%, and 90% of the duration. Ensure that the text is not clipped or overlapping with other elements. If any text is clipped or overlapping, adjust the animation or the text positioning. Once the text is correctly positioned and legible, finish the animation.
```

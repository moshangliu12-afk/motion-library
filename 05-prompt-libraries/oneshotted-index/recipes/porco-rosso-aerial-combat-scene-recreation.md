# Porco Rosso Aerial Combat Scene Recreation

- 管线：猫学长
- 作者：@NFT_Chen (https://x.com/NFT_Chen)
- 原帖：https://x.com/NFT_Chen/status/2103882415299350878
- Oneshotted：https://oneshotted.io/v/porco-rosso-aerial-combat-scene-recreation
- 类型：3d-scene ｜ 时长 13.9s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "cinematic", "illustrated"], "technique": ["3d-models", "camera-move", "shaders"], "palette": ["warm", "colorful"], "mood": ["dramatic", "calm"]}
- 提示词可信度：verified

A stylized 3D vintage fighter plane performs dynamic aerial maneuvers over an ocean beneath purple clouds at sunset. A third-person camera tracks the banking aircraft as text overlays mark flight maneuvers.

## 作者提示词

```text
Recreate Hayao Miyazaki's *Porco Rosso* classic aerial battle over the sunset sea using web3D: white-green-red painted fighter planes, purple cumulonimbus clouds, sea surface reflections, Studio Ghibli-style camera work, with the text 'just breathe' in the scene.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a stylized 3D recreation of a classic aerial battle scene from Hayao Miyazaki’s *Porco Rosso*, rendered in Three.js for web3D. It’s designed for fans of Studio Ghibli aesthetics and aviation enthusiasts, evoking a sense of serene, cinematic grandeur amid dynamic flight. The feeling is one of awe and tranquility — the beauty of nature and mechanical grace coexisting — underscored by the minimalist text “just breathe.”

FORMAT
1920x1080, 14 seconds, 30fps, threejs

LOOK
The background is a vast ocean under a sunset sky dominated by voluminous purple cumulonimbus clouds, rendered with soft gradients transitioning from deep violet to warm magenta. The sea surface reflects the sky with gentle ripples, using a procedural water shader with low-frequency displacement. The fighter plane is painted in white, green, and red with circular insignia, matching the original film’s palette. Lighting is soft and directional, mimicking late afternoon sun casting long shadows and warm highlights on the clouds and plane. Depth is achieved through atmospheric fog and a shallow depth of field on the plane. Textures are high-res, with the plane’s paint job using a diffuse map with specular highlights, and the clouds using a procedural noise texture with a color ramp from #8A2BE2 to #FF69B4.

TYPE
Font: “Helvetica Neue” or “Arial” — clean, sans-serif, bold. Text size: 60px for main titles, 40px for on-screen text. Text animates in with a fade-in effect (opacity transition from 0 to 1) and stays visible until the next beat. The exact text to appear at each beat is:
- At 1.4s: “NATURE BRINGS” (top center, large, bold) and “REVERSAL – RAVEN TAKES THE LEAD” (bottom center, smaller, bold).
- At 7.0s: “just breathe.” (center, medium size, bold).
- At 12.5s: “SWALLOW – SPIRAL DIVE” (bottom center, smaller, bold).

BEATS
0.0-1.4s: Plane enters frame from the top, banking left, with text “NATURE BRINGS” and “REVERSAL – RAVEN TAKES THE LEAD” appearing.
1.4-7.0s: Plane continues banking, revealing the ocean and purple clouds. Text “just breathe.” fades in at 7.0s.
7.0-12.5s: Plane performs a spiral dive, camera tilting down as it descends. Text “SWALLOW – SPIRAL DIVE” appears at 12.5s.
12.5-14.0s: Plane continues the spiral dive, camera following closely, with text “SWALLOW – SPIRAL DIVE” remaining visible.

MOTION
Camera movement is smooth and cinematic, using easing functions for all transitions. From 0.0-1.4s, the camera tracks the plane with a gentle pan and tilt. From 1.4-7.0s, the camera follows the plane’s banking motion with a slight zoom out. From 7.0-12.5s, the camera tilts down and zooms in slightly as the plane spirals. From 12.5-14.0s, the camera continues to follow the plane’s descent with a slight forward motion. Transitions between beats are seamless, using spring easing for camera movements and fade-in/fade-out for text.

THREEJS RULES
- Render only inside renderer.setAnimationLoop.
- Move objects using clock delta (e.g., position += velocity * delta).
- On resize, update camera.aspect, call camera.updateProjectionMatrix(), and renderer.setSize().
- Set pixel ratio to Math.min(devicePixelRatio, 2).
- Never allocate geometry/materials/textures in the loop.
- Dispose materials/textures when swapped.
- Textures used as screens use colorSpace = SRGBColorSpace.

SELF-CHECK
Render the scene at 10%, 50%, and 90% of the total duration. At 10%, verify that the plane is entering the frame and the text “NATURE BRINGS” is visible. At 50%, verify that the plane is banking and the text “just breathe.” is visible. At 90%, verify that the plane is in the spiral dive and the text “SWALLOW – SPIRAL DIVE” is visible. Fix any clipped or overlapping text by adjusting position or scale. Once all frames are correct, finalize the scene.
```

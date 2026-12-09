# Showreel with Blender 3D and self-made soundtrack

- 管线：猫学长
- 作者：@shneural (https://x.com/shneural)
- 原帖：https://x.com/shneural/status/2103151003272962130
- Oneshotted：https://oneshotted.io/v/showreel-with-blender-3d-and-self-made-soundtrack
- 类型：3d-scene ｜ 时长 31.8s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["kinetic-typography", "3d-render", "editorial"], "technique": ["text-animation", "3d-models", "transitions", "lighting-fx"], "palette": ["neon", "colorful"], "mood": ["energetic", "technical"]}
- 提示词可信度：verified

Dynamic motion design reel featuring high-contrast kinetic typography sequences, HUD graphics, and abstract translucent 3D shapes. Rapid transitions cut between saturated solid-color backdrops and dark layouts with glowing material renders.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
A high-impact, kinetic motion design showreel designed to showcase the creator’s mastery of typography, abstract 3D forms, and rapid visual transitions. It’s for a professional portfolio, meant to impress potential clients or employers with its bold, saturated, and dynamic aesthetic. The feeling is aggressive, modern, and visually overwhelming — a celebration of motion design’s power to command attention.

FORMAT
1920x1080, 32 seconds, 30fps, threejs. The video is structured as a rapid-fire sequence of kinetic typography and abstract 3D elements, with no static moments. The timing is precise, with each keyframe occurring at specific seconds, and transitions are abrupt and impactful.

LOOK
The background alternates between saturated solid-color backdrops — specifically, a vibrant orange (#FF5722) and a neon yellow-green (#B2FF59) — and dark, near-black layouts. Lighting is high-contrast, with glowing material renders on translucent 3D shapes that cast soft, ambient light. Textures are minimal, with a focus on clean, sharp edges and glossy surfaces. Depth is implied through layering and parallax, with 3D elements floating or rotating in front of or behind text planes.

TYPE
Font styles are bold, sans-serif, and high-contrast. Text animates with rapid, glitchy transitions and kinetic motion — often appearing as if they’re being ripped or sliced into place. The exact words that appear on-screen, when legible, are:

0.0-3.2s: “EVERY” — large, bold, black text centered on an orange background.
3.2-9.5s: “MOTION” — appears in a repeating pattern of blue and white stripes, with a single black “MOTION” centered on an orange stripe.
9.5-15.9s: “GPT 6 Astra Max” — appears in a small, gray font centered on a black background.
15.9-22.3s: “FORM. WITHOUT LIMITS.” — large, white text on the left, with a glowing, translucent 3D shape on the right.
22.3-28.6s: “ALIVE.” — large, black text centered on a neon yellow-green background, with a faint, translucent “ALIVE.” in the background.

BEATS
0.0-3.2s: A large, bold “EVERY” appears centered on an orange background, with HUD elements and text overlays.
3.2-9.5s: The screen transitions to a repeating pattern of “MOTION” in blue and white stripes, with a single black “MOTION” centered on an orange stripe.
9.5-15.9s: The screen transitions to a black background with the text “GPT 6 Astra Max” in a small, gray font.
15.9-22.3s: The screen transitions to a black background with the text “FORM. WITHOUT LIMITS.” on the left and a glowing, translucent 3D shape on the right.
22.3-28.6s: The screen transitions to a neon yellow-green background with the text “ALIVE.” centered, with a faint, translucent “ALIVE.” in the background.

MOTION
Transitions are abrupt and impactful, with no easing or springing. Camera moves are minimal, with a slight zoom or pan to frame the text or 3D elements. Transitions between beats are cut, with no fade or dissolve — the screen instantly changes to the next scene.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize, update camera.aspect, updateProjectionMatrix(), and renderer.setSize(). Set pixelRatio(Math.min(devicePixelRatio, 2)). Never allocate geometry/materials/textures in the loop and dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render the video and check the frames at 10%, 50%, and 90% of the total duration. Ensure that no text is clipped or overlapping. If any text is clipped or overlapping, adjust the positioning or scale of the elements. Once the frames are correct, finish the video.
```

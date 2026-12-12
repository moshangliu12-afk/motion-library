# Van Gogh Painting Cat-Spotting 3D Game

- 管线：猫学长
- 作者：@MandelDuck (https://x.com/MandelDuck)
- 原帖：https://x.com/MandelDuck/status/2103802923465768972
- Oneshotted：https://oneshotted.io/v/van-gogh-painting-cat-spotting-3d-game
- 类型：3d-scene ｜ 时长 33.6s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "illustrated"], "technique": ["camera-move", "3d-models", "ui-demo"], "palette": ["cool", "dark"], "mood": ["calm", "playful"]}
- 提示词可信度：verified

A first-person camera navigates a textured 3D recreation of Van Gogh's Starry Night village, walking between painted buildings to spot hidden cats. The interface tracks found felines with prompts and counter elements as the player explores the nocturnal environment.

## 作者提示词

```text
can you make a 3d game where you walk around and spot cats inside of a van gogh painting? we can start with stary night and its town
```

## Oneshotted 重建提示词

```text
BRIEF
A first-person 3D exploration game set inside Van Gogh’s Starry Night, where players walk through the painted village to find hidden cats. Designed for casual gamers seeking a whimsical, artistic experience, the game blends the surreal textures of the painting with playful discovery. The feeling is cozy, nocturnal, and slightly magical — like wandering through a dream painted by Van Gogh with a cat detective’s curiosity.

FORMAT
1920x1080, 34 seconds, 30fps, threejs

LOOK
Background: A 3D recreation of Van Gogh’s Starry Night village, with swirling blue sky, glowing yellow stars, and stylized cypress trees. Palette: Deep blues (#000080), vibrant yellows (#FFD700), and muted earth tones (#8B7D6B). Lighting: Ambient night lighting with warm, glowing windows and lanterns to contrast the cool night sky. Texture: Textured surfaces mimic Van Gogh’s brushstrokes — rough, painterly, and slightly uneven. Depth: Perspective is maintained with a first-person camera, but the environment is rendered with a painterly depth of field to enhance the artistic feel.

TYPE
Font styles: A clean, sans-serif font (like “Arial” or “Helvetica”) for UI elements, with bold weights for counters and prompts. Sizes: UI text is 24–32px for legibility. Weights: Bold for counters and prompts, regular for descriptive text. Animation: Text fades in and out with a gentle ease-in-out transition. Quote on-screen words exactly when legible: “Step into the painting”, “Cypres”, “Finding a cat in the great cypress”, “3/12”.

BEATS
0.0-3.4s: Title screen showing “Vincent’s Cats — The Starry Night 1889” with a prompt to “Step into the painting”.
3.4-16.8s: Transition to first-person view of the village, with UI showing “2/12” and “Cypres”.
16.8-30.2s: Player walks to a well, where a cat is revealed, updating the counter to “3/12”.
30.2-34.0s: Player stands at the well, cat visible, UI counter at “3/12”.

MOTION
Easing and spring words: Use “easeInOutQuad” for smooth transitions. Camera moves: First-person camera pans and walks forward with a gentle spring easing. Transitions between beats: Fade transitions with a 0.5s duration between scenes. Camera movement: Slow, deliberate walking with slight bobbing to simulate natural movement.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize update camera.aspect, updateProjectionMatrix() and renderer.setSize(). SetPixelRatio(Math.min(devicePixelRatio, 2)). Never allocate geometry/materials/textures in the loop and dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render, look at frames at 10/50/90%. Fix clipped or overlapping text, then finish. Ensure the title screen text is fully legible at 0.0s, the UI counter updates correctly at 16.8s and 30.2s, and the cat is clearly visible at 30.2s. Check that the camera transitions smoothly between beats and that the lighting and textures remain consistent throughout.
```

# Training Montage of an AI Model

- 管线：青柠
- 作者：@ishuagra02 (https://x.com/ishuagra02)
- 原帖：https://x.com/ishuagra02/status/2102788371114246177
- Oneshotted：https://oneshotted.io/v/training-montage-of-an-ai-model
- 类型：ui-walkthrough ｜ 时长 30s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "cinematic"], "technique": ["3d-models", "camera-move", "lighting-fx", "character-animation"], "palette": ["warm", "dark"], "mood": ["dramatic", "playful"]}
- 提示词可信度：verified

A 3D animated montage follows a block character training across stylized mountain temples and dojos. Dynamic camera movements track the character through shifting environments, dramatic lighting, and year-by-year progression markers.

## 作者提示词

```text
Create a 30 second animation entirely in code featuring a growth montage, inspired by Kung Fu Panda's training sequence, with the Claude mascot as the main character, showcasing it getting more capable since its initial release across its skillset, such as searching the internet, writing code, creating 3D models, and solving humanity's hardest problems, with emotionally impactful music.
```

## Oneshotted 重建提示词

```text
BRIEF
A 30-second stylized training montage showing a blocky Claude mascot progressing through martial arts-inspired environments from 2023 to 2026, visually representing its growing capabilities in 3D modeling, code writing, and problem-solving. Intended for viewers familiar with AI development, it evokes the emotional weight and epic scale of Kung Fu Panda’s training sequence, using dramatic lighting and dynamic camera work to highlight growth. The tone is aspirational, triumphant, and slightly cinematic.

FORMAT
1920x1080, 30 seconds, 30fps, other

LOOK
Backgrounds are stylized mountain temples and dojos with floating rock formations and misty atmospheres. Palette: deep purples (#4B2E63) at night, shifting to warm oranges (#FFA500) and reds (#B22234) during day scenes. Lighting is dramatic, with strong directional suns casting long shadows and volumetric fog. Textures are low-poly, blocky, and slightly pixelated to match the character’s aesthetic. Depth is created through atmospheric perspective and layered temple structures.

TYPE
Font: Sans-serif, bold, white with subtle drop shadow. Text appears at specific beats and animates with a smooth fade-in over 0.5 seconds. Text positions are fixed relative to screen edges. Exact text to appear:
- Frame 1 (0.0-3.0s): “2023” in bottom-right corner.
- Frame 2 (15.0s): “LESSON III” top-left, “Build in 3D” centered above it.
- Frame 3 (27.0s): “2026” bottom-right.

BEATS
0.0-3.0s: Establishing shot of a misty cliffside temple at dusk with stars visible, year marker “2023” in bottom-right.
3.0-15.0s: Camera pans down and forward into a 3D modeling dojo with floating pillars, year marker updates to “2025”.
15.0-27.0s: Camera moves through a traditional red gate structure into a sunlit courtyard, year marker updates to “2026”.
27.0-30.0s: Final shot holds on the central platform with the gate in frame, year marker remains “2026”.

MOTION
Camera moves use smooth easing (easeInOutQuad) for all transitions. From 0.0-3.0s, camera slowly zooms in and pans right. From 3.0-15.0s, camera moves forward with a slight upward tilt. From 15.0-27.0s, camera pushes through the gate with a spring-like bounce on entry. From 27.0-30.0s, camera holds steady with a slight pan left. Transitions between beats are seamless fades with 0.2s duration. All camera movements are time-driven and deterministic.

OTHER RULES
All animations are driven by time (t) so the result is deterministic. Animate only transform (position, scale, rotation) and opacity. Set exact size, duration, and frame rate. Use seeded randomness for particle effects and environmental details. Render to video at the end and check frames at 10%, 50%, and 90% completion.

SELF-CHECK
Render the animation. At 10% (3s), verify the year marker is visible and text is legible. At 50% (15s), verify “LESSON III” and “Build in 3D” appear correctly. At 90% (27s), verify the gate structure and “2026” are properly framed. Fix any clipped text or overlapping elements, then finish.

The animation begins with a wide shot of a misty, starlit cliffside temple at 0.0s. The camera slowly zooms in and pans right, revealing the year “2023” in the bottom-right corner. The environment is dark with deep purples (#4B2E63) and faint orange lights on distant structures. At 3.0s, the camera begins to move forward, transitioning into a 3D modeling dojo with floating pillars and a warm, orange (#FFA500) sunrise. The year marker updates to “2025” at 15.0s. The camera moves forward with a slight upward tilt, revealing “LESSON III” and “Build in 3D” text in the top-left and center respectively. At 27.0s, the camera pushes through a traditional red gate structure with intricate patterns, transitioning into a sunlit courtyard. The year marker updates to “2026” and remains visible. The camera holds steady with a slight pan left, focusing on the central platform. The lighting shifts from dusk to dawn, with strong directional sunlight casting long shadows and volumetric fog. All text animations use a smooth fade-in over 0.5 seconds. The final frame at 30.0s holds the gate structure and “2026” marker. All camera movements are time-driven with easing (easeInOutQuad) for smooth transitions. The animation is deterministic and seeded for consistency. Render to video and check frames at 10%, 50%, and 90% to ensure text is legible and no elements overlap. Fix any issues and finish.
```

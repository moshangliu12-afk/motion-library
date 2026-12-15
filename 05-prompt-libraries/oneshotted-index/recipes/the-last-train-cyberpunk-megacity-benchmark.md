# The Last Train cyberpunk megacity benchmark

- 管线：猫学长
- 作者：@builderhelmai (https://x.com/builderhelmai)
- 原帖：https://x.com/builderhelmai/status/2102740078347087940
- Oneshotted：https://oneshotted.io/v/the-last-train-cyberpunk-megacity-benchmark
- 类型：3d-scene ｜ 时长 45s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "cinematic", "neon-cyber"], "technique": ["camera-move", "3d-models", "lighting-fx"], "palette": ["dark", "cool"], "mood": ["dramatic", "technical"]}
- 提示词可信度：verified

A 3D cinematic sequence tracks a futuristic train moving along elevated tracks through a dark, rainy metropolis at night. Multiple camera cuts showcase street-level transit, a populated indoor terminal station, and an aerial pullout revealing dense illuminated skyscrapers.

## 作者提示词

```text
build a complete cyberpunk megacity inside Blender with a hero train, procedural architecture, elevated rail systems, rain, volumetric atmosphere, cinematic lighting, multiple camera setups, and a full animated sequence.
```

## Oneshotted 重建提示词

```text
BRIEF
A 45-second cinematic sequence tracking a sleek, futuristic train moving through a rain-slicked, neon-drenched cyberpunk megacity at night. Designed for AI animation agents to replicate, it evokes a gritty, immersive, high-tech urban atmosphere with a sense of scale and motion. The feeling is one of awe and isolation — the train glides through a vast, electrically lit cityscape where rain and light blur the edges of reality.

FORMAT
1920x1080, 45 seconds, 30fps, other

LOOK
Background: A dense, vertical metropolis at night, dominated by towering skyscrapers with glowing windows and neon signage. The architecture is a mix of sharp, angular structures and curved, futuristic domes. Palette: Dark grays (#2c2c2c) and blacks (#000000) form the base, contrasted with vibrant neon blues (#00f5ff), reds (#ff3333), and whites (#ffffff) from streetlights, rail signals, and building accents. Lighting: Cinematic, with volumetric fog and rain shafts illuminated by ambient city glow and focused spotlights. Texture: Wet surfaces reflect light with high gloss, while building facades have a slightly weathered, metallic sheen. Depth: Strong atmospheric perspective — foreground elements are sharp and detailed, while distant buildings fade into haze.

TYPE
Font styles: None. No on-screen text. Quote: None.

BEATS
0.0-4.5s: Train enters frame from right, moving left on elevated tracks, viewed from street-level perspective.
4.5-22.5s: Camera tracks train as it moves forward, revealing more of the elevated rail system and street-level traffic.
22.5-40.5s: Train continues forward, camera pulls back to reveal the full scale of the cityscape.
40.5-45.0s: Camera pulls out to an aerial view, showcasing the dense, illuminated skyscrapers and the train’s small scale within the urban expanse.

MOTION
0.0-4.5s: Camera begins with a low-angle street-level shot, slowly panning left to follow the train’s movement. Easing: easeOutQuad. Transition: Smooth camera pan.
4.5-22.5s: Camera moves forward along the train’s path, maintaining a tracking shot. Easing: easeInOutQuad. Transition: Smooth forward motion with slight zoom-in.
22.5-40.5s: Camera pulls back rapidly, transitioning to a wider shot that reveals the city’s scale. Easing: easeOutCubic. Transition: Smooth pullback with a slight upward tilt.
40.5-45.0s: Camera continues to pull back and tilt upward, transitioning to an aerial view. Easing: easeOutQuad. Transition: Smooth aerial pullout with a slight rotation.

OTHER RULES
Drive every animation from time: All camera movements, train motion, and lighting effects are driven by timecode to ensure deterministic output. Animate transform and opacity: Camera position, rotation, and zoom are animated using keyframes. Set exact size, duration, and frame rate: All animations are set to 1920x1080, 45 seconds, 30fps. Seeded randomness: Use a fixed seed for procedural elements like building placement and rain particle distribution. Render to video at the end and check frames at 10/50/90%: Render the final sequence and inspect frames at 10%, 50%, and 90% of the duration to ensure consistency and quality.

SELF-CHECK
Render the final sequence and inspect frames at 10%, 50%, and 90% of the duration. Verify that the train’s motion is smooth and consistent, that camera transitions are seamless, and that lighting and rain effects are properly rendered. Check for any clipped or overlapping elements — none are present in this sequence. Ensure that the color palette and lighting match the specified hex values and cinematic style. Once verified, finalize the animation.

The sequence begins with a low-angle street-level shot, capturing the train as it enters from the right and moves left. The camera pans left to follow the train, creating a sense of motion and immersion. As the train moves forward, the camera transitions to a tracking shot, maintaining a consistent distance and angle. The camera then pulls back rapidly, revealing the full scale of the cityscape. The final shot is an aerial view, showcasing the dense, illuminated skyscrapers and the train’s small scale within the urban expanse. The lighting is cinematic, with volumetric fog and rain shafts illuminated by ambient city glow and focused spotlights. The texture of the surfaces is wet and reflective, with a slightly weathered, metallic sheen on the buildings. The depth is strong, with foreground elements sharp and detailed, while distant buildings fade into haze. The sequence is designed to evoke a sense of awe and isolation, with the train gliding through a vast, electrically lit cityscape where rain and light blur the edges of reality. The animation is driven by timecode, ensuring deterministic output, and all elements are animated using keyframes. The final sequence is rendered to video and inspected at 10%, 50%, and 90% of the duration to ensure consistency and quality.
```

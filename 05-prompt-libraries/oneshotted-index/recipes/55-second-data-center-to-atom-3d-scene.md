# 55-second data center-to-atom 3D scene

- 管线：猫学长
- 作者：@Cranefomo (https://x.com/Cranefomo)
- 原帖：https://x.com/Cranefomo/status/2104223449849761837
- Oneshotted：https://oneshotted.io/v/55-second-data-center-to-atom-3d-scene
- 类型：3d-scene ｜ 时长 48.9s ｜ 比例 4:5 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "infographic"], "technique": ["camera-move", "3d-models", "text-animation"], "palette": ["dark", "warm"], "mood": ["technical", "educational"]}
- 提示词可信度：verified

A continuous 3D camera zoom plunges from the macroscopic packaging of a GPU die down into internal core logic gates and ultimately to an atomic lattice grid. On-screen metric scale indicators and explanatory data callouts update dynamically throughout the magnification.

## 作者提示词

```text
Give me a 55 second 3D scene. Camera flies into a data center, opens a rack, disassembles a GPU, zooms into the chip, passes through the transistors, lands on a single silicon atom. Scale rail on the right in meters. Labels in the client's language. Runs in a browser, one file, no dependencies.
```

## Oneshotted 重建提示词

```text
BRIEF
A 3D cinematic journey through scale, plunging from a data center rack to the atomic lattice of a Blackwell GPU. Designed for curious minds and educators, it evokes awe at technological miniaturization. The feeling is immersive, educational, and slightly surreal — like peering into a microscopic universe.

FORMAT
1080x1350, 49 seconds, 30fps, vanilla-js. No external libraries. One file. Runs in any modern browser. Uses requestAnimationFrame for animation. No layout-changing properties mid-animation. Honors prefers-reduced-motion.

LOOK
Background: dark, matte, industrial data center floor with faint grid lines. Palette: deep charcoal #1a1a1a, metallic silver #c0c0c0, warm amber #ff8c00, and soft pink #ff69b4 for highlights. Lighting: directional spotlight from top-left, casting soft shadows. Texture: smooth surfaces with subtle micro-roughness on silicon. Depth: shallow focus with depth-of-field blur on distant elements.

TYPE
Font: system sans-serif (e.g., -apple-system, BlinkMacSystemFont, sans-serif). Sizes: scale rail 14px, labels 18px, main title 24px. Weights: bold for labels, regular for scale rail. Text animation: fade-in with 0.3s ease-out, then hold. Quote on-screen words exactly when legible: “INSIDE ONE CUDA CORE” appears at 24.4s, “= 121 μm” at 44.0s.

BEATS
0.0-4.9s: camera starts at data center rack, zooms into GPU die.
4.9-24.4s: zooms into core logic gates, revealing “Multiplexer array” label.
24.4-44.0s: zooms into transistor array, showing “= 121 μm” scale.
44.0-49.0s: lands on atomic lattice, scale rail updates to “= 0.1 nm”.

MOTION
0.0-4.9s: camera moves forward with 0.5s ease-in, then 0.3s ease-out. Scale rail animates from 0.0m to 7.28cm.
4.9-24.4s: camera zooms in with 0.8s ease-in, then 0.4s ease-out. Scale rail updates to 41.1 μm.
24.4-44.0s: camera zooms further with 0.6s ease-in, then 0.3s ease-out. Scale rail updates to 121 μm.
44.0-49.0s: camera zooms into atomic lattice with 0.5s ease-in, then 0.2s ease-out. Scale rail updates to 0.1 nm.

VANILLA-JS RULES
Use requestAnimationFrame for all animations. Animate only transform and opacity. No layout-changing properties mid-animation. Honor prefers-reduced-motion via CSS. No external libraries. One file. No dependencies.

SELF-CHECK
Render the scene. At 10%, check that the scale rail and labels are visible and not clipped. At 50%, verify that “INSIDE ONE CUDA CORE” appears correctly and is readable. At 90%, ensure “= 121 μm” is legible and not overlapping. Fix any clipping or overlapping text. Then finish.

The scene begins with a wide shot of a data center rack, the camera slowly moving forward to reveal a GPU die. The scale rail on the right updates from 0.0m to 7.28cm. As the camera zooms in, the die’s surface becomes visible, with a grid of logic gates. The scale rail updates to 41.1 μm. The camera continues to zoom, revealing the internal structure of a CUDA core. The label “Multiplexer array” appears, and the scale rail updates to 121 μm. The camera zooms further, showing the transistor array. The label “= 121 μm” appears, and the scale rail updates to 0.1 nm. The camera zooms into the atomic lattice, and the scale rail updates to 0.1 nm. The scene ends with a close-up of the atomic lattice, with the scale rail and labels visible. The text “INSIDE ONE CUDA CORE” appears at 24.4s, and “= 121 μm” appears at 44.0s. The scene is immersive, educational, and slightly surreal — like peering into a microscopic universe. The camera moves smoothly, with ease-in and ease-out transitions. The scale rail updates dynamically, and the labels appear exactly when legible. The scene is rendered in vanilla-js, with no external libraries. The scene is designed for curious minds and educators, evoking awe at technological miniaturization. The scene is 49 seconds long, at 30fps, and runs in any modern browser. The scene is 1080x1350, and uses a dark, matte, industrial data center floor with faint grid lines. The palette is deep charcoal #1a1a1a, metallic silver #c0c0c0, warm amber #ff8c00, and soft pink #ff69b4 for highlights. The lighting is directional spotlight from top-left, casting soft shadows. The texture is smooth surfaces with subtle micro-roughness on silicon. The depth is shallow focus with depth-of-field blur on distant elements. The font is system sans-serif (e.g., -apple-system, BlinkMacSystemFont, sans-serif). The sizes are scale rail 14px, labels 18px, main title 24px. The weights are bold for labels, regular for scale rail. The text animation is fade-in with 0.3s ease-out, then hold. The quote on-screen words exactly when legible: “INSIDE ONE CUDA CORE” appears at 24.4s, “= 121 μm” at 44.0s. The scene is rendered with requestAnimationFrame for all animations. Animate only transform and opacity. No layout-changing properties mid-animation. Honor prefers-reduced-motion via CSS. No external libraries. One file. No dependencies. The scene is rendered in vanilla-js, with no external libraries. The scene is 49 seconds long, at 30fps, and runs in any modern browser. The scene is
```

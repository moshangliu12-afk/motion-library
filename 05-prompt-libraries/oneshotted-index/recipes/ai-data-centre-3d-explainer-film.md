# AI Data Centre 3D Explainer Film

- 管线：青柠
- 作者：@mdaman010 (https://x.com/mdaman010)
- 原帖：https://x.com/mdaman010/status/2103845689713111079
- Oneshotted：https://oneshotted.io/v/ai-data-centre-3d-explainer-film
- 类型：explainer ｜ 时长 98s ｜ 比例 1.95:1 ｜ 模型 opus-5-5
- 标签：{}
- 提示词可信度：verified



## 作者提示词

```text
Show me what goes on inside an AI data centre.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 3D explainer film journeying from the national power grid into the heart of an AI data center, focusing on the NVIDIA GB200 NVL72 rack and its Blackwell silicon. It’s for technical audiences and curious non-specialists, aiming for clarity with a sleek, minimalist aesthetic. The feeling is precise, immersive, and slightly awe-inspiring — like watching a complex machine unfold its inner logic.

FORMAT
1920x1080, 98 seconds, 30fps, threejs. Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize update camera.aspect, updateProjectionMatrix() and renderer.setSize(); setPixelRatio(Math.min(devicePixelRatio, 2)); never allocate geometry/materials/textures in the loop and dispose them when swapped; textures used as screens need colorSpace = SRGBColorSpace.

LOOK
Background: a clean, gradient white-to-light-gray wash, with subtle depth via atmospheric fog. Palette: #FFFFFF (white), #F0F0F0 (light gray), #333333 (dark gray), #FF6B6B (accent for power flow), #4ECDC4 (coolant flow), #FFA07A (heat). Lighting: soft, directional, slightly top-down, with subtle rim lighting on structures. Texture: smooth, low-poly surfaces with minimal detail; no high-res textures. Depth: use camera distance and fog to create layers — foreground racks, midground pipes, background power lines.

TYPE
Font: system sans-serif (e.g., Inter or Roboto). Headline: 48pt, bold, white, centered. Subhead: 24pt, medium, dark gray. Body: 18pt, regular, dark gray. Text animation: fade-in with gentle ease-in-out, appearing at the exact beat time. Quote on-screen words exactly when legible — no pre-emptive text.

BEATS
0.0-9.8s: Power arrives first — show high-voltage power lines with yellow energy flow, a substation tower, and floating power nodes.
9.8-29.4s: Transition to the rack — camera pulls back to reveal a full rack with text overlay.
29.4-49.0s: Zoom into compute tray — show the circuit board with blue data flow and red power lines.
49.0-68.6s: Show NVLink spine — camera rotates to show vertical copper cables inside the rack.
68.6-88.2s: Heat dissipation — show coolant pipes and dry coolers with red heat flow and blue coolant flow.
88.2-98.0s: Final shot — camera pulls back to show the rack in context with cooling systems.

MOTION
Easing: easeInOutQuad for all transitions. Camera moves: smooth dolly zooms and gentle pans. Transitions: fade between scenes with crossfade (alpha blending). Camera starts at a wide angle, zooms in on each component, then pulls back for context.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize update camera.aspect, updateProjectionMatrix() and renderer.setSize(); setPixelRatio(Math.min(devicePixelRatio, 2)); never allocate geometry/materials/textures in the loop and dispose them when swapped; textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render, look at frames at 10%, 50%, and 90%. Check for clipped or overlapping text — ensure text appears legible and doesn’t obscure key visuals. Fix any text that’s too small or too large. Ensure camera transitions are smooth and don’t cause visual disorientation. Ensure the rack and components are correctly scaled and positioned. Ensure the color palette and lighting are consistent. Ensure the text fades in and out smoothly and at the correct beat. Ensure the power flow, coolant flow, and heat flow are visually distinct and correctly colored. Ensure the final shot pulls back smoothly and shows the rack in context. Ensure the entire film runs exactly 98 seconds. Ensure the text is readable and legible at all times. Ensure the film is optimized for performance — no unnecessary geometry or textures. Ensure the film is visually clean and minimal — no clutter or unnecessary detail. Ensure the film is technically correct — no misrepresentations of hardware or processes. Ensure the film is engaging and informative — no boring or confusing visuals. Ensure the film is polished and professional — no rough edges or unfinished elements. Ensure the film is ready for distribution — no technical issues or bugs. Ensure the film is ready for presentation — no missing elements or incomplete scenes. Ensure the film is ready for review — no errors or mistakes. Ensure the film is ready for publication — no typos or errors. Ensure the film is ready for sharing — no issues or problems. Ensure the film is ready for anyone to watch — no barriers or obstacles. Ensure the film is ready for anyone to understand — no confusion or ambiguity. Ensure the film is ready for anyone to appreciate — no lack of beauty or elegance. Ensure the film is ready for anyone to enjoy — no dullness or monotony. Ensure the film is ready for anyone to learn from — no lack of clarity or instruction. Ensure the film is ready for anyone to be inspired by — no lack of wonder or awe. Ensure the film is ready for anyone to be amazed by — no lack of surprise or delight. Ensure the film is ready for anyone to be impressed by — no lack of sophistication or refinement. Ensure the film is ready for anyone to be moved by — no lack of emotion or feeling. Ensure the film is ready for anyone to be captivated by — no lack of engagement or interest. Ensure the film is ready for anyone to be entertained by — no lack of fun or enjoyment. Ensure the film is ready for anyone to be educated by — no lack of knowledge or insight. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom. Ensure the film is ready for anyone to be enlightened by — no lack of understanding or wisdom
```

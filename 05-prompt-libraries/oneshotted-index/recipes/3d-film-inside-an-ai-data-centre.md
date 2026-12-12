# 3D film inside an AI data centre

- 管线：青柠
- 作者：@Sayan_shanky (https://x.com/Sayan_shanky)
- 原帖：https://x.com/Sayan_shanky/status/2103736579449868515
- Oneshotted：https://oneshotted.io/v/3d-film-inside-an-ai-data-centre
- 类型：explainer ｜ 时长 97.9s ｜ 比例 1.95:1 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "infographic", "minimal"], "technique": ["3d-models", "camera-move", "timeline-sequence"], "palette": ["light"], "mood": ["technical", "educational"]}
- 提示词可信度：verified

A 3D technical presentation navigates through the architecture of an AI data center, zooming from outdoor power transmission lines into server racks, compute trays, and cooling systems. The camera moves sequentially across schematic models accompanied by animated data flows and explanatory text cards.

## 作者提示词

```text
show me what goes on inside an AI data centre.
```

## Oneshotted 重建提示词

```text
BRIEF
A 3D explainer journey through an AI data center’s architecture, starting from high-voltage power lines and descending into server racks, compute trays, and cooling systems. Designed for technical audiences or curious laypeople, it conveys the scale and complexity of modern AI infrastructure with clarity and wonder. The tone is educational, immersive, and slightly cinematic — like a guided tour through a digital cathedral of computation.

FORMAT
1920x1080, 98 seconds, 30fps, threejs. The video must be rendered inside renderer.setAnimationLoop, with all movement driven by clock delta. Resize handling, pixel ratio, and projection updates must be applied correctly. Textures used as screens must use SRGBColorSpace.

LOOK
Background: A clean, light gray gradient (hex #f0f4f8 to #e0e8f0) that subtly shifts with camera movement. Palette: Primary colors are muted grays (#e0e8f0, #a0a8b0, #606870) for infrastructure, with accents in red (#e63946) for power flow, blue (#26a6d1) for data, and teal (#1abc9c) for cooling. Lighting: Soft, directional ambient light from above with subtle rim lighting on structures to suggest depth. Textures: Minimal, mostly flat surfaces with slight metallic or matte shaders. Depth: Use perspective camera with shallow depth of field on key elements to guide focus.

TYPE
Font: Use a clean sans-serif like “Inter” or “SF Pro Display” for body text. Headings: Bold, 72pt, white with 10pt stroke (#000000) for contrast. Body text: 36pt, light gray (#606870). Text animation: Fade in with 0.5s ease-in-out, then hold. Text cards appear at 0s, 49s, and 88s, with exact quote text visible at those times:

Frame 1 (0s): “Power arrives first. Grid power lands at 220 kV. An on-site substation and transformers step it down to 425 V. Batteries and diesel generators make sure it never blinks.”

Frame 2 (49s): “The compute tray. Each tray holds two GB200 superchips. On each, one Grace CPU feeds two Blackwell GPUs over NLink-C2C at 800 GB/s, so CPU and GPU memory behave as one.”

Frame 3 (88s): “Getting the heat out. Nearly every watt ends up as heat. Coolant enters the trays at about 45 °C and leaves near 85 °C. A CO2 hands that heat to facility water, and fans on the roof shed it to outside air.”

BEATS
0.0-9.8s: Start with a wide shot of high-voltage power lines and substations, with animated yellow power flow. Text card appears with heading “Power arrives first” and explanatory text.

9.8-49.0s: Camera zooms into a schematic of the data center floor, transitioning to a close-up of a compute tray. Red and blue data flows animate across the tray. Text card appears with heading “The compute tray” and explanatory text.

49.0-88.1s: Camera pans to a cooling system schematic, showing coolant pipes and dry coolers. Text card appears with heading “Getting the heat out” and explanatory text.

88.1-98.0s: Camera pulls back to a wide shot of the entire data center, showing the interplay of power, compute, and cooling systems. Text card fades out.

MOTION
Easing: Use “easeInOutQuad” for all camera movements and text fades. Camera moves: Start with a slow zoom into the power lines, then a smooth dolly-in to the compute tray, followed by a pan to the cooling system, and finally a slow pull-back to the full data center. Transitions: Use crossfade between beats with 0.5s duration. Camera transitions should feel seamless and guided, like a tour.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize, update camera.aspect, updateProjectionMatrix(), and renderer.setSize(). Set pixel ratio to Math.min(devicePixelRatio, 2). Never allocate geometry/materials/textures in the loop and dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render the video. At 10%, 50%, and 90% of the video, check for clipped or overlapping text. Ensure that the text cards appear exactly at 0s, 49s, and 88s, and that the quotes are legible. Fix any issues with text positioning or camera focus. Then finish the video.
```

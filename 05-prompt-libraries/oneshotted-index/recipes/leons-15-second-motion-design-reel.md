# Leon’s 15-second motion design reel

- 管线：猫学长
- 作者：@leonabboud (https://x.com/leonabboud)
- 原帖：https://x.com/leonabboud/status/2103576084499358051
- Oneshotted：https://oneshotted.io/v/leons-15-second-motion-design-reel
- 类型：showreel ｜ 时长 15s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "infographic", "ui-mockup"], "technique": ["3d-models", "charts", "ui-demo", "transitions"], "palette": ["dark", "colorful"], "mood": ["technical", "energetic"]}
- 提示词可信度：verified

A dynamic showreel transitions across varied motion design sequences, starting with a flat expanding line into an isometric 3D wave of blocks with a reflective chrome sphere. It then cuts to animated analytical charts and percentages before demonstrating interactive UI modal controls and concluding on a pulsing centered dot.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
```

## Oneshotted 重建提示词

```text
BRIEF
A high-impact, ultra-modern motion design showreel designed to impress potential clients or employers. It showcases a motion designer’s ability to create polished, dynamic, and technically complex animations in under 15 seconds, using threejs. The feeling is sleek, confident, and slightly futuristic — like a tech demo or a premium product reveal.

FORMAT
1920x1080, 15 seconds, 30fps, threejs

LOOK
The background is a dark navy grid (hex: #0a0a1a) that fades to black in deeper areas. The palette is minimalist: a bold orange (#ff4d4d) for key elements and text, black for charts and UI elements, and a clean off-white (#f8f8f8) for the data visualization scene. Lighting is directional and cinematic, with subtle highlights on the chrome sphere and pulsing glow on the central dot. Depth is created through layered planes and perspective — especially in the isometric wave scene — with a slight parallax effect on the grid.

TYPE
Font: “Inter” or similar sans-serif, bold weights. Text animates with smooth fade-ins and scale transitions. On-screen text appears exactly when legible:

- At 1.5s: “CLAUD” (top-left, small, white, fades in)
- At 7.5s: “+312%” (large, orange, centered, scales in)
- At 7.5s: “vs. Last quarter” (smaller, gray, below +312%)
- At 7.5s: “78% RETENTION” (inside a circular gauge, orange text)
- At 7.5s: “MONTHLY REACH” (top-right, small, gray)
- At 7.5s: “J F M A M J J A S O N D” (x-axis labels, small, gray)
- At 13.5s: “CLAUD” (top-left, small, white, fades in again)

BEATS
0.0-1.5s: A single orange line expands horizontally across the screen, then begins to morph.
1.5-7.5s: The line transforms into an isometric wave of blocks, with a reflective chrome sphere rotating above it. The scene cuts to a data visualization with animated charts and percentages.
7.5-13.5s: The data scene transitions to a dark background with a pulsing orange dot at the center, surrounded by concentric rings.
13.5-15.0s: The dot pulses and fades out, leaving a final dark screen.

MOTION
Easing: All transitions use “easeInOutQuad” for smooth, natural motion. Camera moves: A slow zoom-out from the isometric wave scene to reveal the data visualization. Transitions: Hard cuts between scenes for maximum impact. The data scene uses a subtle camera pan to reveal the chart. The final scene uses a slow zoom-in on the pulsing dot.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize, update camera.aspect, updateProjectionMatrix(), and renderer.setSize(). Set pixelRatio to Math.min(devicePixelRatio, 2). Never allocate geometry/materials/textures in the loop — dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render the animation at 10%, 50%, and 90% of its duration. Check for clipped or overlapping text — especially the “+312%” and “78% RETENTION” elements. Ensure the chrome sphere’s reflection is consistent. Finally, verify that the pulsing dot’s glow is smooth and centered. Once all elements are correctly timed and positioned, finish the animation.
```

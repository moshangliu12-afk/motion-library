# Peter Gabriel-style music video with original song

- 管线：猫学长
- 作者：@DavidShulmanFL (https://x.com/DavidShulmanFL)
- 原帖：https://x.com/DavidShulmanFL/status/2103336310089842921
- Oneshotted：https://oneshotted.io/v/peter-gabriel-style-music-video-with-original-song
- 类型：kinetic-type ｜ 时长 60.1s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{}
- 提示词可信度：verified



## 作者提示词

```text
Create a 60 second music video in the style of Peter Gabriel's Sledgehammer and Big Time. But use modern references and figures. Also create the song, something sounds like it would fit on Peter Gabriel's So album.
```

## Oneshotted 重建提示词

```text
BRIEF
A kinetic, stop-motion inspired 3D animation in the style of Peter Gabriel’s “Sledgehammer” and “Big Time,” featuring a claymation-style man in a suit reacting to absurd, modern digital-age scenarios. The video is for fans of 80s progressive rock and surreal visual storytelling, evoking the same kinetic energy and satirical tone as Gabriel’s iconic videos. The feeling is playful, chaotic, and slightly dystopian, with a sense of wonder and absurdity.

FORMAT
1920x1080, 60 seconds, 30fps, threejs

LOOK
The background is a vibrant, saturated blue in Frame 1, shifting to a kaleidoscopic pattern of overlapping browser windows in pinks, yellows, and teals in Frame 2, then a solid, bright yellow in Frame 3. Frame 4 features a cardboard-like texture with painted globes and arrows, and Frame 5 has a theatrical red curtain backdrop. The palette includes #00A8E8 (blue), #FF6B6B (pink), #FFD166 (yellow), #FFB300 (orange), #E63946 (red), #264653 (dark blue). Lighting is bright and even, with a slight vignette to focus attention on the central figure. Textures are matte and slightly rough, mimicking clay, with depth created by layering and perspective.

TYPE
Font: “Courier New” for on-screen text, bold, 72pt, centered. Text animates with a slow fade-in and a slight bounce on the Y-axis. Quote on-screen words exactly when legible: “Like” appears at 0.0s, “Follow” at 18.0s, “Share” at 30.1s, “Comment” at 42.1s, “Subscribe” at 54.1s.

BEATS
0.0-6.0s: A claymation-style man in a suit appears against a blue background with floating emojis and social media icons.
6.0-18.0s: The man is framed within a circular portal made of overlapping browser windows.
18.0-30.1s: The man walks across a yellow background with anthropomorphic tech items.
30.1-42.1s: The man is shown riding a cardboard ramp with arrows pointing down, flanked by globes.
42.1-54.1s: The man stands on a stage with theatrical lighting, surrounded by tech-themed characters.
54.1-60.1s: The man raises his arms as the stage lights dim and the screen fades to black.

MOTION
Camera moves with a slow, smooth pan and zoom to follow the man’s movements. Transitions between beats are seamless, with a slight fade or dissolve. Motion uses easing functions like “easeInOutQuad” and “spring” for smooth, bouncy movements. The camera angle shifts slightly to emphasize the man’s reactions and the absurdity of the scenes.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize, update camera.aspect, updateProjectionMatrix(), and renderer.setSize(). Set pixelRatio to Math.min(devicePixelRatio, 2). Never allocate geometry/materials/textures in the loop and dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render the video and check frames at 10%, 50%, and 90% of the total duration. Ensure that text is not clipped or overlapping and that the man’s movements are smooth and consistent. Fix any issues with depth or lighting, then finish the production.
```

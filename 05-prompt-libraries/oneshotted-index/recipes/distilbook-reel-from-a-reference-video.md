# Distilbook reel from a reference video

- 管线：猫学长
- 作者：@ajith_io (https://x.com/ajith_io)
- 原帖：https://x.com/ajith_io/status/2103541149709615243
- Oneshotted：https://oneshotted.io/v/distilbook-reel-from-a-reference-video
- 类型：showreel ｜ 时长 32s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["hand-drawn", "illustrated", "flat-2d"], "technique": ["transitions", "text-animation", "particles"], "palette": ["colorful", "light"], "mood": ["playful", "educational"]}
- 提示词可信度：verified

Hand-drawn animation demonstrates transforming text into video, moving through colorful film strips, particle clouds, and a plant illustration player.

## 作者提示词

```text
Take reference from the given video (download it) and use the same visual style.
and Research about Distilbook. Make a dynamic 30-second motion graphics video on Distilbook that shows what an incredible motion designer you are. like it's your showreel - Go all out.
One thing to keep in mind: it should be cool as fck.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a high-energy, hand-drawn motion graphics showreel showcasing DistilBook’s ability to transform static text into dynamic video. It’s designed for motion designers and tech-savvy creatives to witness the power of code-driven animation, blending whimsical illustration with kinetic energy. The feeling is playful, inventive, and slightly chaotic—like a digital sketchbook exploding with motion.

FORMAT
1920x1080, 32 seconds, 30fps, canvas

LOOK
The background is a textured, off-white parchment with faint pencil sketch lines radiating outward, giving a sense of motion and depth. The palette is dominated by soft pastels: #f5f5f5 for the base, #8a2be2 for the sky gradient in Frame 2, and #d3d3d3 for the subtle grid lines. Lighting is flat but directional, with soft shadows implied by the sketch lines. Texture is hand-drawn, with visible brush strokes and ink-like imperfections. Depth is created by layering elements: the text is always on top, the particle clouds float in mid-air, and the plant illustration is grounded.

TYPE
Font: “Comic Sans MS” for the main text, “Arial” for the DistilBook logo. Text sizes: “DistilBook” is 60px, “turn this into a video” is 40px. Text animates with a bounce-in effect, appearing pixel by pixel. The exact quote “turn this into a video” appears at 0.0s and remains visible until 3.2s. The plant illustration text appears at 28.8s.

BEATS
0.0-3.2s: A hand-drawn illustration of a document with a red starburst on the left, connected by an arrow to the text “turn this into a video.” The DistilBook logo appears at the top.
3.2-16.0s: The scene transitions to a sky gradient with a cloud of floating letters that drift and swirl.
16.0-28.8s: The scene transitions back to the document illustration, now showing a plant growing from the ground, with water droplets falling.
28.8-32.0s: The plant illustration remains, with the text “turn this into a video” appearing again.

MOTION
The camera remains static, but the elements move with spring easing. The text appears with a bounce-in effect, and the particles drift with a slow, floating motion. Transitions between beats are smooth, with a fade-in and fade-out effect for the background. The plant illustration grows with a slow, organic motion.

CANVAS RULES
Size the canvas for devicePixelRatio. Use one requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Use seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video and check the frames at 10%, 50%, and 90%. Ensure that the text is not clipped or overlapping. Fix any issues with the text placement or animation. Once the text is properly positioned and animated, finish the video.
```

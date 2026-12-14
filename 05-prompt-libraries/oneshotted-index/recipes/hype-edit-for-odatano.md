# Hype edit for ODATANO

- 管线：猫学长
- 作者：@maxalexweber (https://x.com/maxalexweber)
- 原帖：https://x.com/maxalexweber/status/2103118009535459784
- Oneshotted：https://oneshotted.io/v/hype-edit-for-odatano
- 类型：showreel ｜ 时长 18s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["kinetic-typography", "minimal"], "technique": ["particles", "text-animation", "timeline-sequence"], "palette": ["dark", "cool"], "mood": ["energetic", "technical"]}
- 提示词可信度：verified

Bold text and circular brand logos rapidly transition in sequence against a forward-streaking starfield background. Subtle numbering and interface accents track through an ecosystem product list before resolving on the final brand title.

## 作者提示词

```text
Make a ODATANO edit that goes hard
```

## Oneshotted 重建提示词

```text
BRIEF
This is a high-energy, tech-forward showreel edit for ODATANO, designed to showcase its ecosystem with rapid, bold transitions against a cosmic starfield. It’s for viewers who appreciate sleek, modern branding and fast-paced digital motion. The feeling is aggressive, confident, and futuristic — like a digital launch sequence for a next-gen platform.

FORMAT
1920x1080, 18 seconds, 30fps, canvas

LOOK
The background is a dark navy blue starfield with streaking white and light-blue motion lines that accelerate forward, creating a sense of high-speed travel. The palette is dominated by #000000 (black), #0000FF (blue), #FFFFFF (white), and #00A0FF (light blue). Lighting is high-contrast, with sharp, clean edges and a slight glow on text elements. Texture is smooth and digital, with no grain or noise. Depth is created by layering text and logos at different focal planes, with the starfield appearing infinitely far behind.

TYPE
Font: Bold, sans-serif (e.g., “Bebas Neue” or “Impact”) for all main text. Text animates with a “pop-in” or “zoom-in” effect, appearing fully legible at the beat mark. Font sizes are large and dominant — 140pt for main titles, 40pt for subtext. Text weights are bold. Quote on-screen words exactly when legible:

Beat 1 (1.8s): “SAP” in large white text, with “01 / ENTERPRISE” below in smaller white text.
Beat 2 (9.0s): “NIGHTPASS” in large white text with a blue gradient, preceded by a circular logo. “03” appears as a large, semi-transparent overlay behind the text.
Beat 3 (16.2s): “ODATANO” in large white text with a blue gradient, with “ODATA FOR CARDANO & MIDNIGHT” below in smaller white text. “odatano.dev” appears below that in even smaller white text.

BEATS
0.0-1.8s: Black screen with a faint starfield background, preparing for the first brand reveal.
1.8-9.0s: SAP logo and text appear with a forward-streaking starfield background. “01 / ENTERPRISE” appears below.
9.0-16.2s: Transition to NIGHTPASS with a large “03” overlay. The circular logo appears to the left of “NIGHTPASS”.
16.2-18.0s: Final reveal of ODATANO with its logo and tagline. “odatano.dev” appears below.

MOTION
Easing: Use “easeOutQuad” for text fade-ins and “spring” for logo reveals. Camera moves with a forward-streaking motion, accelerating as the scene progresses. Transitions between beats are sharp cuts with a slight “zoom” effect to maintain momentum. The starfield streaks continuously, creating a sense of constant forward motion.

CANVAS RULES
Size the canvas for devicePixelRatio. Use one requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Use seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video at 10%, 50%, and 90% of the timeline. Check for clipped or overlapping text. Ensure that “SAP”, “NIGHTPASS”, and “ODATANO” are fully legible at their respective beat marks. Adjust text positioning if necessary to avoid overlap. Fix any motion artifacts or timing mismatches. Once all frames are verified, finish the edit.
```

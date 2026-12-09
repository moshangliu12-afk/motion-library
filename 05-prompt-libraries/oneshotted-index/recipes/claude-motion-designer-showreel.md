# Claude motion designer showreel

- 管线：猫学长
- 作者：@himanshutwtxs (https://x.com/himanshutwtxs)
- 原帖：https://x.com/himanshutwtxs/status/2103495232637882858
- Oneshotted：https://oneshotted.io/v/claude-motion-designer-showreel
- 类型：showreel ｜ 时长 15s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["kinetic-typography", "infographic", "minimal"], "technique": ["text-animation", "timeline-sequence", "charts", "physics"], "palette": ["cool", "light"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

Educational sequence demonstrates core animation principles like squash, stretch, and easing curves using bouncing shapes, graphs, and dynamic typography. Fast-paced cuts track across timeline markers with kinetic type reveals against alternating light and dark minimal backgrounds.

## 作者提示词

```text
make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out
```

## Oneshotted 重建提示词

```text
BRIEF
This is a high-energy, educational motion graphics showreel designed to demonstrate core animation principles like squash and stretch, easing curves, and kinetic typography. It’s for a motion designer’s résumé or portfolio, showcasing technical skill and visual flair through fast-paced, dynamic visuals. The feeling is exhilarating, precise, and slightly playful — like a masterclass in motion design that’s also a thrilling visual ride.

FORMAT
1920x1080, 15 seconds, 30fps, canvas

LOOK
The background alternates between clean, minimalist white and dark gray. The palette includes bright blue (#007BFF) for key animation elements, bold black (#000000) for text and shapes, and muted gray (#F8F9FA) for backgrounds and secondary elements. Lighting is flat and studio-like, with no shadows or depth cues — everything is crisp and graphically clean. Texture is nonexistent; it’s purely digital and vector-based. Depth is implied through layering and motion, not perspective.

TYPE
Font: Bold, sans-serif (like Impact or Helvetica Bold). Text sizes vary: “squash!” is small and red; “slow in, slow out” is medium blue; “ease in-out ✓” is blue; “linear = robotic” is red; “MOTION DESIGN CLAUDE.” is large, black, and centered. Text animates with kinetic reveals: letters pop into view, scale, and rotate. “MOTION DESIGN CLAUDE.” appears at 13.5s with a slight 3D perspective and a blue dot trailing the last letter. All text appears exactly when legible, with no fade-ins or delays.

BEATS
0.0-1.5s: White background with a horizontal timeline. A blue circle bounces down, squashing and stretching as it hits the timeline. Dotted arcs and text labels (“squash!” and “slow in, slow out”) appear.
1.5-7.5s: Transition to a graph showing position vs. time. A blue curve animates from linear to ease-in-out. Text labels (“linear = robotic” and “ease in-out ✓”) appear. Below, shapes animate along an easing curve.
7.5-13.5s: Background switches to dark gray. The graph fades out. Text “MOTION DESIGN CLAUDE.” animates in with kinetic reveals and 3D perspective.
13.5-15.0s: The text “MOTION DESIGN CLAUDE.” holds. A blue dot trails the last letter. The timeline remains visible at the bottom.

MOTION
Easing: “slow in, slow out” uses ease-in-out. “ease in-out ✓” uses ease-in-out. “linear = robotic” uses linear. “squash!” uses spring. Camera moves: fast cuts between beats, with no camera movement within beats. Transitions: abrupt cuts between beats, with no fade or dissolve. Motion is fast and kinetic — shapes bounce, text reveals, and graphs animate with urgency.

CANVAS RULES
Size the canvas for devicePixelRatio. One requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Seeded randomness for anything that must match between renders.

SELF-CHECK
Render the video. At 10%, check that the bouncing circle doesn’t clip or overlap the timeline. At 50%, check that the graph and easing curve are aligned and readable. At 90%, check that “MOTION DESIGN CLAUDE.” is fully visible and the blue dot trails correctly. Fix any clipping or overlapping text. Then finish.
```

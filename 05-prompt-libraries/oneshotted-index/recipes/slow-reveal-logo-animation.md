# Slow-reveal logo animation

- 管线：猫学长
- 作者：@tdinh_me (https://x.com/tdinh_me)
- 原帖：https://x.com/tdinh_me/status/2103704250329301409
- Oneshotted：https://oneshotted.io/v/slow-reveal-logo-animation
- 类型：logo-reveal ｜ 时长 21s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["minimal", "line-art"], "technique": ["transitions", "text-animation", "morph"], "palette": ["dark", "colorful"], "mood": ["technical", "premium"]}
- 提示词可信度：verified

Geometric facets assemble inside a wireframe brain structure to form a low-poly icon over a dark backdrop. The completed app icon shifts to reveal the brand title and tagline text.

## 作者提示词

```text
Create an impressive motion design video of a slow-reveal transition that assembles and eventually reveals the TypingMind logo.
```

## Oneshotted 重建提示词

```text
BRIEF
A low-poly, geometric logo animation where facets assemble inside a wireframe brain structure to reveal the TypingMind app icon. Designed for a tech-focused audience, it conveys precision, intelligence, and modern design through a slow, satisfying reveal. The feeling is sleek, cerebral, and subtly confident — like a digital mind coming online.

FORMAT
1920x1080, 21 seconds, 30fps, other

LOOK
Background: A deep, dark navy (#0a0a1a) with a subtle radial gradient that lightens slightly toward the center. Palette: White (#ffffff) for the wireframe and text; accents of coral (#ff6b6b), mustard (#d4a017), and slate blue (#2c3e50) for the geometric facets. Lighting: Cool, directional, with soft glows on facets as they assemble. Texture: Smooth, glass-like facets with slight surface reflections. Depth: The wireframe brain is slightly recessed, with facets floating forward in layers.

TYPE
Font: “Montserrat” for “TypingMind” — bold, 120pt, white, centered. “The best frontend for LLMs” — regular, 40pt, white, centered below. Text animates in with a subtle fade-in and slide-up motion. “TypingMind” appears at 18.9s, fully legible. “The best frontend for LLMs” appears at 18.9s, fully legible.

BEATS
0.0-2.1s: A wireframe brain structure begins to form in the center, composed of white lines and dots on a dark background.
2.1-10.5s: Geometric facets (triangles and quadrilaterals in coral, mustard, and slate blue) begin to assemble within the wireframe, rotating and sliding into place.
10.5-18.9s: The facets complete the low-poly icon shape, and the wireframe dissolves into a soft glow.
18.9-21.0s: The completed icon shifts left to reveal the brand title “TypingMind” and tagline “The best frontend for LLMs” to the right.

MOTION
Easing: All movements use “ease-in-out” for smooth transitions. Camera: Starts with a static center view, then subtly zooms out slightly as the logo completes. Transitions: Between beats, use a “fade-out” for the wireframe and “fade-in” for the facets. When the icon completes, use a “slide” transition to reveal the text.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform (position, scale, rotation) and opacity. Set the exact size, duration, and frame rate. Use seeded randomness for facet placement and color variation. Render to video at the end and check frames at 10%, 50%, and 90% completion.

SELF-CHECK
Render the animation. At 10% (2.1s), verify the wireframe brain is fully formed. At 50% (10.5s), ensure facets are correctly assembled and colored. At 90% (18.9s), confirm the icon is complete and text is positioned correctly. Fix any clipped or overlapping text, then finish.
```

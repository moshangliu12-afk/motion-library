# An animated cocktail recipe

- 管线：青柠
- 作者：@Ror_Fly (https://x.com/Ror_Fly)
- 原帖：https://x.com/Ror_Fly/status/2102853258582880547
- Oneshotted：https://oneshotted.io/v/an-animated-cocktail-recipe
- 类型：explainer ｜ 时长 30s ｜ 比例 1:1 ｜ 模型 opus-5-5
- 标签：{"style": ["illustrated", "hand-drawn", "infographic"], "technique": ["timeline-sequence", "text-animation"], "palette": ["light", "warm"], "mood": ["educational", "playful"]}
- 提示词可信度：verified

A 2D illustrated cocktail recipe animation shows the step-by-step assembly of a Negroni with liquid filling an ice glass. Animated measurement cards and a step progress bar track each ingredient pouring in until the garnish is added.

## 作者提示词

```text
We're going to try a little test. Do you think you could render a recipe motion graphic animation using javascript or html (w/e you think will produce the best) to show the full recipe from start to finish (empty glass to completed cocktail) - Explainer video style - Showing the recipe ingreidents + measurements as they're going into the cup. Should be a 30s video.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 30-second explainer animation showing the step-by-step assembly of a Negroni cocktail, rendered in a 2D illustrated style. It’s designed for social media or educational platforms, aiming to be visually engaging and easy to follow. The tone is playful and instructional, with a focus on clear visual cues and on-screen text to guide the viewer through each ingredient addition and final garnish.

FORMAT
1080x1080 pixels, 30 seconds duration, 30 frames per second, rendered using the HTML5 Canvas API.

LOOK
The background is a clean, off-white cream color (#f8f5f0). The illustration style is minimalist and hand-drawn, with thin black outlines and flat color fills. The palette is dominated by reds (#e64a4a for the title and ingredient labels), blues (#d0e8f7 for the glass), and muted yellows (#f2c94c for the garnish). Lighting is flat and even, with no shadows or gradients, giving it a clean, digital illustration feel. Depth is implied through layering — the glass and liquid appear in front of the background, and the progress bar sits below the glass. The texture is smooth and vector-like, with no pixelation or noise.

TYPE
The main title “NEGRONI” is bold, uppercase, with a rounded sans-serif font (like “Bebas Neue” or “Impact”), size 80px, centered at the top. Subtext “equal parts • stirred • on the rocks” is smaller (24px), light gray (#a0a0a0), and centered below the title. Ingredient labels (e.g., “1 OZ CAMPARI”) use a bold, rounded sans-serif (size 48px), with red (#e64a4a) for the measurement and black for the name. The progress bar uses small, circular icons (20px) with red checkmarks for completed steps. Text animates in with a fade-in effect (opacity from 0 to 1) and slight scale-up (1.0 to 1.1) for emphasis. On-screen words like “CIN CIN!” appear in a playful, slightly italicized font (size 40px) with a bounce animation.

BEATS
0.0-3.0s: Title “NEGRONI” appears centered, with two faint vertical lines animating down from the top like a loading bar.
3.0-15.0s: The glass appears with ice cubes, and the progress bar shows “STEP 3 OF 6” with “1 OZ CAMPARI” and a red progress bar filling to 1.0 oz.
15.0-27.0s: The glass fills with red liquid (vermouth), and the progress bar updates to “STEP 5 OF 6” with “VERMOUTH” and a red bar filling to 2.0 oz.
27.0-30.0s: A garnish (orange peel) appears on the rim, and the text “CIN CIN!” appears with a bounce animation.

MOTION
The camera remains static throughout. Transitions are smooth fades and scale animations. The liquid fills the glass with a gentle “pour” motion — the liquid rises from the bottom with a slight ripple effect. The progress bar animates with a smooth easing (easeInOutQuad) as each step completes. The “CIN CIN!” text bounces with a spring effect (spring(0.3, 10)) for emphasis. All animations use easing functions for natural motion — no abrupt jumps.

CANVAS RULES
Set canvas size to 1080x1080 pixels scaled by devicePixelRatio. Use one requestAnimationFrame loop driven by elapsed time (0 to 30 seconds). Clear and redraw each frame. Keep state in plain objects: glass state, progress bar state, text state. Use seeded randomness for any dynamic elements (e.g., liquid ripple patterns) to ensure consistent rendering across frames.

SELF-CHECK
Render the animation at 10%, 50%, and 90% of the timeline. At 10% (3s), verify that the title appears and the two lines animate down. At 50% (15s), check that the glass has ice, the progress bar shows “STEP 3 OF 6,” and the “1 OZ CAMPARI” label is legible. At 90% (27s), confirm that the glass is filled with red liquid, the progress bar shows “STEP 5 OF 6,” and the “VERMOUTH” label is visible. Finally, at 100% (30s), ensure the garnish appears and “CIN CIN!” is visible with a bounce animation. Fix any clipped text or overlapping elements before finalizing.
```

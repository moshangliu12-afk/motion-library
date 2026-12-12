# 15-second account intro from a logo

- 管线：猫学长
- 作者：@fire_ozgur (https://x.com/fire_ozgur)
- 原帖：https://x.com/fire_ozgur/status/2103459971174130104
- Oneshotted：https://oneshotted.io/v/15-second-account-intro-from-a-logo
- 类型：logo-reveal ｜ 时长 15s ｜ 比例 4:5 ｜ 模型 opus-5-5
- 标签：{"style": ["kinetic-typography", "infographic", "ui-mockup"], "technique": ["text-animation", "charts", "transitions"], "palette": ["dark"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

Kinetic typography and minimalist financial data graphics animate across a dark screen to promote an investment account. Sequences transition through animated growth charts, a FIRE acronym breakdown, and an ending social media profile card.

## 作者提示词

```text
Ne kadar iyi bir grafik tasarımcısı olduğunu bilmek istiyorum. Bana bunu kanıtlamak için 15 saniyelik bir hareketli grafik videosu hazırlamanı istiyorum. Benim hesabımla ilgili bir tanıtım yapmanı istiyorum. Logo'mu ve  X'te kapak resmimi paylaşıyorum, bunları da kullan.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 15-second kinetic typography and minimalist financial data animation promoting an investment account called “Finansal Özgür.” It’s designed for a Turkish-speaking audience interested in financial independence, specifically targeting early retirement (FIRE) concepts. The feeling is confident, data-driven, and empowering — using bold visuals and clear financial metaphors to convey that financial freedom is achievable through strategic, long-term investing.

FORMAT
1080x1350 pixels, 15 seconds long, 30 frames per second, created using the Canvas API. The animation must be self-contained within a single requestAnimationFrame loop, with state managed in plain objects and devicePixelRatio applied for crisp rendering.

LOOK
The background is a solid, deep charcoal black (#121212). The palette is minimalist and high-contrast: bright yellow (#FFD700) for key text and highlights, crisp white (#FFFFFF) for secondary text, and a warm orange (#FF6B00) for the FIRE acronym. Lighting is flat and digital, with no texture or depth — it’s a clean, modern UI. All elements are centered and layered for clarity.

TYPE
Fonts are clean, sans-serif, and bold. Text animates with kinetic typography: words appear, scale, and fade with smooth transitions. The exact on-screen text must appear as follows:
- Frame 1 (1.5s): “65 YAŞINDA EMEKLI OLMAK” is struck through with red lines, then “ZORUNDA DEĞİLSİN” appears below in large white and yellow.
- Frame 2 (7.5s): “ZAMANIN GÜCÜ” appears in yellow, then “BİLEŞİK GETİRİ” in white. The “x2,7” multiplier appears in yellow above the graph.
- Frame 3 (13.5s): “BİRLİKTE YÜRÜYELİM” appears in yellow. “FIRE” is large and orange. The social media card includes “Finansal Özgür” and hashtags in white.

BEATS
0.0-1.5s: A dark screen with the logo “FINANSAL ÖZGÜR” in the top-left corner, small and white.
1.5-7.5s: The first frame appears — “65 YAŞINDA EMEKLI OLMAK” is struck through with red lines, then “ZORUNDA DEĞİLSİN” appears below in large white and yellow.
7.5-13.5s: The second frame appears — “ZAMANIN GÜCÜ” and “BİLEŞİK GETİRİ” appear with a growth chart and “x2,7” multiplier.
13.5-15.0s: The third frame appears — “BİRLİKTE YÜRÜYELİM” and the social media card with “FIRE” and hashtags.

MOTION
All transitions are smooth and fade-based. Text elements animate in with a slight spring easing for impact, then fade out with a gentle ease-out. The camera remains static — no panning or zooming. Transitions between beats are seamless fades or dissolve effects.

CANVAS RULES
- Set canvas size to 1080x1350, scaled by devicePixelRatio.
- Use a single requestAnimationFrame loop driven by elapsed time.
- Clear and redraw each frame.
- Keep state in plain objects (e.g., currentFrame, textElements, animationState).
- Use seeded randomness for any elements that must match between renders (e.g., text position or color variations).

SELF-CHECK
Render the animation at 10%, 50%, and 90% of its duration. Check for clipped or overlapping text. Ensure that all text appears exactly as specified and that transitions are smooth. Fix any issues with text alignment or timing before finalizing.

The animation begins with a dark screen featuring the “FINANSAL ÖZGÜR” logo in the top-left corner. At 1.5 seconds, the first frame appears — “65 YAŞINDA EMEKLI OLMAK” is struck through with red lines, then “ZORUNDA DEĞİLSİN” appears below in large white and yellow. The text animates in with a slight spring easing, then fades out with a gentle ease-out. At 7.5 seconds, the second frame appears — “ZAMANIN GÜCÜ” and “BİLEŞİK GETİRİ” appear with a growth chart and “x2,7” multiplier. The text animates in with a slight spring easing, then fades out with a gentle ease-out. At 13.5 seconds, the third frame appears — “BİRLİKTE YÜRÜYELİM” and the social media card with “FIRE” and hashtags. The text animates in with a slight spring easing, then fades out with a gentle ease-out. The animation ends at 15 seconds with the social media card fully visible. The background remains a solid, deep charcoal black throughout. The palette is minimalist and high-contrast: bright yellow for key text and highlights, crisp white for secondary text, and a warm orange for the FIRE acronym. Lighting is flat and digital, with no texture or depth — it’s a clean, modern UI. All elements are centered and layered for clarity. The animation is self-contained within a single requestAnimationFrame loop, with state managed in plain objects and devicePixelRatio applied for crisp rendering.
```

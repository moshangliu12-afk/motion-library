# Four seasons outside a train window

- 管线：猫学长
- 作者：@itsolelehmann (https://x.com/itsolelehmann)
- 原帖：https://x.com/itsolelehmann/status/2103124033365762215
- Oneshotted：https://oneshotted.io/v/four-seasons-outside-a-train-window
- 类型：showreel ｜ 时长 30s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["illustrated", "flat-2d", "retro"], "technique": ["parallax", "particles", "transitions"], "palette": ["pastel", "colorful"], "mood": ["calm"]}
- 提示词可信度：verified

A static interior view of a train car frames an outdoor landscape transitioning through spring, summer, fall, and winter. The rural backdrop scrolls horizontally with layered parallax while seasonal weather particles drift across the window.

## 作者提示词

```text
4 seasons passing outside a train window, a cozy carriage, a cup of coffee on the table, Grand Budapest Hotel style
```

## Oneshotted 重建提示词

```text
BRIEF
A 30-second animated film showing the four seasons passing by a train window, viewed from a cozy, stylized carriage interior. The scene evokes the whimsical, pastel-toned aesthetic of The Grand Budapest Hotel, with a stationary camera framing a scrolling rural landscape. The feeling is serene, nostalgic, and slightly surreal — like a dreamy travelogue where time moves in slow motion through changing weather and foliage.

FORMAT
1920x1080, 30 seconds, 30fps, canvas

LOOK
The interior is a warm, pastel pink carriage with deep purple velvet curtains trimmed with gold tassels. The window frame is ornate, with a scalloped valance. On the table, a white lace-clothed surface holds a cup of coffee with steam rising, flanked by two identical pink-shaded lamps with brass bases. The background outside scrolls horizontally with layered parallax: foreground trees, midground fields and houses, and distant snow-capped mountains. The palette is soft and stylized: #e6a8d6 (pink walls), #6c3d96 (purple curtains), #f9f9f9 (window frame), #f5f5f5 (tablecloth), #d4a017 (lamp shades), #4a4a4a (tree trunks), #8bc34a (spring foliage), #ff9800 (autumn leaves), #ffffff (snow). Lighting is flat and even, with no shadows — the style is hand-drawn animation with clean outlines and solid fills. Depth is achieved through parallax scrolling: foreground trees move fastest, midground slower, background mountains slowest. Weather particles drift across the window: raindrops in spring, leaves in autumn, snowflakes in winter.

TYPE
No on-screen text. The animation is purely visual.

BEATS
0.0-3.0s: Spring view — green trees, soft rain, distant castle with pink walls.
3.0-15.0s: Summer to Autumn transition — trees turn orange and red, leaves fall, sky brightens.
15.0-27.0s: Winter view — snow covers the ground, trees bare, snowflakes fall.
27.0-30.0s: Final winter frame — snow continues, steam from coffee rises.

MOTION
All motion is horizontal parallax scrolling. The camera remains static. Transitions between seasons are smooth, with easing applied to the scrolling speed and particle movement. Spring rain falls gently with a slight spring easing. Autumn leaves drift with a soft bounce. Winter snowflakes fall with a slow, continuous motion. The coffee steam rises with a gentle, continuous upward motion. No cuts or scene changes — the transition is seamless through animation.

CANVAS RULES
Size the canvas to devicePixelRatio for crisp rendering. Use one requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects: windowPosition, season, particleData, lampState, coffeeSteam. Use seeded randomness for particle spawn positions and speeds to ensure consistent animation across renders.

SELF-CHECK
Render the animation at 10%, 50%, and 90% of the timeline. At 10% (0.0-3.0s), check that the spring view is correctly rendered with rain and green trees. At 50% (15.0-27.0s), verify that the autumn leaves fall correctly and the winter snow is visible. At 90% (27.0-30.0s), ensure the coffee steam rises and the snow continues. Check that no text is clipped or overlapping — there is no text. Fix any visual inconsistencies, then finish.
```

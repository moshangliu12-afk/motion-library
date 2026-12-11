# Manim Lesson on Derivatives

- 管线：青柠
- 作者：@LinearUncle (https://x.com/LinearUncle)
- 原帖：https://x.com/LinearUncle/status/2103128559174971663
- Oneshotted：https://oneshotted.io/v/manim-lesson-on-derivatives
- 类型：explainer ｜ 时长 457s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["infographic", "minimal", "flat-2d"], "technique": ["charts", "text-animation", "transitions"], "palette": ["dark"], "mood": ["educational", "technical"]}
- 提示词可信度：verified

2D animated mathematical graphs, plots, and formula derivations illustrate the concept of derivatives on a dark background. Elements like moving tangent lines, coordinate curves, and algebraic text appear sequentially to demonstrate limits and instantaneous rate of change.

## 作者提示词

```text
请用Manim给我制作一个导数概念学习的视频，要求通俗易懂，并且有例子，引人思考。配音使用edge-tts```
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 457-second Manim explainer video teaching the core concept of derivatives using a car’s motion along a number line as an intuitive example. It’s designed for high school or early university students who want to grasp the idea of instantaneous rate of change without getting lost in abstract calculus. The video uses a dark, clean aesthetic with clear animations to make the abstract idea of limits and slopes feel tangible and thought-provoking.

FORMAT
1920x1080, 457 seconds, 30fps, manim

LOOK
The background is a solid, dark navy blue (#0A0A1A). The palette is minimalist, using bright cyan (#00FFFF) for key formulas and titles, white (#FFFFFF) for most text, and a soft green (#4CAF50) for final results and transitions. Lighting is flat and even, with no textures or depth—everything is 2D and precisely positioned. The visual style is clean, academic, and focused on clarity.

TYPE
All text uses a sans-serif font (like “Arial” or “Open Sans”) with clear, bold weights. Titles are large (size 60) and centered. Formulas are rendered with LaTeX, using a size 40 font. Text animates with smooth FadeIn, Write, or Transform. Key phrases like “当 h→0 时” and “只剩下 2x!” appear exactly when legible, with a slight delay after the animation to ensure readability.

BEATS
0.0-45.7s: Show the title “第一步：平均速度” and the formula “s = t²” with a car on a number line.
45.7-228.5s: Transition to “例子：f(x) = x² 的导数” and animate the limit derivation step-by-step.
228.5-411.3s: Display “一分钟回顾” with three bullet points summarizing the core ideas.
411.3-457.0s: Fade out all text and leave the screen dark with a final “导数 = 瞬时变化率” message.

MOTION
All animations use smooth easing (e.g., “run_time=2”, “rate_func=linear”) and no abrupt jumps. The camera remains static throughout, with no panning or zooming. Transitions between beats are clean fades or transforms. When the car moves, it slides smoothly along the number line. When formulas appear, they fade in or are written with a slight “Write” animation. When the limit is simplified, the transformation is smooth and visual.

MANIM RULES
Each scene must be defined with a method construct(self). At frame 0, self.add() is used to place static elements like the title, number line, and initial formula. All animations use self.play(FadeIn, Create, Write, Transform) to animate text, formulas, and objects. After each beat, self.wait() is called to pause for the next scene. All positions are in scene units (about 14.2 x 8, origin centered). Transformations are used to morph formulas (e.g., “(x+h)² - x²” → “2x + h”). Render with -qh (use -t for alpha, which needs .mov).

SELF-CHECK
Render the video and inspect frames at 10%, 50%, and 90% of the total duration. Check for any clipped text, overlapping elements, or misaligned formulas. If any text is cut off or unreadable, adjust the position or font size. If formulas are too small or too large, scale them appropriately. Once all frames are clean and readable, finalize the video.

The video begins with a dark navy background (#0A0A1A) and a title “第一步：平均速度” in bright cyan (#00FFFF). A simple number line from 0 to 10 (labeled in meters) appears, with a small blue car positioned at 0. The formula “s = t²” is displayed prominently above the number line. A subtitle appears below: “它走过的路程 s（米）和时间 t（秒）满足：s = t²”. The car then moves smoothly along the number line to t=3, and the corresponding s value (9) is highlighted.

At 45.7s, the scene transitions to “例子：f(x) = x² 的导数”. The formula for the difference quotient appears: “(x+h)² - x²” over “h”. This is then expanded to “x² + 2xh + h² - x²”, simplified to “2xh + h²”, and divided by “h” to get “2x + h”. The text “当 h→0 时：2x + h → 2x” appears in green (#4CAF50), and the final result “只剩下 2x!” is displayed with a slight animation.

At 228.5s, the scene changes to “一分钟回顾”. Three bullet points appear: “① 导数 = 瞬时变化率（比如瞬时速度）”, “② 几何上：曲线在该点的切线斜率”, and “③ 核心方法：让变化量 h→0（极限）”. The final line “求导数的核心，是让变化量无限趋近于 0，也就是极限；” fades in slowly.

At 411.3s, the screen fades to black, and the final message “导数 = 瞬时变化率” appears in white (#FFFFFF) and remains until the end.

All animations are smooth and use linear easing. The camera remains fixed, and transitions are clean fades or transforms. The video is rendered with -qh and -t for alpha, which ensures the final output is a .mov file. The text is always legible and positioned correctly. The video is designed to be educational, intuitive, and visually engaging.
```

# Option Formula Beside a Runner Game

- 管线：青柠
- 作者：@goodside (https://x.com/goodside)
- 原帖：https://x.com/goodside/status/2103171088637419631
- Oneshotted：https://oneshotted.io/v/option-formula-beside-a-runner-game
- 类型：explainer ｜ 时长 60s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["infographic", "flat-2d"], "technique": ["split-screen", "text-animation", "charts", "character-animation"], "palette": ["colorful", "dark"], "mood": ["educational", "playful"]}
- 提示词可信度：verified

A split-screen layout displays a stylized 3D endless runner game dodging obstacles on the left, while the right side animates mathematical formulas, distribution curves, and annotations explaining the Black-Scholes model.

## 作者提示词

```text
Create a 1 minute video where the right half explains the Black-Scholes formula with voiceover and visuals and the left half plays a generic knockoff of Subway Surfers
```

## Oneshotted 重建提示词

```text
BRIEF
This is a split-screen explainer video where the left side shows a stylized 3D endless runner game with a character dodging obstacles, while the right side visually and verbally breaks down the Black-Scholes option pricing formula. It’s designed for viewers seeking a quick, engaging, and visually intuitive understanding of financial mathematics, blending game mechanics with finance education. The tone is playful yet informative, using bright colors and dynamic animations to make complex concepts accessible.

FORMAT
1920x1080, 60 seconds, 30fps, other

LOOK
The left side features a cartoonish 3D endless runner environment with a purple character on train tracks, surrounded by colorful buildings under a twilight sky. The palette includes #FF6B6B (pinkish-red), #4ECDC4 (teal), #45B7D1 (blue), #96CEB4 (green), and #F8B195 (peach). Lighting is soft and stylized, with no harsh shadows. The right side has a dark navy background (#1A1A2E) with glowing white and yellow text and graphics. Depth is created through perspective in the game and layered animations on the right.

TYPE
Font: “Roboto” for titles and annotations, “Arial” for formulas. Sizes: Title 48pt, Formula 36pt, Annotations 24pt. Weights: Bold for titles, Regular for formulas. Text animates with fade-in and scale-up. On-screen words appear exactly when legible: “A call”, “at interest”, “quote options in”, “1997 Nobel Prize in Economics”, “Myron Scholes & Robert Merton (Fischer Black died in 1995)”.

BEATS
0.0-6.0s: Split-screen starts with runner game on left and Black-Scholes title card on right.
6.0-30.0s: Runner game continues; right side shows “A call” with a stock price graph.
30.0-54.0s: Runner game intensifies; right side displays the Black-Scholes formula with annotations.
54.0-60.0s: Runner game ends with a large obstacle; right side shows Nobel Prize info and formula.

MOTION
Easing: ease-in-out for all animations. Camera: static on both sides. Transitions: fade-in for text and formula elements, no cuts. All animations are time-driven to ensure deterministic results.

OTHER RULES
All animations are driven by time to ensure deterministic output. Animate transform (scale, position) and opacity. Set exact size, duration, and frame rate. Use seeded randomness for obstacle placement and character movement. Render to video at the end and check frames at 10%, 50%, and 90% completion.

SELF-CHECK
Render the video. At 10%, 50%, and 90% completion, check for clipped or overlapping text. Ensure the formula and annotations are fully legible and properly positioned. Fix any issues with text placement or animation timing. Then finish the video.

The video begins with a split-screen layout. On the left, a stylized 3D endless runner game shows a purple character on train tracks, dodging obstacles like trains and barriers. The game’s score and multiplier are visible in the top-left corner. On the right, a dark navy background displays the title “BLACK-SCHOLES explained in 60 seconds” in bold white text with a yellow underline. The right side is initially empty except for a small graph labeled “stock price” with “today” and “expiry T” on the axes. At 6.0 seconds, the text “A call” appears in yellow at the bottom of the right side. The runner game continues with the character moving forward, avoiding obstacles. The right side remains static until 30.0 seconds, where the Black-Scholes formula “C = SN(d₁) – Ke⁻ʳᵀN(d₂)” appears in white text with a yellow outline. Annotations appear below: “strike you pay, discounted to today” with an arrow pointing to “K”, and “at interest” with an arrow pointing to “Ke⁻ʳᵀ”. The runner game intensifies with more obstacles and higher score. At 54.0 seconds, the right side displays the full formula again, with additional text: “simplifying assumptions” with bullet points “constant r and r”, “lognormal prices”, “no dividends”, “exercise only at expiry”. Below this, a yellow circle with a gold border appears with the text “1997 Nobel Prize in Economics” and “Myron Scholes & Robert Merton (Fischer Black died in 1995)”. The text “quote options in” appears in yellow at the bottom. The runner game ends with a large blue train blocking the path. The right side remains static with the formula and Nobel Prize text. All animations are timed to ensure deterministic output, with text fading in and scaling up to be legible. The video ends with the runner game paused and the right side displaying the full formula and Nobel Prize information.
```

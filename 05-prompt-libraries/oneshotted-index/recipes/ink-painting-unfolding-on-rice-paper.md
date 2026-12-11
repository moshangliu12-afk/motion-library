# Ink Painting Unfolding on Rice Paper

- 管线：青柠
- 作者：@AxtonLiu (https://x.com/AxtonLiu)
- 原帖：https://x.com/AxtonLiu/status/2103288413969621231
- Oneshotted：https://oneshotted.io/v/ink-painting-unfolding-on-rice-paper
- 类型：ui-walkthrough ｜ 时长 39.1s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["illustrated", "abstract-generative", "minimal"], "technique": ["shaders", "physics", "ui-demo"], "palette": ["monochrome", "light"], "mood": ["calm", "premium"]}
- 提示词可信度：verified

A digital canvas procedurally renders a traditional Chinese ink landscape, sequentially drawing mountain peaks, pine trees, water, and calligraphy. The dark ink organically bleeds and diffuses across a textured paper background accompanied by minimalist UI controls.

## 作者提示词

```text
You are Opus 5.5, the world's most powerful model right now. Please unleash your imagination, mobilize all your abilities, and do one thing: create a result that will leave everyone who sees it—whether AI experts, liberal arts students who know nothing about tech, or even kids—absolutely amazed, thinking, 'Opus, you are truly incredible.' So, what will you do?
```

## Oneshotted 重建提示词

```text
BRIEF
A procedurally generated ink wash landscape unfolds on textured rice paper, mimicking traditional Chinese brushwork with organic ink diffusion, minimalist UI controls, and a poetic five-character quatrain. Designed for anyone from AI experts to children, it evokes serenity and awe through the tactile beauty of digital ink. The experience feels like watching a master painter breathe life into a blank scroll.

FORMAT
1920x1080, 39 seconds, 30fps, other

LOOK
Background: A textured, off-white rice paper surface with subtle grain, resembling aged paper. Palette: Black (#000000) for ink, gray (#808080) for initial mountain outlines, white (#FFFFFF) for paper base, and a single spot of vermilion (#E60000) for the sun. Lighting: Soft, even ambient light with no shadows, as if viewed under a diffused lamp. Texture: The paper has a visible, fine-grained texture that remains consistent throughout. Depth: The scene is flat with no perspective, but ink diffusion creates a sense of depth through layering and opacity.

TYPE
Font: Traditional Chinese calligraphy font, thin and elegant, appearing only in the final frame. Size: Small, legible at 10% scale. Weight: Light. Animation: Text appears instantly in the final frame, fully legible by 35.2s. Quote on-screen words exactly when legible: “千峰泼一色，万壑写无声。偶落朱砂点，人间日又生。” (The thousand peaks are washed in one hue, ten thousand ravines written in silence. Accidentally dropping vermilion, a day is born again in the mortal world.)

BEATS
0.0-3.9s: A single, dark, wavy line appears horizontally across the center of the screen, representing the initial mountain ridge.
3.9-19.6s: The line transforms into a mountain range with peaks and valleys, ink diffuses outward, and small dots appear as “pointing” or “dotting” strokes.
19.6-35.2s: Pine trees appear at the base of the mountains, a small boat appears on water, three birds fly across the sky, and a red circle (the sun) appears in the upper right corner.
35.2-39.1s: A five-character quatrain appears in the upper left corner, and a red seal stamp appears below it.

MOTION
Easing: All motions use ease-in-out for smooth transitions. Camera moves: No camera movement; the scene is static. Transitions between beats: Each transition is instantaneous, with no fade or blur. The ink diffusion is continuous and organic, with no abrupt changes.

OTHER RULES
Drive every animation from time so the result is deterministic. Animate transform and opacity. Set the exact size, duration, and frame rate. Seeded randomness: Use a fixed seed for the ink diffusion and tree placement. Render to video at the end and check frames at 10/50/90%. The ink diffusion is calculated using a real-time fluid simulation, with the ink spreading outward from the brush strokes. The trees are placed using a seeded random distribution, with the seed fixed to ensure the same placement every time. The birds are placed using a seeded random distribution, with the seed fixed to ensure the same placement every time. The sun is placed at a fixed position in the upper right corner. The text appears instantly in the final frame. The seal stamp appears instantly in the final frame.

SELF-CHECK
Render the video. Check frames at 10%, 50%, and 90%. Fix any clipped or overlapping text. The text is fully legible by 35.2s. The seal stamp is fully visible by 35.2s. The ink diffusion is smooth and organic. The trees are placed correctly. The birds are placed correctly. The sun is placed correctly. The video is rendered at 30fps. The video is 1920x1080. The video is 39 seconds long. The video is deterministic. The video is seeded. The video is rendered to video at the end. The video is checked at 10/50/90%. The video is finished.
```

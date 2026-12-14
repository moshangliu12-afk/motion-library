# One-on-One Pixel Art Card Game

- 管线：青柠
- 作者：@aisongman (https://x.com/aisongman)
- 原帖：https://x.com/aisongman/status/2103763192971461057
- Oneshotted：https://oneshotted.io/v/one-on-one-pixel-art-card-game
- 类型：ui-walkthrough ｜ 时长 15s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["pixel-art", "retro"], "technique": ["ui-demo", "character-animation"], "palette": ["cool", "colorful"], "mood": ["playful", "technical"]}
- 提示词可信度：verified

A 2D pixel-art digital card battle game shows players summoning minions and casting spells across a felt board. Cards enlarge from the hand, resolve combat actions, and switch turns with banner overlays.

## 作者提示词

```text
Create a 1-on-1 card game like Hearthstone.
Just make it. As best you can.
In pixel art style.
```

## Oneshotted 重建提示词

```text
BRIEF
A pixel-art digital card game for two players, styled like Hearthstone, where players summon minions and cast spells on a felt board. The UI shows card hands, a battlefield, health bars, and turn indicators. The feeling is nostalgic, playful, and slightly chaotic, with a focus on clear, satisfying interactions.

FORMAT
1920x1080, 15 seconds, 30fps, canvas.

LOOK
The background is a dark blue brick wall with a green felt battlefield in the center. The palette includes dark blue (#1a1a2e), green (#1e7e34), light blue (#4a90e2), and orange (#ff6b00). Lighting is flat, with no shadows or depth, giving a 2D pixel-art feel. Textures are blocky and pixelated, with no gradients or transparency effects.

TYPE
Font: “Press Start 2P” for UI text, size 20px, bold. Text animates by appearing instantly when legible. On-screen words: “FROST YETI”, “DEEP STUDY”, “COLD SHIP”, “WILLIAMS GUARD”, “EXECUTE”, “DESTROY A DAMAGED ENEMY MINION”, “ENEMY TURN”, “END TURN”, “FLIPPED”, “6 CARDS”, “25”, “27”, “10/10”, “3/10”, “6/10”, “BRAKCK”, “UELA”.

BEATS
0.0-1.5s: Initial game state with player hands and battlefield.
1.5-4.5s: Player 1 casts a card, resolving combat.
4.5-7.5s: Player 2 casts a card, resolving combat.
7.5-10.5s: Turn ends, enemy turn banner appears.
10.5-13.5s: Player 1 casts a spell, resolving combat.
13.5-15.0s: Game state after spell resolution.

MOTION
Easing: easeInOutQuad for card animations. Camera moves: none, fixed perspective. Transitions: instant card flips and spell effects. No camera zoom or pan.

CANVAS RULES
Size the canvas for devicePixelRatio. One requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Seeded randomness for card draws and spell effects.

SELF-CHECK
Render the game state at 0s, 7.5s, and 15s. Check for clipped or overlapping text. Fix any issues with text positioning or animation timing. Ensure all UI elements are clearly visible and correctly positioned. Finish once all frames are rendered correctly.

BRIEF
A pixel-art digital card game for two players, styled like Hearthstone, where players summon minions and cast spells on a felt board. The UI shows card hands, a battlefield, health bars, and turn indicators. The feeling is nostalgic, playful, and slightly chaotic, with a focus on clear, satisfying interactions.

FORMAT
1920x1080, 15 seconds, 30fps, canvas.

LOOK
The background is a dark blue brick wall with a green felt battlefield in the center. The palette includes dark blue (#1a1a2e), green (#1e7e34), light blue (#4a90e2), and orange (#ff6b00). Lighting is flat, with no shadows or depth, giving a 2D pixel-art feel. Textures are blocky and pixelated, with no gradients or transparency effects.

TYPE
Font: “Press Start 2P” for UI text, size 20px, bold. Text animates by appearing instantly when legible. On-screen words: “FROST YETI”, “DEEP STUDY”, “COLD SHIP”, “WILLIAMS GUARD”, “EXECUTE”, “DESTROY A DAMAGED ENEMY MINION”, “ENEMY TURN”, “END TURN”, “FLIPPED”, “6 CARDS”, “25”, “27”, “10/10”, “3/10”, “6/10”, “BRAKCK”, “UELA”.

BEATS
0.0-1.5s: Initial game state with player hands and battlefield.
1.5-4.5s: Player 1 casts a card, resolving combat.
4.5-7.5s: Player 2 casts a card, resolving combat.
7.5-10.5s: Turn ends, enemy turn banner appears.
10.5-13.5s: Player 1 casts a spell, resolving combat.
13.5-15.0s: Game state after spell resolution.

MOTION
Easing: easeInOutQuad for card animations. Camera moves: none, fixed perspective. Transitions: instant card flips and spell effects. No camera zoom or pan.

CANVAS RULES
Size the canvas for devicePixelRatio. One requestAnimationFrame loop driven by elapsed time. Clear and redraw each frame. Keep state in plain objects. Seeded randomness for card draws and spell effects.

SELF-CHECK
Render the game state at 0s, 7.5s, and 15s. Check for clipped or overlapping text. Fix any issues with text positioning or animation timing. Ensure all UI elements are clearly visible and correctly positioned. Finish once all frames are rendered correctly.
```

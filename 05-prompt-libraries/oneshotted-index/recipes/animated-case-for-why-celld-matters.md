# Animated case for why celld matters

- 管线：青柠
- 作者：@0xnfrith (https://x.com/0xnfrith)
- 原帖：https://x.com/0xnfrith/status/2103358957050068999
- Oneshotted：https://oneshotted.io/v/animated-case-for-why-celld-matters
- 类型：explainer ｜ 时长 53s ｜ 比例 16:9 ｜ 模型 opus-5-5
- 标签：{"style": ["flat-2d", "infographic"], "technique": ["timeline-sequence", "transitions"], "palette": ["light", "colorful"], "mood": ["technical", "educational"]}
- 提示词可信度：verified

Boldly outlined 2D diagrams illustrate a distributed job-scheduling and failover mechanism using labeled cards, timers, and progress bars. Elements slide and transition across sequential steps to compare single VM setups against fault-tolerant clusters.

## 作者提示词

```text
make me an animation to explain why celld earns its place.
```

## Oneshotted 重建提示词

```text
BRIEF
This is a 53-second explainer animation using bold, 2D diagrams to show why Celld is a superior solution for distributed job scheduling and failover compared to a single VM with a timer. It’s for technical audiences who understand distributed systems and want to see the practical, visual trade-offs. The feeling is confident, educational, and slightly playful — like a comic strip explaining a complex system.

FORMAT
1920x1080, 53 seconds, 30fps, gsap

LOOK
The background is a light cream with a subtle, fine grid texture. The palette uses bold, flat colors: black for outlines, white for backgrounds, and a vibrant mix of pink (#FF6B9D), blue (#66CCFF), green (#66FF99), and yellow (#FFD700) for elements. Lighting is flat and even, with no shadows or depth — everything is on the same plane. Depth is implied only through layering and scale, not perspective.

TYPE
Fonts are clean, sans-serif, bold, and highly legible. Headings are large (60–80pt), subheadings are medium (40pt), and body text is small (24pt). Text animates in with a smooth fade-in or slide-in from the side. All on-screen text appears exactly when legible — no text appears before it’s fully visible. Quote text is shown exactly as written: “THE MACHINE DIES...”, “CHECK IN, OR LOSE IT”, “THE TRADE-OFF”, etc.

BEATS
0.0-5.3s: Opening title card with “THE FAILURE” and “THE MACHINE DIES...” text.
5.3-26.5s: Diagram showing a single machine dying and the trigger stopping.
26.5-47.7s: Diagram showing three machines checking in to a shared bucket.
47.7-53.0s: Side-by-side comparison of “ONE VM + TIMER” vs. “CELLD ON 2–3 VMs”.

MOTION
Easing is mostly “power1” for smooth transitions, with “bounce” or “spring” for playful elements. Camera moves are none — everything is static, flat, and layered. Transitions between beats are hard cuts with fade-ins or slide-ins for text and elements. Elements slide in from the sides or fade in with a slight scale-up.

GSAP RULES
Each scene is built as a separate gsap.timeline() with labels for each beat. Position parameters are used for all elements. In React, use useGSAP() with a scope ref and contextSafe() for later handlers. Start states are set before .from() tweens. Only plugins needed are registered: ScrollTrigger and gsap.registerPlugin(). Tweens are killed or reverted before re-targeting. ScrollTrigger uses explicit trigger/start/end and refresh() after images load. Animate transform and opacity for all elements.

SELF-CHECK
Render the animation and check frames at 10%, 50%, and 90% of the duration. Ensure no text is clipped or overlapping. Fix any alignment or spacing issues. Then finish the animation.

—

BRIEF
This is a 53-second explainer animation using bold, 2D diagrams to show why Celld is a superior solution for distributed job scheduling and failover compared to a single VM with a timer. It’s for technical audiences who understand distributed systems and want to see the practical, visual trade-offs. The feeling is confident, educational, and slightly playful — like a comic strip explaining a complex system.

FORMAT
1920x1080, 53 seconds, 30fps, gsap

LOOK
The background is a light cream with a subtle, fine grid texture. The palette uses bold, flat colors: black for outlines, white for backgrounds, and a vibrant mix of pink (#FF6B9D), blue (#66CCFF), green (#66FF99), and yellow (#FFD700) for elements. Lighting is flat and even, with no shadows or depth — everything is on the same plane. Depth is implied only through layering and scale, not perspective.

TYPE
Fonts are clean, sans-serif, bold, and highly legible. Headings are large (60–80pt), subheadings are medium (40pt), and body text is small (24pt). Text animates in with a smooth fade-in or slide-in from the side. All on-screen text appears exactly when legible — no text appears before it’s fully visible. Quote text is shown exactly as written: “THE MACHINE DIES...”, “CHECK IN, OR LOSE IT”, “THE TRADE-OFF”, etc.

BEATS
0.0-5.3s: Opening title card with “THE FAILURE” and “THE MACHINE DIES...” text.
5.3-26.5s: Diagram showing a single machine dying and the trigger stopping.
26.5-47.7s: Diagram showing three machines checking in to a shared bucket.
47.7-53.0s: Side-by-side comparison of “ONE VM + TIMER” vs. “CELLD ON 2–3 VMs”.

MOTION
Easing is mostly “power1” for smooth transitions, with “bounce” or “spring” for playful elements. Camera moves are none — everything is static, flat, and layered. Transitions between beats are hard cuts with fade-ins or slide-ins for text and elements. Elements slide in from the sides or fade in with a slight scale-up.

GSAP RULES
Each scene is built as a separate gsap.timeline() with labels for each beat. Position parameters are used for all elements. In React, use useGSAP() with a scope ref and contextSafe() for later handlers. Start states are set before .from() tweens. Only plugins needed are registered: ScrollTrigger and gsap.registerPlugin(). Tweens are killed or reverted before re-targeting. ScrollTrigger uses explicit trigger/start/end and refresh() after images load. Animate transform and opacity for all elements.

SELF-CHECK
Render the animation and check frames at 10%, 50%, and 90% of the duration. Ensure no text is clipped or overlapping. Fix any alignment or spacing issues. Then finish the animation.

—

BRIEF
This is a 53-second explainer animation using bold, 2D diagrams to show why Celld is a superior solution for distributed job scheduling and failover compared to a single VM with a timer. It’s for technical audiences who understand distributed systems and want to see the
```

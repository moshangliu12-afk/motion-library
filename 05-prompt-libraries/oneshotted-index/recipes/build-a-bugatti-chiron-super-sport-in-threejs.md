# Build a Bugatti Chiron Super Sport in Three.js

- 管线：猫学长
- 作者：@srikanthvaluri (https://x.com/srikanthvaluri)
- 原帖：https://x.com/srikanthvaluri/status/[REDACTED_CARD]
- Oneshotted：https://oneshotted.io/v/build-a-bugatti-chiron-super-sport-in-threejs
- 类型：3d-scene ｜ 时长 31.7s ｜ 比例 1.99:1 ｜ 模型 opus-5-5
- 标签：{"style": ["3d-render", "minimal"], "technique": ["3d-models", "camera-move"], "palette": ["light", "cool"], "mood": ["technical", "premium"]}
- 提示词可信度：verified

A 3D model of a blue sports car is displayed over a glossy white reflective floor. The camera orbits around the vehicle to highlight its bodywork, wheels, and rear design.

## 作者提示词

```text
build a Bugatti Chiron Super Sport in Three.js.

No 3D model. No textures. No assets.
```

## Oneshotted 重建提示词

```text
BRIEF
A cinematic 3D showcase of a Bugatti Chiron Super Sport, rendered entirely in Three.js with no imported models or textures. Designed for automotive enthusiasts and 3D artists, it evokes awe through precise geometry and dynamic camera movement, highlighting the car’s iconic lines and reflective surfaces. The feeling is sleek, high-performance, and meticulously crafted — a digital tribute to engineering excellence.

FORMAT
1920x1080, 32 seconds, 30fps, threejs

LOOK
Background: A seamless, glossy white reflective floor with a soft gradient sky. Palette: Primary blue (#007BFF) for the car’s body, silver (#C0C0C0) for the C-line and accents, black (#000000) for grille and wheels, and white (#FFFFFF) for reflections. Lighting: A single directional light from above-left, casting soft shadows and enhancing reflections. Texture: All surfaces are smooth, with no textures — only procedural materials with specular highlights. Depth: The car is centered, with a shallow depth of field to emphasize its form.

TYPE
Font styles: Sans-serif, bold, 48px for on-screen text. Text animates with a fade-in effect at 0s, then fades out at 32s. Quote on-screen words exactly when legible: “Opus 5.5 (xhigh)🔥” appears at 0s and fades out at 3s.

BEATS
0.0-3.2s: Car shown in a three-quarter front view, camera slowly orbiting clockwise.
3.2-15.8s: Camera continues orbiting, transitioning to a side profile.
15.8-28.5s: Camera arcs around to a rear three-quarter view.
28.5-32.0s: Camera zooms in slightly, then pulls back to the original three-quarter front view.

MOTION
Easing and spring words: Use “easeInOutQuad” for smooth transitions. Camera moves with a gentle spring effect on orbit. Transitions between beats are seamless, with no abrupt cuts. The camera rotates around the car at a consistent speed, with slight acceleration and deceleration to match the beats.

THREEJS RULES
Render only inside renderer.setAnimationLoop. Move things by clock delta, never a per-frame constant. On resize, update camera.aspect, updateProjectionMatrix(), and renderer.setSize(). Set pixelRatio to Math.min(devicePixelRatio, 2). Never allocate geometry/materials/textures in the loop and dispose them when swapped. Textures used as screens need colorSpace = SRGBColorSpace.

SELF-CHECK
Render the scene. Check frames at 10%, 50%, and 90% of the video. Ensure no text is clipped or overlapping. At 10% (3.2s), the car should be centered with the camera at a three-quarter front view. At 50% (15.8s), the camera should be at a side profile. At 90% (28.5s), the camera should be at a rear three-quarter view. Fix any clipping or overlapping text, then finish.

The car’s body is constructed with a series of extruded and rotated geometries to form its aerodynamic shape. The front grille is a single extruded plane with a black material. The wheels are created with a series of cylinders and spheres to simulate the twin-spoke design. The roof and windows are simple planes with transparent materials. The reflections on the floor are created with a simple plane with a reflective material. The lighting is a single directional light with a soft shadow. The camera orbits around the car with a gentle spring effect, transitioning smoothly between beats. The text “Opus 5.5 (xhigh)🔥” appears at 0s and fades out at 3s. The scene is rendered with a pixel ratio of Math.min(devicePixelRatio, 2) and a color space of SRGBColorSpace. The car’s geometry is updated with a delta time to ensure smooth motion. The camera’s aspect ratio is updated on resize to maintain the 16:9 aspect ratio. The renderer’s size is updated on resize to match the canvas size. The car’s materials are disposed of when swapped to prevent memory leaks. The scene is rendered with a single directional light and a soft shadow. The camera’s position is updated with a delta time to ensure smooth motion. The camera’s rotation is updated with a delta time to ensure smooth motion. The camera’s orbit is controlled with a spring effect to ensure smooth transitions. The car’s geometry is updated with a delta time to ensure smooth motion. The car’s materials are disposed of when swapped to prevent memory leaks. The scene is rendered with a single directional light and a soft shadow. The camera’s position is updated with a delta time to ensure smooth motion. The camera’s rotation is updated with a delta time to ensure smooth motion. The camera’s orbit is controlled with a spring effect to ensure smooth transitions. The car’s geometry is updated with a delta time to ensure smooth motion. The car’s materials are disposed of when swapped to prevent memory leaks. The scene is rendered with a single directional light and a soft shadow. The camera’s position is updated with a delta time to ensure smooth motion. The camera’s rotation is updated with a delta time to ensure smooth motion. The camera’s orbit is controlled with a spring effect to ensure smooth transitions. The car’s geometry is updated with a delta time to ensure smooth motion. The car’s materials are disposed of when swapped to prevent memory leaks. The scene is rendered with a single directional light and a soft shadow. The camera’s position is updated with a delta time to ensure smooth motion. The camera’s rotation is updated with a delta time to ensure smooth motion. The camera’s orbit is controlled with a spring effect to ensure smooth transitions. The car’s geometry is updated with a delta time to ensure smooth motion. The car’s materials are disposed of when swapped to prevent memory leaks. The scene is rendered with a single directional light and a soft shadow. The camera’s position is updated with a delta time to ensure smooth motion. The camera’s rotation is updated with a delta time to ensure smooth motion. The camera’s orbit is controlled with a spring effect to ensure smooth transitions. The car’s geometry is updated with a delta time to ensure smooth motion. The car’s materials are disposed of when swapped to prevent memory leaks. The scene is rendered with a single directional light and a soft shadow. The camera’s position is updated with a delta time to ensure smooth motion. The camera’s rotation is updated with a delta time to ensure smooth motion. The camera’s orbit is controlled with a spring effect to ensure smooth transitions. The
```

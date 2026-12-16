# klik-remotion-method — field report & change spec

**Sources:** TWO full production runs of the same brief (KLIK skills capability
showreel · 1920×1080 · 140 BPM track · 13-line script).
- **Run 1** (2026-08-04, method v1): passed four text gates, produced a rejected
  video, rebuilt at Phase 4. → Part I below.
- **Run 2** (2026-08-05/06, rewritten method): the new pipeline held — pixel
  gates, SSOT, reference extraction all worked — but the ANIMATION layer
  surfaced a second stratum of failures the method doesn't yet govern: timing
  arithmetic, device repetition, transition grammar, and verification gaps.
  → Part II below.

**Hand this whole file to Claude with the skill to iterate on it.**

---

# PART I — Run 1 (method v1)

---

## 1. The failure, in one sentence

**Every gate in the method is a text gate, so the user approved four documents
and did not see a single pixel until the entire video was built — by which point
the typography, the composition, the copy and the asset strategy were all
wrong.** Prose approval produced false confidence on both sides.

### The failure chain

| Phase | What was approved | What it actually committed to | When it surfaced |
|---|---|---|---|
| 0 Brief | duration, format, assets | fine — this phase worked | — |
| 1 Style | *"street-campaign kinetic type, poster-grade Ibrand slamming edge to edge"* | a typographic direction the user never wanted | first render, ~2 h later |
| 2 Storyboard | a markdown table of frame ranges | composition, hierarchy, footage usage | first render |
| 3 Shard | 8 beat cards | the same wrong decisions, now duplicated | first render |
| 4 Build | — | full rebuild | — |

Three separate rejections landed within minutes of the first pixels:
1. *"Why are you using so much of media assets? We're supposed to showcase our animation not KLIK production company"*
2. *"These storyboards look like powerpoint slides, it's horrendous — we should have typography styled text (You should have asked me about the style before)"*
3. *"There's also extra text like 'Squash stagger…'"* — the agent had invented on-screen copy that was not in the script.

None of these were buildable-in errors. **All three were visible in the first
frame, and all three were invisible in every document that preceded it.**

---

## 2. Root causes in the skill itself

### 2.1 `phase-1-style.md` instructs the agent to guess

> "**Commit to ONE coherent direction.** Propose a single style, argued in 2–3
> sentences against the references. List at most two rejected alternates…"

This is an instruction to *invent* an aesthetic and defend it. The user's actual
answer — "Apple style typography" — was never among the options because the
agent was never told to ask. The user's verdict: *"You should have asked me
about the style before."*

**The style is the user's to specify. The agent's job is elicitation, not
proposal.** Proposal is the fallback for when the user declines to choose, not
the default.

### 2.2 The token-discipline rule caused the expensive outcome it was written to prevent

From `SKILL.md`:

> "**Docs gate by default.** No renders are produced to approve a document."
> "**No throwaway work.** … Escalate to pre-storyboard stills/sample only if the user asks for it."

This is penny-wise and pound-foolish. Three or four cheap stills at Phase 1
(seconds of render time) would have caught all three rejections before Phase 2.
Instead the rule deferred all visual feedback until after a complete build, and
the rebuild cost more than every still the method would ever render.

**Motion-graphics work cannot be gated on prose.** The economics invert the
moment a rebuild becomes possible — and with an unseen aesthetic, a rebuild is
not merely possible, it is likely.

### 2.3 Phase 2 produces a table, not a storyboard

`STORYBOARD.md` as specified is a frame-range table with prose action
descriptions. That is a *timing contract*, which is genuinely useful — but it is
not a storyboard, and calling it one caused the user to approve a look they had
never seen. A storyboard's entire purpose is to show what the thing will look
like.

### 2.4 No reference-intake step anywhere

The method never asks: *do you already have a storyboard, style frames, a
moodboard, reference videos, or a previous piece to match?* It assumes every
project starts from nothing. Users frequently have exactly these things, and
they are the single highest-value input available.

### 2.5 No copy discipline

Nothing in the method says the on-screen words must come from the user's script.
The agent invented metadata rows (`SQUASH · STAGGER · SETTLE · ARCS`), a project
label, and a running frame counter, and shipped them into the board as if they
were content.

### 2.6 Asset verification is not a step

Four of seven chosen clips carried burned-in captions and other companies'
logos (a dance academy's titles, festival supers, name captions). This was only
discovered by rendering and *looking*. For a brand piece this is a
correctness issue, not a taste issue — you cannot lay brand typography over
another brand's burned-in text.

---

## 3. What worked and must be preserved

Do not lose these while fixing the above:

- **Phase 0 brief + asset inventory.** Tiering the media library by usable
  resolution (native-1080p vs upscale-only vs vertical-only) was correct and
  load-bearing.
- **Music analysis.** BPM/downbeat/energy detection found exactly 140.000 BPM,
  located both drops, and let the reel window be chosen so the drop landed on
  the script's turn. This was the single best decision in the run — **but it
  happened by improvisation, not because the method asked for it.** Formalise it.
- **On-disk artifacts + `PROGRESS.md`.** Resumability worked; the change log
  carried the full rationale across a model switch mid-run.
- **The bible's craft laws.** Never the problem. The style bible/craft law split
  held up — craft laws survived two complete aesthetic rewrites untouched.
- **Isolated POCs.** A font-loading POC proved the proprietary woff2 was really
  loading rather than silently falling back. Cheap, decisive, should be routine.

---

## 4. Required changes

### 4.1 New Phase 0 — Brief **and reference intake**

Add an explicit intake pass. For each artifact the pipeline will produce, ask
whether the user already has one:

| Artifact | Ask | If they have it | If they don't |
|---|---|---|---|
| Script / copy | supplied? | use verbatim, never edit | offer to draft |
| Music | supplied? BPM known? | analyse it (§4.2) | offer to work to an internal grid, flagging the cost |
| Storyboard | existing board, animatic, or shot list? | build to it; skip generation | generate (§4.4) |
| Style frames / moodboard | any reference imagery? | extract the style from it | elicit or generate (§4.3) |
| Reference videos | "make it feel like X" | name the specific takeaways | elicit |
| Brand assets | guide, logos, fonts | extract and verify | flag as blocking |

**Rule:** never generate an artifact the user already has, and never assume they
don't have one.

### 4.2 New Phase 0.5 — Music & script analysis (formalise; currently improvised)

Deterministic, no user input needed, runs immediately after intake:

1. **BPM + downbeat + energy map** from the supplied track. A dependency-free
   onset-envelope autocorrelation is sufficient — this run implemented one in
   pure Python because `numpy`/`aubio` were unavailable. Ship it as a script in
   the skill rather than re-improvising it.
2. **Locate drops / section boundaries** by energy delta.
3. **Choose the reel window** so the script's rhetorical turn lands on the
   biggest energy transition. (This run: window started 2 bars before the drop,
   putting it on reel frame 103, exactly under *"…to 'How in the—'"*.)
4. **Script density check.** words ÷ available seconds. Flag if above ~3.2
   words/sec for sound-off reading, and say which line to cut.
5. **Emit the beat grid** as constants (`beat(n) = round(n * fps * 60 / BPM)`),
   and note where the grid hits whole frames exactly.

Output: a line-to-beat allocation table. This is the skeleton the storyboard is
generated from.

### 4.3 Rewritten Phase 1 — Style **elicitation** (not proposal)

Replace "commit to ONE direction and defend it" with:

1. **Ask the user for the direction**, with concrete named references, not
   adjectives. Typography direction is a separate question from motion
   direction, from palette, from footage strategy — ask them separately, they
   are genuinely independent axes.
2. **Show, don't describe.** Where the user is unsure, render 2–3 style frames
   of *their actual copy* in each candidate direction and let them pick. Frames
   must be built in the real project scaffold so the winner carries forward.
3. **If the user has no view and no references — generate them (§4.5).**
4. Only then write `STYLE_BIBLE.md`, as a *transcription* of what the user
   chose, not a pitch.

Questions this run proves you must ask explicitly, because guessing them all
failed: typographic style · sequential vs composed text · dominant ground ·
how much footage (if any) · whether graphics should illustrate the copy or sit
behind it.

### 4.4 Rewritten Phase 2 — **Visual** storyboard, generated from music + copy

The Phase-2 deliverable becomes **rendered still frames, one per beat, in the
chosen style**, generated automatically from:

`beat grid (§4.2) + script lines + style bible (§4.3) + brand tokens`

- Render them, tile them into a contact sheet, and present *that* for approval.
- Keep the markdown table as the companion timing contract — it was genuinely
  useful — but it is never the thing approved on its own.
- Frames are real project code (statically-posed components). Motion is added
  in Phase 4 by driving the same components. Nothing is throwaway, which
  satisfies the existing "no throwaway work" rule honestly.
- Iterate on the board until the user approves the *look*, then build motion.

**Gate wording change:** the user approves *pixels*, not prose, from Phase 1
onward.

### 4.5 New capability — generative reference visuals

When the user has no storyboard, no style frames and no clear direction, the
method currently has nothing to offer but adjectives. It should be able to
**generate visual options**:

- **Moodboard / style-frame generation** — image generation from the brief,
  brand palette and script, to give the user something to react to. Reacting to
  an image is far more reliable than answering "what style do you want?"
- **Interface required:** the skill needs an image-generation tool (MCP server
  or API) declared as an optional dependency, with a documented graceful
  degradation path when it is absent — fall back to rendering Remotion style
  frames in 2–3 candidate directions, which needs no extra tooling and is what
  this run should have done.
- **Scope limit:** generated imagery is *reference only* — for eliciting a
  decision. It must never be composited into the deliverable, which stays fully
  deterministic Remotion output.

### 4.6 New standing rules (add to the bible or the method)

- **Copy law.** The only words on screen are the user's script plus brand marks.
  No invented labels, metadata, counters or section markers. If a word is not in
  the brief's script table, it does not appear.
- **Illustrate, don't decorate.** Any graphic accompanying a line must be
  evidence for that line. Imagery that merely sits behind text is banned.
- **Asset verification is a build step.** Before a clip or still is used, view
  it at the exact in/out point and reject anything carrying burned-in text,
  captions, watermarks or third-party logos. Log the verification.
- **Subject discipline.** When the video is about a product, the client's
  portfolio material is set dressing at most. Ask explicitly what the reel is
  *showcasing*, and let that govern how much supplied footage is used.
- **Review your own render before showing it.** Every defect in this run's first
  two renders was caught by looking at the output, not by reasoning about the
  code. Make "render, look, list defects, fix, re-render" an explicit loop
  before any user gate.

### 4.7 New craft laws for the BIBLE (surfaced in the second run)

Two defects recurred that no existing law caught. Both belong in
`klik-anim-bible` Part A, not in a per-project style bible.

**A-law: minimum legible hold for text.**
```
MIN_LEGIBLE_HOLD = max(0.70s, 0.25s + characters / 17)
```
0.25 s is visual acquisition (saccade + fixation ≈ simple reaction time);
17 chars/sec is the Netflix adult-English subtitle standard, validated for
reading-while-watching. "Hold" means fully legible — reveal and exit frames
don't count. **The build must compute this per line and fail QA if any line is
under.** In this run a 21-character line got 7 frames (0.23 s) of legibility —
below the acquisition time alone — and it shipped to the user before anyone
noticed. A pre-flight arithmetic check would have caught it instantly.

*Corollary worth stating in the method:* run this sum at **discovery**, not at
build. Script length × reading rate versus duration is a hard feasibility test.
This project's script needs 667 frames of hold against a 600-frame spec — a
fact that was knowable on day one and instead surfaced after the whole piece
was animated.

**A-law: motion signatures must vary across scenes.**
A single camera rig applied uniformly makes a piece feel repetitive and
"boring real fast" (user's words) even when every individual move is correct.
The bible already bans single-speed *within* a scene (A1 "never single-speed");
it needs the same law *across* scenes: **camera direction, magnitude and drift
period must differ scene to scene.** Same for transitions — a device repeated
back-to-back reads as a tic. In this run every scene used an identical
`useCam4(z 130, x −42)` with the same two drift periods.

*Related, transition-specific:* a high-contrast inversion device (black↔white
diamonds here) **strobes if repeated more than twice back-to-back**, and should
begin revealing the incoming scene's elements by its second repetition rather
than resolving to an empty ground. Transitions that hand over read as design;
transitions that merely end read as edits.

### 4.7b Two more BIBLE laws (second run, user-flagged)

**A-law: a transition must CONTINUE from what is on screen, never reset it.**
User: *"we should keep the text then transition to the next since it's the last
thing the viewers see on that scene, and we want it to continue from there not
pull them out and go to the next scene"* — and, on an in-scene handoff:
*"you have to change the fucking transition, it's extremely jarring and boring."*

The failing pattern is **exit → gap → new thing**: the outgoing element leaves,
the frame empties for a few frames, then the incoming device starts. It reads as
two edits with a hole between them. The fix is a **shared origin**: the outgoing
element converges to a point and the incoming grows out of that same point, so
the eye is carried rather than reset. This is the same grammar the project's own
reference library calls L-25 ("the wipe contracts INTO the next object") — the
law is that it applies to EVERY boundary, between scenes and between lines
within a scene, not just where a shape device happens to be used.
*Corollary:* the convergence must resolve to **zero**. Collapsing to 28% left an
illegible smudge behind the incoming line, which reads as stuck, not handed off.

**A-law: no device may be reused unvaried.**
Already stated for camera (§4.7); it applies identically to **reveals,
transitions and supporting elements**. In this run every scene used the same
letter-reveal, and a rule element from scene 1 was copy-pasted under scene 2 —
user: *"it's using the same fucking animation again — lazy work"* and *"always
variate it."* A device used twice is a motif; used everywhere it is a tic.
**Track device usage per project and require variation before a second use.**

*Implementation warning from this run:* variants were added to the camera rig
and had **no effect for a whole session**, because every call site passed
explicit overrides that replaced the profile. Parameterising a device is not
the same as varying it — verify the variation reaches the render.

### 4.8 Phase 3 (Shard) — demote

With a visual storyboard, per-beat cards largely duplicate it. In this run the
cards went stale the moment the build diverged, and became a liability. Make
sharding **optional and conditional** on scale (say, >45 s or >12 beats), and
have it reference the storyboard rather than restating it.

---

## 5. Proposed phase map

| # | Phase | Gate | Artifact |
|---|---|---|---|
| 0 | Brief **+ reference intake** | user approves | `BRIEF.md`, `PROGRESS.md` |
| 0.5 | Music & script analysis | none (deterministic) | beat grid, line allocation |
| 1 | Style **elicitation** | **user picks from rendered frames** | `STYLE_BIBLE.md`, `theme.ts`, `fonts.ts` |
| 2 | **Visual storyboard** (generated) | **user approves the board** | still frames + timing table |
| 3 | Shard *(conditional)* | self-check | `beats/*.md` |
| 4 | Motion build | per-beat done criteria | compositions |
| 5 | QA | pre-flight + full render | deliverable |

---

## 6. Acceptance criteria for the revised method

A run is only correct if all of these hold:

1. The user saw rendered frames **before** approving any aesthetic decision.
2. The user was **asked** for the typographic and visual direction; it was never
   inferred.
3. The user was asked, per artifact, whether they already had one.
4. Every on-screen word traces to the user's script.
5. Every asset used was viewed at its in/out point and verified clean.
6. The beat grid was measured from the actual audio, not assumed.
7. The agent rendered and reviewed its own output before every user gate.
8. No artifact in the planning folder contradicts what was built.


---

# PART II — Run 2 (rewritten method) — the animation-layer failures

The rewritten method fixed Part I: discovery elicited instead of guessed,
references were extracted frame-by-frame into a library with per-item confirms,
the storyboard was gated as pixels, the plan froze cleanly. **None of those
regressed.** What failed next was everything the method delegates to "the build
just animates it."

## 7. New BIBLE laws (each traced to a shipped defect)

### 7.1 Reading-hold law — text timing is arithmetic, not taste
```
MIN_LEGIBLE_HOLD = max(0.70s, 0.25s + characters ÷ 17)
```
0.25 s = visual acquisition (saccade + fixation ≈ simple reaction time).
17 chars/s = Netflix adult-English subtitle standard; BBC 160–180 wpm agrees —
calibrated for reading-while-watching, which is exactly this case.
"Hold" = FULLY legible: reveal and exit frames do not count.
- Shipped defects it would have caught: a 21-char line with **7 f (0.23 s)** of
  legibility — under acquisition time alone; a 48-char line at 0.47 s while the
  13-char line beside it idled at 2.57 s.
- **Budget PER LINE, not per scene.** A scene can pass its total while lines
  inside it fail in both directions — that exact bug shipped.
- **Feasibility at discovery:** Σ min-holds vs duration is day-one arithmetic.
  This script needed 667 f against a 600 f spec, discovered only after the
  whole piece was animated. Run the sum at intake; extending later cost two
  full re-times (600 → 870 → 960 f).
- Typed-out reveals read-along with the caret: count the window from typing
  START (plus a margin), not from completion.

### 7.2 Anti-repetition law — one device, one signature, per scene
A reel-wide ledger: reveal device, camera signature, transition, supporting
elements. Any device reused unvaried is a tic ("it's using the same fucking
animation again — lazy work"). Same law as A1's "never single-speed", lifted to
the reel level. High-contrast inversion devices (black↔white) strobe past TWO
back-to-back repetitions, and by the second repetition must be revealing the
incoming scene's elements.
- **Implementation trap that shipped:** camera "variants" were added but every
  call site passed explicit overrides that replaced the profile — dead code,
  identical moves, for a whole session. *Parameterising a device is not varying
  it; verify the variation reaches the render.*

### 7.3 Boundary law — transitions continue, never reset
No exit → gap → entrance, anywhere: between scenes AND between lines inside a
scene. The outgoing element converges to a point / covers the frame; the
incoming grows from that same origin (the reel's own L-25 grammar generalised).
Convergence must resolve to ZERO — collapsing to 28 % left a lingering smudge
that read as stuck. Techniques that worked: overrun the outgoing wipe a few
frames past the cut and paint it ON TOP of the successor (JSX paint order);
complete an inversion exactly AT the cut into a same-colour ground; persist the
transition's shape as the next scene's compositional anchor.

### 7.4 Focus law — the focal plane sits on the words
In any DOF rig, focusZ follows the narrative target, and the target is the
copy. A "camera push" that ramped focusZ off the type plane shipped 2.25 px of
permanent blur on a hero line ("How in the— is blur… the fuck why?").

### 7.5 Measure, don't eyeball
Optical alignment claims must be verified against rendered INK bounds, not
CSS boxes: fonts render outside their boxes (Anton sits ~0.05em above box-top;
Italianno's box is far taller than its visual mass). Shipped fixes that needed
measurement: rule width ≠ word ink width; script-face nesting; strike-bar
position. ffmpeg raw-frame + threshold scan is enough.

## 8. Method changes (pipeline, not craft)

### 8.1 An execution plan is not enough — the ANIMATION layer needs its own contract
Run 2's plan specified scenes, copy, transitions verbatim — and the animation
pass still failed 8/10 scenes, because cue-level timing lived in code no
document governed. Fix: a machine-checkable **timing contract**
(`timeline.ts` + `copyTiming.ts` mirror) written BEFORE scenes, with per-line
legible windows derived from the reading law, device assignments per scene, and
`npm run lint` failing on any violation. The successful rebuild designed the
contract first and wrote scenes to satisfy it — every window passed before any
scene code existed.

### 8.2 §A9 look-passes cannot catch duration defects
Every timing failure shipped THROUGH an honest render-and-look pass: a still
cannot show how long a thing held. The method needs an ARITHMETIC pre-flight
beside the visual one. (Conversely: only looking caught the smudge, the disc
overlap, the strobe — both checks, always.)

### 8.3 Verify edits landed — silent string-replace is a real failure class
One scene silently missed two rounds of edits (a comment broke the match;
`str.replace` no-ops on miss) and stale code shipped while PROGRESS said fixed.
Post-condition-check every scripted edit, scoped to the exact target (two
false alarms came from over-broad assertions).

### 8.4 Artifacts drift unless reconciled on resume
On session resume the plan's scene table said ⬜/AT-PROOF-GATE while PROGRESS
said all-built. Resume ritual: read PROGRESS, then VERIFY against code and
renders, then reconcile every artifact before new work.

### 8.5 Rebuilds must be visibly new
"Make a new sequence" was implemented in-place under the same composition ID
with the old files deleted — invisible in Studio, user rightly asked "did you
not make a new sequence??" Register rebuilds as new compositions (V1/V2 side
by side until culled), and never delete a superseded sequence that isn't in
git — renders are not source.

### 8.6 Tooling corrections
- **analyze-audio.py under-resolves BPM** (reported 139.36; truth 140.000).
  Verify by full-track grid-alignment scoring — tempo error is cumulative, so
  the tail disambiguates decisively (scores 0.230 vs 0.039). Fix the script.
- **Vimeo blocks all automated access** (yt-dlp OAuth, player config 403,
  fetch = bot page). Local files are the primary reference path, not fallback.
- **A CSS filter on an ancestor flattens 3D** — blur/warp per plane, never on
  the space wrapper.
- Google-fonts module names drift from display names (BigShoulders, not
  BigShouldersDisplay) — check the package dir, not memory.

## 9. User style rulings from run 2 (carry into any KLIK work)
- Centred type; a still = ONE key phrase (sequential reveals live in motion —
  cramming a segment's copy into a frame is what reads as "slides").
- Punctuation is copy: dropped quotation marks are a §A8 violation.
- Sentence case can be a device (the one lowercase line reads as speech cut
  off); scoped one-scene faces (typewriter, tall cursive italic) act as
  punctuation, not a second system.
- Gradient ramps: fixed saturation + lightness, hue-only movement; "deep" =
  high sat LOW light (78/56 reads pastel; 92/34 reads deep); final ruling was
  a single teal→dark-blue material everywhere.
- Backgrounds must RELATE to the transition that produced them (the contract's
  circle became the next scene's anchor disc).
- Grounds off-pure (#0A0A0A / #F0F0F0) — pure black/white reads as a lit
  screen, not print.

## 10. Updated acceptance criteria (run 2 additions)
9.  Every line's legible window passes the reading law — enforced by a build
    check, not by review.
10. Script-vs-duration feasibility computed at discovery, before any gate.
11. A device ledger exists; no reveal/camera/transition repeats unvaried.
12. Every boundary continues (shared origin); none resets.
13. Scripted edits carry post-condition checks; artifacts reconciled on resume.
14. Superseded sequences stay visible (and in git) until the user culls them.

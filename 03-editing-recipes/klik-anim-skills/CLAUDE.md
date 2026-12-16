# Agent guide — Klik Motion-Graphics System

This repo is the **source + packaging** for three Claude skills. It contains
no app code — the deliverables are the skill folders themselves.

## Architecture (the one rule that matters)

- **`klik-anim/`** — standalone skill. Element-animation craft: everything
  that moves WITHIN the shot. Craft laws (Part A, incl. frame laws A10–A12,
  material A13, device ledger A14, boundaries A15), Remotion layer (Part B),
  style hooks + interview (Part C: pacing dial C0.5, C2), pre-flight
  (Part D), effect recipes (`references/effects.md`).
- **`klik-cam/`** — standalone-ish sibling: camera movement only. Owns the
  camera dial C0 and the camera grammar (CAM-1..4) + CAM checklist. Cites
  klik-anim's base laws (A0/A1/C0.5 bind camera parameters too); knows
  nothing about the method.
- **`klik-remotion-method/`** — orchestration skill for producing complete
  videos. **Depends on both**; it references their sections by number
  (e.g. "§A8", "C0.5", "klik-cam C0") and must NEVER duplicate their content.
  Pipeline: discovery (SSOT) → visual storyboard (pixel-gated) → frozen
  execution plan → build (timing contract first) → QA-in-fresh-context.
  Stage instructions live in `references/*.md` (loaded one at a time);
  artifact templates in `templates/`; tooling in `scripts/`.

Dependency direction is one-way: klik-anim knows only klik-cam exists (a
pointer, no content); neither knows anything about the method. Craft laws
(klik-anim Part A) outrank any style/method decision.

`METHOD-FEEDBACK.md` (repo root) is the field report from real production
runs — the change-spec the current skills were iterated against. Historical
record: append, don't rewrite.

Roadmap (deliberately deferred): deep-dive expansion of klik-anim's animation
principles first, then klik-cam's camera language (pose-graph recipes, rigs,
move vocabularies).

## Editing workflow

1. Edit the skill folders only. `dist/` is generated — never edit it by hand.
2. Run `./scripts/package.sh` to regenerate `dist/` (a `.zip` + `.skill` per skill).
3. Commit source and `dist/` together.

## Invariants

- Folder name = skill `name:` frontmatter = the `/command`. Renaming any skill
  means updating: folder, frontmatter, all cross-references (grep the old
  name), `scripts/package.sh`, README, INSTALL — and regenerating `dist/`.
- The `description:` frontmatter drives auto-invocation — edit with care.
- klik-anim references official Remotion skills (`remotion-create`,
  `remotion-docs`, …). Those are external tools, not part of this repo —
  don't "fix" their names.

## Testing a change

`cp -R <skill-folder> ~/.claude/skills/`, restart the Claude session, confirm
the `/command` appears and the skill triggers on a matching prompt.

#!/usr/bin/env bash
# Regenerate the distributable packages from the source skill folders.
# Run from the repo root: ./scripts/package.sh
# The skill folders are the single source of truth — never edit dist/ by hand.
set -euo pipefail
cd "$(dirname "$0")/.."

SKILLS=(klik-anim klik-cam klik-remotion-method)

mkdir -p dist
for skill in "${SKILLS[@]}"; do
  rm -f "dist/$skill.zip" "dist/$skill.skill"
  # .zip → Claude Code / VS Code extension (unzip into ~/.claude/skills/)
  zip -r -X "dist/$skill.zip" "$skill" -x "*.DS_Store"
  # .skill → Cowork (same archive, drag into chat → Save skill)
  cp "dist/$skill.zip" "dist/$skill.skill"
done

echo
echo "Packages rebuilt:"
ls -la dist/

#!/usr/bin/env bash
# The repo's checks. Exit 0 only when the branch is fit to review.
#
# The gate runs this script from the main checkout with the job's worktree as
# the working directory. Keep it fast, deterministic and non-interactive: no
# watch modes, no prompts, nothing that rewrites files.
set -euo pipefail

# Fresh worktrees have no node_modules.
if [ ! -d node_modules ]; then
  npm ci --prefer-offline --no-audit --no-fund
fi

# Typecheck app and specs (the project has no linter configured).
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit

# Unit tests (Vitest via @angular/build:unit-test), single run.
npx ng test --watch=false

# Production build (includes SSR).
npx ng build

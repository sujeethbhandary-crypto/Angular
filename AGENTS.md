# AGENTS.md

Angular 21 property/housing listings app with SSR (`@angular/ssr` + Express),
PrimeNG, and Vitest unit tests via `@angular/build:unit-test`.

## Setup

```bash
npm ci
```

No env files are needed.

## Dev server

```bash
npx ng serve --port <port>
```

Defaults to http://localhost:4200/.

## Validation

These match `factory/checks.sh`:

```bash
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit
npx ng test --watch=false
npx ng build
```

Formatting uses Prettier (`.prettierrc`); format the files you change with
`npx prettier --write <files>`.

## Theming

The app follows the OS/browser theme through `prefers-color-scheme`; there is no
toggle.

- All colours live as custom properties on `:root` in `src/styles.css`, with
  their light values.
- The dark values override those properties in the single
  `@media (prefers-color-scheme: dark)` block in the same file.
- New component CSS must use these `var(--...)` custom properties instead of
  literal colours. Add a new `--<role>-color` property (with a dark value) when
  none fits.

## Software factory

`/factory run` builds every open GitHub issue labeled `factory` through
intake → spec → build → gate → review → approve, one PR per issue. State is in
`factory/jobs/` (gitignored); `factory/bin/job` is its only writer. Checks:
`factory/checks.sh`. Dashboard: `cd factory && python3 -m http.server`, then
open http://localhost:8000/dashboard.html.

Each job works in its own git worktree, a full checkout of the repo at
`.worktrees/<job-id>` (gitignored). A tool run from the repo root that doesn't
read `.gitignore` sees those copies too; exclude `.worktrees/` in its config.

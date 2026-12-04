---
name: verify
description: Typecheck, lint and unit-test superdesk-ui-framework. Run before every commit, and whenever asked to check or verify changes in this repo.
allowed-tools: Bash(export PATH=*) Bash(npx tsc *) Bash(npm run lint*) Bash(npm run unit-test*) Bash(npx tslint *) Bash(npx prettier *) Bash(git status*) Bash(git diff*)
---

# Verify superdesk-ui-framework

Every command needs Volta's node 22. Prefix each Bash call with:

```bash
export PATH="$HOME/.volta/bin:$PATH"
```

Node 14 errors such as `Unexpected token '??='` are a version problem, not a broken build.

## Steps

1. `git status --short` and `git diff --name-only HEAD` to list the changed files.
2. Typecheck: `npx tsc -p tsconfig.json --noEmit; echo "EXIT=$?"`
3. Lint: `npm run lint; echo "EXIT=$?"`. This runs tsc, prettier `--check`, eslint on `app/`, tslint on `app-typescript/`, the playground lint and the Mocha suite, and stops at the first failure.
4. If lint fails:
    - prettier: `npx prettier --write <changed files>`
    - tslint: `npm run lint-fix`
    - Then rerun step 3. Fix nothing outside the changed files.

## Reading results

- Pass means `EXIT=0`. Empty output is not a pass. Never pipe a check through `grep` or `tail` without keeping its exit code.
- An error in a file the current diff touches blocks the commit. An error only in untouched files is pre-existing: report it, don't fix it, don't block.
- If a step fails for a reason you can't fix in the changed files, stop and report the command, exit code and first error. Don't commit.

## Report

One line per check: command, exit code, and pass, fail, or pre-existing only.

If `app-typescript/` or `app/styles/` changed, add a reminder that client-core and planning consume the build output. Rebuild `react/` with `npx tsc` or `dist/` with `npx webpack --config tasks/webpack.prod.js` before checking them there.

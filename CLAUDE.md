# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

## Core Rules

1. NEVER use inline styles — all styling lives in SCSS files in app/styles/. This applies everywhere without exception, including `.stories.tsx` files and any other demo or example code.
2. NEVER hardcode values — always use a CSS variable from the token system
3. Token hierarchy: primitive → semantic → component; use semantic tokens (--color-*, --space-*, --text-size-*, --radius-*) in components; never use primitives directly
4. Always use logical properties (padding-inline, margin-block-end, etc. instead of left/right/top/bottom)
5. For layout and typography in JSX, reach for utility classes from `app/styles/utilities/` first (flex, gap, text size, text color, spacing, etc.) before considering any other approach.

---

## Project Overview

A React component library (with legacy Angular 1.x support) for the Superdesk journalism platform.

---

## Quick Reference

### Dev Commands


| Command               | Description                                                    |
| --------------------- | -------------------------------------------------------------- |
| `npm start`           | Dev server at `localhost:9100`                                 |
| `npm run storybook`   | Storybook dev at `localhost:6006`                              |
| `npm run unit-test`   | Run all Mocha tests                                            |
| `npm run lint`        | Full lint suite (tsc + prettier + eslint + tslint + unit-test) |
| `npm run lint-fix`    | Auto-fix TSLint issues                                         |
| `npm run format-code` | Format with Prettier (`--write`)                               |
| `npm run build`       | Full production build (tsc → webpack → storybook → copy)       |
| `npm run watch`       | Watch mode: webpack + tsc                                      |


> There is no command to run a single test file. All tests run via `npm run unit-test`.

---

## Repository Structure

### Key Directories


| Path                         | Purpose                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------- |
| `app-typescript/components/` | ~90 React/TypeScript components (primary deliverable)                                                   |
| `app-typescript/index.ts`    | All React components **must** be exported here                                                          |
| `app/scripts/`               | Angular 1.x modules and directives — **legacy, do not add new components here**                         |
| `app/styles/`                | SCSS stylesheets (design tokens, component styles) — see `[app/styles/CLAUDE.md](app/styles/CLAUDE.md)` |
| `.storybook/`                | Storybook 10 config (`main.ts`, `preview.ts`)                                                           |
| `tasks/`                     | Webpack configurations (dev/prod)                                                                       |
| `dist/`                      | Build output — **do not edit**                                                                          |


### Build Outputs


| File                           | Description                                                        |
| ------------------------------ | ------------------------------------------------------------------ |
| `dist/superdesk-ui.bundle.js`  | UMD bundle (main entry point for consumers)                        |
| `dist/superdesk-ui.bundle.css` | Extracted CSS                                                      |
| `react/index.d.ts`             | TypeScript declarations (generated from `app-typescript/index.ts`) |
| `dist/storybook/`              | Static Storybook (copied from `storybook-static/` after build)     |


---

## React Components

- **TypeScript strict mode** is enforced (`noImplicitAny`, `noUnusedLocals`, etc.)
- Export every new component from `app-typescript/index.ts`
- TSLint is used for `app-typescript/`; ESLint for `app/`
- Each component can have a `.stories.tsx` file placed alongside it

---

## Testing

Tests use **Mocha + Enzyme** (React 16 adapter) + jsdom. Test files are co-located with components and match `app-typescript/**/*.spec.`*. Configuration is in `.mocharc.json`.

---

## Storybook

### Story File Conventions

Story files are named `ComponentName.stories.tsx` and placed alongside the component in `app-typescript/components/`.

**Critical:** This project uses React 16, which requires an explicit React import in every file that uses JSX:

```typescript
import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
```

### Story Format (CSF 3.0)

```typescript
const meta = {
    title: 'Components/Basic Components/YourComponent', // Components/<category>/<name>
    component: YourComponent,
    tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Playground: Story = {
    args: {
        /* default props */
    },
};
```

Every component should have a `Playground` story. See `app-typescript/components/Button.stories.tsx` as the reference implementation.

> Storybook uses the **Babel compiler** (not SWC) for CI compatibility — do not switch to SWC.

### Storybook in Dev Mode

In dev mode (`npm start`), Storybook is served from `storybook-static/` at `/storybook/index.html` via webpack-dev-server. Run `npm run build-storybook` first if the Storybook link appears broken.
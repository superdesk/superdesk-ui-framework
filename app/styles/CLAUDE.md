# Styles – CLAUDE.md

## Core Rules

- **Never use hardcoded values.** Always use a CSS variable from the design-tokens system.
- **Never use inline styles.** All styling must live in SCSS files.
- **Always check `design-tokens/` first** before introducing any value for color, spacing, radius, shadow, or typography.
- **Always use logical properties**.
- **Do not add or modify files in `deprecate/`.** That folder is managed manually and contains legacy files awaiting removal.
- **Do not write CSS/SCSS like this**:

```
.block {
    &__element {
        padding: var(--space-1);
    }
}
.block__elemet {
    &--modifier {
        padding: var(--space-2);
    }
}
```

Use full classnames when nesting. Like this:

```
.block {
    .block__element {
        padding: var(--space-1);
    }
}
.block__elemet {
    &.block__elemet--modifier {
        padding: var(--space-2);
    }
}
```

---

## Class Naming

- **New classes are unprefixed.** Do not put `sd-` on a new class. Existing `sd-*`
  classes stay as they are — the prefix is frozen legacy nomenclature, not something to
  strip retroactively.
- **Prefer distinctive compound nouns; avoid bare generics.** `floating-surface` greps
  cleanly; `.menu`, `.popup`, `.panel`, `.tooltip` do not — several already exist bare
  across the stack and are painful to search.
- **No modifier without a base.** `--floating` implies a variant axis, so
  `.surface--floating` is wrong when nothing else modifies `.surface`. Use a single
  name: `.floating-surface`. (`.sd-shadow--z2` is legacy, not a pattern to copy.)

The prefix was implicitly buying collision avoidance, which is why the compound-noun
rule replaces it. That insurance isn't needed here: Bootstrap's CSS is never loaded into
the Superdesk bundle — only its jQuery plugins, via `scripts/vendor.ts` — and PrimeReact
self-segregates under `.p-*`. Against that, `sd-` only costs searchability: it sits on
every class, so it discriminates nothing, and typing it in autocomplete returns the
entire design system.

---

## Folder Structure

```
/styles/
├── design-tokens/
│   ├── primitives/        ← raw scales (colors, spacing, etc.) — index: _primitives.scss
│   │   └── _dimensions.scss   ← space, gap, radius, width, text-size, line-height
│   ├── semantic/          ← contextual roles (bg, text, border, etc.) — index: _semantics.scss
│   │   ├── _semantic-layout.scss  ← app-shell chrome (nav, subnav, sidebar, main menu)
│   │   └── _semantic-sizing.scss  ← cross-component sizes (form element heights)
│   └── components/        ← component-scoped tokens — index: _components.scss
├── deprecate/             ← legacy files, do not modify
└── ...
```

### Where global dimension tokens go

Sizes used by more than one component (and by Superdesk / Planning) belong in the
**semantic** tier, not the component tier — they must be settable on `:root`.

- **App-shell chrome** → `semantic/_semantic-layout.scss`. These are singletons, so
  they carry no category prefix: `--nav-height`, `--subnav-height`,
  `--sidebar-menu-width`, `--main-menu-width`. Theme-invariant — never redeclare
  them under `[data-theme]`.
- **Cross-component size sets** → `semantic/_semantic-sizing.scss`. Sets with
  variants keep their prefix: `--form-element-height-md`.
- Bind them to `--base-increment`, not to `--space-*` — nav height is not spacing,
  and the false coupling means retuning spacing silently retunes the chrome.

---

## Token Hierarchy

```
Primitive Tokens  →  Semantic Tokens  →  Component Tokens
(raw values)         (meaningful roles)   (component-scoped)
```

- **Primitive tokens** are raw values (`--green-brier-500`, `--space-4`). Never use them directly in components.
- **Semantic tokens** map primitives to meaningful roles and define themes (`--color-text-default`, `--color-interactive-hover`, `--radius-md`). Use these in components unless a component token exists.
- **Component tokens** are scoped to a specific component and map to semantic tokens (`--button-color-bg-primary-hover`, `--button-padding-inline-lg`).

---

## Token Naming Patterns


| Token tier            | Pattern                                            | Example                                           |
| --------------------- | -------------------------------------------------- | ------------------------------------------------- |
| Primitive — color     | `--{name}-{shade}-{alpha}`                         | `--buoyant-grey-500-a24`                          |
| Primitive — spacing   | `--space-{scale}`                                  | `--space-4`                                       |
| Semantic              | `--{category}-{element/role/status}-{variant}`     | `--color-surface-base`, `--color-success-default` |
| Component — color     | `--{component}-color-{property}-{variant}-{state}` | `--button-color-bg-primary-hover`                 |
| Component — spacing   | `--{component}-{property}-{direction}-{size}`      | `--button-padding-inline-lg`                      |
| Component — dimension | `--{component}-{property}-{size}`                  | `--button-height-lg`                              |


## Key Rules

1. **State is exclusive to color tokens** — spacing and dimension tokens never vary by interaction state.
2. **Colors are consistent across sizes** — color tokens vary by variant, not by component size.
3. **Omit segments that add no value** — skip a segment if only one option exists.
4. **Include `color-` only when the property is ambiguous** — `bg`, `text`, and `border` need it; `padding`, `radius`, and `shadow` don't.

---

## Migrating SCSS variables to tokens

The end state is that the SCSS variable is **deleted** and every call site reads the
token directly. As an intermediate step you can bridge it — point the variable at the
token so call sites keep compiling:

```scss
$border-radius__base--small: var(--radius-sm);
```

Bridge only to stage a large migration; do not leave the alias behind. Deleting the
variable is also the safer path, because it turns every missed call site into a loud
`Undefined variable` error instead of the silent failures below.

**Before flipping or deleting a variable, grep for Sass-time arithmetic on it.** Once it
holds a `var()` expression it is a string to Sass, and every arithmetic form fails
*without failing the build*:

| Source                    | Result                                            |
| ------------------------- | ------------------------------------------------- |
| `math.div($v, 2)`         | deprecation warning only; emits `var(--v)/2`      |
| `$v - 1`                  | no warning at all; emits `var(--v)-1`             |
| `$v * 2`                  | breaks the compiler                               |
| `-($v)`                   | no warning at all; emits `-var(--v)`              |

**Search for all four forms, including inside `#{}` interpolation** — `#{$v}`, `-($v)`
and `#{$v * 2}` all evade a naive `$v [-+*/]` grep. Use:

```bash
grep -rnE '\$v\s*[-+*/]|[-+*/]\s*\$v|-\(\s*\$v|math\.[a-z]+\([^)]*\$v|#\{[^}]*\$v' app/styles
```

All but the compiler-breaking form emit invalid CSS that the browser silently drops.
Rewrite each site as `calc()`:

| Source        | Rewrite                          |
| ------------- | -------------------------------- |
| `math.div($v, 2)` | `calc(var(--v) / 2)`         |
| `$v - 1`      | `calc(var(--v) - 1px)`           |
| `$v * 2`      | `calc(var(--v) * 2)`             |
| `-($v)`       | `calc(var(--v) * -1)`            |

Two rules for the rewrite: `calc()` needs whitespace around `-` and `+`, and every
operand in an addition or subtraction must carry a unit — Sass coerced unitless numbers
against the variable's unit, CSS will not.

Verify the compiled output afterwards. Note the sign can appear on *either* side of
`var()`, so check both:

```bash
grep -nE '[-+]var\(|var\(--[a-z0-9-]+\)\s*[*/]|var\([^)]*\)\s*[-+]\s*[0-9]' dist/superdesk-ui.bundle.css
```

Any hit outside a `calc()` is a silently broken declaration.


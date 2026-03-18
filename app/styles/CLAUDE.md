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

## Folder Structure

```
/styles/
├── design-tokens/
│   ├── primitives/        ← raw scales (colors, spacing, etc.) — index: _primitives.scss
│   ├── semantic/          ← contextual roles (bg, text, border, etc.) — index: _semantics.scss
│   └── components/        ← component-scoped tokens — index: _components.scss
├── deprecate/             ← legacy files, do not modify
└── ...
```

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


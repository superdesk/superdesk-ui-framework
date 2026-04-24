# Alert Component Token Extraction

## Files changed

- `app/styles/design-tokens/components/_alerts.scss` — created (component token definitions)
- `app/styles/design-tokens/components/_components.scss` — added `@use 'alerts'`
- `app/styles/_alerts.scss` — updated (replaced hardcoded values and legacy tokens)

---

## Tokens created (49 total)

### Border radius

| Token | Maps to |
|---|---|
| `--alert-radius` | `--radius-md` |

### Shadows

| Token | Maps to |
|---|---|
| `--alert-shadow` | `--shadow-z2` |
| `--alert-shadow-small` | `--shadow-z1` |

### Spacing — default size

| Token | Maps to | Source value |
|---|---|---|
| `--alert-padding-block` | `--space-2` (16px) | `1.8rem` |
| `--alert-padding-inline-start` | `--space-3` (24px) | `2rem` |
| `--alert-padding-inline-end` | `--space-4` (32px) | `3rem` |

### Spacing — small size

| Token | Maps to | Source value |
|---|---|---|
| `--alert-padding-block-small` | `--space-1` (8px) | `0.7rem` |
| `--alert-padding-inline-start-small` | `--space-1-5` (12px) | `1.2rem` (exact) |
| `--alert-padding-inline-end-small` | `--space-3` (24px) | `2.4rem` (exact) |

### Icon sizes

| Token | Maps to | Source value |
|---|---|---|
| `--alert-icon-size` | `--space-4` (32px) | `3.2rem` (exact) |
| `--alert-icon-size-small` | `--space-3` (24px) | `2.4rem` (exact) |

### Solid variants — text

| Token | Maps to | Replaces |
|---|---|---|
| `--alert-color-text-solid` | `--color-text-ondark` | `colors.$white` |

### Solid variants — backgrounds

| Token | Maps to | Replaces |
|---|---|---|
| `--alert-color-bg-neutral` | `--color-neutral-light-default` | `--sd-colour-alert-bg-neutral` |
| `--alert-color-bg-info` | `--color-info-default` | `--sd-colour-info` |
| `--alert-color-bg-success` | `--color-success-default` | `--sd-colour-success` |
| `--alert-color-bg-warning` | `--color-warning-default` | `--sd-colour-warning` |
| `--alert-color-bg-alert` | `--color-alert-default` | `--sd-colour-alert` |
| `--alert-color-bg-highlight` | `--color-highlight-default` | `--sd-colour-highlight` |
| `--alert-color-bg-primary` | `--color-primary-default` | `--sd-colour-superdesk` |

### Hollow variants — backgrounds

| Token | Maps to | Replaces |
|---|---|---|
| `--alert-color-bg-hollow-neutral` | `--color-surface-subdued` | `hsla(neutral-hsl, 0.05)` |
| `--alert-color-bg-hollow-info` | `--color-info-translucent` | `hsla(info-hsl, 0.05)` |
| `--alert-color-bg-hollow-success` | `--color-success-translucent` | `hsla(success-hsl, 0.05)` |
| `--alert-color-bg-hollow-warning` | `--color-warning-translucent` | `hsla(warning-hsl, 0.05)` |
| `--alert-color-bg-hollow-alert` | `--color-alert-translucent` | `hsla(alert-hsl, 0.05)` |
| `--alert-color-bg-hollow-highlight` | `--color-highlight-translucent` | `hsla(highlight-hsl, 0.05)` |
| `--alert-color-bg-hollow-primary` | `--color-primary-translucent` | `hsla(superdesk-hsl, 0.05)` |

### Hollow variants — borders

| Token | Maps to | Replaces |
|---|---|---|
| `--alert-color-border-hollow-neutral` | `--color-line-strong` | `--sd-colour-line--strong` |
| `--alert-color-border-hollow-info` | `--color-info-default` | `--sd-colour-info` |
| `--alert-color-border-hollow-success` | `--color-success-default` | `--sd-colour-success` |
| `--alert-color-border-hollow-warning` | `--color-warning-default` | `--sd-colour-warning` |
| `--alert-color-border-hollow-alert` | `--color-alert-default` | `--sd-colour-alert` |
| `--alert-color-border-hollow-highlight` | `--color-highlight-default` | `--sd-colour-highlight` |
| `--alert-color-border-hollow-primary` | `--color-primary-default` | `--sd-colour-superdesk` |

### Hollow variants — text / icon color

| Token | Maps to | Replaces |
|---|---|---|
| `--alert-color-text-hollow-neutral` | `--color-text-muted` | `--color-text-muted` (already semantic) |
| `--alert-color-text-hollow-info` | `--color-info-text` | `--sd-colour-info` |
| `--alert-color-text-hollow-success` | `--color-success-text` | `--sd-colour-success` |
| `--alert-color-text-hollow-warning` | `--color-warning-text` | `--sd-colour-warning` |
| `--alert-color-text-hollow-alert` | `--color-alert-text` | `--sd-colour-alert` |
| `--alert-color-text-hollow-highlight` | `--color-highlight-text` | `--sd-colour-highlight` |
| `--alert-color-text-hollow-primary` | `--color-primary-text` | `--sd-colour-superdesk` |

> Note: hollow text now uses the `-text` shade (darker, optimised for legibility) rather than the same colour used for borders.

### Info-btn — hover backgrounds

| Token | Maps to | Replaces |
|---|---|---|
| `--alert-color-bg-info-btn-info-hover` | `--color-info-highlight` | `--sd-colour-info--hover` |
| `--alert-color-bg-info-btn-success-hover` | `--color-success-highlight` | `--sd-colour-success--hover` |
| `--alert-color-bg-info-btn-warning-hover` | `--color-warning-highlight` | `--sd-colour-warning--hover` |
| `--alert-color-bg-info-btn-alert-hover` | `--color-alert-highlight` | `--sd-colour-alert--hover` |
| `--alert-color-bg-info-btn-highlight-hover` | `--color-highlight-highlight` | `--sd-colour-highlight--hover` |
| `--alert-color-bg-info-btn-primary-hover` | `--color-primary-highlight` | `--sd-colour-superdesk--hover` |

> Info-btn default (non-hover) backgrounds reuse the solid-variant bg tokens (`--alert-color-bg-{variant}`) — no duplication needed.

---

## Other stylesheet changes

- `@use "variables/colors"` removed — `colors.$white` replaced by `--alert-color-text-solid`
- `@use "variables/dimensions"` removed — was already unused
- `@mixin sd-alert-hollow` simplified — the HSL computation machinery (`--sd-alert-hs`, `--sd-alert-l`, `--sd-alert-txt`) removed; each hollow variant now sets `--sd-alert-bg`, `--sd-alert-border`, and `--sd-alert-color` directly from component tokens before the mixin include
- SCSS padding/shadow/radius variables (`$sd-alert-padding-*`, `$sd-alert-radius`, `$sd-alert-shadow*`) removed and replaced by component token `var()` calls inline

---

## Values left as-is (with `// TODO:` comments)

| Location | Value | Reason |
|---|---|---|
| `.sd-alert__info-btn` default bg | `var(--sd-colour-neutral)` | 50% opacity grey; no semantic equivalent — deferred |
| `.sd-alert__info-btn:hover` bg | `var(--sd-colour-neutral--hover)` | Same reason |
| `.sd-alert__close:hover` bg | `hsla(0, 0%, 100%, 0.3)` | Translucent white overlay on solid-colour bg; no semantic token |
| `.sd-alert__close:active` bg | `hsla(0, 0%, 100%, 0.5)` | Same |
| `.sd-alert__close` sizing | `2.1rem`, `0.3rem` offsets | Sub-grid icon positioning; no `--space-*` match without visual regression |
| Transition variables | `$sd-alert-transition`, `$sd-alert-transition-small` | Animation/easing values — no token tier covers these |

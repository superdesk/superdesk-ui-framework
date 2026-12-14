# Colour token migration

The deprecated colour tokens in `app/styles/deprecate/_new-colors.scss` are gone. Every colour now comes from the design tokens in `app/styles/design-tokens/`: semantic tokens (`--color-*`) for general roles, and component tokens (`--button-*`, `--card-*`, …) for React components.

This is a breaking change for code outside this repository that reads the old custom properties, uses the `sd-green` variant, or relies on the classes listed below. The same release also removes the old dimension and shadow tokens, a set of legacy classes and some deep-import paths; they are listed here too.

## Find what you need to change

Search your source for the old names:

```sh
grep -rnE -- '--sd-colour|--sd-editor-colour|--sd-item__|--sd-card-header|--sd-shadow(__item|__subnav|__modal|__toast|--z)|--sd-drop-shadow|--space--|--b-radius--|--text-size-(-base|(xx?-)?(small|large)|medium|xxs|xxl)|--width__|--color-(icon-default|label-text|input-bg|input-border|checkbox-border|border-line|navbutton|subnav-bg|modal-Bg|dropdown-menu|bg-[0-9]|selected-bg|kanban|assignment|inset-search|form-bg|text-light|text-lighter)|sd-green' src/
```

And for the removed classes and moved import paths:

```sh
grep -rnE -- 'sd-shadow--z|subnav__sliding-toolbar|sliding-toolbar(__inner|--)|navbtn--left|[^-]navbtn--border-r|sd-grid-item__footer-block--(multi|single)|sd-searchbar--border|side-panel--shadow|components/(ToastMessage|TooltipV2|avatar/)' src/
```

Then look each hit up in the [replacement table](#replacement-table), [Renamed editor theme tokens](#renamed-editor-theme-tokens), [Removed dimension and shadow tokens](#removed-dimension-and-shadow-tokens), [Removed classes](#removed-classes) or [Moved import paths](#moved-import-paths). Hits on `--sd-colour--locked-info` and `--sd-colour--locked-subnav` are superdesk-client-core's own tokens and are not affected. An old token that is no longer defined fails without an error, so the build will not catch it; check the result in the browser.

Removed SCSS variables do fail the build. They are listed in [Removed SCSS variables](#removed-scss-variables).

## Component API changes

- The `readonly` prop of the form inputs (`Input`, `TextArea`, `Select`, `DatePicker`, `DateTimePicker`, `TimePicker`, `DurationInput`, `TagInput` and the others built on `InputWrapper`) is now `readOnly`, as on every other component. TypeScript does not report the old name when the props are spread from an object.
- `Button`, `Label`, `IconLabel` and `StateLabel` no longer accept `type="sd-green"`. Use `type="primary"`.
- `StateLabel` shows the `corrected` state as primary (hollow) instead of green.
- These classes no longer exist; use the `--primary` variant instead:
  `btn--sd-green`, `badge--sd-green`, `label-icon--sd-green`, `sd-alert--sd-green`, `sd-alert__info-btn--sd-green`, `sd-toast--sd-green`.
- `colour-test--1` and `colour-test--2` are removed.
- The SCSS variable `$sd-green` is removed.
- `PanelHeader`'s `color` prop follows the SubNav naming: `light` → `base`, `darker` → `muted`, `blueGrey` → `emphasis`, `blueGreyDarker` → `emphasis-strong`. The matching classes are renamed the same way: `side-panel__header--light`, `--darker`, `--blueGreyDarker` and `--dark-blue-grey` are now `side-panel__header--base`, `--muted` and `--emphasis-strong`, and `side-panel__top-tools--dark-blue-grey` is `side-panel__top-tools--emphasis-strong`.
- `Text`, `Heading` and `Time` take `color="default" | "muted" | "subdued"` instead of `"normal" | "light" | "lighter"`.
- `SubNav`'s `color` prop is renamed the same way, except for `darker`: `light` (the old default) → `muted` for the same surface, `darker` → `subdued`, `blueGrey` → `emphasis`, `blueGreyDarker` → `emphasis-strong`. New values are `default` (now the default, on the sunken surface), `base`, `faded` and `transparent`. The old classes `subnav--darker`, `subnav--blueGrey` and `subnav--blueGreyDarker` still resolve.
- `Panel`'s `background` prop takes `'transparent' | 'base' | 'muted' | 'subdued'`; `'light'` and `'grey'` are gone. Use `base` (the default) for `light` and `subdued` for `grey`. The classes `side-panel--light` and `side-panel--grey` still resolve.
- `Avatar`'s `icon.color` now sets the background of the icon badge. It used to colour the glyph; the glyph now always uses `--avatar-icon-color-text`.
- `AvatarGroup` no longer takes `onClick`. To open your own content when the group is clicked, pass `popoverTrigger="group"` and `popoverContent`. A click handler that runs instead of a popover has no replacement.

## Renamed and new tokens

- `--subnav-color-bg-emphasis` is now `--subnav-color-bg-emphasis-default`, alongside `--subnav-color-bg-emphasis-strong`.
- `--panel-color-bg-emphasis` is now `--panel-color-bg-emphasis-strong`, alongside the new `--panel-color-bg-emphasis-default` and `--panel-color-text-emphasis`.
- `--navbutton-icon-size` moved to `design-tokens/components/_navbutton.scss`; the name is unchanged.
- New semantic tokens: `--color-line-shadow`, `--color-line-shadow-strong`, and `--shadow-item-selected`, `--shadow-item-selected-thin`, `--shadow-item-unread`.
- New component token files: `_navbutton.scss`, `_card.scss`, `_splitter.scss`, `_switch.scss`, `_tooltip.scss`, `_tag-label.scss`, `_toggle-box.scss`. Avatar, Button and Badge gained colour tokens in their existing files.
- `--color-text-muted`, `--color-text-subdued` and `--color-text-inverse` keep their names. They now resolve to the design-tokens values in every theme.

## Renamed editor theme tokens

The editor themes (`.sd-editor--theme-*`) set these tokens. Only the names changed; the values are the same. The old names are not kept as aliases. `--sd-editor-color-text-muted` is new.

| Old token                                | New token                                |
| ---------------------------------------- | ---------------------------------------- |
| `--sd-editor-colour__main-bg`            | `--sd-editor-color-surface-main`         |
| `--sd-editor-colour__main-bg--alt`       | `--sd-editor-color-surface-muted`        |
| `--sd-editor-colour__main-border`        | `--sd-editor-color-line-default`         |
| `--sd-editor-colour__txt`                | `--sd-editor-color-text-default`         |
| `--sd-editor-colour__txt--accent`        | `--sd-editor-color-text-interactive`     |
| `--sd-editor-colour__quote-border`       | `--sd-editor-color-line-strong`          |
| `--sd-editor-colour__controls-border`    | `--sd-editor-color-line-light`           |
| `--sd-editor-colour__controls-bg`        | `--sd-editor-color-surface-subdued`      |
| `--sd-editor-colour__button-bg--active`  | `--sd-editor-color-button-bg-active`     |
| `--sd-editor-colour__button-txt--active` | `--sd-editor-color-button-text-active`   |
| `--sd-editor-colour__field-label-bg`     | `--sd-editor-color-label-bg`             |
| `--sd-editor-colour__field-label-txt`    | `--sd-editor-color-label-text`           |
| `--sd-editor-colour__comment-bg`         | `--sd-editor-color-comment-bg`           |
| `--sd-editor-colour__annotation`         | `--sd-editor-color-annotation-underline` |
| `--sd-editor-colour__removing`           | `--sd-editor-color-removing-text`        |
| `--sd-editor-colour__removing-bg`        | `--sd-editor-color-removing-bg`          |
| `--sd-editor-colour__adding`             | `--sd-editor-color-adding-text`          |
| `--sd-editor-colour__adding-bg`          | `--sd-editor-color-adding-bg`            |
| `--sd-editor-colour__mark-people`        | `--sd-editor-color-mark-people`          |
| `--sd-editor-colour__mark-company`       | `--sd-editor-color-mark-company`         |
| `--sd-editor-colour__soft-limit`         | `--sd-editor-color-text-limit-soft`      |
| `--sd-editor-colour__hard-limit`         | `--sd-editor-color-text-limit-hard`      |

## Removed dimension and shadow tokens

The old names kept "for backwards compatibility" are gone. Values are unchanged unless the note says otherwise.

| Removed token                                                                                                                                    | Use instead                                                                                 | Notes                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `--space--0` to `--space--8` (`--space--0-5`, `--space--1-5`, …)                                                                                 | `--space-0` to `--space-8`                                                                  | Same steps, single dash                                      |
| `--b-radius--x-small`, `--small`, `--medium`, `--large`, `--x-large`, `--full`                                                                   | `--radius-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-full`                                          |                                                              |
| `--text-size--base`                                                                                                                              | `--text-size-base`                                                                          |                                                              |
| `--text-size-xx-small`, `-x-small`, `-small`, `-medium`, `-large`, `-x-large`, `-xx-large`                                                       | `--text-size-2xs`, `-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-2xl`                                |                                                              |
| `--text-size-xxs`, `--text-size-xxl`                                                                                                             | `--text-size-2xs`, `--text-size-2xl`                                                        |                                                              |
| `--width__container--xxx-small`, `--xx-small`, `--x-small`, `--small`, `--medium`, `--large`, `--x-large`, `--xx-large`, `--xxx-large`, `--full` | `--width-container-3xs`, `-2xs`, `-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-2xl`, `-3xl`, `-full` |                                                              |
| `--width__modal--small`, `--medium`, `--large`, `--x-large`                                                                                      | `--modal-width-sm`, `-md`, `-lg`, `-xl`                                                     |                                                              |
| `--sd-shadow--z1` to `--sd-shadow--z4`                                                                                                           | `--shadow-z1` to `--shadow-z4`                                                              |                                                              |
| `--sd-drop-shadow--z1` to `--sd-drop-shadow--z4`, `--sd-drop-shadow--none`                                                                       | `--drop-shadow-z1` to `--drop-shadow-z4`, `--drop-shadow-none`                              |                                                              |
| `--sd-shadow__modal`                                                                                                                             | `--modal-shadow`                                                                            | Under the accessible and contrast themes it is `--shadow-z4` |
| `--sd-shadow__toast`                                                                                                                             | `--toast-shadow`                                                                            | Now `--shadow-z3`                                            |

## Removed classes

| Removed class                                                                        | Use instead                                                                                                    |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `subnav__sliding-toolbar`                                                            | `sliding-toolbar`, or the `SlidingToolbar` / `PanelHeaderSlidingToolbar` components                            |
| `sliding-toolbar--right`, `subnav__sliding-toolbar--right`, `sliding-toolbar__inner` | Put the trailing content in a `sliding-toolbar__right` child; `SlidingToolbar` does this unless `side="start"` |
| `sliding-toolbar--static`                                                            | None; the toolbar is always absolutely positioned over its parent                                              |
| `sd-shadow--z1` to `sd-shadow--z4`                                                   | `shadow--z1` to `shadow--z4`                                                                                   |
| `navbtn--left`, `sd-navbtn--left`, `navbtn--border-r`                                | None; nav buttons have no border any more                                                                      |
| `sd-grid-item__footer-block--multi-l`, `--multi-r`, `--single-r`                     | `sd-grid-item__footer-block--left` and `--right` (`GridItemFooterBlock align`)                                 |
| `sd-searchbar--border-r`, `--border-l`, `--border-l-r`, `--border-bottom`            | None; the search bar draws its own border. Use `boxed` for the bordered variant                                |
| `side-panel--shadow-left`, `side-panel--shadow-right`                                | None; panels float with their own radius and need no edge shadow                                               |

## Moved import paths

Components moved into their own folders. Imports from the package root are not affected; deep imports are. The old lowercase `avatar` paths may still resolve on a case-insensitive file system and then fail on Linux.

| Old path                                                            | New path                                                           |
| ------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `superdesk-ui-framework/react/components/ToastMessage`              | `superdesk-ui-framework/react/components/Toast/ToastMessage`       |
| `superdesk-ui-framework/react/components/avatar/avatar`             | `superdesk-ui-framework/react/components/Avatar/Avatar`            |
| `superdesk-ui-framework/react/components/avatar/avatar-placeholder` | `superdesk-ui-framework/react/components/Avatar/AvatarPlaceholder` |
| `superdesk-ui-framework/react/components/TooltipV2`                 | `superdesk-ui-framework/react/components/Tooltip/TooltipV2`        |

## Visual changes to expect

- Status colours (success, alert, warning, highlight, primary) follow the design-tokens palette: deeper fills, and text colours that adapt to the theme.
- Interactive and primary colours are blue in every theme, including dark and the accessible themes.
- Subdued text is darker in the light theme.
- `PanelHeader color="emphasis"` (formerly `blueGrey`) now paints its blue-grey background. It used to switch the header to the dark theme without giving it a background of its own.
- In the dark theme, modals, the left navigation and forms sit on the page surface instead of a lighter one.
- The theme-invariant dark surfaces (login screen, photo preview) use `--color-surface-floating-dark` and `--color-surface-inverted-medium`.
- Backdrops behind media (image, video and audio previews, crops, grid item thumbnails) use `--color-surface-media`: dark in both themes, darker in the dark one.

## Replacement table

A dash means there is no direct successor; the note says what to use instead. Where a token was used in more than one role, the note gives the replacement for the other role.

| Removed token                                | Use instead                              | Notes                                                                                   |
| -------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| `--collapse-box-button-color-bg-default`     | `--color-surface-dimmed`                 |                                                                                         |
| `--collapse-box-button-color-bg-hover`       | `--color-surface-deep`                   |                                                                                         |
| `--collapse-box-button-color-fg-default`     | `--color-text-default`                   |                                                                                         |
| `--collapse-box-button-color-fg-hover`       | `--color-text-default`                   |                                                                                         |
| `--color-assignment-completed`               | `--color-success-text`                   |                                                                                         |
| `--color-assignment-progress`                | `--color-warning-text`                   |                                                                                         |
| `--color-assignment-to-do`                   | `--color-alert-text`                     |                                                                                         |
| `--color-bg-00`                              | `--color-surface-base`                   |                                                                                         |
| `--color-bg-100`                             | —                                        | Pick a `--color-surface-*` step                                                         |
| `--color-bg-150`                             | —                                        | Pick a `--color-surface-*` step                                                         |
| `--color-bg-200`                             | —                                        | Pick a `--color-surface-*` step                                                         |
| `--color-bg-50`                              | —                                        | Pick a `--color-surface-*` step                                                         |
| `--color-bg-800`                             | `--color-surface-dark`                   |                                                                                         |
| `--color-border-line--light`                 | `--color-line-x-light`                   |                                                                                         |
| `--color-border-line--medium`                | `--color-line-medium`                    |                                                                                         |
| `--color-checkbox-border`                    | `--checkbox-color-border-default`        | Outside the checkbox: `--color-line-medium`                                             |
| `--color-checkbox-border-hover`              | `--checkbox-color-border-hover`          | Outside the checkbox: `--color-line-strong`                                             |
| `--color-dropdown-menu-Bg`                   | `--color-surface-floating-default`       |                                                                                         |
| `--color-dropdown-menu-text`                 | `--color-text-default`                   |                                                                                         |
| `--color-form-bg`                            | —                                        | Removed; it had no users                                                                |
| `--color-grid-item-Bg`                       | `--grid-item-color-bg-default`           |                                                                                         |
| `--color-icon-default`                       | `--color-text-muted`                     | New icons inherit `currentColor`                                                        |
| `--color-input-bg`                           | `--color-surface-muted-translucent`      |                                                                                         |
| `--color-input-bg--focus`                    | `--input-color-bg-focus`                 |                                                                                         |
| `--color-input-bg--hover`                    | `--input-color-bg-hover`                 |                                                                                         |
| `--color-input-border`                       | `--color-line-light`                     |                                                                                         |
| `--color-input-border-hover`                 | `--color-line-strong`                    |                                                                                         |
| `--color-inset-search-bg`                    | `--color-surface-base`                   |                                                                                         |
| `--color-inset-search-border`                | `--color-line-medium`                    |                                                                                         |
| `--color-inset-search-border-hover`          | `--color-line-strong`                    |                                                                                         |
| `--color-kanban-border`                      | `--color-line-x-strong`                  |                                                                                         |
| `--color-label-text`                         | `--color-text-muted`                     |                                                                                         |
| `--color-modal-Bg`                           | `--color-surface-base`                   | Modal and dialog styles: `--modal-color-bg`                                             |
| `--color-navbutton-bg-100`                   | `--navbutton-color-bg-muted-default`     | NavButton `type="darker"`                                                               |
| `--color-navbutton-bg-100-hover`             | `--navbutton-color-bg-muted-hover`       |                                                                                         |
| `--color-navbutton-bg-active`                | `--navbutton-color-bg-primary-default`   |                                                                                         |
| `--color-navbutton-bg-dark`                  | `--navbutton-color-bg-emphasis-default`  | NavButton `type="dark"`                                                                 |
| `--color-navbutton-bg-dark-hover`            | `--navbutton-color-bg-emphasis-hover`    |                                                                                         |
| `--color-navbutton-bg-hover`                 | `--navbutton-color-bg-hover`             | Outside NavButton: `--color-surface-muted-translucent`                                  |
| `--color-navbutton-dropdown-open-bg`         | `--navbutton-color-bg-open`              |                                                                                         |
| `--color-navbutton-shadow-active`            | `--navbutton-shadow-active`              | A full shadow, not a colour                                                             |
| `--color-selected-bg`                        | `--color-item-bg-selected`               |                                                                                         |
| `--color-selected-bg--hover`                 | `--color-item-bg-selected`               |                                                                                         |
| `--color-subnav-bg--00`                      | `--color-surface-muted`                  |                                                                                         |
| `--color-subnav-bg--10`                      | `--color-surface-dimmed`                 |                                                                                         |
| `--color-subnav-bg--blueGrey-00`             | `--subnav-color-bg-emphasis-default`     | Same value, now held by the component token                                             |
| `--color-subnav-bg--blueGrey-10`             | `--subnav-color-bg-emphasis-strong`      | Same value; also `--panel-color-bg-emphasis`                                            |
| `--color-text`                               | `--color-text-default`                   |                                                                                         |
| `--color-text--inverse`                      | `--color-text-inverse`                   |                                                                                         |
| `--color-text-light`                         | `--color-text-muted`                     |                                                                                         |
| `--color-text-lighter`                       | `--color-text-subdued`                   |                                                                                         |
| `--sd-card-header-bg-color--active`          | `--card-header-color-bg-active`          |                                                                                         |
| `--sd-card-header-bg-color--gradient-1`      | `--card-header-bg-gradient`              |                                                                                         |
| `--sd-card-header-bg-color--inactive`        | `--card-header-color-bg-inactive`        |                                                                                         |
| `--sd-card-header-bg-color--light`           | `--card-header-color-bg-light`           |                                                                                         |
| `--sd-card-header-bg-color--normal`          | `--card-header-color-bg-default`         |                                                                                         |
| `--sd-card-header-bg-color--secondary`       | `--card-header-color-bg-secondary`       |                                                                                         |
| `--sd-colour__dashboard-widget-Bg`           | `--color-surface-muted`                  |                                                                                         |
| `--sd-colour__side-menu--hover`              | `--color-item-bg-hover`                  |                                                                                         |
| `--sd-colour__side-panel-border`             | `--color-line-strong`                    |                                                                                         |
| `--sd-colour__splitter`                      | `--splitter-color-border`                |                                                                                         |
| `--sd-colour__tag-label-Bg--1`               | `--tag-label-color-bg-default`           | Outside the tag label: `--color-surface-faded-translucent`                              |
| `--sd-colour__tag-label-Bg--2`               | `--tag-label-color-bg-strong`            | Outside the tag label: `--color-surface-deep`                                           |
| `--sd-colour__tag-label-Bg--highlight-1`     | `--tag-label-color-bg-highlight-subtle`  |                                                                                         |
| `--sd-colour__tag-label-Bg--highlight-2`     | `--tag-label-color-bg-highlight-strong`  | Outside the tag label: `--color-interactive-translucent-strong`                         |
| `--sd-colour__tag-label-Bg--inverse`         | `--tag-label-color-bg-inverse`           |                                                                                         |
| `--sd-colour__tag-label-remove-Bg`           | `--tag-label-remove-color-bg-default`    | Outside the tag label: `hsl(from var(--color-surface-base) h s l / 0.35)`               |
| `--sd-colour__tag-label-remove-Bg--hover`    | `--tag-label-remove-color-bg-hover`      | Outside the tag label: `hsl(from var(--color-surface-base) h s l / 0.85)`               |
| `--sd-colour__tag-label-Txt--inverse`        | `--tag-label-color-text-inverse`         |                                                                                         |
| `--sd-colour__webkit-scrollbar--hover`       | `--scrollbar-color-track-hover`          |                                                                                         |
| `--sd-colour__webkit-scrollbar-thumb`        | `--scrollbar-color-thumb-default`        |                                                                                         |
| `--sd-colour__webkit-scrollbar-thumb--hover` | `--scrollbar-color-thumb-hover`          |                                                                                         |
| `--sd-colour--shadow-line`                   | `--color-line-shadow`                    | Same value                                                                              |
| `--sd-colour--shadow-line--m`                | `--color-line-shadow-strong`             | Same value                                                                              |
| `--sd-colour-alert`                          | `--color-alert-default`                  | For text use `--color-alert-text`                                                       |
| `--sd-colour-alert--active`                  | `--color-alert-default`                  |                                                                                         |
| `--sd-colour-alert--hover`                   | `--color-alert-highlight`                |                                                                                         |
| `--sd-colour-alert--text`                    | `--color-alert-text`                     |                                                                                         |
| `--sd-colour-alert-bg-neutral`               | `--alert-color-bg-neutral`               |                                                                                         |
| `--sd-colour-alert-btn-border`               | `--color-alert-translucent-strong`       |                                                                                         |
| `--sd-colour-alert-hs`                       | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--10`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--100`                   | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--20`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--30`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--40`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--50`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--60`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--70`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--80`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-l--90`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-alert-translucent-10`           | `--color-alert-translucent-subtle`       |                                                                                         |
| `--sd-colour-alert-translucent-25`           | `--color-alert-translucent-strong`       |                                                                                         |
| `--sd-colour-avatar-add`                     | `--avatar-color-add`                     |                                                                                         |
| `--sd-colour-avatar-add--hover`              | `--avatar-color-add-hover`               |                                                                                         |
| `--sd-colour-avatar-bg`                      | `--avatar-color-bg`                      |                                                                                         |
| `--sd-colour-avatar-bg--empty`               | `--avatar-color-bg-empty`                |                                                                                         |
| `--sd-colour-avatar-bg--empty-light`         | `--avatar-color-bg-light`                |                                                                                         |
| `--sd-colour-avatar-bg--light`               | `--avatar-color-bg-light`                |                                                                                         |
| `--sd-colour-avatar-border`                  | `--avatar-color-bg`                      |                                                                                         |
| `--sd-colour-avatar-border--light`           | `--avatar-color-border-light`            |                                                                                         |
| `--sd-colour-avatar-border--light-hover`     | `--color-line-strong`                    |                                                                                         |
| `--sd-colour-avatar-dummy`                   | `--avatar-color-dummy`                   |                                                                                         |
| `--sd-colour-avatar-outline--offline`        | `--avatar-color-outline-offline`         |                                                                                         |
| `--sd-colour-avatar-outline--online`         | `--avatar-color-outline-online`          |                                                                                         |
| `--sd-colour-background__base--00`           | `--color-surface-base`                   |                                                                                         |
| `--sd-colour-background__base--10`           | —                                        | Pick a `--color-surface-*` step                                                         |
| `--sd-colour-background__base--20`           | —                                        | Pick a `--color-surface-*` step                                                         |
| `--sd-colour-background__base--30`           | —                                        | Pick a `--color-surface-*` step                                                         |
| `--sd-colour-background__left-nav`           | `--color-surface-base`                   |                                                                                         |
| `--sd-colour-background__main-list`          | `--color-surface-muted`                  |                                                                                         |
| `--sd-colour-background__tooltip`            | `--tooltip-color-bg`                     |                                                                                         |
| `--sd-colour-bg__button-nav-btn`             | `transparent`                            |                                                                                         |
| `--sd-colour-bg__button-nav-btn--active`     | `--color-surface-deep`                   |                                                                                         |
| `--sd-colour-bg__button-nav-btn--hover`      | `--color-surface-faded-translucent`      |                                                                                         |
| `--sd-colour-bg__desk-select`                | None                                     | Was not used by the framework; `--color-interactive-default` matches the light theme    |
| `--sd-colour-bg__desk-select--worspace`      | None                                     | No replacement                                                                          |
| `--sd-colour-bg__grid-item--selected`        | `--grid-item-color-bg-selected`          |                                                                                         |
| `--sd-colour-bg__photo-preview`              | `--color-surface-floating-dark`          |                                                                                         |
| `--sd-colour-bg__searchbar`                  | `--color-surface-base`                   | In dropdowns use `--color-surface-floating-default`                                     |
| `--sd-colour-bg__slide-in-column-inner`      | `--color-surface-inverted-medium`        |                                                                                         |
| `--sd-colour-bg__sliding-toolbar`            | `--color-item-bg-selected`               |                                                                                         |
| `--sd-colour-bg--00`                         | —                                        | Fixed dark grey; `--color-surface-dark` or `--color-surface-floating-dark`              |
| `--sd-colour-bg--01`                         | `--color-surface-dark`                   |                                                                                         |
| `--sd-colour-bg--02`                         | `--color-surface-floating-dark`          |                                                                                         |
| `--sd-colour-bg--03`                         | —                                        | Fixed dark grey; `--color-surface-dark` or `--color-surface-floating-dark`              |
| `--sd-colour-bg--04`                         | `--color-surface-inverted-medium`        |                                                                                         |
| `--sd-colour-bg--04-a`                       | —                                        | Fixed dark grey; `--color-surface-dark` or `--color-surface-floating-dark`              |
| `--sd-colour-bg--05`                         | —                                        | Fixed dark grey; `--color-surface-dark` or `--color-surface-floating-dark`              |
| `--sd-colour-bg--06`                         | —                                        | Fixed dark grey; `--color-surface-dark` or `--color-surface-floating-dark`              |
| `--sd-colour-bg--07`                         | `--color-text-muted`                     | Was used as text                                                                        |
| `--sd-colour-bg--08`                         | —                                        | Fixed dark grey; `--color-surface-dark` or `--color-surface-floating-dark`              |
| `--sd-colour-bg--09`                         | `--color-line-x-strong`                  | Was used as a border                                                                    |
| `--sd-colour-bg--10`                         | `--color-text-subdued`                   | Was used as text                                                                        |
| `--sd-colour-bg--20`                         | —                                        | Fixed grey; pick a `--color-surface-*` step                                             |
| `--sd-colour-bg--21`                         | —                                        | Fixed grey; pick a `--color-surface-*` step                                             |
| `--sd-colour-bg--22`                         | —                                        | Fixed grey; pick a `--color-surface-*` step                                             |
| `--sd-colour-bg--95`                         | —                                        | Fixed grey; pick a `--color-surface-*` step                                             |
| `--sd-colour-bg--99`                         | —                                        | Fixed grey; pick a `--color-surface-*` step                                             |
| `--sd-colour-bg--99-a`                       | —                                        | Fixed grey; pick a `--color-surface-*` step                                             |
| `--sd-colour-bg-translucent--08`             | `--color-surface-faded-translucent`      |                                                                                         |
| `--sd-colour-bg-translucent--10`             | `--color-surface-muted-translucent`      |                                                                                         |
| `--sd-colour-bottom-bar`                     | `--bottom-bar-color-bg`                  |                                                                                         |
| `--sd-colour-bottom-bar__item`               | `--bottom-bar-item-color-bg-default`     |                                                                                         |
| `--sd-colour-bottom-bar__item--active`       | `--bottom-bar-item-color-bg-active`      |                                                                                         |
| `--sd-colour-bottom-bar__item--hover`        | `--bottom-bar-item-color-bg-active`      |                                                                                         |
| `--sd-colour-btn-bg-neutral`                 | `--color-surface-faded-translucent`      | Button: `--button-color-bg-default`; ToggleBox chevron: `--toggle-box-color-bg-chevron` |
| `--sd-colour-btn-bg-neutral--active`         | `--color-line-strong`                    | Button: `--button-color-bg-active`                                                      |
| `--sd-colour-btn-bg-neutral--hover`          | `--color-line-strong`                    | Button: `--button-color-bg-hover`                                                       |
| `--sd-colour-btn-border-neutral`             | `--color-line-medium`                    |                                                                                         |
| `--sd-colour-btn-txt-neutral`                | `--toggle-box-color-text-chevron`        |                                                                                         |
| `--sd-colour-cool-grey-hs`                   | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--00`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--05`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--10`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--15`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--20`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--23`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--25`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--30`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--35`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--40`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--45`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--50`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--55`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--60`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--65`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--70`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--75`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--80`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--85`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--90`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--95`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--98`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-cool-grey-l--99`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-coverage-state--default`        | `--color-text-subdued`                   |                                                                                         |
| `--sd-colour-coverage-state--not-covering`   | `--color-alert-default`                  |                                                                                         |
| `--sd-colour-coverage-state--on-merit`       | `--color-warning-default`                |                                                                                         |
| `--sd-colour-highlight`                      | `--color-highlight-default`              |                                                                                         |
| `--sd-colour-highlight--active`              | `--color-highlight-default`              |                                                                                         |
| `--sd-colour-highlight--hover`               | `--color-highlight-highlight`            |                                                                                         |
| `--sd-colour-highlight--text`                | `--color-highlight-text`                 |                                                                                         |
| `--sd-colour-highlight-btn-border`           | `--color-highlight-translucent-strong`   |                                                                                         |
| `--sd-colour-highlight-hs`                   | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--10`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--100`               | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--20`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--30`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--40`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--50`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--60`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--70`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--80`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-l--90`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-highlight-translucent-10`       | `--color-highlight-translucent-subtle`   |                                                                                         |
| `--sd-colour-highlight-translucent-25`       | `--color-highlight-translucent-strong`   |                                                                                         |
| `--sd-colour-info`                           | `--color-info-default`                   |                                                                                         |
| `--sd-colour-info--active`                   | `--color-info-default`                   |                                                                                         |
| `--sd-colour-info--hover`                    | `--color-info-highlight`                 |                                                                                         |
| `--sd-colour-info-hs`                        | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--10`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--100`                    | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--20`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--30`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--40`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--50`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--60`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--70`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--80`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-info-l--90`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive`                    | `--color-interactive-default`            |                                                                                         |
| `--sd-colour-interactive--active`            | `--color-interactive-default`            | For text and icons use `--color-interactive-text`                                       |
| `--sd-colour-interactive--alpha-10`          | `--color-interactive-translucent-subtle` |                                                                                         |
| `--sd-colour-interactive--alpha-20`          | `--color-interactive-translucent-subtle` |                                                                                         |
| `--sd-colour-interactive--alpha-30`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--alpha-40`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--alpha-50`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--alpha-60`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--alpha-70`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--alpha-80`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--alpha-90`          | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive--darken-10`         | `--color-interactive-text`               | For fills use `--color-interactive-default`                                             |
| `--sd-colour-interactive--darken-20`         | `--color-interactive-text`               | For fills use `--color-interactive-default`                                             |
| `--sd-colour-interactive--darken-30`         | `--color-interactive-text`               | For fills use `--color-interactive-default`                                             |
| `--sd-colour-interactive--darken-40`         | `--color-interactive-text`               | For fills use `--color-interactive-default`                                             |
| `--sd-colour-interactive--darken-50`         | `--color-interactive-text`               | For fills use `--color-interactive-default`                                             |
| `--sd-colour-interactive--hover`             | `--color-interactive-highlight`          |                                                                                         |
| `--sd-colour-interactive--lighten-10`        | `--color-interactive-highlight`          |                                                                                         |
| `--sd-colour-interactive--lighten-20`        | `--color-interactive-highlight`          |                                                                                         |
| `--sd-colour-interactive--lighten-30`        | `--color-interactive-surface-selected`   |                                                                                         |
| `--sd-colour-interactive--lighten-40`        | `--color-interactive-surface-selected`   |                                                                                         |
| `--sd-colour-interactive--lighten-45`        | `--color-interactive-surface-selected`   |                                                                                         |
| `--sd-colour-interactive--text`              | `--color-interactive-text`               |                                                                                         |
| `--sd-colour-interactive-btn-border`         | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-interactive-hs`                 | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--05`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--10`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--100`             | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--20`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--30`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--40`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--50`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--60`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--70`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--80`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--90`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-l--95`              | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-interactive-translucent-10`     | `--color-interactive-translucent-subtle` |                                                                                         |
| `--sd-colour-interactive-translucent-25`     | `--color-interactive-translucent-strong` |                                                                                         |
| `--sd-colour-line--light`                    | `--color-line-light`                     |                                                                                         |
| `--sd-colour-line--medium`                   | `--color-line-medium`                    |                                                                                         |
| `--sd-colour-line--strong`                   | `--color-line-strong`                    |                                                                                         |
| `--sd-colour-line--x-light`                  | `--color-line-x-light`                   |                                                                                         |
| `--sd-colour-neutral`                        | `--color-line-strong`                    | Switch track: `--switch-color-bg-default`                                               |
| `--sd-colour-neutral--active`                | `--color-line-strong`                    |                                                                                         |
| `--sd-colour-neutral--hover`                 | `--color-line-strong`                    |                                                                                         |
| `--sd-colour-neutral-btn-border`             | `--color-line-strong`                    |                                                                                         |
| `--sd-colour-neutral-hs`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--10`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--100`                 | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--20`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--30`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--40`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--50`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--60`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--70`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--80`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-neutral-l--90`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-overlay-actioning`              | `--color-item-overlay-actioning`         |                                                                                         |
| `--sd-colour-panel-bg--000`                  | `--color-surface-base`                   |                                                                                         |
| `--sd-colour-panel-bg--050`                  | `--color-surface-muted`                  |                                                                                         |
| `--sd-colour-panel-bg--100`                  | `--color-surface-muted`                  |                                                                                         |
| `--sd-colour-panel-bg--200`                  | `--color-surface-subdued`                |                                                                                         |
| `--sd-colour-panel-bg--300`                  | `--color-surface-dimmed`                 |                                                                                         |
| `--sd-colour-primary`                        | `--color-primary-default`                |                                                                                         |
| `--sd-colour-primary--active`                | `--color-primary-default`                |                                                                                         |
| `--sd-colour-primary--hover`                 | `--color-primary-highlight`              |                                                                                         |
| `--sd-colour-primary--text`                  | `--color-primary-text`                   |                                                                                         |
| `--sd-colour-primary-btn-border`             | `--color-primary-translucent-strong`     |                                                                                         |
| `--sd-colour-primary-hs`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--10`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--100`                 | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--20`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--30`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--40`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--50`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--60`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--70`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--80`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-l--90`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-primary-translucent-10`         | `--color-primary-translucent-subtle`     |                                                                                         |
| `--sd-colour-primary-translucent-25`         | `--color-primary-translucent-strong`     |                                                                                         |
| `--sd-colour-quickbar-menu`                  | `--quickbar-menu-color-bg`               |                                                                                         |
| `--sd-colour-secondary`                      | `--badge-color-bg-secondary`             |                                                                                         |
| `--sd-colour-secondary--active`              | —                                        | No secondary family; the badge variant uses `--badge-color-bg-secondary`                |
| `--sd-colour-secondary--hover`               | —                                        | No secondary family; the badge variant uses `--badge-color-bg-secondary`                |
| `--sd-colour-secondary-btn-border`           | —                                        | No secondary family; the badge variant uses `--badge-color-bg-secondary`                |
| `--sd-colour-secondary-hs`                   | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--10`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--100`               | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--20`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--30`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--40`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--50`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--60`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--70`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--80`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-secondary-l--90`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-sidebar-menu--00`               | `--sidebar-menu-color-bg-1`              |                                                                                         |
| `--sd-colour-sidebar-menu--10`               | `--sidebar-menu-color-bg-2`              |                                                                                         |
| `--sd-colour-sidebar-menu--20`               | `--sidebar-menu-color-bg-3`              |                                                                                         |
| `--sd-colour-state--assigned`                | `--color-text-subdued`                   |                                                                                         |
| `--sd-colour-state--canceled`                | `--color-text-subdued`                   |                                                                                         |
| `--sd-colour-state--completed`               | `--color-success-default`                |                                                                                         |
| `--sd-colour-state--default`                 | `--color-text-subdued`                   |                                                                                         |
| `--sd-colour-state--done`                    | `--color-success-default`                |                                                                                         |
| `--sd-colour-state--in-progress`             | `--color-warning-default`                |                                                                                         |
| `--sd-colour-state--in-workflow`             | `--color-interactive-highlight`          |                                                                                         |
| `--sd-colour-state--unassigned`              | `--color-text-subdued`                   |                                                                                         |
| `--sd-colour-success`                        | `--color-success-default`                | For text use `--color-success-text`                                                     |
| `--sd-colour-success--active`                | `--color-success-default`                |                                                                                         |
| `--sd-colour-success--hover`                 | `--color-success-highlight`              |                                                                                         |
| `--sd-colour-success--text`                  | `--color-success-text`                   |                                                                                         |
| `--sd-colour-success-btn-border`             | `--color-success-translucent-strong`     |                                                                                         |
| `--sd-colour-success-hs`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--10`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--100`                 | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--20`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--30`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--40`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--50`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--60`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--70`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--80`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-l--90`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-success-translucent-10`         | `--color-success-translucent-subtle`     |                                                                                         |
| `--sd-colour-success-translucent-25`         | `--color-success-translucent-strong`     |                                                                                         |
| `--sd-colour-superdesk`                      | `--color-primary-default`                | The sd-green variant is retired; use primary                                            |
| `--sd-colour-superdesk--active`              | `--color-primary-default`                | The sd-green variant is retired                                                         |
| `--sd-colour-superdesk--hover`               | `--color-primary-highlight`              | The sd-green variant is retired                                                         |
| `--sd-colour-superdesk--translucent`         | `--color-primary-translucent-strong`     | The sd-green variant is retired                                                         |
| `--sd-colour-superdesk-btn-border`           | `--color-primary-translucent-strong`     | The sd-green variant is retired                                                         |
| `--sd-colour-superdesk-hs`                   | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--10`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--100`               | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--20`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--30`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--40`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--50`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--60`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--70`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--80`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-superdesk-l--90`                | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-test-1`                         | —                                        | No replacement                                                                          |
| `--sd-colour-test-2`                         | —                                        | No replacement                                                                          |
| `--sd-colour-top-menu`                       | `--top-menu-color-bg`                    |                                                                                         |
| `--sd-colour-top-menu__btn`                  | `--top-menu-button-color-bg-hover`       |                                                                                         |
| `--sd-colour-warning`                        | `--color-warning-default`                |                                                                                         |
| `--sd-colour-warning--active`                | `--color-warning-default`                |                                                                                         |
| `--sd-colour-warning--hover`                 | `--color-warning-highlight`              |                                                                                         |
| `--sd-colour-warning--text`                  | `--color-warning-text`                   |                                                                                         |
| `--sd-colour-warning-btn-border`             | `--color-warning-translucent-strong`     |                                                                                         |
| `--sd-colour-warning-hs`                     | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--10`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--100`                 | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--20`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--30`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--40`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--50`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--60`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--70`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--80`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-l--90`                  | —                                        | HSL building block; use the semantic `--color-*` tokens                                 |
| `--sd-colour-warning-translucent-10`         | `--color-warning-translucent-subtle`     |                                                                                         |
| `--sd-colour-warning-translucent-25`         | `--color-warning-translucent-strong`     |                                                                                         |
| `--sd-item__main-Bg`                         | `--color-item-bg-default`                |                                                                                         |
| `--sd-item__main-Bg--activated`              | `--color-item-bg-activated`              |                                                                                         |
| `--sd-item__main-Bg--alternate`              | —                                        | No replacement                                                                          |
| `--sd-item__main-Bg--hover`                  | `--color-item-bg-hover`                  |                                                                                         |
| `--sd-item__main-Bg--selected`               | `--color-item-bg-selected`               |                                                                                         |
| `--sd-item__thumb-Bg`                        | `--color-surface-dark`                   |                                                                                         |
| `--sd-item__thumb-Bg--light`                 | `--color-neutral-strong-default`         |                                                                                         |
| `--sd-navy-color`                            | `--color-info-text`                      |                                                                                         |
| `--sd-shadow__item--selected`                | `--shadow-item-selected`                 |                                                                                         |
| `--sd-shadow__item--selected-thin`           | `--shadow-item-selected-thin`            |                                                                                         |
| `--sd-shadow__item--unread`                  | `--shadow-item-unread`                   |                                                                                         |
| `--sd-shadow__subnav`                        | `--subnav-shadow`                        |                                                                                         |
| `--sd-slugline-color`                        | `--color-text-slugline`                  |                                                                                         |
| `--sd-time-schedule-color`                   | —                                        | No replacement                                                                          |

## Removed SCSS variables

The public SCSS variables in `variables/_colors.scss` and `variables/_dimensions.scss`, and the ones consumers picked up from `_modals.scss` and `dropdowns/_basic-dropdown.scss`, are gone. Use the CSS custom properties below instead. They follow the active theme and can be overridden on `:root` or on any element, which SCSS variables could not do.

Find the old names with:

```sh
grep -rnE '\$(sd-background|mainListBackGround|subnav-background|sd-colour|sd-green|dropdown(Background|Link|MenuBorderRadius)|nav-height|subnav-height|sd-main-menu-width|sd-sidebarMenu-width|zindex|border-radius__base|shadow__|modal-box-shadow|font-size__|height__|padding-[xy]__)' src/
```

Sass math on a removed variable has to move to `calc()`, for example `$zindexDropdown + $zindexModal` becomes `calc(var(--z-index-dropdown) + var(--z-index-modal))`. Variables private to a single component partial are not listed. "None" means there is no token; use the old value directly.

| Removed variable                                                                         | Use instead                                              | Notes                                                           |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------- |
| `$sd-background`, `$sd-background-darkUI`, `$mainListBackGround`                         | `--color-surface-muted`                                  | One token for both themes                                       |
| `$subnav-background`, `$subnav-background-darkUi`                                        | `--subnav-color-bg-muted`                                |                                                                 |
| `$subnav-background-darker`                                                              | `--subnav-color-bg-subdued`                              |                                                                 |
| `$subnav-background-blue-grey`                                                           | `--subnav-color-bg-emphasis-default`                     |                                                                 |
| `$subnav-background-blue-grey-darker`, `$subnav-background-dark-blue-grey`               | `--subnav-color-bg-emphasis-strong`                      |                                                                 |
| `$sd-colour-interactive`                                                                 | `--color-interactive-default`                            |                                                                 |
| `$sd-colour--focus-shadow`                                                               | `--color-shadow-focus`                                   |                                                                 |
| `$sd-green`                                                                              | `--color-primary-default`                                |                                                                 |
| `$dropdownBackground`                                                                    | `--menu-color-bg`                                        |                                                                 |
| `$dropdownLinkColor`, `$dropdownLinkColorHover`                                          | `--menu-item-color-text-default`                         |                                                                 |
| `$dropdownLinkBackgroundHover`                                                           | `--menu-item-color-bg-hover`                             |                                                                 |
| `$dropdownMenuBorderRadius`                                                              | `--menu-radius`                                          | 6px, was 3px                                                    |
| `$nav-height`                                                                            | `--nav-height`                                           |                                                                 |
| `$subnav-height`                                                                         | `--subnav-height`                                        |                                                                 |
| `$sd-main-menu-width`                                                                    | `--main-menu-width`                                      |                                                                 |
| `$sd-sidebarMenu-width`                                                                  | `--sidebar-menu-width`                                   |                                                                 |
| `$height__modal-header`, `$height__modal-footer`                                         | `--modal-header-height`, `--modal-footer-height`         |                                                                 |
| `$zindexDropdown`                                                                        | `--z-index-dropdown`                                     | 1000, was 2000                                                  |
| `$zindexPopover`                                                                         | `--z-index-popover`                                      | 1010, was 2010                                                  |
| `$zindexTooltip`                                                                         | `--z-index-tooltip`                                      | 1040, was 2040                                                  |
| `$zindexModal`                                                                           | `--z-index-modal`                                        |                                                                 |
| `$zindexModalBackdrop`                                                                   | `--z-index-modal-backdrop`                               |                                                                 |
| `$zindexFixedNavbar`                                                                     | `--z-index-fixed-navbar`                                 |                                                                 |
| `$border-radius__base--x-small`, `--small`, `--medium`, `--large`, `--x-large`, `--full` | `--radius-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-full`       | Same values                                                     |
| `$shadow__base--z1` to `$shadow__base--z4`                                               | `--shadow-z1` to `--shadow-z4`                           | Now include a 1px outline ring                                  |
| `$shadow__dropdown--default`                                                             | `--menu-shadow`                                          |                                                                 |
| `$shadow__modal--default`, `$modal-box-shadow`                                           | `--modal-shadow`                                         |                                                                 |
| `$font-size__base`, `$font-size__base--`                                                 | `--font-size-base`                                       |                                                                 |
| `$font-size__heading--1`                                                                 | `--text-size-sm`                                         |                                                                 |
| `$font-size__editor_base`, `$font-size__editor_H1` to `_H6`                              | None                                                     | 1.6rem; headings 2em, 1.5em, 1.125em, 0.875em, 0.75em, 0.6875em |
| `$font-size__button--small`, `--default`, `--large`                                      | `--button-font-size-small`, `-default`, `-large`         | 12, 14 and 16px, were 10, 12 and 14px                           |
| `$height__button--small`, `--default`, `--large`, `--x-large`                            | `--button-height-small`, `-medium`, `-large`, `-x-large` | Same values                                                     |
| `$height__icon-button--small`, `--default`                                               | `--icon-button-height-small`, `-medium`                  | Same values                                                     |
| `$padding-x__button--small`, `--default`, `--large`                                      | `--button-padding-x-small`, `-default`, `-large`         | 8, 16 and 24px, were 8, 12 and 16px                             |
| `$padding-x__label--default`, `--large`                                                  | `--label-padding-inline`, `--label-padding-inline-large` | Same values                                                     |
| `$padding-y__label--large`                                                               | `--label-padding-block-large`                            | 4px, was 5px                                                    |

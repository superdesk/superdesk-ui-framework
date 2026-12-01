# Icon font to sprite mapping

Every name in the `sd_icons` icon font and the sprite symbol `getSpriteIcon()` resolves it to.
Generated from `app-typescript/components/IconV2/legacy-icon-compat.ts`.

## Summary

The icon font and the map are two different sets that overlap. They share the 191 font
names that have an explicit entry, so the two totals do not reconcile with each other.

**The icon font** — what `$sd-icon-font` in `_icon-font.scss` defines:

|                                            |         |
| ------------------------------------------ | ------- |
| Icon-font names                            | **201** |
| — with a map entry                         | 191     |
| — resolved by passthrough, no entry needed | 10      |
| — unresolved                               | 0       |

**The map** — what `LEGACY_ICON_TO_SPRITE` contains:

|                                                                |         |
| -------------------------------------------------------------- | ------- |
| Map entries                                                    | **221** |
| — keys that are icon-font names                                | 191     |
| — keys that are not (planning, publisher, extensions, aliases) | 30      |

So `191 + 10 = 201` and `191 + 30 = 221`.

A name marked **passthrough** already matches a sprite symbol id, so it needs no entry.
**shared** marks a symbol that more than one legacy name resolves to.

## The icon font

| Old (icon font)      | New (sprite symbol)       |                     |
| -------------------- | ------------------------- | ------------------- |
| `add-gallery`        | `images`                  | shared              |
| `add-image`          | `image-plus`              |                     |
| `adjust`             | `contrast`                |                     |
| `align-center`       | `text-align-center`       |                     |
| `align-justify`      | `text-align-justify`      |                     |
| `align-left`         | `text-align-start`        |                     |
| `align-right`        | `text-align-end`          |                     |
| `amp`                | `zap`                     |                     |
| `analytics`          | `chart-column`            |                     |
| `archive`            | `archive`                 |                     |
| `arrow-left`         | `arrow-left`              |                     |
| `arrow-right`        | `arrow-right`             | passthrough         |
| `arrow-small`        | `arrow-up-right`          |                     |
| `ascending`          | `arrow-down-narrow-wide`  |                     |
| `assign`             | `user-arrow-right`        |                     |
| `attachment`         | `paperclip`               | shared              |
| `attachment-large`   | `paperclip`               | shared              |
| `audio`              | `volume-2`                |                     |
| `audio-cancel`       | `volume-off`              |                     |
| `backward-thin`      | `chevrons-left`           |                     |
| `ban-circle`         | `ban`                     |                     |
| `bell`               | `bell`                    |                     |
| `bold`               | `bold`                    |                     |
| `broadcast`          | `cast`                    | shared              |
| `broadcast-create`   | `cast`                    | shared              |
| `business`           | `building-2`              |                     |
| `calendar`           | `calendar`                |                     |
| `calendar-list`      | `calendar-range`          |                     |
| `chevron-down-thin`  | `chevron-down`            |                     |
| `chevron-left-thin`  | `chevron-left`            |                     |
| `chevron-right-thin` | `chevron-right`           |                     |
| `chevron-up-thin`    | `chevron-up`              |                     |
| `clear-all`          | `brush-cleaning`          |                     |
| `clear-format`       | `remove-formatting`       |                     |
| `close-small`        | `x`                       | shared              |
| `close-thick`        | `x`                       | shared              |
| `code`               | `code-xml`                |                     |
| `collapse`           | `menu`                    |                     |
| `comment`            | `message-square`          |                     |
| `composite`          | `package`                 |                     |
| `copy`               | `copy`                    |                     |
| `crop`               | `crop`                    |                     |
| `cut`                | `scissors`                |                     |
| `descending`         | `arrow-down-wide-narrow`  |                     |
| `dots`               | `ellipsis`                | shared              |
| `dots-vertical`      | `ellipsis`                | shared              |
| `download`           | `download`                |                     |
| `download-alt`       | `cloud-download`          |                     |
| `edit-line`          | `pencil-line`             |                     |
| `envelope`           | `mail`                    |                     |
| `event`              | `calendar-check`          |                     |
| `exclamation-sign`   | `circle-alert`            |                     |
| `expand`             | `square-arrow-right-exit` | shared              |
| `expand-thin`        | `square-arrow-right-exit` | shared              |
| `external`           | `external-link`           |                     |
| `eye-open`           | `eye`                     |                     |
| `facebook`           | `facebook-logo`           | shared              |
| `facebook-circle`    | `facebook-logo`           | shared              |
| `fast_forward`       | `fast-forward`            |                     |
| `fast_rewind`        | `rewind`                  |                     |
| `fetch-as`           | `import`                  | shared              |
| `file`               | `file`                    |                     |
| `file-cancel`        | `file-off`                |                     |
| `filter-large`       | `funnel`                  |                     |
| `flip-horizontal`    | `flip-horizontal-2`       |                     |
| `flip-vertical`      | `flip-vertical-2`         |                     |
| `folder-close`       | `folder-closed`           |                     |
| `folder-open`        | `folder-open`             |                     |
| `font`               | `type`                    | shared              |
| `forward-thin`       | `chevrons-right`          |                     |
| `fullscreen`         | `expand`                  |                     |
| `globe`              | `globe`                   |                     |
| `graphic`            | `shapes`                  |                     |
| `graphic-cancel`     | `shapes-off`              |                     |
| `grid-view`          | `layout-grid`             | shared              |
| `grid-view-large`    | `layout-grid`             | shared              |
| `heading-1`          | `heading-1`               |                     |
| `heading-2`          | `heading-2`               |                     |
| `heading-3`          | `heading-3`               |                     |
| `heading-4`          | `heading-4`               |                     |
| `heading-5`          | `heading-5`               |                     |
| `heading-6`          | `heading-6`               |                     |
| `heart`              | `heart`                   | passthrough         |
| `help-large`         | `circle-question-mark`    | shared              |
| `highlight-package`  | `star`                    | shared              |
| `home`               | `house`                   |                     |
| `indent-left`        | `list-indent-increase`    |                     |
| `indent-right`       | `list-indent-decrease`    |                     |
| `info-large`         | `info`                    | shared              |
| `info-sign`          | `info`                    | shared              |
| `ingest`             | `import`                  | shared              |
| `instagram`          | `instagram-logo`          |                     |
| `italic`             | `italic`                  |                     |
| `kanban-view`        | `kanban`                  |                     |
| `kill`               | `skull-2`                 |                     |
| `link`               | `link-2`                  |                     |
| `linked-in`          | `linkedin-logo`           | shared              |
| `linked-in-circle`   | `linkedin-logo`           | shared              |
| `list-alt`           | `list`                    | shared              |
| `list-alt-cancel`    | `list-off`                |                     |
| `list-menu`          | `logs`                    |                     |
| `list-plus`          | `list-plus`               | passthrough         |
| `list-view`          | `layout-list`             |                     |
| `lock`               | `lock-keyhole`            |                     |
| `m-dash`             | `m-dash`                  | passthrough         |
| `map-marker`         | `map-pin`                 |                     |
| `minus-sign`         | `circle-minus`            |                     |
| `minus-small`        | `minus`                   |                     |
| `mobile`             | `phone`                   | shared              |
| `move`               | `move`                    |                     |
| `multi-star`         | `star`                    | shared              |
| `multiedit`          | `book-open-text`          |                     |
| `n-dash`             | `n-dash`                  | passthrough         |
| `new-doc`            | `file-plus-corner`        |                     |
| `ok`                 | `check`                   |                     |
| `open-ai`            | `open-ai-logo`            |                     |
| `ordered-list`       | `list-ordered`            |                     |
| `package-create`     | `package-plus`            | shared              |
| `package-plus`       | `package-plus`            | shared              |
| `paragraph`          | `pilcrow`                 |                     |
| `paste`              | `clipboard`               |                     |
| `pause`              | `pause`                   |                     |
| `paywall`            | `credit-card`             |                     |
| `pencil`             | `pencil`                  |                     |
| `phone`              | `phone`                   | shared              |
| `photo`              | `camera`                  |                     |
| `photo-cancel`       | `camera-off`              |                     |
| `pick`               | `user-arrow-left`         |                     |
| `picture`            | `image`                   |                     |
| `pin`                | `pin`                     |                     |
| `play`               | `play`                    |                     |
| `play-cancel`        | `play-off`                |                     |
| `plus-large`         | `plus`                    | shared              |
| `plus-sign`          | `circle-plus`             |                     |
| `plus-small`         | `plus`                    | shared              |
| `post`               | `message-square-text`     |                     |
| `post-cancel`        | `message-square-off`      |                     |
| `preformatted`       | `chart-no-axes-gantt`     |                     |
| `preview-mode`       | `text-search`             |                     |
| `print`              | `printer`                 |                     |
| `question-sign`      | `circle-question-mark`    | shared              |
| `quote`              | `quote`                   |                     |
| `random`             | `shuffle`                 |                     |
| `recurring`          | `repeat`                  | shared              |
| `redo`               | `redo`                    | passthrough         |
| `refresh`            | `refresh-cw`              |                     |
| `remove-sign`        | `circle-x`                |                     |
| `repeat`             | `repeat`                  | shared              |
| `retweet`            | `repeat-2`                |                     |
| `revert`             | `undo-2`                  |                     |
| `rotate-left`        | `rotate-ccw`              |                     |
| `rotate-right`       | `rotate-cw`               |                     |
| `rundown`            | `tv`                      |                     |
| `search`             | `search`                  |                     |
| `settings`           | `settings`                |                     |
| `share-alt`          | `forward`                 |                     |
| `signal`             | `chart-no-axes-column`    |                     |
| `skip_next`          | `skip-forward`            |                     |
| `skip_previous`      | `skip-back`               |                     |
| `slideshow`          | `images`                  | shared              |
| `star`               | `star`                    | shared              |
| `star-empty`         | `star`                    | shared              |
| `stop`               | `square`                  |                     |
| `stream`             | `stretch-horizontal`      |                     |
| `strikethrough`      | `strikethrough`           |                     |
| `subscript`          | `subscript`               |                     |
| `suggestion`         | `toast-check`             |                     |
| `superscript`        | `superscript`             |                     |
| `switches`           | `sliders-horizontal`      |                     |
| `table`              | `table`                   | passthrough, shared |
| `takes-package`      | `file-stack`              |                     |
| `tasks`              | `square-check-big`        |                     |
| `text`               | `file-text`               |                     |
| `text-block`         | `gallery-vertical`        |                     |
| `text-cancel`        | `file-text-off`           |                     |
| `text-format`        | `type`                    | shared              |
| `th`                 | `table`                   | shared              |
| `th-large`           | `table`                   | shared              |
| `th-list`            | `list`                    | shared              |
| `thin_space`         | `space-thin`              |                     |
| `thin_space_alt`     | `space-thin-alt`          |                     |
| `thumb-down`         | `thumbs-down`             |                     |
| `thumb-up`           | `thumbs-up`               |                     |
| `time`               | `clock-4`                 |                     |
| `to-lowercase`       | `case-lower`              |                     |
| `to-uppercase`       | `case-upper`              |                     |
| `trash`              | `trash-2`                 |                     |
| `twitter`            | `twitter-x`               | shared              |
| `twitter-circle`     | `twitter-x`               | shared              |
| `underline`          | `underline`               |                     |
| `undo`               | `undo`                    | passthrough         |
| `unlocked`           | `lock-keyhole-open`       |                     |
| `unordered-list`     | `list`                    | shared              |
| `unspike`            | `trash-2-off`             |                     |
| `upload`             | `upload`                  |                     |
| `user`               | `user`                    |                     |
| `video`              | `video`                   |                     |
| `video-cancel`       | `video-off`               |                     |
| `warning-sign`       | `triangle-alert`          |                     |
| `zoom-in`            | `zoom-in`                 | passthrough         |
| `zoom-out`           | `zoom-out`                | passthrough         |

## Entries with no icon-font glyph

Map keys that are not icon-font names — registered by superdesk-planning and
superdesk-publisher, passed by extensions, or sprite ids kept as aliases.

| Name               | Sprite symbol         |
| ------------------ | --------------------- |
| `annotation`       | `pencil-line`         |
| `chat`             | `messages-square`     |
| `checkmark-circle` | `circle-check-big`    |
| `chevron-left`     | `chevron-left`        |
| `chevron-right`    | `chevron-right`       |
| `comments`         | `message-square-text` |
| `create-list`      | `list-plus`           |
| `dashboard`        | `layout-dashboard`    |
| `export`           | `upload`              |
| `fetch`            | `import`              |
| `find-replace`     | `search-replace`      |
| `global-search`    | `search-list`         |
| `highlight-pack`   | `star`                |
| `history`          | `history`             |
| `info`             | `info`                |
| `macro`            | `braces`              |
| `marked-star`      | `star`                |
| `master`           | `shield-circle`       |
| `minimize`         | `collapse`            |
| `package`          | `package`             |
| `personal`         | `user-lock`           |
| `publisher`        | `globe-arrow-up`      |
| `related`          | `link`                |
| `semantics`        | `semantics`           |
| `send-to`          | `arrow-right-to-line` |
| `spike`            | `trash-2`             |
| `tag`              | `tag`                 |
| `upload-alt`       | `cloud-upload`        |
| `view`             | `eye`                 |
| `web`              | `globe`               |

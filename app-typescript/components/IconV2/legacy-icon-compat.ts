import {spriteContent} from './sprite';
import type {IIconV2Props} from './IconV2';

/**
 * Maps legacy icon-font names onto symbols in the SVG sprite.
 *
 * Keys are names from the `sd_icons` and `sd_big-icons` fonts. Values are sprite symbol ids,
 * rendered by `IconV2` (`<sd-icon-v2>` in Angular templates).
 *
 * This map cannot be deleted once the UI has migrated, because legacy names reach components from
 * places a code change does not cover:
 *   - names persisted in the database, e.g. `IContentProfile.icon` chosen via `sd-icon-picker`
 *   - names passed by third-party extensions through the public API
 *   - names registered by superdesk-planning and superdesk-publisher
 *   - icon families deliberately left out of the sprite, e.g. social icons
 *
 * Callers must therefore handle a `null` result by falling back to the icon font. A sprite
 * `<use>` pointing at a missing symbol renders nothing at all, so an unmapped name must never
 * reach `IconV2`. Fallback sites are tagged LEGACY_ICON_FONT_FALLBACK so they can be found and
 * removed together if that day ever comes.
 *
 * Generated from the Glyph Crossing mapping, validated against a 447-symbol sprite.
 */
const LEGACY_ICON_TO_SPRITE: {[legacyName: string]: string} = {
    'add-gallery': 'images',
    'add-image': 'image-plus',
    adjust: 'contrast',
    'align-center': 'text-align-center',
    'align-justify': 'text-align-justify',
    'align-left': 'text-align-start',
    'align-right': 'text-align-end',
    amp: 'zap',
    analytics: 'chart-column',
    annotation: 'pencil-line',
    archive: 'archive',
    'arrow-left': 'arrow-left',
    'arrow-small': 'arrow-up-right',
    ascending: 'arrow-down-narrow-wide',
    assign: 'user-arrow-right',
    attachment: 'paperclip',
    'attachment-large': 'paperclip',
    audio: 'volume-2',
    'audio-cancel': 'volume-off',
    'backward-thin': 'chevrons-left',
    'ban-circle': 'ban',
    bell: 'bell',
    bold: 'bold',
    broadcast: 'cast',
    'broadcast-create': 'cast',
    business: 'building-2',
    calendar: 'calendar',
    'calendar-list': 'calendar-range',
    chat: 'messages-square',
    'checkmark-circle': 'circle-check-big',
    'chevron-down-thin': 'chevron-down',
    'chevron-left': 'chevron-left',
    'chevron-left-thin': 'chevron-left',
    'chevron-right': 'chevron-right',
    'chevron-right-thin': 'chevron-right',
    'chevron-up-thin': 'chevron-up',
    'clear-all': 'brush-cleaning',
    'clear-format': 'remove-formatting',
    'close-small': 'x',
    'close-thick': 'x',
    code: 'code-xml',
    collapse: 'menu',
    comment: 'message-square',
    comments: 'message-square-text',
    composite: 'package',
    copy: 'copy',
    'create-list': 'list-plus',
    crop: 'crop',
    cut: 'scissors',
    dashboard: 'layout-dashboard',
    descending: 'arrow-down-wide-narrow',
    dots: 'ellipsis',
    'dots-vertical': 'ellipsis-vertical',
    download: 'download',
    'download-alt': 'cloud-download',
    'edit-line': 'pencil-line',
    envelope: 'mail',
    event: 'calendar-check',
    'exclamation-sign': 'circle-alert',
    expand: 'square-arrow-right-exit',
    'expand-thin': 'square-arrow-right-exit',
    export: 'upload',
    external: 'external-link',
    'eye-open': 'eye',
    facebook: 'facebook-logo',
    'facebook-circle': 'facebook-logo',
    fast_forward: 'fast-forward',
    fast_rewind: 'rewind',
    fetch: 'import',
    'fetch-as': 'import',
    file: 'file',
    'file-cancel': 'file-off',
    'filter-large': 'funnel',
    'find-replace': 'search-replace',
    'flip-horizontal': 'flip-horizontal-2',
    'flip-vertical': 'flip-vertical-2',
    'folder-close': 'folder-closed',
    'folder-open': 'folder-open',
    font: 'type',
    'forward-thin': 'chevrons-right',
    fullscreen: 'expand',
    'global-search': 'search-list',
    globe: 'globe',
    graphic: 'shapes',
    'graphic-cancel': 'shapes-off',
    'grid-view': 'layout-grid',
    'grid-view-large': 'layout-grid',
    'heading-1': 'heading-1',
    'heading-2': 'heading-2',
    'heading-3': 'heading-3',
    'heading-4': 'heading-4',
    'heading-5': 'heading-5',
    'heading-6': 'heading-6',
    'help-large': 'circle-question-mark',
    'highlight-pack': 'star',
    'highlight-package': 'star',
    history: 'history',
    home: 'house',
    'indent-left': 'list-indent-increase',
    'indent-right': 'list-indent-decrease',
    info: 'info',
    'info-large': 'info',
    'info-sign': 'info',
    ingest: 'import',
    instagram: 'instagram-logo',
    italic: 'italic',
    'kanban-view': 'kanban',
    kill: 'skull-2',
    link: 'link-2',
    'linked-in': 'linkedin-logo',
    'linked-in-circle': 'linkedin-logo',
    'list-alt': 'list',
    'list-alt-cancel': 'list-off',
    'list-menu': 'logs',
    'list-view': 'layout-list',
    lock: 'lock-keyhole',
    macro: 'braces',
    'map-marker': 'map-pin',
    'marked-star': 'star',
    master: 'shield-circle',
    minimize: 'collapse',
    'minus-sign': 'circle-minus',
    'minus-small': 'minus',
    mobile: 'phone',
    move: 'move',
    'multi-star': 'star',
    multiedit: 'book-open-text',
    'new-doc': 'file-plus-corner',
    ok: 'check',
    'open-ai': 'open-ai-logo',
    'ordered-list': 'list-ordered',
    package: 'package',
    'package-create': 'package-plus',
    'package-plus': 'package-plus',
    paragraph: 'pilcrow',
    paste: 'clipboard',
    pause: 'pause',
    paywall: 'credit-card',
    pencil: 'pencil',
    personal: 'user-lock',
    phone: 'phone',
    photo: 'camera',
    'photo-cancel': 'camera-off',
    pick: 'user-arrow-left',
    picture: 'image',
    pin: 'pin',
    play: 'play',
    'play-cancel': 'play-off',
    'plus-large': 'plus',
    'plus-sign': 'circle-plus',
    'plus-small': 'plus',
    post: 'message-square-text',
    'post-cancel': 'message-square-off',
    preformatted: 'chart-no-axes-gantt',
    'preview-mode': 'text-search',
    print: 'printer',
    publisher: 'globe-arrow-up',
    'question-sign': 'circle-question-mark',
    quote: 'quote',
    random: 'shuffle',
    recurring: 'repeat',
    refresh: 'refresh-cw',
    related: 'link',
    'remove-sign': 'circle-x',
    repeat: 'repeat',
    retweet: 'repeat-2',
    revert: 'undo-2',
    'rotate-left': 'rotate-ccw',
    'rotate-right': 'rotate-cw',
    rundown: 'tv',
    search: 'search',
    semantics: 'semantics',
    'send-to': 'arrow-right-to-line',
    settings: 'settings',
    'share-alt': 'forward',
    signal: 'chart-no-axes-column',
    skip_next: 'skip-forward',
    skip_previous: 'skip-back',
    slideshow: 'images',
    spike: 'trash-2',
    star: 'star',
    'star-empty': 'star',
    stop: 'square',
    stream: 'stretch-horizontal',
    strikethrough: 'strikethrough',
    subscript: 'subscript',
    suggestion: 'toast-check',
    superscript: 'superscript',
    switches: 'sliders-horizontal',
    tag: 'tag',
    'takes-package': 'file-stack',
    tasks: 'square-check-big',
    text: 'file-text',
    'text-block': 'gallery-vertical',
    'text-cancel': 'file-text-off',
    'text-format': 'type',
    th: 'table',
    'th-large': 'table',
    'th-list': 'list',
    thin_space: 'space-thin',
    thin_space_alt: 'space-thin-alt',
    'thumb-down': 'thumbs-down',
    'thumb-up': 'thumbs-up',
    time: 'clock-4',
    'to-lowercase': 'case-lower',
    'to-uppercase': 'case-upper',
    trash: 'trash-2',
    twitter: 'twitter-x',
    'twitter-circle': 'twitter-x',
    underline: 'underline',
    unlocked: 'lock-keyhole-open',
    'unordered-list': 'list',
    unspike: 'trash-2-off',
    upload: 'upload',
    'upload-alt': 'cloud-upload',
    user: 'user',
    video: 'video',
    'video-cancel': 'video-off',
    view: 'eye',
    'warning-sign': 'triangle-alert',
    web: 'globe',
};

let spriteSymbols: {[name: string]: true} | null = null;

/** Whether the sprite actually carries a symbol with this id, i.e. `<use href="#icon-<name>">` resolves. */
export function isSpriteSymbol(name: string): boolean {
    if (spriteSymbols == null) {
        spriteSymbols = {};

        const pattern = /id="icon-([^"]+)"/g;
        let match = pattern.exec(spriteContent);

        while (match != null) {
            spriteSymbols[match[1]] = true;
            match = pattern.exec(spriteContent);
        }
    }

    return spriteSymbols[name] === true;
}

/**
 * Returns `name` without the `icon-` class prefix, the form superdesk-planning and extensions store
 * (`'icon-trash'`). No sprite symbol or legacy name starts with `icon-`, so stripping it never
 * changes which icon a name refers to.
 */
export function getLegacyIconName(name: string): string {
    return name.replace(/^icon-/, '');
}

/**
 * Returns the sprite symbol id to render for `name`, or null when there is no equivalent.
 * A null result means the caller should render the legacy icon font instead.
 *
 * `name` may carry the `icon-` class prefix; see `getLegacyIconName`.
 *
 * Legacy names are resolved before sprite ids, because legacy names are what actually arrive from
 * the sources listed above. Where the two namespaces collide the legacy meaning wins: `link` is a
 * legacy font name mapping to the `link-2` symbol, so it never resolves to the `link` symbol.
 */
export function getSpriteIcon(name: string): string | null {
    const bareName = getLegacyIconName(name);
    const mapped = LEGACY_ICON_TO_SPRITE[bareName];

    if (mapped != null) {
        return mapped;
    }

    return isSpriteSymbol(bareName) ? bareName : null;
}

/** The two sizes the legacy icon-font `Icon` component understands. */
export type ILegacyIconSize = 'small' | 'big';

type ISpriteIconSize = NonNullable<IIconV2Props['size']>;

const LEGACY_TO_SPRITE_SIZE: {[size in ILegacyIconSize]: ISpriteIconSize} = {
    small: 'small',
    big: 'medium',
};

/**
 * Translates a legacy icon-font size onto the nearest sprite size, for components that keep the
 * legacy `size` prop so their call sites do not have to change.
 */
export function getSpriteIconSize(size: ILegacyIconSize): ISpriteIconSize {
    return LEGACY_TO_SPRITE_SIZE[size];
}

/**
 * The inverse, for components that took sprite sizes but still need to render the icon font when
 * a name has no sprite equivalent. The font only has two sizes, so this rounds. `small-medium`
 * sits exactly between them and rounds down, so the fallback never outgrows the space the sprite
 * size was laid out for.
 */
export function getLegacyIconSize(size: ISpriteIconSize): ILegacyIconSize {
    return size === 'x-small' || size === 'small' || size === 'small-medium' ? 'small' : 'big';
}

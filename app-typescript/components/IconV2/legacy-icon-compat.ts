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
 * Generated from the Glyph Crossing mapping, validated against a 428-symbol sprite.
 */
const LEGACY_ICON_TO_SPRITE: {[legacyName: string]: string} = {
    adjust: 'contrast',
    'align-left': 'text-align-start',
    annotation: 'pencil-line',
    archive: 'archive',
    'arrow-left': 'arrow-left',
    ascending: 'arrow-down-narrow-wide',
    assign: 'user-arrow-right',
    attachment: 'paperclip',
    'attachment-large': 'paperclip',
    audio: 'volume-2',
    'backward-thin': 'chevrons-left',
    'ban-circle': 'ban',
    bell: 'bell',
    bold: 'bold',
    broadcast: 'cast',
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
    'close-small': 'x',
    'close-thick': 'x',
    collapse: 'menu',
    comment: 'message-square',
    comments: 'message-square-text',
    composite: 'package',
    copy: 'copy',
    'create-list': 'list-plus',
    crop: 'crop',
    dashboard: 'layout-dashboard',
    descending: 'arrow-down-wide-narrow',
    dots: 'ellipsis',
    'dots-vertical': 'ellipsis',
    download: 'download',
    'edit-line': 'pencil-line',
    envelope: 'mail',
    event: 'calendar-check',
    expand: 'square-arrow-right-exit',
    'expand-thin': 'square-arrow-right-exit',
    export: 'upload',
    external: 'external-link',
    'eye-open': 'eye',
    fetch: 'import',
    'fetch-as': 'import',
    file: 'file',
    'filter-large': 'funnel',
    'find-replace': 'search-replace',
    'flip-horizontal': 'flip-horizontal-2',
    'flip-vertical': 'flip-vertical-2',
    'folder-open': 'folder-open',
    'forward-thin': 'chevrons-right',
    fullscreen: 'expand',
    'global-search': 'search-list',
    globe: 'globe',
    graphic: 'shapes',
    'grid-view': 'layout-grid',
    'heading-1': 'heading-1',
    'heading-2': 'heading-2',
    'heading-3': 'heading-3',
    'heading-4': 'heading-4',
    'heading-5': 'heading-5',
    'heading-6': 'heading-6',
    'highlight-pack': 'star',
    history: 'history',
    info: 'info',
    'info-large': 'info',
    'info-sign': 'info',
    italic: 'italic',
    'kanban-view': 'kanban',
    kill: 'skull-2',
    link: 'link-2',
    'list-view': 'layout-list',
    lock: 'lock-keyhole',
    macro: 'braces',
    'map-marker': 'map-pin',
    'marked-star': 'star',
    master: 'shield-circle',
    minimize: 'collapse',
    'minus-sign': 'circle-minus',
    'minus-small': 'minus',
    move: 'move',
    'multi-star': 'star',
    multiedit: 'book-open-text',
    ok: 'check',
    'open-ai': 'open-ai-logo',
    'ordered-list': 'list-ordered',
    package: 'package',
    'package-create': 'package-plus',
    'package-plus': 'package-plus',
    paragraph: 'pilcrow',
    pause: 'pause',
    pencil: 'pencil',
    personal: 'user-lock',
    phone: 'phone',
    photo: 'camera',
    pick: 'user-arrow-left',
    picture: 'image',
    pin: 'pin',
    play: 'play',
    'plus-large': 'plus',
    'plus-sign': 'circle-plus',
    'plus-small': 'plus',
    preformatted: 'chart-no-axes-gantt',
    'preview-mode': 'text-search',
    print: 'printer',
    publisher: 'globe-arrow-up',
    'question-sign': 'circle-question-mark',
    quote: 'quote',
    refresh: 'refresh-cw',
    related: 'link',
    'remove-sign': 'circle-x',
    repeat: 'repeat',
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
    slideshow: 'images',
    spike: 'trash-2',
    star: 'star',
    stream: 'stretch-horizontal',
    strikethrough: 'strikethrough',
    subscript: 'subscript',
    suggestion: 'toast-check',
    superscript: 'superscript',
    switches: 'sliders-horizontal',
    tag: 'tag',
    tasks: 'square-check-big',
    text: 'file-text',
    th: 'table',
    'th-large': 'table',
    'th-list': 'list',
    time: 'clock-4',
    trash: 'trash-2',
    underline: 'underline',
    unlocked: 'lock-keyhole-open',
    'unordered-list': 'list',
    unspike: 'trash-2-off',
    upload: 'upload',
    'upload-alt': 'cloud-upload',
    user: 'user',
    video: 'video',
    view: 'eye',
    'warning-sign': 'triangle-alert',
    web: 'globe',
};

let spriteSymbols: {[name: string]: true} | null = null;

function isSpriteSymbol(name: string): boolean {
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
 * Returns the sprite symbol id to render for `name`, or null when there is no equivalent.
 * A null result means the caller should render the legacy icon font instead.
 *
 * Legacy names are resolved before sprite ids, because legacy names are what actually arrive from
 * the sources listed above. Where the two namespaces collide the legacy meaning wins: `link` is a
 * legacy font name mapping to the `link-2` symbol, so it never resolves to the `link` symbol.
 */
export function getSpriteIcon(name: string): string | null {
    const mapped = LEGACY_ICON_TO_SPRITE[name];

    if (mapped != null) {
        return mapped;
    }

    return isSpriteSymbol(name) ? name : null;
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
 * a name has no sprite equivalent. The font only has two sizes, so this rounds.
 */
export function getLegacyIconSize(size: ISpriteIconSize): ILegacyIconSize {
    return size === 'x-small' || size === 'small' ? 'small' : 'big';
}

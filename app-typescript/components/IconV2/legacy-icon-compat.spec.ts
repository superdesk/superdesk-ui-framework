import {describe, it} from 'mocha';
import * as assert from 'assert';
import {
    getSpriteIcon,
    getSpriteIconSize,
    getLegacyIconSize,
    getLegacyIconName,
    isSpriteSymbol,
} from './legacy-icon-compat';

describe('getLegacyIconName', () => {
    it('strips the icon- class prefix and leaves other names alone', () => {
        assert.strictEqual(getLegacyIconName('icon-trash'), 'trash');
        assert.strictEqual(getLegacyIconName('trash'), 'trash');
        assert.strictEqual(getLegacyIconName('big-icon--trash'), 'big-icon--trash');
    });
});

describe('getSpriteIcon', () => {
    it('accepts a name carrying the icon- class prefix', () => {
        // superdesk-planning and extensions store icon-font class names rather than bare names.
        assert.notStrictEqual(getSpriteIcon('icon-trash'), null);
        assert.strictEqual(getSpriteIcon('icon-trash'), getSpriteIcon('trash'));
        assert.strictEqual(getSpriteIcon('icon-close-small'), 'x');
        assert.strictEqual(getSpriteIcon('icon-messages-square'), 'messages-square');
        assert.strictEqual(getSpriteIcon('icon-unknown-legacy-icon'), null);
    });

    it('maps a legacy icon-font name onto its sprite symbol', () => {
        assert.strictEqual(getSpriteIcon('picture'), 'image');
        assert.strictEqual(getSpriteIcon('close-small'), 'x');
    });

    it('passes through a name that is already a sprite symbol', () => {
        assert.strictEqual(getSpriteIcon('messages-square'), 'messages-square');
    });

    it('resolves legacy names before sprite symbols where the two collide', () => {
        assert.strictEqual(getSpriteIcon('link'), 'link-2');
    });

    it('returns null for a name with no sprite equivalent', () => {
        // Every name in the icon font now maps, so the fallback exists for names that reach us
        // from outside it: extensions, and icons persisted before a rename.
        assert.strictEqual(getSpriteIcon('unknown-legacy-icon'), null);
        assert.strictEqual(getSpriteIcon(''), null);
    });

    it('resolves every icon the authoring widget bar passes in', () => {
        const widgetIcons = [
            'related',
            'chat',
            'macro',
            'package',
            'history',
            'attachment',
            'info',
            'web',
            'find-replace',
            'comments',
            'suggestion',
            'open-ai',
            'tag',
        ];

        for (const icon of widgetIcons) {
            assert.notStrictEqual(getSpriteIcon(icon), null, `${icon} has no sprite equivalent`);
        }
    });

    it('resolves every icon the sidebar menu playgrounds pass in', () => {
        const menuIcons = [
            'dashboard',
            'view',
            'marked-star',
            'spike',
            'personal',
            'global-search',
            'picture',
            'rundown',
        ];

        for (const icon of menuIcons) {
            assert.notStrictEqual(getSpriteIcon(icon), null, `${icon} has no sprite equivalent`);
        }
    });

    it('resolves every item type the file type filter offers', () => {
        const itemTypes = ['text', 'picture', 'graphic', 'composite', 'highlight-pack', 'video', 'audio'];

        for (const type of itemTypes) {
            assert.notStrictEqual(getSpriteIcon(type), null, `${type} has no sprite equivalent`);
        }
    });

    it('resolves the icons a content profile can be given', () => {
        // Names reach this map from the database via sd-icon-picker, so an unresolved one leaves a
        // customer's profile on the icon font after upgrade.
        const profileIcons = [
            'home',
            'code',
            'cut',
            'paste',
            'align-center',
            'to-uppercase',
            'indent-left',
            'grid-view-large',
            'post',
            'paywall',
            'twitter',
            'zoom-in',
            'arrow-small',
        ];

        for (const icon of profileIcons) {
            assert.notStrictEqual(getSpriteIcon(icon), null, `${icon} has no sprite equivalent`);
        }
    });

    it('keeps the two indent directions the right way round', () => {
        assert.strictEqual(getSpriteIcon('indent-left'), 'list-indent-increase');
        assert.strictEqual(getSpriteIcon('indent-right'), 'list-indent-decrease');
    });

    it('resolves the struck-through type variants onto their -off symbols', () => {
        assert.strictEqual(getSpriteIcon('photo-cancel'), 'camera-off');
        assert.strictEqual(getSpriteIcon('video-cancel'), 'video-off');
        assert.strictEqual(getSpriteIcon('audio-cancel'), 'volume-off');
        assert.strictEqual(getSpriteIcon('text-cancel'), 'file-text-off');
    });
});

describe('isSpriteSymbol', () => {
    it('recognises a symbol the sprite carries', () => {
        assert.strictEqual(isSpriteSymbol('star'), true);
        assert.strictEqual(isSpriteSymbol('file-text'), true);
    });

    it('rejects a legacy font name that is not itself a symbol', () => {
        assert.strictEqual(isSpriteSymbol('picture'), false);
        assert.strictEqual(isSpriteSymbol('highlight-pack'), false);
    });

    it('rejects a name the sprite does not carry at all', () => {
        assert.strictEqual(isSpriteSymbol('facebook'), false);
        assert.strictEqual(isSpriteSymbol(''), false);
    });
});

describe('icon size translation', () => {
    it('maps legacy font sizes onto sprite sizes', () => {
        assert.strictEqual(getSpriteIconSize('small'), 'small');
        assert.strictEqual(getSpriteIconSize('big'), 'medium');
    });

    it('rounds sprite sizes back onto the two the icon font has', () => {
        assert.strictEqual(getLegacyIconSize('x-small'), 'small');
        assert.strictEqual(getLegacyIconSize('small'), 'small');
        assert.strictEqual(getLegacyIconSize('small-medium'), 'small');
        assert.strictEqual(getLegacyIconSize('medium'), 'big');
        assert.strictEqual(getLegacyIconSize('large'), 'big');
        assert.strictEqual(getLegacyIconSize('x-large'), 'big');
        assert.strictEqual(getLegacyIconSize('2x-large'), 'big');
    });

    it('round-trips the legacy sizes unchanged', () => {
        assert.strictEqual(getLegacyIconSize(getSpriteIconSize('small')), 'small');
        assert.strictEqual(getLegacyIconSize(getSpriteIconSize('big')), 'big');
    });
});

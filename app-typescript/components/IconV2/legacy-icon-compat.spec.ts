import {describe, it} from 'mocha';
import * as assert from 'assert';
import {getSpriteIcon, getSpriteIconSize, getLegacyIconSize} from './legacy-icon-compat';

describe('getSpriteIcon', () => {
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
        assert.strictEqual(getSpriteIcon('facebook'), null);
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
});

describe('icon size translation', () => {
    it('maps legacy font sizes onto sprite sizes', () => {
        assert.strictEqual(getSpriteIconSize('small'), 'small');
        assert.strictEqual(getSpriteIconSize('big'), 'medium');
    });

    it('rounds sprite sizes back onto the two the icon font has', () => {
        assert.strictEqual(getLegacyIconSize('x-small'), 'small');
        assert.strictEqual(getLegacyIconSize('small'), 'small');
        assert.strictEqual(getLegacyIconSize('medium'), 'big');
        assert.strictEqual(getLegacyIconSize('large'), 'big');
        assert.strictEqual(getLegacyIconSize('x-large'), 'big');
    });

    it('round-trips the legacy sizes unchanged', () => {
        assert.strictEqual(getLegacyIconSize(getSpriteIconSize('small')), 'small');
        assert.strictEqual(getLegacyIconSize(getSpriteIconSize('big')), 'big');
    });
});

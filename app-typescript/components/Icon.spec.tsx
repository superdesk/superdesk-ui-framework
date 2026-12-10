import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {Icon} from './Icon';
import {getSpriteIcon} from './IconV2';

describe('Icon', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    it('renders a name carrying the icon- class prefix from the sprite', () => {
        wrapper = mount(<Icon name="icon-trash" />);

        assert.strictEqual(wrapper.find('use').prop('href'), `#icon-${getSpriteIcon('trash')}`);
    });

    it('falls back to the icon font without doubling the prefix', () => {
        wrapper = mount(<Icon name="icon-not-in-the-sprite" />);

        assert.strictEqual(wrapper.find('i').hasClass('icon-not-in-the-sprite'), true);
        assert.strictEqual(wrapper.find('i').hasClass('icon-icon-not-in-the-sprite'), false);
    });

    it('takes a class list, using the first class as the icon and the rest as classes', () => {
        wrapper = mount(<Icon name="icon-trash icon--blue" />);

        assert.strictEqual(wrapper.find('use').prop('href'), `#icon-${getSpriteIcon('trash')}`);
        assert.strictEqual(wrapper.find('svg').hasClass('icon--blue'), true);
    });

    it('keeps the extra classes on the icon font fallback', () => {
        wrapper = mount(<Icon name="icon-not-in-the-sprite icon--blue" />);

        assert.strictEqual(wrapper.find('i').hasClass('icon-not-in-the-sprite'), true);
        assert.strictEqual(wrapper.find('i').hasClass('icon--blue'), true);
    });
});

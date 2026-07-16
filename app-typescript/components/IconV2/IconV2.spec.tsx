import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {IconV2} from './IconV2';

const SPRITE_ID = 'sd-icon-v2-sprite';

describe('IconV2', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    it('injects the sprite into the document on first render', () => {
        wrapper = mount(<IconV2 name="calendar" />);

        assert.notStrictEqual(document.getElementById(SPRITE_ID), null);
    });

    it('does not duplicate the sprite on subsequent renders', () => {
        wrapper = mount(
            <div>
                <IconV2 name="calendar" />
                <IconV2 name="calendar-check-2" />
            </div>,
        );

        assert.strictEqual(document.querySelectorAll(`#${SPRITE_ID}`).length, 1);
    });

    it('re-injects the sprite if it was removed from the document', () => {
        wrapper = mount(<IconV2 name="calendar" />);
        assert.notStrictEqual(document.getElementById(SPRITE_ID), null);

        document.getElementById(SPRITE_ID)?.remove();
        assert.strictEqual(document.getElementById(SPRITE_ID), null);

        wrapper.unmount();
        wrapper = mount(<IconV2 name="calendar" />);

        assert.notStrictEqual(document.getElementById(SPRITE_ID), null);
    });

    it('renders a <use> reference to the requested icon', () => {
        wrapper = mount(<IconV2 name="calendar" />);

        assert.strictEqual(wrapper.find('use').prop('href'), '#icon-calendar');
    });
});

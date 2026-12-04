import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {Avatar} from './Avatar';

describe('Avatar', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    it('renders the status dot when there is no icon', () => {
        wrapper = mount(
            <Avatar
                imageUrl={null}
                initials="JD"
                displayName="Jane Doe"
                size="medium"
                statusDot={{color: 'red'}}
                nameDisplay={{kind: 'none'}}
            />,
        );

        assert.strictEqual(wrapper.find('.sd-avatar__coverage-state').length, 1);
        assert.strictEqual(wrapper.find('.sd-avatar__icon').length, 0);
    });

    it('renders the status dot inside the icon badge when there is an icon', () => {
        wrapper = mount(
            <Avatar
                imageUrl={null}
                initials="JD"
                displayName="Jane Doe"
                size="medium"
                icon={{name: 'photo'}}
                statusDot={{color: 'red'}}
                nameDisplay={{kind: 'none'}}
            />,
        );

        assert.strictEqual(wrapper.find('.sd-avatar__icon .sd-avatar__coverage-state').length, 1);
    });
});

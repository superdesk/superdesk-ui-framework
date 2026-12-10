import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {SidebarMenu} from './SidebarMenu';

describe('SidebarMenu icon resolution', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    it('renders a sprite icon for a name that maps', () => {
        wrapper = mount(<SidebarMenu items={[{icon: 'picture', size: 'medium'}]} />);

        const main = wrapper.find('.sd-sidebar-menu__main-icon');

        assert.strictEqual(main.find('use').prop('href'), '#icon-image');
        assert.strictEqual(main.find('i').length, 0);
    });

    it('renders a sprite icon for a name that is already a sprite symbol', () => {
        wrapper = mount(<SidebarMenu items={[{icon: 'messages-square', size: 'medium'}]} />);

        assert.strictEqual(
            wrapper.find('.sd-sidebar-menu__main-icon').find('use').prop('href'),
            '#icon-messages-square',
        );
    });

    it('falls back to the icon font when a name has no sprite equivalent', () => {
        wrapper = mount(<SidebarMenu items={[{icon: 'unknown-legacy-icon', size: 'medium'}]} />);

        const main = wrapper.find('.sd-sidebar-menu__main-icon');

        // the whole point of the fallback: an unmapped name must not reach IconV2, because a
        // <use> pointing at a missing symbol renders nothing at all
        assert.strictEqual(main.find('svg').length, 0);
        assert.strictEqual(main.find('i.big-icon--unknown-legacy-icon').length, 1);
    });

    it('rounds the sprite size onto a font size on the fallback path', () => {
        wrapper = mount(<SidebarMenu items={[{icon: 'unknown-legacy-icon', size: 'x-small'}]} />);

        assert.strictEqual(wrapper.find('.sd-sidebar-menu__main-icon').find('i.icon-unknown-legacy-icon').length, 1);
    });
});

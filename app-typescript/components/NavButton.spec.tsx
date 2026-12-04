import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {NavButton} from './NavButton';
import {Tooltip} from './Tooltip';

describe('NavButton', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    it('shows the text of an icon button as its tooltip', () => {
        wrapper = mount(<NavButton icon="search" text="Search" toolTipFlow="down" />);

        assert.strictEqual(wrapper.find(Tooltip).prop('text'), 'Search');
        assert.strictEqual(wrapper.find(Tooltip).prop('flow'), 'down');
        assert.strictEqual(wrapper.find('button').prop('aria-label'), 'Search');
    });

    it('gives no tooltip to a button without text', () => {
        wrapper = mount(<NavButton icon="search" />);

        assert.strictEqual(wrapper.find(Tooltip).exists(), false);
    });

    it('gives no tooltip to a button that shows its text', () => {
        wrapper = mount(<NavButton text="Search" />);

        assert.strictEqual(wrapper.find(Tooltip).exists(), false);
        assert.strictEqual(wrapper.find('.sd-navbtn__text').text(), 'Search');
    });

    it('adds className and the popup attributes a wrapping dropdown sets', () => {
        wrapper = mount(
            <NavButton icon="dots-vertical" className="dropdown__toggle" aria-haspopup="menu" aria-expanded={false} />,
        );

        const button = wrapper.find('button');

        assert.strictEqual(button.hasClass('sd-navbtn'), true);
        assert.strictEqual(button.hasClass('dropdown__toggle'), true);
        assert.strictEqual(button.prop('aria-haspopup'), 'menu');
        assert.strictEqual(button.prop('aria-expanded'), false);
    });

    it('can be clicked without an onClick handler', () => {
        wrapper = mount(<NavButton icon="search" />);

        wrapper.find('button').simulate('click');
    });
});

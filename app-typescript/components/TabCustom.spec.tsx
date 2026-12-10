import {describe, it} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {Tabs, TabLabel} from './TabCustom';

function getSelected(wrapper: ReactWrapper): Array<boolean> {
    return wrapper.find('button[role="tab"]').map((tab) => tab.prop('aria-selected') === 'true');
}

function renderTabs(props: Partial<React.ComponentProps<typeof Tabs>> = {}): ReactWrapper {
    return mount(
        <Tabs onClick={() => undefined} {...props}>
            <TabLabel label="Content" indexValue={0} />
            <TabLabel label="Metadata" indexValue={1} />
        </Tabs>,
    );
}

describe('Tabs', () => {
    it('selects the clicked tab when uncontrolled', () => {
        const clicked: Array<number> = [];
        const wrapper = renderTabs({initiallySelectedIndex: 1, onClick: (index) => clicked.push(index)});

        assert.deepStrictEqual(getSelected(wrapper), [false, true]);

        wrapper.find('button[role="tab"]').at(0).simulate('click');

        assert.deepStrictEqual(getSelected(wrapper), [true, false]);
        assert.deepStrictEqual(clicked, [0]);
    });

    it('follows `selectedIndex` when controlled, also when it changes after mount', () => {
        const wrapper = renderTabs({selectedIndex: 0});

        assert.deepStrictEqual(getSelected(wrapper), [true, false]);

        wrapper.setProps({selectedIndex: 1});

        assert.deepStrictEqual(getSelected(wrapper), [false, true]);
    });

    it('reports a click without selecting the tab when controlled', () => {
        const clicked: Array<number> = [];
        const wrapper = renderTabs({selectedIndex: 0, onClick: (index) => clicked.push(index)});

        wrapper.find('button[role="tab"]').at(1).simulate('click');

        assert.deepStrictEqual(clicked, [1]);
        assert.deepStrictEqual(getSelected(wrapper), [true, false]);
    });

    it('renders the shared segmented control for the segmented style', () => {
        const segmented = renderTabs({style: 'segmented'});

        assert.strictEqual(segmented.find('.sd-segmented-control').length, 1);
        assert.strictEqual(segmented.find('.sd-nav-tabs').length, 0);
        assert.strictEqual(renderTabs().find('.sd-segmented-control').length, 0);
    });

    it('keeps the segmented style controlled by `selectedIndex`', () => {
        const clicked: Array<number> = [];
        const wrapper = renderTabs({style: 'segmented', selectedIndex: 0, onClick: (index) => clicked.push(index)});

        assert.deepStrictEqual(getSelected(wrapper), [true, false]);

        wrapper.find('button[role="tab"]').at(1).simulate('click');

        assert.deepStrictEqual(clicked, [1]);
        assert.deepStrictEqual(getSelected(wrapper), [true, false]);

        wrapper.setProps({selectedIndex: 1});

        assert.deepStrictEqual(getSelected(wrapper), [false, true]);
    });

    it('gives falsy children no tab and keeps the position of the others, in both styles', () => {
        const showMetadata = false;

        for (const style of ['default', 'segmented'] as const) {
            const clicked: Array<number> = [];
            const wrapper = mount(
                <Tabs style={style} onClick={(index) => clicked.push(index)}>
                    <TabLabel label="Content" indexValue={0} />
                    {showMetadata && <TabLabel label="Metadata" indexValue={1} />}
                    <TabLabel label="History" indexValue={2} />
                    {null}
                </Tabs>,
            );

            assert.deepStrictEqual(getSelected(wrapper), [true, false], style);

            wrapper.find('button[role="tab"]').at(1).simulate('click');

            assert.deepStrictEqual(clicked, [2], style);
            assert.deepStrictEqual(getSelected(wrapper), [false, true], style);
        }
    });
});

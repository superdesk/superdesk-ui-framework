import {describe, it} from 'mocha';
import * as assert from 'assert';
import {mount} from 'enzyme';
import * as React from 'react';
import {Tab, TabList} from './TabList';

describe('TabList', () => {
    it('skips falsy children in both variants', () => {
        const showSecond = false;

        for (const variant of ['default', 'segmented'] as const) {
            const wrapper = mount(
                <TabList variant={variant}>
                    <Tab label="First">First content</Tab>
                    {showSecond && <Tab label="Second">Second content</Tab>}
                    {null}
                </TabList>,
            );

            assert.strictEqual(wrapper.find('button[role="tab"]').length, 1, variant);
            assert.ok(wrapper.text().includes('First content'), variant);
        }
    });
});

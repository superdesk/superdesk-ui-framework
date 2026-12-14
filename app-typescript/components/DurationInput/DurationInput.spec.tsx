import {describe, it} from 'mocha';
import * as assert from 'assert';
import {mount} from 'enzyme';
import * as React from 'react';
import {DurationInput} from './DurationInput';

function pressOnHours(key: string, readOnly: boolean) {
    const changes: Array<number> = [];
    const container = document.createElement('div');
    document.body.appendChild(container);

    const wrapper = mount(
        <DurationInput seconds={5400} readOnly={readOnly} onChange={(value) => changes.push(value)} />,
        {attachTo: container},
    );

    wrapper.find('input#hours').simulate('keydown', {key});

    // the component reports changes from a timeout
    return new Promise<{changes: Array<number>; hours: string}>((resolve) => {
        setTimeout(() => {
            const hours = (wrapper.find('input#hours').getDOMNode() as HTMLInputElement).value;

            wrapper.unmount();
            container.remove();
            resolve({changes, hours});
        });
    });
}

describe('DurationInput', () => {
    it('steps the value with the up and down arrows', async () => {
        assert.deepStrictEqual(await pressOnHours('ArrowUp', false), {changes: [9000], hours: '02'});
        assert.deepStrictEqual(await pressOnHours('ArrowDown', false), {changes: [1800], hours: '00'});
    });

    it('ignores the up and down arrows when read-only', async () => {
        assert.deepStrictEqual(await pressOnHours('ArrowUp', true), {changes: [], hours: '01'});
        assert.deepStrictEqual(await pressOnHours('ArrowDown', true), {changes: [], hours: '01'});
    });
});

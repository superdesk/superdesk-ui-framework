import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import nextId, {resetId} from 'react-id-generator';
import {RadioButtonGroup} from './RadioButtonGroup';
import {RadioGroup} from './RadioGroup/RadioGroup';
import {ThemeSelector} from './ThemeSelector';

const noop = () => undefined;
const options = [
    {label: 'One', value: 'one'},
    {label: 'Two', value: 'two'},
];

/**
 * The component takes the first id after the reset, so its options are built from it. Ids handed out
 * afterwards, to any other component on the page, must not repeat them.
 */
function assertOptionIdsAreUnique(render: () => React.ReactElement): ReactWrapper {
    resetId();

    const wrapper = mount(render());
    const optionIds = wrapper.find('input[type="radio"]').map((input) => input.prop('id') as string);
    const laterIds = Array.from({length: 30}, () => nextId());

    assert.strictEqual(optionIds.length, options.length);
    assert.deepStrictEqual(
        optionIds.filter((id) => laterIds.includes(id)),
        [],
    );

    return wrapper;
}

describe('radio option ids', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    it('RadioButtonGroup does not reuse ids handed out later', () => {
        wrapper = assertOptionIdsAreUnique(() => <RadioButtonGroup value="one" options={options} onChange={noop} />);
    });

    it('RadioButtonGroup segmented does not reuse ids handed out later', () => {
        wrapper = assertOptionIdsAreUnique(() => (
            <RadioButtonGroup variant="segmented" value="one" options={options} onChange={noop} />
        ));
    });

    it('RadioGroup does not reuse ids handed out later', () => {
        wrapper = assertOptionIdsAreUnique(() => <RadioGroup value="one" options={options} onChange={noop} />);
    });

    it('ThemeSelector does not reuse ids handed out later', () => {
        wrapper = assertOptionIdsAreUnique(() => (
            <ThemeSelector
                value="one"
                options={options.map((option) => ({...option, theme: 'light' as const}))}
                onChange={noop}
            />
        ));
    });

    it('keeps each label pointing at its own input', () => {
        wrapper = assertOptionIdsAreUnique(() => <RadioButtonGroup value="one" options={options} onChange={noop} />);

        const ids = wrapper.find('input[type="radio"]').map((input) => input.prop('id'));
        const labelTargets = wrapper.find('label').map((label) => label.prop('htmlFor'));

        assert.deepStrictEqual(labelTargets, ids);
    });
});

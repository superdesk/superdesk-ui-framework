import {after, afterEach, before, describe, it} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {Checkbox} from './Checkbox';
import {CheckboxButton} from './CheckboxButton';
import {DatePicker} from './DatePicker';
import {DateTimePicker} from './DateTimePicker';
import {Input} from './Input';
import {MultiSelect} from './MultiSelect';
import {RadioButtonGroup} from './RadioButtonGroup';
import {RadioGroup} from './RadioGroup';
import {Select, Option} from './Select';
import {SelectWithTemplate} from './SelectWithTemplate';
import {Switch} from './Switch';
import {TagInput} from './TagInput';
import {TimePicker} from './TimePicker';
import {TimePickerV2} from './TimePickerV2';

const noop = () => undefined;

describe('read-only selects', () => {
    it('MultiSelect opens when editable, and neither opens nor offers removal when read-only', () => {
        const render = (readOnly: boolean) =>
            mount(
                <MultiSelect
                    value={['a']}
                    options={['a', 'b']}
                    optionLabel={(option) => option}
                    showClear
                    readOnly={readOnly}
                    onChange={noop}
                />,
            );
        const getState = (readOnly: boolean) => {
            const wrapper = render(readOnly);

            wrapper.find('div.p-multiselect').simulate('click');

            const state = {
                open: document.querySelector('.p-multiselect-panel') != null,
                removeIcons: wrapper.find('span.p-multiselect-token-icon').length,
                clearIcons: wrapper.find('i.p-multiselect-clear-icon').length,
                chips: wrapper.find('div.p-multiselect-token').length,
            };

            wrapper.unmount();

            return state;
        };

        assert.deepStrictEqual(getState(false), {open: true, removeIcons: 1, clearIcons: 1, chips: 1});
        assert.deepStrictEqual(getState(true), {open: false, removeIcons: 0, clearIcons: 0, chips: 1});
    });

    it('SelectWithTemplate is locked and has no clear icon when read-only', () => {
        const getState = (readOnly: boolean) => {
            const wrapper = mount(
                <SelectWithTemplate
                    value="a"
                    getItems={() => Promise.resolve(['a', 'b'])}
                    getLabel={(option) => option}
                    areEqual={(a, b) => a === b}
                    itemTemplate={({option}) => <span>{option}</span>}
                    noResultsFoundMessage="None"
                    readOnly={readOnly}
                    onChange={noop}
                />,
            );

            return {
                locked: wrapper.find('div.p-dropdown').hasClass('p-disabled'),
                clearIcons: wrapper.find('i.p-dropdown-clear-icon').length,
                readOnlyStyle: wrapper.find('div.sd-input').hasClass('sd-input--readonly'),
            };
        };

        assert.deepStrictEqual(getState(false), {locked: false, clearIcons: 1, readOnlyStyle: false});
        assert.deepStrictEqual(getState(true), {locked: true, clearIcons: 0, readOnlyStyle: true});
    });

    it('TimePickerV2 keeps and shows a value that is not allowed until it becomes editable', () => {
        const changes: Array<string> = [];
        const wrapper = mount(
            <TimePickerV2
                value="05:30"
                disabledOptions={{hours: [5]}}
                readOnly
                onChange={(value) => changes.push(value)}
            />,
        );
        const selects = () => wrapper.find('select').map((select) => select.getDOMNode() as HTMLSelectElement);

        assert.ok(selects().every((select) => select.disabled));
        assert.strictEqual(selects()[0].value, '05');
        assert.deepStrictEqual(changes, []);

        wrapper.setProps({readOnly: false});

        assert.ok(selects().every((select) => !select.disabled));
        assert.strictEqual(changes.length, 1);
    });
});

describe('read-only toggles', () => {
    const options = [
        {label: 'One', value: 'one'},
        {label: 'Two', value: 'two'},
    ];
    const toggles: Array<{
        name: string;
        target: string; // the control to click
        render(readOnly: boolean, onChange: () => void): React.ReactElement;
    }> = [
        {
            name: 'Checkbox',
            target: 'input',
            render: (readOnly, onChange) => (
                <Checkbox label={{text: 'Label'}} checked={false} readOnly={readOnly} onChange={onChange} />
            ),
        },
        {
            name: 'CheckboxButton',
            target: 'input',
            render: (readOnly, onChange) => (
                <CheckboxButton label={{text: 'Label'}} checked={false} readOnly={readOnly} onChange={onChange} />
            ),
        },
        {
            name: 'RadioGroup',
            target: 'input:not(:checked)',
            render: (readOnly, onChange) => (
                <RadioGroup value="one" options={options} readOnly={readOnly} onChange={onChange} />
            ),
        },
        {
            name: 'RadioButtonGroup',
            target: 'input:not(:checked)',
            render: (readOnly, onChange) => (
                <RadioButtonGroup value="one" options={options} readOnly={readOnly} onChange={onChange} />
            ),
        },
        {
            name: 'RadioButtonGroup segmented',
            target: 'input:not(:checked)',
            render: (readOnly, onChange) => (
                <RadioButtonGroup
                    variant="segmented"
                    value="one"
                    options={options}
                    readOnly={readOnly}
                    onChange={onChange}
                />
            ),
        },
        {
            name: 'Switch',
            target: '[role="checkbox"]',
            render: (readOnly, onChange) => (
                <Switch label={{content: 'Label'}} value={false} readOnly={readOnly} onChange={onChange} />
            ),
        },
    ];

    let wrapper: ReactWrapper | null = null;
    let container: HTMLElement | null = null;

    afterEach(() => {
        wrapper?.unmount();
        container?.remove();
    });

    // A native click, because cancelling it is how the native checkboxes and radios are locked.
    function click(toggle: (typeof toggles)[number], readOnly: boolean) {
        let changes = 0;

        container = document.createElement('div');
        document.body.appendChild(container);
        wrapper = mount(
            toggle.render(readOnly, () => {
                changes++;
            }),
            {attachTo: container},
        );

        const target = container.querySelector<HTMLInputElement>(toggle.target)!;

        target.click();

        return {changes, target, readOnlyAnnounced: container.querySelector('[aria-readonly="true"]') != null};
    }

    toggles.forEach((toggle) => {
        it(`${toggle.name} changes on click when editable`, () => {
            const {changes, readOnlyAnnounced} = click(toggle, false);

            assert.strictEqual(changes, 1);
            assert.strictEqual(readOnlyAnnounced, false);
        });

        it(`${toggle.name} ignores clicks but can be focused when read-only`, () => {
            const {changes, target, readOnlyAnnounced} = click(toggle, true);

            assert.strictEqual(changes, 0);
            assert.strictEqual(readOnlyAnnounced, true);

            target.focus();
            assert.strictEqual(document.activeElement, target);
        });
    });
});

describe('read-only inputs', () => {
    // jsdom does not implement it, and the TimePicker popup scrolls to the current value when it opens
    const originalScrollIntoView = Element.prototype.scrollIntoView;

    before(() => {
        Element.prototype.scrollIntoView = noop;
    });

    after(() => {
        Element.prototype.scrollIntoView = originalScrollIntoView;
    });

    const getInput = (wrapper: ReactWrapper, selector = 'input') =>
        wrapper.find(selector).first().getDOMNode() as HTMLInputElement;

    it('Input can be focused but not edited', () => {
        const input = getInput(mount(<Input type="text" label="Name" value="text" readOnly onChange={noop} />));

        assert.strictEqual(input.readOnly, true);
        assert.strictEqual(input.disabled, false);
    });

    it('Select is locked', () => {
        const wrapper = mount(
            <Select label="Select" value="a" readOnly onChange={noop}>
                <Option value="a">A</Option>
            </Select>,
        );

        assert.strictEqual((wrapper.find('select').getDOMNode() as HTMLSelectElement).disabled, true);
        assert.ok(wrapper.find('div.sd-input').hasClass('sd-input--readonly'));
    });

    it('TimePicker does not open its popup or offer to clear the value', () => {
        const getState = (readOnly: boolean) => {
            const wrapper = mount(<TimePicker value="14:00" readOnly={readOnly} onChange={noop} />);
            const result = {
                readOnly: getInput(wrapper).readOnly,
                disabled: getInput(wrapper).disabled,
                clearButton: wrapper.find('.clear-time-picker').exists(),
            };
            const openedBy = (event: string, data?: object) => {
                wrapper.setState({popupOpen: false});
                wrapper.find('input[type="time"]').simulate(event, data);

                return wrapper.state('popupOpen');
            };
            const state = {...result, click: openedBy('click'), space: openedBy('keydown', {key: ' '})};

            wrapper.unmount();

            return state;
        };

        assert.deepStrictEqual(getState(false), {
            readOnly: false,
            disabled: false,
            clearButton: true,
            click: true,
            space: true,
        });
        assert.deepStrictEqual(getState(true), {
            readOnly: true,
            disabled: false,
            clearButton: false,
            click: false,
            space: false,
        });
    });

    it('DatePicker is locked and shows no format hint', () => {
        const input = getInput(mount(<DatePicker dateFormat="DD.MM.YYYY" value={null} readOnly onChange={noop} />));

        assert.strictEqual(input.disabled, true);
        assert.strictEqual(input.placeholder, '');
    });

    it('DateTimePicker locks both parts and has no clear button', () => {
        const render = (readOnly: boolean) =>
            mount(
                <DateTimePicker
                    valueType="date"
                    dateFormat="YYYY-MM-DD"
                    value={new Date(2026, 11, 8, 14, 0)}
                    readOnly={readOnly}
                    onChange={noop}
                />,
            );
        const readOnlyPicker = render(true);

        assert.strictEqual(getInput(readOnlyPicker, '.p-calendar input').disabled, true);
        assert.strictEqual(getInput(readOnlyPicker, 'input[type="time"]').readOnly, true);
        assert.strictEqual(readOnlyPicker.find('button[aria-label="Clear"]').exists(), false);
        assert.strictEqual(render(false).find('button[aria-label="Clear"]').exists(), true);
    });

    it('TagInput shows its tags without remove icons, and accepts a missing value', () => {
        const render = (value: Array<string> | null, readOnly: boolean) =>
            mount(<TagInput value={value} readOnly={readOnly} onChange={noop} />);

        assert.strictEqual(render(['a', 'b'], false).find('span.p-chips-token-icon').length, 2);

        const readOnlyInput = render(['a', 'b'], true);

        assert.strictEqual(readOnlyInput.find('li.p-chips-token').length, 2);
        assert.strictEqual(readOnlyInput.find('span.p-chips-token-icon').length, 0);
        assert.strictEqual(render(null, true).find('li.p-chips-token').length, 0);
    });
});

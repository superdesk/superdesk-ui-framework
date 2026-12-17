import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {fn} from 'storybook/test';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {MultiSelect} from './MultiSelect';

interface IDesk {
    name: string;
    code: string;
}

const desks: Array<IDesk> = [
    {name: 'Politics', code: 'POL'},
    {name: 'Economy', code: 'ECO'},
    {name: 'Sport', code: 'SPO'},
    {name: 'Culture', code: 'CUL'},
    {name: 'Science', code: 'SCI'},
    {name: 'World', code: 'WOR'},
    {name: 'Local', code: 'LOC'},
    {name: 'Weather', code: 'WEA'},
];

const DeskMultiSelect = MultiSelect<IDesk>;

const meta = {
    title: 'Components/Form Components/MultiSelect',
    component: DeskMultiSelect,
    parameters: {
        storyWrapper: 'sd-stories-max-w-md',
        docs: {
            page: ConsolidationDocsPage,
            description: {
                component:
                    'Picks several options from a list. The list stays open while picking, and the chosen ' +
                    'options show as chips in the field.',
            },
        },
    },
    tags: ['autodocs'],
    args: {onChange: fn()},
    argTypes: {
        value: {control: false, description: 'The chosen options.'},
        options: {control: false},
        optionLabel: {control: false, description: 'Returns the text shown for an option.'},
        itemTemplate: {control: false, description: 'Renders each option in the list.'},
        selectedItemTemplate: {control: false, description: 'Renders each chosen option in the field.'},
        label: {control: 'text'},
        placeholder: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text', description: 'Shows the error and marks the field invalid.'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {
            control: 'boolean',
            description: "Shows the chosen options but doesn't let them change. Can't be focused.",
        },
        preview: {control: 'boolean', description: 'Shows the chosen options as plain text, without the field.'},
        inlineLabel: {control: 'boolean', description: 'Puts the label beside the field instead of above it.'},
        labelHidden: {control: 'boolean'},
        filter: {control: 'boolean', description: 'Adds a search field to the list.'},
        filterPlaceholder: {control: 'text'},
        emptyFilterMessage: {control: 'text', description: 'Shown when the search matches nothing.'},
        showSelectAll: {control: 'boolean', description: 'Adds a checkbox that picks every option.'},
        showClear: {control: 'boolean', description: 'Adds a button that clears the field.'},
        maxSelectedLabels: {
            control: 'number',
            description:
                'With `selectedItemTemplate`: above this many chosen options, the field shows ' +
                '`selectedItemsLabel` instead. Chips ignore it.',
            table: {defaultValue: {summary: '4'}},
        },
        selectedItemsLabel: {
            control: 'text',
            description: 'Shown above `maxSelectedLabels`; `{0}` is replaced by the count. Chips ignore it.',
        },
        onChange: {description: 'Called with the new list of chosen options.'},
    },
} satisfies Meta<typeof DeskMultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        value: [desks[0], desks[2]],
        options: desks,
        optionLabel: (desk) => desk.name,
        label: 'Desks',
        placeholder: 'Choose desks',
        info: 'Stories are sent to every desk chosen.',
        required: false,
        disabled: false,
        readOnly: false,
        preview: false,
        inlineLabel: false,
        labelHidden: false,
        filter: true,
        filterPlaceholder: 'Search desks',
        emptyFilterMessage: 'No desks found',
        showSelectAll: true,
        showClear: false,
        maxSelectedLabels: 4,
        selectedItemsLabel: '{0} desks chosen',
    },
    render: function Render(args) {
        const [value, setValue] = React.useState(args.value);

        React.useEffect(() => setValue(args.value), [args.value]);

        return (
            <DeskMultiSelect
                {...args}
                value={value}
                onChange={(next) => {
                    setValue(next);
                    args.onChange(next);
                }}
            />
        );
    },
};

export const ReadOnly: Story = {
    args: {
        value: [desks[0], desks[2]],
        options: desks,
        optionLabel: (desk) => desk.name,
        label: 'Desks',
        showClear: true,
        readOnly: true,
    },
};

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {RadioGroup} from './RadioGroup';

const meta = {
    title: 'Components/Form Components/RadioGroup',
    component: RadioGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Set of radio buttons for choosing one option. For a button-like look use `RadioButtonGroup`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {control: 'text', description: 'Value of the checked option.'},
        options: {
            control: 'object',
            description: 'Options, each with a `label`, a `value` and an optional `disabled`.',
        },
        orientation: {
            control: 'select',
            options: ['horizontal', 'vertical'],
            table: {defaultValue: {summary: 'horizontal'}},
        },
        labelSide: {
            control: 'select',
            options: ['start', 'end'],
            description: 'Side of the label relative to the radio.',
            table: {defaultValue: {summary: 'end'}},
        },
        readOnly: {control: 'boolean', description: 'Shows the value but does not let it change.'},
        required: {control: 'boolean'},
        groupLabelledBy: {control: 'text', description: 'Id of the element that labels the group.'},
        tabindex: {control: 'number'},
        buttonStyle: {table: {disable: true}},
        onChange: {description: 'Called with the value of the chosen option.'},
    },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
    {value: 'one', label: 'Option one'},
    {value: 'two', label: 'Option two'},
    {value: 'three', label: 'Option three'},
    {value: 'four', label: 'Disabled option', disabled: true},
];

export const Playground: Story = {
    args: {
        value: 'one',
        options,
        onChange: () => undefined,
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return <RadioGroup {...args} onChange={(value) => updateArgs({value})} />;
    },
};

export const Vertical: Story = {
    args: {
        value: 'two',
        orientation: 'vertical',
        options,
        onChange: () => undefined,
    },
    parameters: {controls: {disable: true}},
};

export const LabelOnStart: Story = {
    args: {
        value: 'one',
        labelSide: 'start',
        options,
        onChange: () => undefined,
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Labels on the start go against Superdesk design standards; avoid them in general use.',
            },
        },
    },
};

export const ReadOnly: Story = {
    args: {
        value: 'two',
        readOnly: true,
        options,
        onChange: () => undefined,
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'The chosen option looks as it does when editable; the others get a dashed ring.',
            },
        },
    },
};

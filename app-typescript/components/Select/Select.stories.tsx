import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {Select, Option} from './Select';

const meta = {
    title: 'Components/Form Components/Select',
    component: Select,
    subcomponents: {Option},
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form d-flex flex-col gap-3',
        docs: {
            description: {
                component: 'Native select with a label, hint and error. Pass the choices as `Option` children.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {control: 'text', description: 'Value of the selected option.'},
        label: {control: 'text', description: 'Label text.'},
        info: {control: 'text', description: 'Hint shown under the select.'},
        error: {control: 'text', description: 'Error message. Setting it marks the select as invalid.'},
        required: {control: 'boolean', description: 'Marks the field as required.'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: "Shows the value but doesn't let it change. Can't be focused."},
        preview: {control: 'boolean', description: 'Shows the value as plain text instead of a select.'},
        inlineLabel: {control: 'boolean', description: 'Places the label beside the select.'},
        labelHidden: {control: 'boolean', description: 'Hides the label visually; it stays the accessible name.'},
        fullWidth: {
            control: 'boolean',
            description: 'Takes the full container width. Set to `false` to size to content.',
            table: {defaultValue: {summary: 'true'}},
        },
        tabindex: {control: 'number'},
        onChange: {description: 'Called with the value of the chosen option.'},
    },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        label: 'Select label',
        value: 'option-1',
        info: 'This is some hint message',
        required: true,
        onChange: () => undefined,
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return (
            <Select {...args} onChange={(value) => updateArgs({value})}>
                <Option value="option-1">Option 1</Option>
                <Option value="option-2">Option 2</Option>
                <Option value="option-3">Option 3</Option>
            </Select>
        );
    },
};

export const States = {
    render: () => (
        <>
            <Select label="Disabled" value="option-1" disabled onChange={() => undefined}>
                <Option value="option-1">Option 1</Option>
            </Select>
            <Select label="Read-only" value="option-1" readOnly onChange={() => undefined}>
                <Option value="option-1">Option 1</Option>
            </Select>
            <Select label="Invalid" value="" error="Choose an option" required onChange={() => undefined}>
                <Option value="">None</Option>
                <Option value="option-1">Option 1</Option>
            </Select>
            <Select label="Inline label" value="option-1" inlineLabel onChange={() => undefined}>
                <Option value="option-1">Option 1</Option>
            </Select>
        </>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Disabled, read-only, invalid (via `error`) and inline label.'}},
    },
} satisfies RenderStory;

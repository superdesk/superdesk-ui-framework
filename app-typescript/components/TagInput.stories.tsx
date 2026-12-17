import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {fn} from 'storybook/test';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {TagInput} from './TagInput';

const meta = {
    title: 'Components/Form Components/TagInput',
    component: TagInput,
    parameters: {
        storyWrapper: 'sd-stories-max-w-md',
        docs: {
            page: ConsolidationDocsPage,
            description: {
                component:
                    'Free-text tags. Type a tag and press Enter or type a comma to add it; duplicates are ignored. ' +
                    'Backspace in the empty field removes the last tag.',
            },
        },
    },
    tags: ['autodocs'],
    args: {onChange: fn()},
    argTypes: {
        value: {control: 'object', description: 'The tags. `null` or `undefined` means no tags.'},
        label: {control: 'text'},
        placeholder: {control: 'text', description: 'Hidden while `disabled` or `readonly` is set.'},
        info: {control: 'text'},
        error: {control: 'text', description: 'Shows the error and marks the field invalid.'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readonly: {control: 'boolean', description: 'Shows the tags without the input or the remove icons.'},
        preview: {control: 'boolean', description: 'Shows the tags as plain text, without the field.'},
        inlineLabel: {control: 'boolean', description: 'Puts the label beside the field instead of above it.'},
        labelHidden: {control: 'boolean'},
        onChange: {description: 'Called with the new list of tags.'},
    },
} satisfies Meta<typeof TagInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        value: ['Elections', 'Parliament'],
        label: 'Keywords',
        placeholder: 'Type a keyword and press Enter',
        info: 'Separate keywords with Enter or a comma.',
        required: false,
        disabled: false,
        readonly: false,
        preview: false,
        inlineLabel: false,
        labelHidden: false,
    },
    render: function Render(args) {
        const [value, setValue] = React.useState(args.value);

        React.useEffect(() => setValue(args.value), [args.value]);

        return (
            <TagInput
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

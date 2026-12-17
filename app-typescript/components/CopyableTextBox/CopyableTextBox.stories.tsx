import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {CopyableTextBox} from './CopyableTextBox';

const meta = {
    title: 'Components/Form Components/CopyableTextBox',
    component: CopyableTextBox,
    parameters: {
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component:
                    'Read-only text field with a copy button, for URLs, IDs or keys the user needs to copy. ' +
                    'The value uses the read-only input look, so it stays selectable and is announced as ' +
                    'read-only. ' +
                    'Copying shows a short toast and switches the button icon to a check mark for two seconds.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {control: 'text', description: 'Text to show and copy.'},
        label: {control: 'text'},
        info: {
            control: 'text',
            description: 'Help text under the field. Hidden when `disableCopyAndInfo` is set.',
        },
        error: {control: 'text', description: 'Error message. Marks the field invalid.'},
        size: {
            control: 'select',
            options: ['medium', 'large'],
            table: {defaultValue: {summary: 'medium'}},
        },
        disabled: {control: 'boolean', description: 'Greys out the field and disables the copy button.'},
        disableCopyAndInfo: {
            control: 'boolean',
            description: 'Disables the copy button and hides `info`.',
        },
        toastMessagePosition: {
            control: 'select',
            options: ['top', 'bottom', 'top-right', 'top-left', 'bottom-right', 'bottom-left'],
            description: 'Where the "Copied to clipboard" toast appears.',
            table: {defaultValue: {summary: 'top'}},
        },
        tabindex: {control: 'number'},
        'data-test-id': {control: 'text', description: 'Set on the `<input>`.'},
        // From the shared input props, but not used by this component.
        required: {table: {disable: true}},
        readonly: {table: {disable: true}},
        preview: {table: {disable: true}},
        inlineLabel: {table: {disable: true}},
        labelHidden: {table: {disable: true}},
        fullWidth: {table: {disable: true}},
        boxedStyle: {table: {disable: true}},
        boxedLable: {table: {disable: true}},
    },
} satisfies Meta<typeof CopyableTextBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        label: 'API endpoint',
        value: 'https://api.example.com/v2/users',
        info: 'Use this endpoint to fetch user data.',
    },
};

export const Large: Story = {
    args: {
        label: 'API endpoint',
        value: 'https://api.example.com/v2/users',
        size: 'large',
    },
};

export const Error: Story = {
    args: {
        label: 'Webhook URL',
        value: 'https://hooks.example.com/expired',
        error: 'This URL has expired',
    },
};

export const Disabled: Story = {
    args: {
        label: 'API endpoint',
        value: 'https://api.example.com/v2/users',
        disabled: true,
    },
};

export const CopyDisabled: Story = {
    args: {
        label: 'API key',
        value: 'Generate a key first',
        info: 'Hidden while copying is disabled.',
        disableCopyAndInfo: true,
    },
    parameters: {
        docs: {
            description: {
                story: '`disableCopyAndInfo` disables the copy button and hides `info`, e.g. while the value is not ready.',
            },
        },
    },
};

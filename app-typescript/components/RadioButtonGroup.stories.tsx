import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {RadioButtonGroup} from './RadioButtonGroup';

const meta = {
    title: 'Components/RadioButtonGroup',
    component: RadioButtonGroup,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Grouped radio buttons. The `segmented` variant renders a pill-style ' +
                    'segmented control with a sliding active indicator; the default variant is ' +
                    'unchanged for existing consumers.',
            },
        },
    },
} satisfies Meta<typeof RadioButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const themeOptions = [
    {label: 'Light', value: 'light', iconV2: 'sun'},
    {label: 'Dark', value: 'dark', iconV2: 'moon'},
    {label: 'Black', value: 'black', iconV2: 'star'},
];

export const Playground: Story = {
    args: {
        value: 'light',
        options: themeOptions.map(({label, value}) => ({label, value})),
        onChange: () => undefined,
    },
    render: (args) => {
        const [value, setValue] = React.useState(args.value);

        return <RadioButtonGroup {...args} value={value} onChange={setValue} />;
    },
};

export const Segmented: Story = {
    args: {
        variant: 'segmented',
        value: 'light',
        options: themeOptions,
        onChange: () => undefined,
    },
    render: (args) => {
        const [value, setValue] = React.useState(args.value);

        return <RadioButtonGroup {...args} value={value} onChange={setValue} />;
    },
};

export const SegmentedWithGroupLabel: Story = {
    args: {
        variant: 'segmented',
        value: 'dark',
        options: themeOptions,
        group: {groupLabel: 'Theme'},
        onChange: () => undefined,
    },
    render: (args) => {
        const [value, setValue] = React.useState(args.value);

        return <RadioButtonGroup {...args} value={value} onChange={setValue} />;
    },
};

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {RadioButtonGroup} from './RadioButtonGroup';

const meta = {
    title: 'Components/Form Components/RadioButtonGroup',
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

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const themeOptions = [
    {label: 'Light', value: 'light', iconV2: 'sun'},
    {label: 'Dark', value: 'dark', iconV2: 'moon'},
    {label: 'Black', value: 'black', iconV2: 'star'},
];

export const Playground: Story = {
    args: {
        value: 'light',
        options: themeOptions,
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

export const ReadOnly = {
    render: () => (
        <>
            <RadioButtonGroup value="dark" options={themeOptions} readOnly onChange={() => undefined} />
            <RadioButtonGroup
                variant="segmented"
                value="dark"
                options={themeOptions}
                readOnly
                onChange={() => undefined}
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2',
        controls: {disable: true},
    },
} satisfies RenderStory;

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

const fileTypeOptions = [
    {label: 'Picture', value: 'picture', icon: 'picture', labelHidden: true},
    {label: 'Video', value: 'video', icon: 'video', labelHidden: true},
    {label: 'Audio', value: 'audio', icon: 'audio', labelHidden: true},
];

const IconsExample = () => {
    const [theme, setTheme] = React.useState('light');
    const [fileType, setFileType] = React.useState('picture');

    return (
        <div className="d-flex flex-col gap-2">
            <RadioButtonGroup value={theme} onChange={setTheme} options={themeOptions} />
            <RadioButtonGroup value={fileType} onChange={setFileType} options={fileTypeOptions} />
        </div>
    );
};

export const Icons = {
    name: 'Icons',
    render: () => <IconsExample />,
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Options take either `iconV2`, a sprite symbol id, or `icon`, a legacy name resolved ' +
                    'against the sprite and falling back to the icon font. The second row sets ' +
                    '`labelHidden`, which leaves the icon on its own — the label stays for screen readers ' +
                    'and appears as a tooltip on hover.',
            },
        },
    },
} satisfies RenderStory;

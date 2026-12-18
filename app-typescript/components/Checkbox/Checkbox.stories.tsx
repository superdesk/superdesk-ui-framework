import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {Checkbox} from './Checkbox';

const meta = {
    title: 'Components/Form Components/Checkbox',
    component: Checkbox,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Checkbox with a label. Group several with `CheckGroup`. ' +
                    'For a button-like look use `CheckboxButton`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'object',
            description:
                '`text` is the label; `side: "start"` puts it before the box; `hidden` keeps it ' +
                'only as the accessible name.',
        },
        checked: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: 'Shows the value but does not let it change.'},
        required: {control: 'boolean'},
        tabindex: {control: 'number'},
        onChange: {description: 'Called with the new checked state.'},
    },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        label: {text: 'Checkbox label'},
        checked: false,
        onChange: () => undefined,
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return <Checkbox {...args} onChange={(checked) => updateArgs({checked})} />;
    },
};

export const States = {
    render: () => (
        <>
            <Checkbox label={{text: 'Unchecked'}} checked={false} onChange={() => undefined} />
            <Checkbox label={{text: 'Checked'}} checked onChange={() => undefined} />
            <Checkbox label={{text: 'Disabled'}} checked={false} disabled onChange={() => undefined} />
            <Checkbox label={{text: 'Disabled and checked'}} checked disabled onChange={() => undefined} />
            <Checkbox label={{text: 'Read-only'}} checked={false} readOnly onChange={() => undefined} />
            <Checkbox label={{text: 'Read-only and checked'}} checked readOnly onChange={() => undefined} />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-1',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const LabelPosition = {
    render: () => (
        <>
            <Checkbox label={{text: 'Label on the end'}} checked={false} onChange={() => undefined} />
            <Checkbox label={{text: 'Label on the start', side: 'start'}} checked={false} onChange={() => undefined} />
            <Checkbox label={{text: 'Hidden label', hidden: true}} checked={false} onChange={() => undefined} />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-1',
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'The label sits on the end by default. A label on the start goes against Superdesk ' +
                    'design standards; avoid it. A hidden label stays the accessible name.',
            },
        },
    },
} satisfies RenderStory;

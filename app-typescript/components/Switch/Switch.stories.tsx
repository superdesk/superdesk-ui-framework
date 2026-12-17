import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {Switch} from './Switch';

const meta = {
    title: 'Components/Form Components/Switch',
    component: Switch,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'On/off toggle with a label. Group several with `SwitchGroup`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'object',
            description:
                '`content` is the label text, or a function returning an external label for the given id. ' +
                '`side: "left"` puts it before the switch. `hidden` turns a text label into a tooltip.',
        },
        value: {control: 'boolean', description: 'Whether the switch is on.'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: 'Shows the value but does not let it change.'},
        toolTipFlow: {
            control: 'select',
            options: ['top', 'right', 'down', 'left'],
            description: 'Where the tooltip of a hidden label appears.',
        },
        toolTipAppend: {control: 'boolean'},
        onChange: {description: 'Called with the new value.'},
    },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        label: {content: 'Switch label'},
        value: false,
        onChange: () => undefined,
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return <Switch {...args} onChange={(value) => updateArgs({value})} />;
    },
};

export const States = {
    render: () => (
        <>
            <Switch label={{content: 'Off'}} value={false} onChange={() => undefined} />
            <Switch label={{content: 'On'}} value onChange={() => undefined} />
            <Switch label={{content: 'Disabled'}} value={false} disabled onChange={() => undefined} />
            <Switch label={{content: 'Disabled and on'}} value disabled onChange={() => undefined} />
            <Switch label={{content: 'Read-only'}} value={false} readOnly onChange={() => undefined} />
            <Switch label={{content: 'Read-only and on'}} value readOnly onChange={() => undefined} />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-1',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const Labels = {
    render: () => (
        <>
            <Switch label={{content: 'Label on the left', side: 'left'}} value={false} onChange={() => undefined} />
            <Switch label={{content: 'Hidden label', hidden: true}} value={false} onChange={() => undefined} />
            <Switch
                label={{content: (id) => <label htmlFor={id}>External label</label>}}
                value={false}
                onChange={() => undefined}
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-1',
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Put the label on the left only when the switch is aligned to the right. A hidden label ' +
                    'shows as a tooltip. An external label is rendered by a function that gets the switch id.',
            },
            source: {
                code: [
                    "<Switch label={{content: 'Label on the left', side: 'left'}} value={false} onChange={() => undefined} />",
                    "<Switch label={{content: 'Hidden label', hidden: true}} value={false} onChange={() => undefined} />",
                    '<Switch',
                    '    label={{content: (id) => <label htmlFor={id}>External label</label>}}',
                    '    value={false}',
                    '    onChange={() => undefined}',
                    '/>',
                ].join('\n'),
            },
        },
    },
} satisfies RenderStory;

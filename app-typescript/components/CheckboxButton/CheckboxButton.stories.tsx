import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {CheckboxButton} from './CheckboxButton';

const meta = {
    title: 'Components/Form Components/CheckboxButton',
    component: CheckboxButton,
    parameters: {
        layout: 'centered',
        storyWrapper: 'd-flex gap-1',
        docs: {
            description: {
                component:
                    'Works like `Checkbox` but looks like a toggle button. Group several with `CheckButtonGroup`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'object',
            description:
                '`text` is the label; `icon` adds an icon; `hidden` with an `icon` shows the icon only, ' +
                'with `text` as the accessible name and tooltip.',
        },
        checked: {control: 'boolean'},
        toolTipFlow: {
            control: 'select',
            options: ['top', 'right', 'down', 'left'],
            description: 'Where the tooltip of an icon-only button appears.',
            table: {defaultValue: {summary: 'top'}},
        },
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: 'Shows the value but does not let it change.'},
        required: {control: 'boolean'},
        tabindex: {control: 'number'},
        onChange: {description: 'Called with the new checked state.'},
    },
} satisfies Meta<typeof CheckboxButton>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        label: {text: 'Button style checkbox', icon: 'th-list'},
        checked: false,
        onChange: () => undefined,
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return <CheckboxButton {...args} onChange={(checked) => updateArgs({checked})} />;
    },
};

export const States = {
    render: () => (
        <>
            <CheckboxButton label={{text: 'Unchecked'}} checked={false} onChange={() => undefined} />
            <CheckboxButton label={{text: 'Checked'}} checked onChange={() => undefined} />
            <CheckboxButton label={{text: "U can't touch this"}} checked={false} disabled onChange={() => undefined} />
            <CheckboxButton label={{text: 'Read-only'}} checked={false} readOnly onChange={() => undefined} />
            <CheckboxButton label={{text: 'Read-only and checked'}} checked readOnly onChange={() => undefined} />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const WithIcon = {
    render: () => (
        <>
            <CheckboxButton label={{text: 'List', icon: 'th-list'}} checked onChange={() => undefined} />
            <CheckboxButton label={{text: 'Grid', icon: 'th'}} checked={false} onChange={() => undefined} />
            <CheckboxButton label={{text: 'Large grid', icon: 'th-large'}} checked={false} onChange={() => undefined} />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const IconOnly = {
    render: () => (
        <>
            <CheckboxButton label={{text: 'List', icon: 'th-list', hidden: true}} checked onChange={() => undefined} />
            <CheckboxButton
                label={{text: 'Grid', icon: 'th', hidden: true}}
                checked={false}
                onChange={() => undefined}
            />
            <CheckboxButton
                label={{text: 'Favourite', icon: 'star', hidden: true}}
                checked={false}
                disabled
                onChange={() => undefined}
            />
        </>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'With `hidden`, the text becomes the accessible name and shows as a tooltip on hover.',
            },
        },
    },
} satisfies RenderStory;

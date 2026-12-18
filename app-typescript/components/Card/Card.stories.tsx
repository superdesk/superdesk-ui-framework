import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Controls, Description, Primary, Stories, Title} from '@storybook/addon-docs/blocks';
import {Card} from './Card';
import {Alert} from '../Alert';

const meta = {
    title: 'Components/Containers/Card',
    component: Card,
    parameters: {
        storyWrapper: 'sd-stories-max-w-xs',
        docs: {
            page: () => (
                <>
                    <Title />
                    <Alert type="warning" style="filled" icon="warning-sign">
                        <strong>Deprecated for new use.</strong> Existing uses keep working, but don&apos;t add new ones
                        while a replacement is decided.
                    </Alert>
                    <Description />
                    <Primary />
                    <Controls />
                    <Stories />
                </>
            ),
            description: {
                component:
                    'Raised surface for a group of related content. It fills the width it is given and has a ' +
                    'medium corner radius and a `--shadow-z2` shadow. `paddingBase` sets the padding on all ' +
                    'sides in base increments (8px); the `padding*` props override one axis or side.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        paddingBase: {
            control: 'select',
            options: ['0', '1', '2', '3', '4'],
            description: 'Padding on all sides, in base increments: 0, 8, 16, 24 or 32px.',
        },
        paddingBlock: {
            control: 'text',
            description: 'Overrides block (top and bottom) padding. Any CSS length, e.g. `var(--space-1)`.',
        },
        paddingBlockStart: {control: 'text', description: 'Overrides top padding.'},
        paddingBlockEnd: {control: 'text', description: 'Overrides bottom padding.'},
        paddingInline: {
            control: 'text',
            description: 'Overrides inline (start and end) padding. Any CSS length, e.g. `var(--space-1)`.',
        },
        paddingInlineStart: {control: 'text', description: 'Overrides start padding.'},
        paddingInlineEnd: {control: 'text', description: 'Overrides end padding.'},
        style: {
            control: false,
            description: 'Inline styles merged over the card styles. Prefer the padding props.',
        },
        'data-test-id': {control: 'text'},
        children: {control: false},
    },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        paddingBase: '2',
        children: 'Card content',
    },
};

export const Padding = {
    render: () => (
        <>
            <Card paddingBase="0">paddingBase 0</Card>
            <Card paddingBase="1">paddingBase 1</Card>
            <Card paddingBase="2">paddingBase 2</Card>
            <Card paddingBase="3">paddingBase 3</Card>
            <Card paddingBase="4">paddingBase 4</Card>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2 sd-stories-max-w-xs',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Padding on all sides, from 0 to 32px.',
            },
        },
    },
} satisfies RenderStory;

export const PaddingOverrides = {
    render: () => (
        <>
            <Card paddingBase="2" paddingBlock="var(--space-1)">
                Block padding reduced
            </Card>
            <Card paddingBase="2" paddingInlineStart="var(--space-4)">
                Wider start padding
            </Card>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2 sd-stories-max-w-xs',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Start from `paddingBase` and override one axis or side. Use spacing tokens for the values.',
            },
        },
    },
} satisfies RenderStory;

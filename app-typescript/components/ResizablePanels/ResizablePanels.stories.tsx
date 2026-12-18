import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ResizablePanels} from './ResizablePanels';

const text =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et ' +
    'dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';

const meta = {
    title: 'Components/Layout/ResizablePanels',
    component: ResizablePanels,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg border-strong border-dashed',
        docs: {
            description: {
                component:
                    'Two panes with a draggable divider between them. Sizes are percentages of the group. ' +
                    'Double-click the divider to reset to the default size. If either child is `null` or ' +
                    '`false`, the other is rendered alone, without a divider. The parent has to give the ' +
                    'group its full width (horizontal) or height (vertical).',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        direction: {
            control: 'select',
            options: ['horizontal', 'vertical'],
            description: 'Side by side (`horizontal`) or stacked (`vertical`).',
        },
        primarySize: {
            control: 'object',
            description: 'First pane, in percent: `{min, max, default}`.',
        },
        secondarySize: {
            control: 'object',
            description: 'Second pane, in percent: `{min, max, default}`.',
        },
        children: {
            control: false,
            description: 'Exactly two panes.',
        },
    },
} satisfies Meta<typeof ResizablePanels>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        direction: 'horizontal',
        secondarySize: {default: 30, min: 20, max: 60},
        children: [<div className="p-2">{text}</div>, <div className="p-2">{text}</div>],
    },
};

export const Vertical = {
    render: () => (
        <div className="sd-stories-frame sd-stories-max-w-lg">
            <ResizablePanels direction="vertical" primarySize={{default: 50, min: 20}}>
                <div className="p-2">{text}</div>
                <div className="p-2">{text}</div>
            </ResizablePanels>
        </div>
    ),
    parameters: {
        storyWrapper: undefined,
        controls: {disable: true},
        docs: {
            description: {
                story: 'Stacked panes need a parent with a fixed height.',
            },
        },
    },
} satisfies RenderStory;

export const SinglePane = {
    render: () => (
        <ResizablePanels direction="horizontal">
            <div className="p-2">{text}</div>
            {null}
        </ResizablePanels>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'With the second pane `null`, only the first pane renders.',
            },
        },
    },
} satisfies RenderStory;

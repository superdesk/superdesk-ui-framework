import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {DragHandle} from './DragHandle';

const meta = {
    title: 'Components/Basic Components/DragHandle',
    component: DragHandle,
    parameters: {
        docs: {
            description: {
                component:
                    'Dotted grip that marks an item as draggable. Rows and dots per row set its size. Other ' +
                    "props go to the root `<div>`, so it can take a sortable list's handle props directly.",
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        blank: {
            control: 'boolean',
            description:
                'Removes the box around the dots (padding and background). Use it inside list items, ' +
                'draggable labels and similar.',
            table: {defaultValue: {summary: 'false'}},
        },
        dotRows: {
            control: 'select',
            options: ['4', '5', '6', '7', '8', '10', 'fill'],
            description: 'Number of dot rows, which sets the height. `fill` takes the full height it is given.',
            table: {defaultValue: {summary: '4'}},
        },
        dotsInRow: {
            control: 'select',
            options: ['2', '3', '4', '5'],
            description: 'Dots per row, which sets the width.',
            table: {defaultValue: {summary: '2'}},
        },
        dotColor: {
            control: 'select',
            options: [undefined, 'light', 'dark'],
            description: 'Overrides the dot color. Leave unset to use the theme text color.',
        },
        className: {control: 'text'},
    },
} satisfies Meta<typeof DragHandle>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {},
};

export const Sizes = {
    render: () => (
        <>
            <DragHandle dotsInRow="2" dotRows="5" />
            <DragHandle dotsInRow="2" dotRows="8" />
            <DragHandle dotsInRow="3" dotRows="6" />
            <DragHandle dotsInRow="3" dotRows="8" />
            <DragHandle dotsInRow="3" dotRows="10" />
            <DragHandle dotsInRow="5" dotRows="4" />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex items-start gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Rows and dots per row are set independently.',
            },
        },
    },
} satisfies RenderStory;

export const Blank = {
    render: () => (
        <>
            <DragHandle blank />
            <DragHandle blank dotsInRow="2" dotRows="10" />
            <DragHandle blank dotsInRow="4" dotRows="10" />
            <DragHandle blank dotsInRow="5" dotRows="4" />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex items-start gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Only the dots, for use inside list items and draggable labels.',
            },
        },
    },
} satisfies RenderStory;

export const Fill = {
    render: () => (
        <>
            <DragHandle dotRows="fill" />
            <span>A row taller than the default handle</span>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex gap-2 sd-stories-frame',
        controls: {disable: true},
        docs: {
            description: {
                story: '`dotRows="fill"` stretches the handle to the height of its row.',
            },
        },
    },
} satisfies RenderStory;

export const DotColor = {
    render: () => (
        <>
            <DragHandle blank dotColor="dark" />
            <DragHandle blank dotColor="light" />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex items-start gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Fixed dark or light dots, for backgrounds that do not follow the theme.',
            },
        },
    },
} satisfies RenderStory;

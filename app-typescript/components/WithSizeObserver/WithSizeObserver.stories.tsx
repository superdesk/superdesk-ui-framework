import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {WithSizeObserver} from './WithSizeObserver';

const meta = {
    title: 'Components/Helpers/WithSizeObserver',
    component: WithSizeObserver,
    parameters: {
        docs: {
            description: {
                component:
                    'Measures the space it is given with `ResizeObserver` and passes `{width, height}` in pixels ' +
                    'to its render-function child. It fills its parent, so the parent sets the size. ' +
                    'Children render only after the first measurement.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        children: {
            control: false,
            description: 'Function of `{width, height}` that returns the content.',
        },
        style: {
            control: false,
            description: 'Inline styles merged over the outer wrapper.',
        },
    },
} satisfies Meta<typeof WithSizeObserver>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        children: ({width, height}) => (
            <span className="p-1">
                {width} × {height}px
            </span>
        ),
    },
    render: (args) => (
        <div
            className="border-strong border-dashed"
            style={{
                resize: 'both',
                overflow: 'auto',
                inlineSize: 'var(--width-container-3xs)',
                blockSize: 'calc(10 * var(--base-increment))',
            }}
        >
            <WithSizeObserver {...args} />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Drag the corner of the box to resize it.',
            },
        },
    },
};

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Skeleton} from './Skeleton';

type SkeletonProps = JSX.LibraryManagedAttributes<typeof Skeleton, React.ComponentProps<typeof Skeleton>>;

const meta = {
    title: 'Components/Basic Components/Skeleton',
    // Skeleton types its defaulted props as required; type the meta by what JSX accepts.
    component: Skeleton as unknown as React.ComponentType<SkeletonProps>,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component: 'Placeholder shape shown while content loads.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        shape: {
            control: 'select',
            options: ['rectangle', 'circle'],
            table: {defaultValue: {summary: 'rectangle'}},
        },
        width: {control: 'text', table: {defaultValue: {summary: '100%'}}},
        height: {control: 'text', table: {defaultValue: {summary: '1.2rem'}}},
        size: {control: 'text', description: 'Sets width and height together, e.g. for a circle.'},
        borderRadius: {control: 'text'},
        animation: {
            control: 'select',
            options: ['wave', 'none'],
            table: {defaultValue: {summary: 'wave'}},
        },
        className: {control: 'text'},
        style: {control: false},
    },
} satisfies Meta<SkeletonProps>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        shape: 'rectangle',
        width: '100%',
        animation: 'wave',
    },
};

export const ListItem = {
    render: () => (
        <>
            <Skeleton shape="circle" size="var(--space-5)" />
            <div className="d-flex flex-col flex-1 gap-1">
                <Skeleton width="75%" />
                <Skeleton width="50%" />
            </div>
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-form d-flex items-center gap-2',
        controls: {disable: true},
        docs: {description: {story: 'Shapes combined to stand in for an avatar and two lines of text.'}},
    },
} satisfies RenderStory;

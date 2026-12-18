import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {EmptyState} from './EmptyState';
import {Button} from '../Button';

const meta = {
    title: 'Components/Containers/EmptyState',
    component: EmptyState,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Illustration, title and description for an empty content area.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        title: {control: 'text'},
        description: {control: 'text'},
        size: {
            control: 'select',
            options: ['small', 'large'],
            table: {defaultValue: {summary: 'small'}},
        },
        illustration: {
            control: 'select',
            options: ['1', '2', '3'],
            description: 'Illustration number. Large size also has `dashboard`.',
            table: {defaultValue: {summary: '1'}},
        },
        absolutePositioned: {
            control: 'boolean',
            description: 'Positions the empty state absolutely, to fill a positioned parent.',
        },
        actions: {control: false, description: 'Buttons shown under the description.'},
    },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        title: 'This is an empty state example',
        description: 'Morbi leo risus, porta ac consectetur ac.',
    },
};

export const WithActions = {
    render: () => (
        <EmptyState
            title="No actions yet"
            description="Create an action to see it here."
            actions={<Button text="Create action" type="primary" onClick={() => undefined} />}
        />
    ),
} satisfies RenderStory;

export const Small = {
    render: () => (
        <>
            <EmptyState
                title="This is an example title"
                description="Morbi leo risus, porta ac consectetur ac."
                size="small"
                illustration="1"
            />
            <EmptyState
                title="Empty state title"
                description="Nulla vitae elit libero, a pharetra augue."
                size="small"
                illustration="2"
            />
            <EmptyState
                title="Empty state example"
                description="Nulla vitae elit libero, a pharetra augue."
                size="small"
                illustration="3"
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex gap-4',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const Large = {
    render: () => (
        <>
            <EmptyState
                title="Empty state title"
                description="Integer posuere erat a ante venenatis dapibus posuere velit aliquet."
                size="large"
                illustration="1"
            />
            <EmptyState
                title="Dashboard"
                description="Maecenas sed diam eget risus varius blandit sit amet non magna."
                size="large"
                illustration="dashboard"
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex gap-4',
        controls: {disable: true},
    },
} satisfies RenderStory;

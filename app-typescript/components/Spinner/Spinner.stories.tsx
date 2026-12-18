import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Spinner, LoadingOverlay} from './Spinner';

const meta = {
    title: 'Components/Basic Components/Spinner',
    component: Spinner,
    subcomponents: {LoadingOverlay},
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Spinning circle for a pending action. `LoadingOverlay` centres its children over the ' +
                    'nearest positioned parent.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['mini', 'small', 'medium', 'large'],
            table: {defaultValue: {summary: 'small'}},
        },
    },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        size: 'small',
    },
};

export const Sizes = {
    render: () => (
        <>
            <Spinner size="mini" />
            <Spinner size="small" />
            <Spinner size="medium" />
            <Spinner size="large" />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex items-center gap-3',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const WithOverlay = {
    render: () => (
        <LoadingOverlay>
            <Spinner size="medium" />
        </LoadingOverlay>
    ),
    parameters: {
        storyWrapper: 'sd-stories-frame',
        controls: {disable: true},
    },
} satisfies RenderStory;

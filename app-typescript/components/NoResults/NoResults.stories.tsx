import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {NoResults} from './NoResults';

const meta = {
    title: 'Components/Containers/NoResults',
    component: NoResults,
    parameters: {
        docs: {
            description: {
                component:
                    'A quiet message for a list or search that returned nothing. ' +
                    'Use `EmptyState` where nothing exists yet.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {control: 'text'},
        description: {control: 'text'},
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
            table: {defaultValue: {summary: 'small'}},
        },
        align: {
            control: 'select',
            options: ['start', 'center'],
            table: {defaultValue: {summary: 'center'}},
        },
    },
} satisfies Meta<typeof NoResults>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        text: 'No items match "election"',
        description: 'Try another search term.',
    },
};

export const Medium: Story = {
    args: {
        text: 'No items match "election"',
        description: 'Try another search term.',
        size: 'medium',
    },
};

export const Large: Story = {
    args: {
        text: 'No items match "election"',
        description: 'Try another search term.',
        size: 'large',
    },
};

export const AlignedToStart: Story = {
    args: {
        text: 'Item has not been transmitted to any subscriber',
        align: 'start',
    },
};

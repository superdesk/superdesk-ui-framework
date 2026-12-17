import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {LoadMoreIndicator} from './LoadMoreIndicator';

const meta = {
    title: 'Components/Lists/LoadMoreIndicator',
    component: LoadMoreIndicator,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Row appended to the end of a scrolling list while the next page loads. It renders an `<li>`, ' +
                    'so place it inside the list, and renders nothing while `loading` is false.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        loading: {control: 'boolean', description: 'Shows the row. Nothing renders while false.'},
        currentCount: {control: 'number', description: 'Number of items loaded so far.'},
        totalCount: {control: 'number', description: 'Total number of items available.'},
        loadingText: {
            control: 'text',
            description: 'Text before the counter.',
            table: {defaultValue: {summary: 'Loading more...'}},
        },
        showProgress: {
            control: 'boolean',
            description: 'Shows the "(25 of 100)" counter.',
            table: {defaultValue: {summary: 'true'}},
        },
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
            description: 'Spinner size.',
            table: {defaultValue: {summary: 'medium'}},
        },
        className: {control: 'text', description: 'Extra class on the row.'},
    },
    decorators: [
        (StoryFn) => (
            <ul className="sd-list-item-group">
                <StoryFn />
            </ul>
        ),
    ],
} satisfies Meta<typeof LoadMoreIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        loading: true,
        currentCount: 25,
        totalCount: 100,
        showProgress: true,
        size: 'medium',
    },
};

export const Sizes: Story = {
    args: {loading: true, currentCount: 25, totalCount: 100},
    render: (args) => (
        <>
            <LoadMoreIndicator {...args} size="small" />
            <LoadMoreIndicator {...args} size="medium" />
            <LoadMoreIndicator {...args} size="large" />
        </>
    ),
};

export const WithoutProgress: Story = {
    args: {loading: true, currentCount: 25, totalCount: 100, showProgress: false},
};

export const CustomText: Story = {
    args: {loading: true, currentCount: 40, totalCount: 120, loadingText: 'Fetching older items'},
};

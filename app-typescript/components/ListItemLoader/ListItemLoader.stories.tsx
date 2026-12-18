import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ListItemLoader} from './ListItemLoader';

const meta = {
    title: 'Components/Lists/ListItemLoader',
    component: ListItemLoader,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Skeleton placeholder shaped like a content list item. Show one or more while list items load. ' +
                    'It takes no props.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof ListItemLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const InAList: Story = {
    render: () => (
        <div className="sd-list-item-group sd-list-item-group--space-between-items">
            <ListItemLoader />
            <ListItemLoader />
            <ListItemLoader />
        </div>
    ),
};

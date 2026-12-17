import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {GridList} from './GridList';

const meta = {
    title: 'Components/Lists/GridList',
    component: GridList,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Responsive CSS grid. Columns fill the available width at the minimum item width that `size` ' +
                    'sets, so no media queries are needed. Any element can be an item; in the app it is usually ' +
                    'a `GridItem`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['x-small', 'small', 'medium', 'large'],
            description: 'Minimum item width: x-small 140px, small 200px, medium 240px, large 320px.',
            table: {defaultValue: {summary: 'small'}},
        },
        gap: {
            control: 'select',
            options: ['small', 'medium', 'large', 'x-large'],
            description: 'Gap between items: small 16px, medium 24px, large 32px, x-large 40px.',
            table: {defaultValue: {summary: 'small'}},
        },
        margin: {
            control: 'select',
            options: ['0', '1', '2', '3'],
            description: 'Margin around the grid in base increments (8px). Unset, the margin is 24px.',
            table: {defaultValue: {summary: '24px'}},
        },
        children: {control: false, description: 'The grid items.'},
    },
} satisfies Meta;

export default meta;
type Story = StoryObj<React.ComponentProps<typeof GridList>>;

const items = (count: number) =>
    Array.from({length: count}, (_, i) => (
        <div key={i} className="surface-color-base shadow--z2 radius-md p-2">
            Item {i + 1}
        </div>
    ));

export const Playground: Story = {
    args: {
        size: 'small',
        gap: 'small',
        margin: '0',
    },
    render: (args) => <GridList {...args}>{items(6)}</GridList>,
};

export const Sizes: Story = {
    render: () => (
        <div className="d-flex flex-col gap-3">
            <GridList size="x-small" margin="0">
                {items(6)}
            </GridList>
            <GridList size="small" margin="0">
                {items(4)}
            </GridList>
            <GridList size="medium" margin="0">
                {items(3)}
            </GridList>
            <GridList size="large" margin="0">
                {items(2)}
            </GridList>
        </div>
    ),
};

export const Gaps: Story = {
    render: () => (
        <div className="d-flex flex-col gap-3">
            <GridList gap="small" margin="0">
                {items(4)}
            </GridList>
            <GridList gap="medium" margin="0">
                {items(4)}
            </GridList>
            <GridList gap="large" margin="0">
                {items(4)}
            </GridList>
            <GridList gap="x-large" margin="0">
                {items(4)}
            </GridList>
        </div>
    ),
};

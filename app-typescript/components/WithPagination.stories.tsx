import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {WithPagination} from './WithPagination';

// A fake server: items 1–total, served a page at a time after a short delay.
function fakeServer(total: number) {
    return (pageNo: number, pageSize: number): Promise<{items: Array<number>; itemCount: number}> =>
        new Promise((resolve) => {
            window.setTimeout(() => {
                const start = (pageNo - 1) * pageSize;
                const items = Array.from(
                    {length: Math.max(0, Math.min(pageSize, total - start))},
                    (_, i) => start + i + 1,
                );

                resolve({items, itemCount: total});
            }, 300);
        });
}

// Typed loosely: Storybook resolves the component's item type to unknown.
const renderItems = (items: Array<unknown>) => (
    <div className="d-flex flex-wrap gap-1 p-2 justify-center">
        {items.map((item) => (
            <span key={String(item)} className="p-1 radius-sm border-light">
                Item {String(item)}
            </span>
        ))}
    </div>
);

const meta = {
    title: 'Components/Helpers/WithPagination',
    component: WithPagination,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Fetches items a page at a time through `getItems` and passes the current page to ' +
                    '`children`. Page controls show above and below the items once there is more than one ' +
                    'page. Nothing renders until the first page has loaded.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        getItems: {
            control: false,
            description:
                'Gets a page number (from 1), the page size and an abort signal, and resolves to that ' +
                "page's `items` and the total `itemCount`.",
        },
        children: {control: false, description: 'Renders the items of the current page.'},
        pageSize: {
            control: false,
            description: 'Items per page. Read when the first page loads.',
            table: {defaultValue: {summary: '100'}},
        },
    },
} satisfies Meta<typeof WithPagination<number>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        pageSize: 20,
        getItems: fakeServer(500),
        children: renderItems,
    },
    parameters: {
        docs: {description: {story: '500 items, 20 to a page: 25 pages.'}},
    },
};

export const FewPages: Story = {
    args: {
        pageSize: 20,
        getItems: fakeServer(50),
        children: renderItems,
    },
    parameters: {
        docs: {description: {story: '50 items, 20 to a page: 3 pages, so no gaps in the page numbers.'}},
    },
};

export const SinglePage: Story = {
    args: {
        pageSize: 20,
        getItems: fakeServer(12),
        children: renderItems,
    },
    parameters: {
        docs: {description: {story: 'Everything fits on one page, so no page controls show.'}},
    },
};

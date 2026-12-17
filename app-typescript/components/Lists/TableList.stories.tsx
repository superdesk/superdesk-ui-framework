import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {TableList, TableListItem, IPropsArrayItem} from './TableList';
import {IconButton} from '../IconButton';
import {IconLabel} from '../IconLabel';
import {Label} from '../Label';

const meta = {
    title: 'Components/Lists/TableList',
    component: TableList,
    subcomponents: {TableListItem},
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Compact list of rows built from data, with optional drag-and-drop reordering and "add item" ' +
                    'buttons between rows. Each entry in `array` has `start`, `center` and `end` content, an ' +
                    '`action` shown on hover and a `hexColor` bar on the start edge. Single click and double ' +
                    'click call different handlers.\n\n' +
                    'The "add item" buttons open a `Dropdown`, which is part of the planned dropdown consolidation.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        array: {control: false, description: 'The rows.'},
        dragAndDrop: {
            control: 'boolean',
            description: 'Lets rows be reordered by dragging.',
            table: {defaultValue: {summary: 'false'}},
        },
        showDragHandle: {
            control: 'select',
            options: ['always', 'onHover', 'none'],
            description: 'When the drag handle shows. Only with `dragAndDrop`.',
            table: {defaultValue: {summary: 'always'}},
        },
        append: {
            control: 'boolean',
            description:
                'Renders the dragged row in `document.body`, so an ancestor with a `transform`, `filter` ' +
                "or `contain` (a modal, a sliding panel, the Storybook docs page) can't offset it from the pointer. " +
                'Use it with `dragAndDrop`.',
            table: {defaultValue: {summary: 'false'}},
        },
        addItem: {
            control: 'boolean',
            description: 'Shows an "add item" button between rows and at the end. Needs `itemsDropdown`.',
            table: {defaultValue: {summary: 'false'}},
        },
        readOnly: {
            control: 'boolean',
            description: 'Hides the "add item" button at the end.',
            table: {defaultValue: {summary: 'false'}},
        },
        className: {control: 'text', description: 'Extra class on the list.'},
        itemsDropdown: {
            control: false,
            description: 'Returns the menu items for the "add item" button after the row at `index`.',
        },
        onDrag: {description: 'Called after a drop with the start and end index.'},
        onAddItem: {description: 'Called with the row index when an "add item" menu entry is chosen.'},
    },
} satisfies Meta<typeof TableList>;

export default meta;
type Story = StoryObj<typeof meta>;

const action = <IconButton icon="dots-vertical" size="small" ariaValue="More actions" onClick={() => false} />;

const item = (name: string, extra: Partial<IPropsArrayItem> = {}): IPropsArrayItem => ({
    start: (
        <>
            <Label style="translucent" text="aacc" />
            <Label style="translucent" type="primary" text="prlg" />
        </>
    ),
    center: <span>{name}</span>,
    end: <IconLabel style="translucent" text="00:45" type="success" icon="time" />,
    action,
    onClick: () => false,
    onDoubleClick: () => false,
    ...extra,
});

const rows = [item('Item 1', {hexColor: '#3a8ee6'}), item('Item 2'), item('Item 3', {hexColor: '#ff9808'})];

const menu = () => [
    {label: 'Story', onSelect: () => false},
    {label: 'Break', onSelect: () => false},
    {label: 'Live', onSelect: () => false},
];

export const Playground: Story = {
    args: {
        array: rows,
        dragAndDrop: false,
        append: true,
        showDragHandle: 'always',
        addItem: false,
        readOnly: false,
        itemsDropdown: menu,
    },
};

export const DragAndDrop: Story = {
    args: {array: rows, dragAndDrop: true, append: true},
};

export const DragHandle: Story = {
    args: {array: rows, dragAndDrop: true, append: true, showDragHandle: 'onHover'},
};

export const AddItems: Story = {
    args: {array: rows, dragAndDrop: true, append: true, addItem: true, itemsDropdown: menu},
};

export const ItemStates: Story = {
    args: {
        array: [
            item('Default'),
            item('Selected', {selected: true}),
            item('Locked', {locked: true}),
            item('Position locked', {positionLocked: true}),
            item('Color bar', {hexColor: '#d8357a'}),
        ],
        dragAndDrop: true,
        append: true,
    },
};

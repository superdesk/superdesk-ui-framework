import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {LeftMenu} from './LeftMenu';

const meta = {
    title: 'Components/LeftMenu',
    component: LeftMenu,
    parameters: {
        docs: {
            description: {
                component:
                    'Vertical navigation for settings-style pages. By default it is a borderless, rounded panel ' +
                    'inset from the layout edge; `docked` makes it a square, full-height panel flush with the ' +
                    'edge, with an end border.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        docked: {
            control: 'boolean',
            description: 'Square, full-height panel flush with the layout edge, with an end border',
            table: {defaultValue: {summary: 'false'}},
        },
        style: {
            control: 'select',
            options: ['default', 'blanc'],
            description: 'Blanc removes the background and the group dividers',
            table: {defaultValue: {summary: 'default'}},
        },
        theme: {
            control: 'select',
            options: [undefined, 'light', 'dark'],
            description: 'Renders the navigation in this theme regardless of the surrounding one',
        },
        size: {
            control: 'select',
            options: ['medium', 'large'],
            table: {defaultValue: {summary: 'medium'}},
        },
        reverseItemBorder: {
            control: 'boolean',
            description: "Draws the current item's indicator on the start edge",
            table: {defaultValue: {summary: 'false'}},
        },
        activeItemId: {control: 'text'},
        ariaLabel: {control: 'text'},
        onSelect: {action: 'selected'},
    },
} satisfies Meta<typeof LeftMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        ariaLabel: 'Settings',
        activeItemId: '3',
        docked: false,
        style: 'default',
        size: 'medium',
        reverseItemBorder: false,
        groups: [
            {
                label: 'System settings',
                items: [
                    {id: '1', label: 'General'},
                    {id: '2', label: 'Email settings'},
                    {id: '3', label: 'Spell checking'},
                ],
            },
            {
                label: 'Workflow',
                items: [
                    {id: '4', label: 'Desk'},
                    {id: '5', label: 'User Roles & Privileges'},
                ],
            },
        ],
        onSelect: () => undefined,
    },
};

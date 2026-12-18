import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {action} from 'storybook/actions';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {Dropdown} from './Dropdown';

const meta = {
    title: 'Components/Menus and Overlays/Dropdown',
    component: Dropdown,
    parameters: {
        storyWrapper: 'sd-stories-max-w-md',
        docs: {
            page: ConsolidationDocsPage,
            description: {
                component:
                    'Menu of actions opened from a toggle. Text children get a default toggle with a caret; an ' +
                    'element child becomes the toggle itself. Items can be grouped, divided, and nested in ' +
                    'submenus that open on hover. Any click closes the menu.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        children: {
            control: 'text',
            description: 'Toggle content. Text gets the default toggle; an element is used as the toggle.',
        },
        items: {
            control: false,
            description:
                "Items: `{label, icon?, active?, onSelect}`, `'divider'`, `{type: 'group', label?, items}` or " +
                "`{type: 'submenu', label, icon?, items}`.",
        },
        header: {control: false, description: 'Items pinned above the scrolling body.'},
        footer: {control: false, description: 'Items pinned below the scrolling body.'},
        align: {
            control: 'inline-radio',
            options: ['left', 'right'],
            description: 'Which edge of the toggle the menu lines up with.',
            table: {defaultValue: {summary: 'left'}},
        },
        maxHeight: {control: 'number', description: 'Maximum menu height in pixels; the body scrolls past it.'},
        theme: {
            control: 'inline-radio',
            options: [undefined, 'light', 'dark'],
            description: 'Forces a theme on the menu, which is portaled to the body and cannot inherit one.',
        },
        label: {control: false, description: 'Not used.'},
        onChange: {control: false, description: 'Called when any item is chosen.'},
    },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        children: 'Actions',
        align: 'left',
        header: [{label: 'Select all', icon: 'ok', onSelect: action('Select all')}],
        items: [
            {
                type: 'group',
                label: 'Edit',
                items: [
                    {label: 'Duplicate', icon: 'copy', onSelect: action('Duplicate')},
                    {label: 'Spike', icon: 'trash', onSelect: action('Spike')},
                ],
            },
            'divider',
            {
                type: 'submenu',
                label: 'Send to',
                icon: 'forward-thin',
                items: [
                    {label: 'Politics desk', onSelect: action('Send to Politics desk')},
                    {label: 'Sport desk', onSelect: action('Send to Sport desk')},
                    {
                        type: 'submenu',
                        label: 'Other desks',
                        items: [
                            {label: 'Culture desk', onSelect: action('Send to Culture desk')},
                            {label: 'Science desk', onSelect: action('Send to Science desk')},
                        ],
                    },
                ],
            },
            {label: 'Mark as read', icon: 'eye-open', active: true, onSelect: action('Mark as read')},
        ],
        footer: [{label: 'Settings', icon: 'settings', onSelect: action('Settings')}],
    },
};

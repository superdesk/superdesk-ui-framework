import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {NavButton} from './NavButton';

const meta = {
    title: 'Components/Basic Components/NavButton',
    component: NavButton,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Square button for navigation bars such as `SubNav`. With an `icon`, `text` is the accessible ' +
                    'name and shows as the tooltip; without one, `text` is shown as the label.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        icon: {control: 'text', description: 'Icon name: a sprite symbol or a legacy icon-font name'},
        text: {control: 'text', description: 'Accessible name; the tooltip of an icon button'},
        toolTipFlow: {
            control: 'select',
            options: ['top', 'right', 'down', 'left'],
            description: 'Where the tooltip of an icon button appears',
            table: {defaultValue: {summary: 'top'}},
        },
        type: {
            control: 'select',
            options: ['default', 'primary', 'highlight', 'darker', 'dark'],
            table: {defaultValue: {summary: 'default'}},
        },
        state: {
            control: 'select',
            options: ['normal', 'active'],
            table: {defaultValue: {summary: 'normal'}},
        },
        className: {control: 'text', description: 'Extra classes on the button'},
        onClick: {action: 'clicked', description: 'Optional when a Dropdown wraps the button'},
    },
} satisfies Meta<typeof NavButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        icon: 'search',
        text: 'Search',
        toolTipFlow: 'down',
        type: 'default',
        state: 'normal',
    },
};

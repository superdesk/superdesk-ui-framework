import type {Meta, StoryObj} from '@storybook/react';
import {SideBarMenu} from './SideBarMenu';

const meta = {
    title: 'Components/Navigation/SideBarMenu',
    component: SideBarMenu,
    parameters: {
        storyWrapper: 'sd-stories-panel-frame sd-stories-panel-frame--overflow sd-stories-list-reset',
        docs: {
            description: {
                component:
                    'Vertical icon menu for switching views. The item clicked last shows as active. ' +
                    '`active` on an item keeps it active whatever is clicked.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {
            control: 'object',
            description:
                "Items and `'divider'` entries. An item has an `icon`, a `size`, and optionally a " +
                '`tooltip`, `active`, `hover` and `onCLick`. `onCLick` only runs for items with `hover`.',
        },
        hover: {control: 'boolean', description: 'Starts items marked `hover` in their closed state.'},
        side: {control: false, description: 'Not used by the component.'},
        onCLick: {control: false, description: 'Not used by the component.'},
    },
} satisfies Meta<typeof SideBarMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        items: [
            {icon: 'layout-grid', size: 'big', tooltip: 'Overview'},
            {icon: 'calendar', size: 'big', tooltip: 'Calendar'},
            {icon: 'inbox', size: 'big', tooltip: 'Inbox'},
            'divider',
            {icon: 'archive', size: 'big', tooltip: 'Archive'},
            {icon: 'settings', size: 'big', tooltip: 'Settings'},
        ],
    },
};

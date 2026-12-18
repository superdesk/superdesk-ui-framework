import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {action} from 'storybook/actions';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {Button} from './Button';
import {IMenuItem, Menu} from './Menu';

function MenuWithSwitch(props: {items: Array<IMenuItem>}) {
    const [compact, setCompact] = React.useState(false);

    return (
        <Menu
            items={[
                ...props.items,
                {separator: true},
                {
                    type: 'switch',
                    label: 'Compact view',
                    value: compact,
                    onChange: (value) => {
                        setCompact(value);
                        action('Compact view')(value);
                    },
                },
            ]}
        >
            {(toggle) => <Button text="Open menu" onClick={toggle} />}
        </Menu>
    );
}

const meta = {
    title: 'Components/Menus and Overlays/Menu',
    component: Menu,
    parameters: {
        docs: {
            page: ConsolidationDocsPage,
            description: {
                component:
                    'Menu with nested submenus. `children` is a function that gets `toggle` and renders the ' +
                    'trigger. Escape closes the open submenu or the menu and returns focus to the trigger; ' +
                    'Enter and the arrow keys open and leave submenus.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {
            control: false,
            description:
                'Items: a leaf `{label, icon?, onClick, disabled?, shortcut?, closeOnSelect?}`, a branch ' +
                "`{label, icon?, children}`, a group `{type: 'group', label, children}`, a switch " +
                "`{type: 'switch', label, value, disabled?, onChange}` or a separator `{separator: true}`.",
        },
        children: {control: false, description: 'Gets `toggle` and renders the trigger.'},
    },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        items: [
            {
                type: 'group',
                label: 'Edit',
                children: [
                    {label: 'Duplicate', icon: 'copy', shortcut: 'Ctrl+D', onClick: action('Duplicate')},
                    {label: 'Spike', icon: 'trash', onClick: action('Spike')},
                    {label: 'Unlock', icon: 'unlocked', disabled: true, onClick: action('Unlock')},
                ],
            },
            {separator: true},
            {
                label: 'Send to',
                icon: 'forward-thin',
                children: [
                    {label: 'Politics desk', onClick: action('Send to Politics desk')},
                    {label: 'Sport desk', onClick: action('Send to Sport desk')},
                    {
                        label: 'Other desks',
                        children: [
                            {label: 'Culture desk', onClick: action('Send to Culture desk')},
                            {label: 'Science desk', onClick: action('Send to Science desk')},
                        ],
                    },
                ],
            },
        ],
        children: () => <span />,
    },
    render: (args) => <MenuWithSwitch items={args.items} />,
};

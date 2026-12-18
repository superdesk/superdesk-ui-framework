import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {SideBarTabs, ISideBarTab} from './SideBarTabs';

const items: Array<ISideBarTab | 'divider'> = [
    {id: 'info', icon: 'info', size: 'big', tooltip: 'Info'},
    {id: 'comments', icon: 'message-square', size: 'big', tooltip: 'Comments', badgeValue: '3'},
    {id: 'history', icon: 'history', size: 'big', tooltip: 'History'},
    'divider',
    {id: 'packages', icon: 'package', size: 'big', tooltip: 'Packages'},
    {id: 'tags', icon: 'tags', size: 'big', tooltip: 'Tags'},
];

const Frame = ({children, activeTab}: {children: React.ReactNode; activeTab: string | null}) => (
    <div className="sd-stories-panel-frame sd-stories-list-reset border-light radius-md">
        <div className="flex-grow p-3 surface-color-base text-color-muted">
            {activeTab == null ? 'No tab open.' : `Open tab: ${activeTab}`}
        </div>
        {children}
    </div>
);

const meta = {
    title: 'Components/Navigation/SideBarTabs',
    component: SideBarTabs,
    parameters: {
        storyWrapper: 'sd-stories-max-w-md',
        docs: {
            description: {
                component:
                    'Icon tabs down the side of an editor, each opening a panel. Clicking the open tab ' +
                    'closes it. Controlled: the parent keeps `activeTab` and updates it from ' +
                    '`onActiveTabChange`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        activeTab: {control: 'text', description: 'Id of the open tab, or `null` when none is open.'},
        items: {
            control: 'object',
            description:
                "Tabs and `'divider'` entries. A tab has an `id`, an `icon`, a `size`, and optionally a " +
                '`tooltip`, an icon colour `type` and a `badgeValue`.',
        },
        disabled: {control: 'boolean', description: 'Disables every tab and shows none as open.'},
        side: {control: false, description: 'Not used by the component.'},
        onActiveTabChange: {description: "Called with the clicked tab's id, or `null` when it closes."},
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return (
            <Frame activeTab={args.activeTab}>
                <SideBarTabs
                    {...args}
                    onActiveTabChange={(activeTab) => {
                        updateArgs({activeTab});
                        args.onActiveTabChange(activeTab);
                    }}
                />
            </Frame>
        );
    },
} satisfies Meta<typeof SideBarTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        activeTab: 'info',
        items,
        disabled: false,
        onActiveTabChange: () => undefined,
    },
};

export const IconColors: Story = {
    args: {
        activeTab: null,
        items: [
            {id: 'primary', icon: 'sparkles', size: 'big', tooltip: 'Primary', type: 'primary'},
            {id: 'success', icon: 'spell-check', size: 'big', tooltip: 'Success', type: 'success'},
            {id: 'warning', icon: 'bell', size: 'big', tooltip: 'Warning', type: 'warning'},
            {id: 'alert', icon: 'lock-keyhole', size: 'big', tooltip: 'Alert', type: 'alert'},
            {id: 'highlight', icon: 'star', size: 'big', tooltip: 'Highlight', type: 'highlight'},
        ],
        onActiveTabChange: () => undefined,
    },
    parameters: {
        docs: {description: {story: '`type` on an item colours its icon, for example to flag a state.'}},
    },
};

export const Disabled: Story = {
    args: {
        activeTab: 'info',
        items,
        disabled: true,
        onActiveTabChange: () => undefined,
    },
    parameters: {
        docs: {description: {story: '`disabled` blocks every tab, and the open one no longer shows as open.'}},
    },
};

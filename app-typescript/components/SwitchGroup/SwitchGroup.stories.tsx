import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {SwitchGroup} from './SwitchGroup';
import {Switch} from '../Switch';

const meta = {
    title: 'Components/Form Components/SwitchGroup',
    component: SwitchGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Groups `Switch` components, vertically by default.',
            },
        },
    },
    // Stories pass the children as JSX.
    args: {children: null},
    tags: ['autodocs'],
    argTypes: {
        orientation: {
            control: 'select',
            options: ['vertical', 'horizontal'],
            table: {defaultValue: {summary: 'vertical'}},
        },
        align: {
            control: 'select',
            options: ['left', 'right'],
            description: 'Alignment of the switches in the group.',
            table: {defaultValue: {summary: 'left'}},
        },
        className: {control: 'text'},
        children: {control: false},
    },
} satisfies Meta<typeof SwitchGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        orientation: 'vertical',
    },
    render: (args) => (
        <SwitchGroup {...args}>
            <Switch label={{content: 'Switch one'}} value onChange={() => undefined} />
            <Switch label={{content: 'Switch two'}} value={false} onChange={() => undefined} />
            <Switch label={{content: 'Switch three'}} value={false} onChange={() => undefined} />
        </SwitchGroup>
    ),
};

export const AlignedRight: Story = {
    args: {
        align: 'right',
    },
    render: (args) => (
        <SwitchGroup {...args}>
            <Switch label={{content: 'Switch one', side: 'left'}} value onChange={() => undefined} />
            <Switch label={{content: 'Switch two', side: 'left'}} value={false} onChange={() => undefined} />
            <Switch label={{content: 'Switch three', side: 'left'}} value={false} onChange={() => undefined} />
        </SwitchGroup>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Right-aligned switches take their labels on the left.'}},
    },
};

export const Horizontal: Story = {
    args: {
        orientation: 'horizontal',
    },
    render: (args) => (
        <SwitchGroup {...args}>
            <Switch label={{content: 'Switch one'}} value onChange={() => undefined} />
            <Switch label={{content: 'Switch two'}} value={false} onChange={() => undefined} />
        </SwitchGroup>
    ),
    parameters: {controls: {disable: true}},
};

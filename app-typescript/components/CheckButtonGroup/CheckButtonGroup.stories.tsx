import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {CheckButtonGroup} from './CheckButtonGroup';
import {CheckboxButton} from '../CheckboxButton';

const meta = {
    title: 'Components/Form Components/CheckButtonGroup',
    component: CheckButtonGroup,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component: 'Groups `CheckboxButton` components, with an optional group label.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        groupLabel: {control: 'text', description: 'Label shown above the group.'},
        orientation: {
            control: 'select',
            options: ['horizontal', 'vertical'],
            table: {defaultValue: {summary: 'horizontal'}},
        },
        align: {
            control: 'select',
            options: ['start', 'end', 'center', 'inline'],
            description: 'Alignment of the group in its container. The container must be flex.',
            table: {defaultValue: {summary: 'start'}},
        },
        grid: {control: 'boolean', description: 'Lays the buttons out in a uniform grid.'},
        padded: {control: 'boolean', description: 'Adds space on the start and end of the group.'},
        groupLabelledBy: {control: 'text', description: 'Id of the element that labels the group.'},
    },
} satisfies Meta<typeof CheckButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        groupLabel: 'My group label',
    },
    render: (args) => (
        <CheckButtonGroup {...args}>
            <CheckboxButton label={{text: 'Button style checkbox'}} checked onChange={() => undefined} />
            <CheckboxButton label={{text: 'Check this out'}} checked={false} onChange={() => undefined} />
            <CheckboxButton label={{text: 'Check this too!'}} checked={false} onChange={() => undefined} />
        </CheckButtonGroup>
    ),
};

export const Vertical: Story = {
    args: {
        orientation: 'vertical',
    },
    render: (args) => (
        <CheckButtonGroup {...args}>
            <CheckboxButton label={{text: 'Button style checkbox'}} checked onChange={() => undefined} />
            <CheckboxButton label={{text: 'Check this out'}} checked={false} onChange={() => undefined} />
            <CheckboxButton label={{text: 'Check this too!'}} checked={false} onChange={() => undefined} />
        </CheckButtonGroup>
    ),
    parameters: {controls: {disable: true}},
};

export const Grid: Story = {
    args: {
        grid: true,
    },
    render: (args) => (
        <CheckButtonGroup {...args}>
            <CheckboxButton label={{text: 'List', icon: 'th-list'}} checked onChange={() => undefined} />
            <CheckboxButton label={{text: 'Grid', icon: 'th'}} checked={false} onChange={() => undefined} />
            <CheckboxButton label={{text: 'Large grid', icon: 'th-large'}} checked={false} onChange={() => undefined} />
            <CheckboxButton label={{text: 'Favourite', icon: 'star'}} checked={false} onChange={() => undefined} />
        </CheckButtonGroup>
    ),
    parameters: {controls: {disable: true}},
};

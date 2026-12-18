import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {CheckGroup} from './CheckGroup';
import {Checkbox} from '../Checkbox';

const meta = {
    title: 'Components/Form Components/CheckGroup',
    component: CheckGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Groups `Checkbox` components, horizontally by default. ' +
                    'Use `orientation="vertical"` for a list-like view.',
            },
        },
    },
    // Stories pass the children as JSX.
    args: {children: null},
    tags: ['autodocs'],
    argTypes: {
        orientation: {
            control: 'select',
            options: ['horizontal', 'vertical'],
            table: {defaultValue: {summary: 'horizontal'}},
        },
        groupLabelledBy: {control: 'text', description: 'Id of the element that labels the group.'},
        children: {control: false},
    },
} satisfies Meta<typeof CheckGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        orientation: 'horizontal',
    },
    render: (args) => (
        <CheckGroup {...args}>
            <Checkbox label={{text: 'Checkbox one'}} checked onChange={() => undefined} />
            <Checkbox label={{text: 'Checkbox two'}} checked={false} onChange={() => undefined} />
            <Checkbox label={{text: 'Checkbox three'}} checked={false} onChange={() => undefined} />
        </CheckGroup>
    ),
};

export const Vertical: Story = {
    args: {
        orientation: 'vertical',
    },
    render: (args) => (
        <CheckGroup {...args}>
            <Checkbox label={{text: 'Checkbox one'}} checked onChange={() => undefined} />
            <Checkbox label={{text: 'Checkbox two'}} checked={false} onChange={() => undefined} />
            <Checkbox label={{text: 'Checkbox three'}} checked={false} onChange={() => undefined} />
        </CheckGroup>
    ),
    parameters: {controls: {disable: true}},
};

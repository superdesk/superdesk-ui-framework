import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Tab, TabList} from './TabList';

const meta = {
    title: 'Components/Navigation/TabList',
    component: TabList,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Tabbed navigation. The `segmented` variant renders a pill-style segmented ' +
                    'control with a sliding active indicator and optional per-tab `iconV2` icons; ' +
                    'the default variant is unchanged for existing consumers.',
            },
        },
    },
} satisfies Meta<typeof TabList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    render: (args) => (
        <TabList {...args}>
            <Tab label="Light">Light panel content</Tab>
            <Tab label="Dark">Dark panel content</Tab>
            <Tab label="Black">Black panel content</Tab>
        </TabList>
    ),
};

export const Segmented: Story = {
    args: {
        variant: 'segmented',
    },
    render: (args) => (
        <TabList {...args}>
            <Tab label="Light" iconV2="sun">
                Light panel content
            </Tab>
            <Tab label="Dark" iconV2="moon">
                Dark panel content
            </Tab>
            <Tab label="Black" iconV2="star">
                Black panel content
            </Tab>
        </TabList>
    ),
};

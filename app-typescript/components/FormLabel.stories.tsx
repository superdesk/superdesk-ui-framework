import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {FormLabel} from './FormLabel';

const meta = {
    title: 'Components/Form Components/FormLabel',
    component: FormLabel,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    "Standalone label for content that isn't a form input, like a read-only value or a group of " +
                    'controls. Inputs render their own labels.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {control: 'text'},
        style: {
            control: 'select',
            options: ['normal', 'light'],
            table: {defaultValue: {summary: 'normal'}},
        },
        noMinHeight: {control: 'boolean', description: 'Removes the minimum height.'},
        noMinWidth: {control: 'boolean', description: 'Removes the minimum width.'},
        title: {control: 'text', description: 'Native tooltip, for example for a label that may be cut off.'},
    },
} satisfies Meta<typeof FormLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        text: 'Label',
    },
};

export const Styles = {
    render: () => (
        <>
            <FormLabel text="Normal" />
            <FormLabel text="Light" style="light" />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const WithValue = {
    render: () => (
        <div className="d-flex flex-col">
            <FormLabel text="Created" />
            <span>12 March 2026, 10:24</span>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'A label over a read-only value.'}},
    },
} satisfies RenderStory;

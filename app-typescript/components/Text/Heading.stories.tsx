import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Heading} from './Heading';

const meta = {
    title: 'Components/Text/Heading',
    component: Heading,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Heading text. `type` picks the HTML element (h1–h6), so the document outline stays correct.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']},
        weight: {control: 'select', options: ['normal', 'medium', 'strong']},
        style: {control: 'select', options: ['normal', 'italic'], table: {defaultValue: {summary: 'normal'}}},
        align: {
            control: 'select',
            options: ['start', 'end', 'center', 'justify'],
            table: {defaultValue: {summary: 'start'}},
        },
        fontStyle: {control: 'select', options: ['sans', 'serif'], table: {defaultValue: {summary: 'sans'}}},
        color: {
            control: 'select',
            options: ['default', 'muted', 'subdued'],
            table: {defaultValue: {summary: 'default'}},
        },
        children: {control: 'text'},
        className: {control: 'text'},
    },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        type: 'h2',
        children: 'Heading example',
    },
};

export const Levels = {
    render: () => (
        <>
            <Heading type="h1">Heading one example</Heading>
            <Heading type="h2">Heading two example</Heading>
            <Heading type="h3">Heading three example</Heading>
            <Heading type="h4">Heading four example</Heading>
            <Heading type="h5">Heading five example</Heading>
            <Heading type="h6">Heading six example</Heading>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const Variations = {
    render: () => (
        <>
            <Heading type="h1" fontStyle="serif" color="muted" weight="strong">
                Serif, muted and strong
            </Heading>
            <Heading type="h2" style="italic" align="end">
                Italic, aligned to the end
            </Heading>
            <Heading type="h3" fontStyle="serif" align="center" color="subdued">
                Serif, centered and subdued
            </Heading>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

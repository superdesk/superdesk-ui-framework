import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Text} from './Text';

const meta = {
    title: 'Components/Text/Text',
    component: Text,
    parameters: {
        layout: 'padded',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component: 'Paragraph of body text with size, weight, alignment, font and colour options.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['x-small', 'small', 'medium', 'large'],
            table: {defaultValue: {summary: 'small'}},
        },
        weight: {
            control: 'select',
            options: ['light', 'normal', 'medium', 'strong'],
            table: {defaultValue: {summary: 'normal'}},
        },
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
        noMargin: {control: 'boolean', description: 'Removes the paragraph margin.'},
        children: {control: 'text'},
        className: {control: 'text'},
    },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        children: 'Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
};

export const SizesAndAlignment = {
    render: () => (
        <>
            <Text size="x-small" style="italic">
                Extra-small and italic. Cum sociis natoque penatibus et magnis dis parturient montes.
            </Text>
            <Text align="end">Small (default), aligned to the end. Donec ullamcorper nulla non metus.</Text>
            <Text size="medium" align="center">
                Medium and centered. Nullam id dolor id nibh ultricies vehicula ut id elit.
            </Text>
            <Text size="large" align="justify">
                Large and justified. Maecenas faucibus mollis interdum. Vivamus sagittis lacus vel augue laoreet rutrum
                faucibus dolor auctor.
            </Text>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const Variations = {
    render: () => (
        <>
            <Text weight="light" size="medium">
                Light weight. Aenean lacinia bibendum nulla sed consectetur.
            </Text>
            <Text fontStyle="serif" weight="strong" size="medium" color="muted" align="center">
                Serif, strong, muted and centered.
            </Text>
            <Text fontStyle="serif" weight="light" color="subdued">
                Serif, light and subdued.
            </Text>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ContentDivider} from './ContentDivider';
import {Text} from '../Text/Text';

const meta = {
    title: 'Components/Layout/ContentDivider',
    component: ContentDivider,
    parameters: {
        layout: 'padded',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component: 'Horizontal or vertical separator line, optionally with text in it.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['solid', 'dashed', 'dotted'],
            table: {defaultValue: {summary: 'solid'}},
        },
        orientation: {
            control: 'select',
            options: ['horizontal', 'vertical'],
            table: {defaultValue: {summary: 'horizontal'}},
        },
        align: {
            control: 'select',
            options: ['center', 'left', 'right'],
            description: 'Position of the text.',
            table: {defaultValue: {summary: 'center'}},
        },
        textSize: {
            control: 'select',
            options: ['x-small', 'small', 'medium', 'large'],
            table: {defaultValue: {summary: 'medium'}},
        },
        margin: {
            control: 'select',
            options: ['none', 'x-small', 'small', 'medium', 'large'],
            description: 'Space around the divider.',
            table: {defaultValue: {summary: 'medium'}},
        },
        border: {
            control: 'boolean',
            description: 'Set to `false` to hide the line and keep only the spacing and text.',
            table: {defaultValue: {summary: 'true'}},
        },
        children: {control: 'text', description: 'Text shown in the divider.'},
        className: {control: 'text'},
    },
} satisfies Meta<typeof ContentDivider>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        children: 'Divider text',
    },
};

export const Types = {
    render: () => (
        <>
            <ContentDivider />
            <ContentDivider type="dashed" />
            <ContentDivider type="dotted" />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const WithText = {
    render: () => (
        <>
            <ContentDivider>Centered (default)</ContentDivider>
            <ContentDivider margin="small" align="left">
                Aligned left
            </ContentDivider>
            <ContentDivider align="right" type="dotted">
                Aligned right
            </ContentDivider>
            <ContentDivider textSize="x-small">Extra-small text</ContentDivider>
            <ContentDivider textSize="small">Small text</ContentDivider>
            <ContentDivider textSize="large">Large text</ContentDivider>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const Vertical = {
    render: () => (
        <>
            <Text noMargin>Cras justo odio, dapibus ac facilisis in, egestas eget quam.</Text>
            <ContentDivider orientation="vertical" type="dotted" margin="small" />
            <Text noMargin>Maecenas sed diam eget risus varius blandit sit amet.</Text>
            <ContentDivider orientation="vertical" margin="large">
                OR
            </ContentDivider>
            <Text noMargin>Aenean lacinia bibendum nulla sed consectetur.</Text>
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-form d-flex',
        controls: {disable: true},
        docs: {description: {story: 'A vertical divider needs a flex row as its container.'}},
    },
} satisfies RenderStory;

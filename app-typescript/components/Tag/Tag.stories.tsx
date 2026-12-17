import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Tag} from './Tag';

const meta = {
    title: 'Components/Basic Components/Tag',
    component: Tag,
    parameters: {
        layout: 'centered',
        storyWrapper: 'd-flex flex-wrap items-center gap-1',
        docs: {
            description: {
                component: 'Removable chip for a selected value. Passing `onClick` adds the remove button.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {control: 'text'},
        label: {control: 'text', description: 'Prefix shown before the text, followed by a colon.'},
        shade: {
            control: 'select',
            options: ['light', 'darker', 'highlight1', 'highlight2', 'inverse'],
            table: {defaultValue: {summary: 'light'}},
        },
        shape: {
            control: 'select',
            options: ['round', 'square'],
            table: {defaultValue: {summary: 'round'}},
        },
        size: {
            control: 'select',
            options: ['normal', 'small'],
            table: {defaultValue: {summary: 'normal'}},
        },
        readOnly: {control: 'boolean', description: 'Hides the remove button.'},
        draggable: {control: 'boolean', description: 'Shows a drag handle.'},
        keyValue: {control: 'number', description: 'React key for the tag element.'},
        onClick: {description: 'Called by the remove button.'},
    },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        text: 'This is a tag',
        onClick: () => undefined,
    },
};

export const Shades = {
    render: () => (
        <>
            <Tag text="Light" onClick={() => undefined} />
            <Tag text="Darker" shade="darker" onClick={() => undefined} />
            <Tag text="Inverse" shade="inverse" onClick={() => undefined} />
            <Tag text="Highlight 1" shade="highlight1" onClick={() => undefined} />
            <Tag text="Highlight 2" shade="highlight2" shape="square" onClick={() => undefined} />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const Variants = {
    render: () => (
        <>
            <Tag text="Read-only tag" readOnly onClick={() => undefined} />
            <Tag text="Draggable tag" draggable onClick={() => undefined} />
            <Tag text="Tag with label" label="Label" onClick={() => undefined} />
            <Tag text="I am" label="Draggable" draggable onClick={() => undefined} />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const Small = {
    render: () => (
        <>
            <Tag text="Small tag" size="small" onClick={() => undefined} />
            <Tag text="Small darker" size="small" shade="darker" onClick={() => undefined} />
            <Tag text="Tag with label" label="Label" size="small" onClick={() => undefined} />
            <Tag text="Small draggable" size="small" draggable onClick={() => undefined} />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

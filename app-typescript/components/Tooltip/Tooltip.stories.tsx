import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Tooltip} from './Tooltip';
import {Button} from '../Button';

const meta = {
    title: 'Components/Basic Components/Tooltip',
    component: Tooltip,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Shows a short hint while the pointer is over its child. Use `content` and `placement`; ' +
                    '`text` and `flow` are the legacy props.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        content: {control: 'text', description: 'Tooltip content: text, or a component for rich content.'},
        placement: {
            control: 'select',
            options: ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'],
            table: {defaultValue: {summary: 'top'}},
        },
        text: {control: false, description: 'Legacy: tooltip text. Use `content`.'},
        flow: {control: false, description: 'Legacy: `top`, `down`, `left` or `right`. Use `placement`.'},
        children: {control: false},
    },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        content: "I'm on top",
        placement: 'top',
        children: null,
    },
    render: (args) => (
        <Tooltip {...args}>
            <Button text="Hover me" onClick={() => undefined} />
        </Tooltip>
    ),
};

export const Placement = {
    render: () => (
        <>
            <Tooltip content="I'm on top">
                <Button text="Top" onClick={() => undefined} />
            </Tooltip>
            <Tooltip content="I'm at the bottom" placement="bottom">
                <Button text="Bottom" onClick={() => undefined} />
            </Tooltip>
            <Tooltip content="I open on the left" placement="left">
                <Button text="Left" onClick={() => undefined} />
            </Tooltip>
            <Tooltip content="Right on!" placement="right">
                <Button text="Right" onClick={() => undefined} />
            </Tooltip>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex gap-2',
        controls: {disable: true},
    },
} satisfies RenderStory;

const RichContent = () => (
    <span>
        Hello <strong>world</strong>
    </span>
);

export const JsxContent = {
    render: () => (
        <Tooltip content={RichContent}>
            <Button text="Hover me" onClick={() => undefined} />
        </Tooltip>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {story: 'Pass a component as `content` for formatted content.'},
            source: {
                code: [
                    'const RichContent = () => (',
                    '    <span>',
                    '        Hello <strong>world</strong>',
                    '    </span>',
                    ');',
                    '',
                    '<Tooltip content={RichContent}>',
                    '    <Button text="Hover me" onClick={() => undefined} />',
                    '</Tooltip>',
                ].join('\n'),
            },
        },
    },
} satisfies RenderStory;

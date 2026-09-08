import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ButtonGroup} from './ButtonGroup';
import {Button} from '../Button';
import {IconButton} from '../IconButton';
import {Divider} from '../Divider';

const noop = () => undefined;

const meta = {
    title: 'Basic Components/ButtonGroup',
    component: ButtonGroup,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Wrapper component that groups `Button`, `IconButton`, and `NavButton` children with consistent spacing and alignment. Supports horizontal (default) and vertical orientations.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        orientation: {
            control: 'select',
            options: ['horizontal', 'vertical'],
            description: 'Layout direction of child components.',
            table: {
                defaultValue: {summary: 'horizontal'},
            },
        },
        spaces: {
            control: 'select',
            options: ['comfort', 'compact', 'loose', 'no-space'],
            description: 'Gap between buttons.',
            table: {
                defaultValue: {summary: 'comfort'},
            },
        },
        align: {
            control: 'select',
            options: ['start', 'end', 'center', 'inline', 'sub'],
            description:
                'Alignment relative to parent. `inline` renders the group without pushing surrounding elements. Only works with horizontal orientation.',
            table: {
                defaultValue: {summary: 'start'},
            },
        },
        padded: {
            control: 'boolean',
            description: 'Adds predefined space on the side based on alignment and orientation.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        subgroup: {
            control: 'boolean',
            description: 'Set to `true` for a ButtonGroup nested inside a parent ButtonGroup.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        className: {
            control: 'text',
            description:
                'Additional CSS classes appended to the group. Use the spacing utilities (`p-*`, `m-*`, `px-*`, `mb-*`, etc.) for extra padding and margin.',
        },
    },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        align: 'start',
    } as Story['args'],
    render: ({children: _children, ...args}) => (
        <div className="d-flex p-1 border-strong border-dashed radius-md" style={{width: '600px'}}>
            <ButtonGroup {...args}>
                <Button text="One" style="hollow" onClick={noop} />
                <Button text="Two" style="hollow" onClick={noop} />
            </ButtonGroup>
        </div>
    ),
};

// 2. Horizontal alignment
export const HorizontalAlignment = {
    render: () => (
        <div className="d-flex flex-col gap-2" style={{width: '600px'}}>
            <div>
                <div className="mb-1 text-xs text-color-muted">Start (default)</div>
                <div className="d-flex p-1 border-strong border-dashed radius-md">
                    <ButtonGroup align="start">
                        <Button text="One" style="hollow" onClick={noop} />
                        <Button text="Two" style="hollow" onClick={noop} />
                    </ButtonGroup>
                </div>
            </div>
            <div>
                <div className="mb-1 text-xs text-color-muted">End</div>
                <div className="d-flex p-1 border-strong border-dashed radius-md">
                    <ButtonGroup align="end">
                        <Button text="Cancel" style="hollow" onClick={noop} />
                        <Button text="Save" type="primary" onClick={noop} />
                    </ButtonGroup>
                </div>
            </div>
            <div>
                <div className="mb-1 text-xs text-color-muted">Center</div>
                <div className="d-flex p-1 border-strong border-dashed radius-md">
                    <ButtonGroup align="center">
                        <Button text="One" style="hollow" onClick={noop} />
                        <Button text="Two" style="hollow" onClick={noop} />
                    </ButtonGroup>
                </div>
            </div>
            <div>
                <div className="mb-1 text-xs text-color-muted">Start + Center + End</div>
                <div className="d-flex p-1 border-strong border-dashed radius-md">
                    <ButtonGroup align="start">
                        <Button text="One" style="hollow" onClick={noop} />
                        <Button text="Two" style="hollow" onClick={noop} />
                    </ButtonGroup>
                    <ButtonGroup align="center">
                        <Button text="Three" style="hollow" onClick={noop} />
                        <Button text="Four" style="hollow" onClick={noop} />
                    </ButtonGroup>
                    <ButtonGroup align="end">
                        <Button text="Cancel" style="hollow" onClick={noop} />
                        <Button text="Save" type="primary" onClick={noop} />
                    </ButtonGroup>
                </div>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Horizontal alignment options. Note: alignment requires the parent to have `display: flex`.',
            },
        },
    },
} satisfies RenderStory;

// 3. With IconButtons
export const WithIconButtons = {
    render: () => (
        <div className="d-flex flex-col gap-1-5" style={{width: '300px'}}>
            <div className="d-flex p-1 border-strong border-dashed radius-md">
                <ButtonGroup align="start">
                    <IconButton icon="home" ariaValue="Home" onClick={noop} />
                    <IconButton icon="bell" ariaValue="Notifications" onClick={noop} />
                    <IconButton icon="heart" ariaValue="Favourites" onClick={noop} />
                </ButtonGroup>
            </div>
            <div className="d-flex p-1 border-strong border-dashed radius-md">
                <ButtonGroup align="end">
                    <IconButton icon="trash" ariaValue="Delete" onClick={noop} />
                    <IconButton icon="pencil" ariaValue="Edit" onClick={noop} />
                    <IconButton icon="close-small" ariaValue="Close" onClick={noop} />
                </ButtonGroup>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'ButtonGroup also works with `IconButton` children.',
            },
        },
    },
} satisfies RenderStory;

// 4. Vertical orientation
export const Vertical = {
    render: () => (
        <div className="p-1 border-strong border-dashed radius-md" style={{width: '200px'}}>
            <ButtonGroup orientation="vertical">
                <Button text="One" style="hollow" onClick={noop} />
                <Button text="Two" style="hollow" onClick={noop} />
                <Button text="Three" style="hollow" onClick={noop} />
            </ButtonGroup>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Vertical orientation stretches buttons to the full container width. The `align` prop has no effect here. Best used with `Button` in narrow layout modules.',
            },
        },
    },
} satisfies RenderStory;

// 5. Divider — basic usage
export const WithDivider = {
    render: () => (
        <div className="d-flex flex-col gap-1-5">
            <div className="d-flex p-1 border-strong border-dashed radius-md">
                <ButtonGroup align="start">
                    <Button text="One" style="hollow" onClick={noop} />
                    <Button text="Two" style="hollow" onClick={noop} />
                    <Divider />
                    <Button text="Three" style="hollow" onClick={noop} />
                    <Button text="Four" style="hollow" onClick={noop} />
                </ButtonGroup>
            </div>
            <div className="d-flex p-1 border-strong border-dashed radius-md">
                <ButtonGroup align="end">
                    <Button text="One" style="hollow" onClick={noop} />
                    <Button text="Two" style="hollow" onClick={noop} />
                    <Divider border={true} />
                    <Button text="Cancel" style="hollow" onClick={noop} />
                    <Button text="Save" type="primary" onClick={noop} />
                </ButtonGroup>
            </div>
            <div className="d-flex p-1 border-strong border-dashed radius-md">
                <ButtonGroup align="center">
                    <IconButton icon="undo" ariaValue="Undo" onClick={noop} />
                    <IconButton icon="redo" ariaValue="Redo" onClick={noop} />
                    <IconButton icon="print" ariaValue="Print" onClick={noop} />
                    <Divider border={true} />
                    <IconButton icon="bold" ariaValue="Bold" onClick={noop} />
                    <IconButton icon="italic" ariaValue="Italic" onClick={noop} />
                    <IconButton icon="underline" ariaValue="Underline" onClick={noop} />
                    <Divider border={true} />
                    <IconButton icon="align-left" ariaValue="Align left" onClick={noop} />
                    <IconButton icon="align-center" ariaValue="Align center" onClick={noop} />
                    <IconButton icon="align-right" ariaValue="Align right" onClick={noop} />
                </ButtonGroup>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`Divider` adds extra space (or a dotted border) between items in a ButtonGroup. Use `border={true}` for visual separation.',
            },
        },
    },
} satisfies RenderStory;

// 6. Divider — vertical orientation
export const DividerVertical = {
    render: () => (
        <div className="p-1 border-strong border-dashed radius-md" style={{width: '200px'}}>
            <ButtonGroup orientation="vertical">
                <Button text="One" onClick={noop} />
                <Button text="Two" onClick={noop} />
                <Divider size="medium" border={true} />
                <Button text="Three" type="primary" onClick={noop} />
                <Button text="Four" type="primary" onClick={noop} />
            </ButtonGroup>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Dividers adapt automatically inside a vertically oriented ButtonGroup.',
            },
        },
    },
} satisfies RenderStory;

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {IconButton} from './IconButton';
import {ButtonGroup} from '../ButtonGroup';
import {ICON_NAMES} from '../iconNames';

const noop = () => undefined;

const meta = {
    title: 'Basic Components/IconButton',
    component: IconButton,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Icon-only action button with built-in tooltip support. Mostly used in toolbars and inside other UI components. The `ariaValue` prop doubles as the tooltip text and screen-reader label.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        icon: {
            control: 'select',
            options: ICON_NAMES,
            description: 'Icon class name, without the `icon-` prefix.',
        },
        ariaValue: {
            control: 'text',
            description: 'Screen-reader text; also used as the tooltip value.',
        },
        size: {
            control: 'select',
            options: ['default', 'small', 'x-large'],
            description: 'Button footprint size.',
            table: {
                defaultValue: {summary: 'default'},
            },
        },
        style: {
            control: 'select',
            options: ['default', 'outline', 'outlineWhite'],
            description: 'Visual style variant. `outlineWhite` forces a white icon and outline — use on dark overlays.',
            table: {
                defaultValue: {summary: 'default'},
            },
        },
        toolTipFlow: {
            control: 'select',
            options: ['top', 'left', 'right', 'down'],
            description: 'Position of the tooltip relative to the button.',
            table: {
                defaultValue: {summary: 'top'},
            },
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the button and hides its tooltip.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        onClick: {
            action: 'clicked',
            description: 'Click handler function.',
        },
    },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        icon: 'close-small',
        ariaValue: 'Close',
        onClick: noop,
    },
};

// 2. Default size
export const Default = {
    render: () => (
        <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
            <IconButton icon="close-small" disabled ariaValue="Close (disabled)" onClick={noop} />
            <IconButton icon="plus-large" ariaValue="Add" onClick={noop} />
            <IconButton icon="dots-vertical" ariaValue="More options" onClick={noop} />
            <IconButton icon="trash" ariaValue="Move to trash" onClick={noop} />
            <IconButton icon="close-small" ariaValue="Close" onClick={noop} />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Default icon buttons. Hover to see tooltips. The disabled button hides its tooltip.',
            },
        },
    },
} satisfies RenderStory;

// 3. Small size
export const Small = {
    render: () => (
        <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
            <IconButton size="small" icon="plus-large" ariaValue="Add" onClick={noop} />
            <IconButton size="small" icon="close-small" ariaValue="Close" onClick={noop} />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Small icon buttons — use only where the default size is too large.',
            },
        },
    },
} satisfies RenderStory;

// 4. X-Large outline style
export const XLargeOutline = {
    render: () => (
        <div className="radius-md sd-panel-bg--000 shadow--z2 p-3">
            <ButtonGroup align="center" spaces="loose">
                <IconButton style="outline" size="x-large" icon="pencil" ariaValue="Edit" onClick={noop} />
                <IconButton style="outline" disabled size="x-large" icon="switches" ariaValue="Filters (disabled)" onClick={noop} />
                <IconButton style="outline" size="x-large" icon="crop" ariaValue="Crop" onClick={noop} />
            </ButtonGroup>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Extra-large buttons with `outline` style — used in media toolbars and prominent action areas.',
            },
        },
    },
} satisfies RenderStory;

// 5. X-Large outlineWhite style (dark background)
export const XLargeOutlineWhite = {
    render: () => (
        <div
            style={{background: 'hsla(214, 13%, 12%, 1)', borderRadius: '4px', padding: '16px'}}
        >
            <ButtonGroup align="center" spaces="loose">
                <IconButton style="outlineWhite" size="x-large" icon="pencil" ariaValue="Edit metadata" onClick={noop} />
                <IconButton style="outlineWhite" disabled size="x-large" icon="switches" ariaValue="Edit image (disabled)" onClick={noop} />
                <IconButton style="outlineWhite" size="x-large" icon="crop" ariaValue="Edit crops" onClick={noop} />
            </ButtonGroup>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: '`outlineWhite` forces a white icon and outline. Use on dark overlays.',
            },
        },
    },
} satisfies RenderStory;

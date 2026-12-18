import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {IconButton} from './IconButton';
import {ButtonGroup} from '../ButtonGroup';
import {ICON_NAMES} from '../iconNames';
import {spriteContent} from '../IconV2/sprite';

const noop = () => undefined;

const iconV2Names = Array.from(spriteContent.matchAll(/id="icon-([^"]+)"/g)).map((m) => m[1]);

const meta = {
    title: 'Components/Basic Components/IconButton',
    component: IconButton,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Icon-only action button with built-in tooltip support. Mostly used in toolbars and inside other UI components. The `ariaValue` prop doubles as the tooltip text and screen-reader label. Pass either `icon` (legacy icon font) or `iconV2` (SVG sprite) — never both.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        icon: {
            control: 'select',
            options: ICON_NAMES,
            description: 'Legacy icon-font name, without the `icon-` prefix. Mutually exclusive with `iconV2`.',
        },
        iconV2: {
            control: 'select',
            options: iconV2Names,
            description: 'IconV2 sprite icon name. Mutually exclusive with `icon`.',
        },
        ariaValue: {
            control: 'text',
            description: 'Screen-reader text; also used as the tooltip value.',
        },
        size: {
            control: 'select',
            options: ['small', 'medium', 'large', 'x-large'],
            description:
                'Button footprint — small 24px, medium 32px, large 40px, x-large 48px. (`default` is a deprecated alias of `medium`.)',
            table: {
                defaultValue: {summary: 'medium'},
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
        className: {
            control: 'text',
            description: 'Extra classes for the `<button>` element.',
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
        <>
            <IconButton icon="close-small" disabled ariaValue="Close (disabled)" onClick={noop} />
            <IconButton icon="plus-large" ariaValue="Add" onClick={noop} />
            <IconButton icon="dots-vertical" ariaValue="More options" onClick={noop} />
            <IconButton icon="trash" ariaValue="Move to trash" onClick={noop} />
            <IconButton icon="close-small" ariaValue="Close" onClick={noop} />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-row items-center gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Default icon buttons. Hover to see tooltips. The disabled button hides its tooltip.',
            },
        },
    },
} satisfies RenderStory;

// 3. Sizes
export const Sizes = {
    name: 'Sizes',
    render: () => (
        <>
            <IconButton style="outline" size="small" icon="plus-large" ariaValue="Add (small)" onClick={noop} />
            <IconButton style="outline" size="medium" icon="plus-large" ariaValue="Add (medium)" onClick={noop} />
            <IconButton style="outline" size="large" icon="plus-large" ariaValue="Add (large)" onClick={noop} />
            <IconButton style="outline" size="x-large" icon="plus-large" ariaValue="Add (x-large)" onClick={noop} />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-row items-center gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: 'The four sizes: small 24px, medium 32px (the default), large 40px, x-large 48px. The `outline` style is used for better comparison.',
            },
        },
    },
} satisfies RenderStory;

// 4. X-Large outline style
export const XLargeOutline = {
    name: 'X-Large Outline',
    render: () => (
        <ButtonGroup align="center" spaces="loose">
            <IconButton style="outline" size="x-large" icon="pencil" ariaValue="Edit" onClick={noop} />
            <IconButton
                style="outline"
                disabled
                size="x-large"
                icon="switches"
                ariaValue="Filters (disabled)"
                onClick={noop}
            />
            <IconButton style="outline" size="x-large" icon="crop" ariaValue="Crop" onClick={noop} />
        </ButtonGroup>
    ),
    parameters: {
        storyWrapper: 'radius-md sd-panel-bg--000 shadow--z2 p-3',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Extra-large buttons with `outline` style — used in media toolbars and prominent action areas.',
            },
        },
    },
} satisfies RenderStory;

// 5. IconV2 (SVG sprite)
export const WithIconV2 = {
    name: 'With IconV2',
    render: () => (
        <>
            <IconButton iconV2="calendar-1" disabled ariaValue="Cancel (disabled)" onClick={noop} />
            <IconButton iconV2="plus" ariaValue="Add" onClick={noop} />
            <IconButton iconV2="ellipsis-vertical" ariaValue="More options" onClick={noop} />
            <IconButton iconV2="trash-2" ariaValue="Move to trash" onClick={noop} />
            <IconButton iconV2="pencil" ariaValue="Edit" onClick={noop} />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex items-center gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: 'The same buttons rendered with `iconV2` instead of `icon`. Sizing, colour and states are identical to the legacy icon-font version.',
            },
        },
    },
} satisfies RenderStory;

// 6. X-Large outlineWhite style (dark background)
export const XLargeOutlineWhite = {
    name: 'X-Large Outline White',
    render: () => (
        <ButtonGroup align="center" spaces="loose">
            <IconButton style="outlineWhite" size="x-large" icon="pencil" ariaValue="Edit metadata" onClick={noop} />
            <IconButton
                style="outlineWhite"
                disabled
                size="x-large"
                icon="switches"
                ariaValue="Edit image (disabled)"
                onClick={noop}
            />
            <IconButton style="outlineWhite" size="x-large" icon="crop" ariaValue="Edit crops" onClick={noop} />
        </ButtonGroup>
    ),
    parameters: {
        storyWrapper: 'radius-md p-3 sd-stories-backdrop-dark',
        controls: {disable: true},
        docs: {
            description: {
                story: '`outlineWhite` forces a white icon and outline. Use on dark overlays.',
            },
        },
    },
} satisfies RenderStory;

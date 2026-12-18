import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Alert} from './Alert';
import {ICON_NAMES} from '../iconNames';

const meta = {
    title: 'Components/Basic Components/Alert',
    component: Alert,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Contextual feedback messages for user actions. Supports filled and hollow styles, semantic colour types, and an optional dismiss/restore button via `restoreIcon`. Use `banner` mode inside space-constrained areas like panel headers.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['primary', 'success', 'warning', 'alert', 'highlight'],
            description: 'Semantic colour variant.',
        },
        style: {
            control: 'select',
            options: ['filled', 'hollow'],
            description: 'Fill style. Hollow is the preferred usage.',
            table: {defaultValue: {summary: 'filled'}},
        },
        size: {
            control: 'select',
            options: ['normal', 'small'],
            description: 'Alert size.',
            table: {defaultValue: {summary: 'normal'}},
        },
        margin: {
            control: 'select',
            options: ['none', 'small', 'normal', 'large'],
            description: 'Bottom margin.',
            table: {defaultValue: {summary: 'normal'}},
        },
        icon: {
            control: 'select',
            options: ICON_NAMES,
            description: 'Icon displayed at the start of the alert.',
        },
        restoreIcon: {
            control: 'select',
            options: ['info', 'help'],
            description: 'Adds a dismiss button. The icon shown when the alert is restored.',
        },
        banner: {
            control: 'boolean',
            description: 'Removes box-shadow and border-radius. Use inside toolbars and panel headers.',
            table: {defaultValue: {summary: 'false'}},
        },
        fullWidth: {
            control: 'boolean',
            description: 'Expands the alert to full container width.',
            table: {defaultValue: {summary: 'false'}},
        },
        className: {
            control: 'text',
            description:
                'Additional CSS classes appended to the alert element (`.sd-alert`), e.g. to change how its content is laid out.',
        },
    },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        type: 'primary',
        style: 'hollow',
        size: 'normal',
        margin: 'normal',
        restoreIcon: 'info',
        icon: 'info-sign',
    },
    render: (args) => (
        <>
            <Alert {...args}>
                Integer elementum vestibulum ipsum a rhoncus. Cras et tortor tempus, imperdiet neque sit amet.
            </Alert>
            <div className="border-light border-dashed radius-sm p-2 text-sm text-color-muted">
                Content below the alert. The space above it is the alert&apos;s <code>margin</code>.
            </div>
        </>
    ),
} as Story;

// 2. Hollow
export const Hollow = {
    render: () => (
        <>
            <Alert style="hollow" size="normal" restoreIcon="info">
                No type — default neutral alert.
            </Alert>
            <Alert icon="info-sign" style="hollow" size="normal" type="primary" restoreIcon="info">
                Primary — informational message.
            </Alert>
            <Alert icon="warning-sign" style="hollow" size="normal" type="warning" restoreIcon="info">
                Warning — action may have unintended effects.
            </Alert>
            <Alert style="hollow" size="normal" type="alert" restoreIcon="info">
                Alert — something requires immediate attention.
            </Alert>
            <Alert style="hollow" size="normal" type="success" restoreIcon="info">
                Success — operation completed successfully.
            </Alert>
            <Alert style="hollow" size="normal" type="highlight" restoreIcon="info" margin="none">
                Highlight — notable information.
            </Alert>
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg d-flex flex-col',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Hollow style is the preferred usage. Includes a dismiss/restore button via `restoreIcon`.',
            },
        },
    },
} satisfies RenderStory;

// 3. Filled
export const Filled = {
    render: () => (
        <>
            <Alert icon="exclamation-sign" style="filled" size="normal" restoreIcon="info">
                No type — default filled.
            </Alert>
            <Alert style="filled" size="normal" type="primary" restoreIcon="info">
                Primary filled.
            </Alert>
            <Alert icon="warning-sign" style="filled" size="normal" type="warning" restoreIcon="info">
                Warning filled.
            </Alert>
            <Alert style="filled" size="normal" type="alert" restoreIcon="info">
                Alert filled.
            </Alert>
            <Alert style="filled" size="normal" type="success" restoreIcon="info">
                Success filled.
            </Alert>
            <Alert style="filled" size="normal" type="highlight" restoreIcon="info" margin="none">
                Highlight filled.
            </Alert>
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg d-flex flex-col',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Filled style across all semantic types.',
            },
        },
    },
} satisfies RenderStory;

// 4. Small
export const Small = {
    render: () => (
        <>
            <Alert icon="info-sign" style="hollow" size="small" type="primary" restoreIcon="info">
                Small hollow — primary.
            </Alert>
            <Alert style="filled" size="small" type="highlight" restoreIcon="info" margin="none">
                Small filled — highlight.
            </Alert>
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg d-flex flex-col',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Small size for compact areas.',
            },
        },
    },
} satisfies RenderStory;

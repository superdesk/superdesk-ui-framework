import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {IconLabel} from './IconLabel';
import {ICON_NAMES} from '../iconNames';

const meta = {
    title: 'Basic Components/IconLabel',
    component: IconLabel,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Inline label combining an icon with text. Use the `type` prop for semantic colour variants and `style="translucent"` for a softened appearance. Commonly used for time ranges, categories, and metadata.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {
            control: 'text',
            description: 'Label text value.',
        },
        innerLabel: {
            control: 'text',
            description: 'Small prefix label rendered before the main text (e.g. "Start:").',
        },
        type: {
            control: 'select',
            options: ['default', 'primary', 'success', 'warning', 'alert', 'highlight', 'sd-green'],
            description: 'Semantic colour variant.',
            table: {defaultValue: {summary: 'default'}},
        },
        size: {
            control: 'select',
            options: ['default', 'large', 'small'],
            description: 'Label size.',
            table: {defaultValue: {summary: 'default'}},
        },
        icon: {
            control: 'select',
            options: ICON_NAMES,
            description: 'Icon name from the icon font.',
        },
        style: {
            control: 'select',
            options: ['basic', 'translucent'],
            description: 'Visual style.',
            table: {defaultValue: {summary: 'basic'}},
        },
    },
} satisfies Meta<typeof IconLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        text: 'Label primary',
        icon: 'facebook',
        type: 'primary',
    },
};

// 2. Types
export const Types = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <IconLabel text="Default label" icon="photo" />
            <IconLabel text="Label primary" icon="facebook" type="primary" />
            <IconLabel text="Label success" icon="text" type="success" />
            <IconLabel text="Label warning" icon="paywall" type="warning" />
            <IconLabel text="Label alert" icon="trash" type="alert" />
            <IconLabel text="Label highlight" icon="composite" type="highlight" />
            <IconLabel text="Label sd-green" icon="video" type="sd-green" />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Semantic colour variants.',
            },
        },
    },
} satisfies RenderStory;

// 3. Translucent
export const Translucent = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <IconLabel innerLabel="Start:" style="translucent" text="00:45" type="success" icon="time" />
            <IconLabel innerLabel="End:" style="translucent" text="00:30" type="warning" icon="time" />
            <IconLabel style="translucent" text="Label alert" type="alert" icon="time" />
            <IconLabel style="translucent" text="Label highlight" type="highlight" icon="calendar" />
            <IconLabel style="translucent" text="Label sd-green" type="sd-green" icon="calendar" />
            <IconLabel style="translucent" text="Default label" icon="bell" />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Translucent style with optional `innerLabel` prefix. Commonly used for time ranges.',
            },
        },
    },
} satisfies RenderStory;

// 4. Sizes
export const Sizes = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <IconLabel innerLabel="Start:" size="large" style="translucent" text="18:30" type="success" icon="time" />
                <IconLabel innerLabel="End:" size="large" style="translucent" text="20:30" type="highlight" icon="time" />
                <IconLabel innerLabel="Duration:" size="large" style="translucent" text="00:30" type="primary" icon="time" />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <IconLabel innerLabel="Start:" size="small" style="translucent" text="18:30" type="success" icon="time" />
                <IconLabel innerLabel="End:" size="small" style="translucent" text="20:30" type="highlight" icon="time" />
                <IconLabel innerLabel="Duration:" size="small" style="translucent" text="00:30" type="primary" icon="time" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Large and small sizes in translucent style.',
            },
        },
    },
} satisfies RenderStory;

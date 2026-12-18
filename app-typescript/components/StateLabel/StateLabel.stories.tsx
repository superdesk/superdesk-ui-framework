import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {StateLabel} from './StateLabel';

const noop = () => undefined;

const meta = {
    title: 'Components/Basic Components/StateLabel',
    component: StateLabel,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Displays item workflow states with predefined semantic colour mapping. Supports 15 built-in states (draft, published, spiked, etc.) and any custom state string via `mappingOverride`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        state: {
            control: 'select',
            options: [
                'draft',
                'ingested',
                'routed',
                'fetched',
                'submitted',
                'in_progress',
                'published',
                'spiked',
                'recalled',
                'killed',
                'scheduled',
                'corrected',
                'correction',
                'being_corrected',
                'unpublished',
            ],
            description: 'Workflow state value. One of 15 predefined states or any custom string.',
        },
        text: {
            control: 'text',
            description: 'Label text to display.',
        },
        size: {
            control: 'select',
            options: ['small', 'normal', 'large'],
            description: 'Label size.',
            table: {defaultValue: {summary: 'normal'}},
        },
        noTransform: {
            control: 'boolean',
            description: 'Disables the default uppercase text transform.',
            table: {defaultValue: {summary: 'false'}},
        },
        color: {
            control: 'text',
            description:
                'Custom colour override from the extended palette (e.g. `red--500`). Overrides the state colour.',
        },
        onClick: {
            control: 'boolean',
            mapping: {true: noop, false: undefined},
            description: 'Makes the label clickable.',
        },
        mappingOverride: {
            control: false,
            description: 'Override or extend the default state-to-colour mapping.',
        },
    },
} satisfies Meta<typeof StateLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        state: 'published',
        text: 'Published',
        onClick: false,
    },
};

// 2. All states
export const AllStates = {
    render: () => (
        <>
            <StateLabel state="draft" text="Draft" />
            <StateLabel state="ingested" text="Ingested" />
            <StateLabel state="routed" text="Routed" />
            <StateLabel state="fetched" text="Fetched" />
            <StateLabel state="submitted" text="Submitted" />
            <StateLabel state="in_progress" text="In Progress" />
            <StateLabel state="published" text="Published" />
            <StateLabel state="spiked" text="Spiked" />
            <StateLabel state="recalled" text="Recalled" />
            <StateLabel state="killed" text="Killed" />
            <StateLabel state="scheduled" text="Scheduled" />
            <StateLabel state="corrected" text="Corrected" />
            <StateLabel state="correction" text="Correction" />
            <StateLabel state="being_corrected" text="Being Corrected" />
            <StateLabel state="unpublished" text="Unpublished" />
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-flow',
        controls: {disable: true},
        docs: {
            description: {
                story: 'All 15 predefined workflow states with their default colour mappings.',
            },
        },
    },
} satisfies RenderStory;

// 3. Sizes
export const Sizes = {
    render: () => (
        <>
            <StateLabel state="published" text="Small" size="small" />
            <StateLabel state="published" text="Normal" size="normal" />
            <StateLabel state="published" text="Large" size="large" />
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-flow',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Available sizes.',
            },
        },
    },
} satisfies RenderStory;

// 4. Clickable
export const Clickable = {
    render: () => <StateLabel state="being_corrected" text="Click me to open article" onClick={noop} />,
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Adding `onClick` renders the label as a clickable `<a>` element.',
            },
        },
    },
} satisfies RenderStory;

// 5. Custom mapping
export const CustomMapping = {
    render: () => (
        <>
            <StateLabel state="draft" text="Draft (default)" />
            <StateLabel
                state="draft"
                text="Draft (overridden to alert)"
                mappingOverride={{draft: {type: 'alert', style: 'hollow'}}}
            />
            <StateLabel
                state="archived"
                text="Archived (custom)"
                mappingOverride={{archived: {color: 'gray--500', style: 'hollow'}}}
            />
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-flow',
        controls: {disable: true},
        docs: {
            description: {
                story: "Use `mappingOverride` to override a predefined state's colour or to define entirely new custom states.",
            },
        },
    },
} satisfies RenderStory;

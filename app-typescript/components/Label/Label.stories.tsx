import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Label} from './Label';

const noop = () => undefined;

const meta = {
    title: 'Basic Components/Label',
    component: Label,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Inline tag component for displaying item states, categories, and metadata. Supports semantic colour types, an extended colour palette, custom hex colours, and three fill styles.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {
            control: 'text',
            description: 'Label text content.',
        },
        type: {
            control: 'select',
            options: ['default', 'primary', 'success', 'warning', 'alert', 'highlight', 'sd-green'],
            description: 'Semantic colour variant. Cannot be combined with `color`.',
            table: {
                defaultValue: {summary: 'default'},
            },
        },
        color: {
            control: 'text',
            description:
                'Extended colour palette class name (e.g. `red--500`). Cannot be combined with `type`.',
        },
        hexColor: {
            control: 'color',
            description: 'Custom hex colour. Overrides `type` and `color`.',
        },
        size: {
            control: 'select',
            options: ['small', 'normal', 'large'],
            description: 'Label size.',
            table: {
                defaultValue: {summary: 'normal'},
            },
        },
        style: {
            control: 'select',
            options: ['filled', 'hollow', 'translucent'],
            description: 'Fill style.',
            table: {
                defaultValue: {summary: 'filled'},
            },
        },
        noTransform: {
            control: 'boolean',
            description: 'Disables the default uppercase text transform. Best used with `size="large"`.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        onClick: {
            control: 'boolean',
            mapping: {true: noop, false: undefined},
            description: 'Makes the label a clickable `<a>` element.',
        },
    },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        text: 'default label',
        onClick: false,
    },
};

// 2. Sizing
export const Sizing = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Label text="default label" />
                <Label text="large label" size="large" />
            </div>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Label text="No text transform here" size="large" noTransform={true} type="primary" />
                <Label text="No text transform" size="large" noTransform={true} type="success" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Default and large sizes. Use `noTransform` (with `size="large"`) to preserve original casing.',
            },
        },
    },
} satisfies RenderStory;

// 3. Semantic colour types
export const Types = {
    render: () => (
        <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
            <Label text="default label" />
            <Label text="primary label" type="primary" />
            <Label text="success label" type="success" />
            <Label text="warning label" type="warning" />
            <Label text="alert label" type="alert" />
            <Label text="highlight label" type="highlight" />
            <Label text="sd-green label" type="sd-green" />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Standard semantic colour palette.',
            },
        },
    },
} satisfies RenderStory;

// 4. Extended colour palette
export const ExtendedColors = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="indigo--700" color="indigo--700" />
                <Label text="pink--400" color="pink--400" />
                <Label text="cyan--600" color="cyan--600" />
                <Label text="light-green--700" color="light-green--700" />
                <Label text="deep-orange--700" color="deep-orange--700" />
                <Label text="lime--700" color="lime--700" />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="Hex: #008773" hexColor="#008773" />
                <Label text="Hex: #000FB5" hexColor="#000FB5" />
                <Label text="Hex: #696B00" hexColor="#696B00" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Extended colour palette via the `color` prop, and fully custom colours via `hexColor`. `color` and `type` are mutually exclusive.',
            },
        },
    },
} satisfies RenderStory;

// 5. Hollow style
export const Hollow = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="default label" style="hollow" />
                <Label text="primary label" type="primary" style="hollow" />
                <Label text="success label" type="success" style="hollow" />
                <Label text="warning label" type="warning" style="hollow" />
                <Label text="alert label" type="alert" style="hollow" />
                <Label text="highlight label" type="highlight" style="hollow" />
                <Label text="sd-green label" type="sd-green" style="hollow" />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="hollow large" size="large" style="hollow" />
                <Label text="hollow large primary" size="large" type="primary" style="hollow" />
                <Label
                    text="Hollow, large & no transform"
                    type="highlight"
                    size="large"
                    style="hollow"
                    noTransform={true}
                />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="blue--800 label" style="hollow" color="blue--800" />
                <Label text="purple--400 label" style="hollow" color="purple--400" />
                <Label text="light-green--700 label" style="hollow" color="light-green--700" />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="Hex: #008773" style="hollow" hexColor="#008773" />
                <Label text="Hex: #000FB5" style="hollow" hexColor="#000FB5" />
                <Label text="Hex: #696B00" style="hollow" hexColor="#696B00" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Hollow style — outline only, no background fill. Works with semantic types, the extended palette, and hex colours.',
            },
        },
    },
} satisfies RenderStory;

// 6. Translucent style
export const Translucent = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="default label" style="translucent" />
                <Label text="primary label" type="primary" style="translucent" />
                <Label text="success label" type="success" style="translucent" />
                <Label text="warning label" type="warning" style="translucent" />
                <Label text="alert label" type="alert" style="translucent" />
                <Label text="highlight label" type="highlight" style="translucent" />
                <Label text="sd-green label" type="sd-green" style="translucent" />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="Translucent large" size="large" style="translucent" />
                <Label text="Translucent large primary" size="large" type="primary" style="translucent" />
                <Label
                    text="Translucent, large & no transform"
                    type="highlight"
                    size="large"
                    style="translucent"
                    noTransform={true}
                />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="Hex: #008773" style="translucent" hexColor="#008773" />
                <Label text="Hex: #000FB5" style="translucent" hexColor="#000FB5" />
                <Label text="Hex: #696B00" style="translucent" hexColor="#696B00" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Translucent style — semi-transparent background using the label colour. Does not support the extended colour palette.',
            },
        },
    },
} satisfies RenderStory;

// 7. Clickable / link labels
export const Clickable = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="default label" onClick={noop} />
                <Label text="primary label" type="primary" onClick={noop} />
                <Label text="success label" type="success" onClick={noop} />
                <Label text="alert label" type="alert" onClick={noop} />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="default label" style="hollow" onClick={noop} />
                <Label text="primary label" type="primary" style="hollow" onClick={noop} />
                <Label text="success label" type="success" style="hollow" onClick={noop} />
                <Label text="alert label" type="alert" style="hollow" onClick={noop} />
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <Label text="default label" style="translucent" onClick={noop} />
                <Label text="primary label" type="primary" style="translucent" onClick={noop} />
                <Label text="success label" type="success" style="translucent" onClick={noop} />
                <Label text="alert label" type="alert" style="translucent" onClick={noop} />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Adding `onClick` (or `link`) renders the label as an `<a>` element. Use only in specific cases — prefer `Button` for most interactive scenarios.',
            },
        },
    },
} satisfies RenderStory;

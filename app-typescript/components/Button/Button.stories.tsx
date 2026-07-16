import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Button} from './Button';
import {ICON_NAMES} from '../iconNames';
import {spriteContent} from '../IconV2/sprite';

// No-op function for story examples
const noop = () => undefined;

const iconV2Names = Array.from(spriteContent.matchAll(/id="icon-([^"]+)"/g)).map((m) => m[1]);

const meta = {
    title: 'Basic Components/Button',
    component: Button,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A versatile button component supporting multiple variants, sizes, and states. **Primary, Secondary, and Tertiary** types are recommended for Superdesk applications. An icon is optional — pass either `icon` (legacy icon font) or `iconV2` (SVG sprite), never both.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {
            control: 'text',
            description: 'Button text label (becomes aria-label for icon-only buttons)',
        },
        onClick: {
            action: 'clicked',
            description: 'Click handler function',
        },
        type: {
            control: 'select',
            options: [
                'primary',
                'secondary',
                'tertiary',
                'default',
                'success',
                'warning',
                'alert',
                'highlight',
                'sd-green',
            ],
            description:
                'Button variant type. **Recommended:** primary, secondary, tertiary. **Note:** Other variants should be avoided, as they will likely be deprecated in future versions.',
            table: {
                defaultValue: {summary: 'default'},
            },
        },
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
            description: 'Button size — small 24px, medium 32px, large 40px. (`normal` is a deprecated alias of `medium`.)',
            table: {
                defaultValue: {summary: 'medium'},
            },
        },
        style: {
            control: 'select',
            options: ['filled', 'hollow', 'text-only'],
            description: '⚠️ **DEPRECATED** - Will be removed in future versions',
            table: {
                defaultValue: {summary: 'filled'},
            },
        },
        theme: {
            control: 'select',
            options: ['light', 'dark'],
            description: 'Theme variant for different backgrounds',
            table: {
                defaultValue: {summary: 'light'},
            },
        },
        shape: {
            control: 'select',
            options: ['square', 'round'],
            description: 'Button shape (round only works with iconOnly)',
            table: {
                defaultValue: {summary: 'square'},
            },
        },
        disabled: {
            control: 'boolean',
            description: 'Disable button interactions',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        isLoading: {
            control: 'boolean',
            description: 'Show loading spinner',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        expand: {
            control: 'boolean',
            description: 'Expand to full width of container',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        iconOnly: {
            control: 'boolean',
            description: 'Show only icon (text becomes aria-label)',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        noMargin: {
            control: 'boolean',
            description: 'Remove default margins',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        icon: {
            control: 'select',
            options: ICON_NAMES,
            description: 'Legacy icon-font name. Mutually exclusive with `iconV2`.',
        },
        iconV2: {
            control: 'select',
            options: iconV2Names,
            description:
                'IconV2 sprite icon name. Mutually exclusive with `icon`. Renders at 16px in small/medium buttons and 24px in large ones.',
        },
        tooltip: {
            control: 'text',
            description: 'Tooltip text shown on hover',
        },
        ariaLabel: {
            control: 'text',
            description: 'Custom ARIA label (auto-generated for iconOnly)',
        },
        textAlign: {
            control: 'select',
            options: ['start', 'center', 'end'],
            description: 'Text alignment within button',
            table: {
                defaultValue: {summary: 'center'},
            },
        },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Helper type for stories that may or may not use args
type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND - Interactive exploration
export const Playground: Story = {
    args: {
        text: 'Button Text',
        type: 'primary',
        onClick: noop,
    },
};

// 2. Recommended Types
export const RecommendedTypes = {
    render: () => (
        <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
            <Button text="Primary" type="primary" onClick={noop} />
            <Button text="Secondary" type="secondary" onClick={noop} />
            <Button text="Tertiary" type="tertiary" onClick={noop} />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'These are the recommended button types for Superdesk applications.',
            },
        },
    },
} satisfies RenderStory;

// 3. Sizes
export const Sizes = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div style={{display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Button text="Small" type="primary" size="small" onClick={noop} />
                <Button text="Medium" type="primary" size="medium" onClick={noop} />
                <Button text="Large" type="primary" size="large" onClick={noop} />
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                <Button text="Large expanded button" expand={true} size="large" type="primary" onClick={noop} />
                <Button text="Medium expanded button" expand={true} size="medium" type="primary" onClick={noop} />
                <Button text="Small expanded button" expand={true} size="small" type="primary" onClick={noop} />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Buttons are available in three sizes. Use the expand prop to make buttons take full width.',
            },
        },
    },
} satisfies RenderStory;

// 4. States
export const States = {
    render: () => (
        <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
            <Button text="Normal" type="primary" onClick={noop} />
            <Button text="Disabled" type="primary" disabled onClick={noop} />
            <Button text="Loading" type="primary" isLoading onClick={noop} />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Common button states including disabled and loading.',
            },
        },
    },
} satisfies RenderStory;

// 5. With Icons
export const WithIcons = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
            <div>
                <div style={{marginBottom: '8px', fontSize: '14px', fontWeight: 600}}>Default size</div>
                <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
                    <Button text="Primary" type="primary" icon="plus-sign" onClick={noop} />
                    <Button text="Secondary" type="secondary" icon="info-sign" onClick={noop} />
                    <Button text="Tertiary" type="tertiary" icon="info-sign" onClick={noop} />
                </div>
            </div>
            <div>
                <div style={{marginBottom: '8px', fontSize: '14px', fontWeight: 600}}>Large and small</div>
                <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center'}}>
                    <Button text="Primary large" type="primary" icon="plus-sign" size="large" onClick={noop} />
                    <Button text="Secondary large" type="secondary" icon="info-sign" size="large" onClick={noop} />
                    <Button text="Primary small" type="primary" icon="plus-sign" size="small" onClick={noop} />
                    <Button text="Tertiary small" type="tertiary" icon="info-sign" size="small" onClick={noop} />
                </div>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Buttons can include icons from the icon font in different sizes.',
            },
        },
    },
} satisfies RenderStory;

// 6. IconV2 (SVG sprite)
export const WithIconV2 = {
    name: 'With IconV2',
    render: () => (
        <div className="d-flex flex-col gap-2">
            <div className="d-flex flex-row items-center gap-1-5 flex-wrap">
                <Button text="Primary" type="primary" iconV2="plus" onClick={noop} />
                <Button text="Secondary" type="secondary" iconV2="bell" onClick={noop} />
                <Button text="Tertiary" type="tertiary" iconV2="info" onClick={noop} />
            </div>
            <div className="d-flex flex-row items-center gap-1-5 flex-wrap">
                <Button text="Large" type="primary" iconV2="user-arrow-left" size="large" onClick={noop} />
                <Button text="Medium" type="primary" iconV2="user-arrow-left" size="medium" onClick={noop} />
                <Button text="Small" type="primary" iconV2="user-arrow-left" size="small" onClick={noop} />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'The same buttons rendered with `iconV2` instead of `icon`. The sprite icon is 16px in small and medium buttons and 24px in large ones — note the legacy `icon` font stays 16px at every size, so a large button looks different between the two.',
            },
        },
    },
} satisfies RenderStory;

// 7. Icon Only
export const IconOnly = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
            <div>
                <div className="mb-1 text-sm font-medium text-color-muted">
                    Square (large, default, small)
                </div>
                <div className="d-flex flex-wrap gap-1-5 items-center">
                    <Button type="primary" icon="plus-sign" text="plus-sign" size="large" iconOnly onClick={noop} />
                    <Button
                        type="secondary"
                        icon="exclamation-sign"
                        text="exclamation-sign"
                        size="large"
                        iconOnly
                        onClick={noop}
                    />
                    <Button type="tertiary" icon="bell" text="bell" size="large" iconOnly onClick={noop} />
                    <Button type="primary" icon="plus-sign" text="plus-sign" iconOnly onClick={noop} />
                    <Button type="secondary" icon="info-sign" text="info-sign" iconOnly onClick={noop} />
                    <Button type="tertiary" icon="ok" text="ok" iconOnly onClick={noop} />
                    <Button type="primary" icon="plus-sign" text="plus-sign" size="small" iconOnly onClick={noop} />
                    <Button type="secondary" icon="calendar" text="calendar" size="small" iconOnly onClick={noop} />
                    <Button type="tertiary" icon="refresh" text="refresh" size="small" iconOnly onClick={noop} />
                </div>
            </div>
            <div>
                <div className="mb-1 text-sm font-medium text-color-muted">
                    Round (large, default, small)
                </div>
                <div className="d-flex flex-wrap gap-1-5 items-center">
                    <Button
                        type="primary"
                        icon="plus-large"
                        text="plus-large"
                        size="large"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button
                        type="secondary"
                        icon="exclamation-sign"
                        text="exclamation-sign"
                        size="large"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button
                        type="tertiary"
                        icon="chevron-up-thin"
                        text="Pull up"
                        size="large"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button type="primary" icon="plus-large" text="plus-large" shape="round" iconOnly onClick={noop} />
                    <Button type="secondary" icon="info-sign" text="info-sign" shape="round" iconOnly onClick={noop} />
                    <Button type="tertiary" icon="ok" text="ok" shape="round" iconOnly onClick={noop} />
                    <Button
                        type="primary"
                        icon="plus-large"
                        text="Add New"
                        size="small"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button
                        type="secondary"
                        icon="star"
                        text="star"
                        size="small"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button
                        type="tertiary"
                        icon="close-small"
                        text="close-small"
                        size="small"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                </div>
            </div>
            <div>
            <div className="mb-1 text-sm font-medium text-color-muted">
                    With IconV2 (mixed shapes and sizes)
                </div>
                <div className="d-flex flex-wrap gap-1-5 items-center">
                    <Button type="primary" iconV2="plus" text="plus" size="large" iconOnly onClick={noop} />
                    <Button
                        type="secondary"
                        iconV2="bell"
                        text="bell"
                        size="large"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button type="tertiary" iconV2="trash-2" text="trash-2" size="large" iconOnly onClick={noop} />

                    <Button type="primary" iconV2="plus" text="plus" size="medium" iconOnly onClick={noop} />
                    <Button
                        type="secondary"
                        iconV2="bell"
                        text="bell"
                        size="medium"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button type="tertiary" iconV2="trash-2" text="trash-2" size="medium" iconOnly onClick={noop} />

                    <Button type="primary" iconV2="plus" text="plus" size="small" iconOnly onClick={noop} />
                    <Button
                        type="secondary"
                        iconV2="bell"
                        text="bell"
                        size="small"
                        shape="round"
                        iconOnly
                        onClick={noop}
                    />
                    <Button type="tertiary" iconV2="trash-2" text="trash-2" size="small" iconOnly onClick={noop} />
                </div>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Icon-only buttons hide text visually but use it for aria-label. Available in both square and round shapes.',
            },
        },
    },
} satisfies RenderStory;

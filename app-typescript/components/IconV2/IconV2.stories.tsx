import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {IconV2} from './IconV2';
import {spriteContent} from './sprite';

const meta = {
    title: 'Components/IconV2',
    component: IconV2,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'SVG sprite-based icon component. Icons inherit color from their CSS `color` property via `currentColor`.',
            },
        },
    },
    argTypes: {
        name: {control: 'text', description: 'Icon name (matches filename without .svg extension)'},
        size: {
            control: 'select',
            options: ['x-small', 'small', 'large', 'x-large', 'xx-large'],
            description: 'Icon size',
            table: {defaultValue: {summary: 'small'}},
        },
        className: {control: 'text', description: 'Optional CSS class'},
        ariaLabel: {
            control: 'text',
            description: 'If provided, icon is announced to screen readers; otherwise aria-hidden',
        },
    },
} satisfies Meta<typeof IconV2>;

export default meta;
type Story = StoryObj<typeof meta>;

// Parse available icon names from the generated sprite
const iconNames = Array.from(spriteContent.matchAll(/id="icon-([^"]+)"/g)).map((m) => m[1]);

export const Playground: Story = {
    args: {
        name: iconNames[0] ?? 'arrow-right',
        size: 'large',
    },
};

export const AllIcons = {
    render: () => (
        <div className="d-flex flex-wrap gap-3 items-center">
            {iconNames.map((name) => (
                <div key={name} className="d-flex flex-col items-center gap-1">
                    <IconV2 name={name} size="large" ariaLabel={name} />
                    <span className="text-2xs text-center break-all">{name}</span>
                </div>
            ))}
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {story: 'All available icons at the default `large` (24px) size.'},
        },
    },
};

export const Sizes = {
    render: () => {
        const name = iconNames[0] ?? 'arrow-right';
        return (
            <div className="d-flex gap-3 items-center flex-wrap">
                {(['x-small', 'small', 'large', 'x-large', 'xx-large'] as const).map((size) => (
                    <div key={size} className="d-flex flex-col items-center gap-1">
                        <IconV2 name={name} size={size} ariaLabel={`${name} ${size}`} />
                        <span className="text-xs">{size}</span>
                    </div>
                ))}
            </div>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'All five size variants: x-small (12px), small (16px), large (24px), x-large (32px), xx-large (48px).',
            },
        },
    },
};

export const ColorInheritance = {
    render: () => {
        const name = iconNames[0] ?? 'arrow-right';
        const colorClasses: Array<{label: string; className: string}> = [
            {label: 'text-color-normal', className: 'text-color-normal'},
            {label: 'text-color-muted', className: 'text-color-muted'},
            {label: 'text-color-primary', className: 'text-color-primary'},
            {label: 'text-color-success', className: 'text-color-success'},
            {label: 'text-color-warning', className: 'text-color-warning'},
            {label: 'text-color-alert', className: 'text-color-alert'},
            {label: 'text-color-highlight', className: 'text-color-highlight'},
        ];
        return (
            <div className="d-flex gap-3 items-center flex-wrap">
                {colorClasses.map(({label, className}) => (
                    <div key={label} className={`d-flex flex-col items-center gap-1 ${className}`}>
                        <IconV2 name={name} size="x-large" ariaLabel={`${name} ${label}`} />
                        <span className="text-xs">{label}</span>
                    </div>
                ))}
            </div>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Icons use `currentColor` for strokes and fills, so they automatically inherit the CSS `color` of their parent element.',
            },
        },
    },
};

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {IconV2} from './IconV2';
import {spriteContent} from './sprite';

const iconNames = Array.from(spriteContent.matchAll(/id="icon-([^"]+)"/g)).map((m) => m[1]);
const SIZES = ['x-small', 'small', 'small-medium', 'medium', 'large', 'x-large', '2x-large'] as const;

const meta = {
    title: 'Basic Components/IconV2',
    component: IconV2,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'SVG sprite-based icon component. Icons inherit color via `currentColor` and stroke width via `--icon-stroke-width`. Browse the full icon set in the **Icon Browser** story.',
            },
        },
    },
    argTypes: {
        name: {
            control: 'select',
            options: iconNames,
            description: 'Icon name (matches filename without .svg extension)',
        },
        size: {
            control: 'select',
            options: SIZES,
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

export const Playground: Story = {
    args: {
        name: iconNames[0] ?? 'arrow-right',
        size: 'medium',
    },
};

export const Sizes = {
    render: () => {
        const name = iconNames[0] ?? 'arrow-right';
        return (
            <div className="d-flex gap-3 items-center flex-wrap">
                {SIZES.map((size) => (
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
                story:
                    'All seven size variants: x-small (12px), small (16px), small-medium (20px), medium (24px), ' +
                    'large (32px), x-large (40px), 2x-large (48px).',
            },
        },
    },
};

export const ColorInheritance = {
    render: () => {
        const name = iconNames[0] ?? 'arrow-right';
        const colorClasses: Array<{label: string; className: string}> = [
            {label: 'text-color-default', className: 'text-color-default'},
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
                        <IconV2 name={name} size="large" ariaLabel={`${name} ${label}`} />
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

export const IconWorkflow = {
    parameters: {controls: {disable: true}},
    render: () => (
        <div className="sd-stories-icon-workflow d-flex flex-col gap-4 p-4">
            <h2 className="text-xl font-semibold">Icon Workflow</h2>

            <section className="d-flex flex-col gap-2">
                <h3 className="text-base font-semibold">Sandbox</h3>
                <p className="text-sm text-color-default">
                    The sandbox is a staging area for inspecting new SVG files <strong>before</strong> they are cleaned
                    up and moved into the production icon set. Drop raw <code>.svg</code> files — straight from a design
                    tool or icon library — into <code>app/img/icons-sandbox/</code>. They appear immediately in the{' '}
                    <strong>IconV2 / Sandbox</strong> story without any manual imports.
                </p>
                <p className="text-sm text-color-default">
                    The sandbox story renders each icon at all five sizes and exposes a <strong>color control</strong>{' '}
                    so you can verify that strokes and fills correctly inherit <code>currentColor</code>. If any shape
                    stays a hardcoded colour when you change the control, the icon needs cleaning.
                </p>
            </section>

            <section className="d-flex flex-col gap-2">
                <h3 className="text-base font-semibold">Folder locations</h3>
                <table className="text-sm">
                    <thead>
                        <tr>
                            <th className="text-start pb-1 pe-6">Folder</th>
                            <th className="text-start pb-1">Purpose</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="pe-6 py-0-5">
                                <code>app/img/icons-sandbox/</code>
                            </td>
                            <td className="py-0-5 text-color-muted">Drop raw SVGs here for inspection and cleaning</td>
                        </tr>
                        <tr>
                            <td className="pe-6 py-0-5">
                                <code>app/img/icons/</code>
                            </td>
                            <td className="py-0-5 text-color-muted">
                                Production-ready SVGs — source of truth for the built sprite
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="d-flex flex-col gap-3">
                <h3 className="text-base font-semibold">Scripts</h3>

                <div className="d-flex flex-col gap-1">
                    <h4 className="text-sm font-semibold">Clean sandbox icons</h4>
                    <p className="text-sm text-color-default">
                        Runs an automated transform pipeline over every <code>.svg</code> in{' '}
                        <code>app/img/icons-sandbox/</code> in place:
                    </p>
                    <ul className="text-sm text-color-default ms-4 d-flex flex-col gap-0-5">
                        <li>
                            Removes <code>&lt;style&gt;</code> blocks, inline <code>style=""</code> and{' '}
                            <code>class=""</code> attributes
                        </li>
                        <li>
                            Normalises hardcoded stroke and fill colours to <code>currentColor</code>
                        </li>
                        <li>
                            Normalises <code>stroke-width</code> to <code>1.5</code>
                        </li>
                    </ul>
                    <pre className="text-sm mt-1">npm run clean:icons-sandbox</pre>
                    <p className="text-sm text-color-muted">
                        Review the diff, then manually move the cleaned files to <code>app/img/icons/</code>.
                    </p>
                </div>

                <div className="d-flex flex-col gap-1">
                    <h4 className="text-sm font-semibold">Build the sprite</h4>
                    <p className="text-sm text-color-default">
                        Reads every <code>.svg</code> in <code>app/img/icons/</code>, compiles them into a{' '}
                        <code>&lt;symbol&gt;</code>-based sprite, and writes two outputs:{' '}
                        <code>app/img/icons/sprite.svg</code> and{' '}
                        <code>app-typescript/components/IconV2/sprite.ts</code>. Run whenever you add, remove, or change
                        a file in <code>app/img/icons/</code>, then commit both generated files.
                    </p>
                    <pre className="text-sm mt-1">npm run build:icons</pre>
                </div>
            </section>

            <section className="d-flex flex-col gap-2">
                <h3 className="text-base font-semibold">How the SVG sprite works</h3>
                <p className="text-sm text-color-default">
                    Each source SVG is converted into a <code>&lt;symbol&gt;</code> element keyed by filename (e.g.{' '}
                    <code>id="icon-arrow-right"</code>) and collected into a single hidden <code>&lt;svg&gt;</code>. The
                    sprite is inlined as a TypeScript string in <code>sprite.ts</code> and bundled with the component.
                </p>
                <p className="text-sm text-color-default">
                    On the first render of any <code>IconV2</code> instance the sprite is injected once into the top of{' '}
                    <code>&lt;body&gt;</code>. Each icon references its symbol via{' '}
                    <code>{'<use href="#icon-{name}" />'}</code>. A consuming application needs no extra setup —
                    importing and rendering <code>IconV2</code> is all that is required.
                </p>
            </section>

            <section className="d-flex flex-col gap-2">
                <h3 className="text-base font-semibold">Changing stroke width globally</h3>
                <p className="text-sm text-color-default">
                    All icons inherit their stroke width from the CSS custom property <code>--icon-stroke-width</code>{' '}
                    (default: <code>1.5</code>). Override it on any ancestor element to change all icons within that
                    scope:
                </p>
                <pre className="text-sm">{`/* application-wide */
:root {
    --icon-stroke-width: 1;
}

/* scoped */
.my-toolbar {
    --icon-stroke-width: 2;
}`}</pre>
            </section>
        </div>
    ),
};

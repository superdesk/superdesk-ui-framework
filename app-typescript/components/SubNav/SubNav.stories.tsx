import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {SubNav, SubNavDivider} from './SubNav';
import {NavButton} from '../NavButton';
import {Button} from '../Button';
import {ButtonGroup} from '../ButtonGroup';

const noop = () => undefined;

const meta = {
    title: 'Basic Components/SubNav',
    component: SubNav,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Horizontal toolbar that sits under the main navigation. Every visual property is ' +
                    'driven by `--subnav-*` component tokens, so a variant is a token override rather ' +
                    'than a new rule. `color` selects a background; `boxed` detaches the bar from the ' +
                    'layout with margins and a corner radius.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        color: {
            control: 'select',
            options: ['default', 'base', 'muted', 'subdued', 'faded', 'emphasis', 'emphasis-strong', 'transparent'],
            description:
                'Background variant. Each value maps to the matching `--subnav-color-bg-*` token. ' +
                '`emphasis` and `emphasis-strong` stay dark under both themes and flip the subtree to `dark-ui`.',
            table: {
                defaultValue: {summary: 'default'},
            },
        },
        boxed: {
            control: 'boolean',
            description:
                'Detaches the bar from the surrounding layout: inline and block margins of `--space-1`, ' +
                'a `--radius-lg` corner radius and no bottom edge shadow.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        theme: {
            control: 'select',
            options: ['light', 'dark'],
            description:
                'Forces the UI theme on the bar and everything inside it. Inherits the surrounding ' +
                'theme when unset.',
        },
        className: {
            control: 'text',
            description: 'Additional classes. Use the `px-*` utilities for inline padding.',
        },
        children: {
            control: false,
            description: 'Bar contents — typically `ButtonGroup`, `NavButton` and `SubNavDivider`.',
        },
    },
} satisfies Meta<typeof SubNav>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        color: 'default',
        boxed: false,
        children: (
            <React.Fragment>
                <ButtonGroup align="start">
                    <NavButton icon="search" onClick={noop} />
                    <NavButton icon="filter-large" onClick={noop} />
                </ButtonGroup>
                <ButtonGroup align="end">
                    <Button text="Cancel" onClick={noop} />
                    <Button text="Save" type="primary" onClick={noop} />
                </ButtonGroup>
            </React.Fragment>
        ),
    },
};

// 2. Colours
export const Colors = {
    render: () => (
        <div className="d-flex flex-col gap-2">
            {(
                [
                    ['default', 'The bar with no `color` prop; matches the page — `--color-surface-sunken`.'],
                    ['base', 'The item surface — `--color-surface-base`.'],
                    ['muted', 'One step down the surface ladder — `--color-surface-muted`.'],
                    ['subdued', 'Two steps down the surface ladder.'],
                    ['faded', 'Three steps down the surface ladder.'],
                    ['emphasis', 'Standout surface; stays dark under both themes.'],
                    ['emphasis-strong', 'Darkest standout surface; stays dark under both themes.'],
                    ['transparent', 'Inherits whatever surface it is placed on.'],
                ] as const
            ).map(([color, note]) => (
                <div key={color}>
                    <div className="mb-1 text-sm font-medium text-color-muted">
                        {color} — {note}
                    </div>
                    <SubNav color={color}>
                        <ButtonGroup align="start">
                            <NavButton icon="search" onClick={noop} />
                        </ButtonGroup>
                        <ButtonGroup align="end">
                            <Button text="Cancel" onClick={noop} />
                            <Button text="Save" type="primary" onClick={noop} />
                        </ButtonGroup>
                    </SubNav>
                </div>
            ))}
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'The seven background variants. Apart from `default`, each neutral value takes its name ' +
                    'from the shared surface scale — base, muted, subdued, faded, dimmed, deep — which fixes ' +
                    'the vocabulary and the ordering, not the value: what a step resolves to stays a ' +
                    'component-level choice. They follow the theme, and in dark theme each step is the ' +
                    'lighter one, because the scale recedes from the page surface under either theme. ' +
                    '`emphasis` and `emphasis-strong` sit outside the scale — they stay dark and carry light ' +
                    'text under both themes, flipping their subtree to `dark-ui` so children pick the right ' +
                    'text and border colours. `transparent` shows the surface underneath — here, the story ' +
                    'background.',
            },
        },
    },
} satisfies RenderStory;

// 3. Boxed
export const Boxed = {
    render: () => (
        <div className="d-flex flex-col gap-2">
            <div>
                <div className="mb-1 text-sm font-medium text-color-muted">Flush (default)</div>
                <div className="surface-color-subdued">
                    <SubNav color="base">
                        <ButtonGroup align="start">
                            <NavButton icon="search" onClick={noop} />
                        </ButtonGroup>
                        <ButtonGroup align="end">
                            <Button text="Save" type="primary" onClick={noop} />
                        </ButtonGroup>
                    </SubNav>
                </div>
            </div>
            <div>
                <div className="mb-1 text-sm font-medium text-color-muted">Boxed</div>
                <div className="surface-color-subdued">
                    <SubNav boxed={true} color="base">
                        <ButtonGroup align="start">
                            <NavButton icon="search" onClick={noop} />
                        </ButtonGroup>
                        <ButtonGroup align="end">
                            <Button text="Save" type="primary" onClick={noop} />
                        </ButtonGroup>
                    </SubNav>
                    <SubNav boxed={true} color="emphasis">
                        <ButtonGroup align="center">
                            <Button text="One" onClick={noop} />
                            <Button text="Two" onClick={noop} />
                            <Button text="Three" onClick={noop} />
                        </ButtonGroup>
                    </SubNav>
                </div>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`boxed` overrides four tokens on the element — `--subnav-margin-inline`, ' +
                    '`--subnav-margin-block`, `--subnav-radius` and `--subnav-shadow`. The shadow has to go: ' +
                    'it is a hard bottom edge line, which would run straight under the rounded corners. ' +
                    'Pair `boxed` with a background that contrasts with the surface underneath — a boxed bar ' +
                    'on a matching surface reads as nothing at all.',
            },
        },
    },
} satisfies RenderStory;

// 4. Dividers
export const Dividers = {
    render: () => (
        <SubNav color="subdued">
            <ButtonGroup align="start">
                <NavButton icon="search" onClick={noop} />
                <SubNavDivider width="small" />
                <NavButton icon="filter-large" onClick={noop} />
                <SubNavDivider width="medium" />
                <NavButton icon="calendar" onClick={noop} />
                <SubNavDivider width="large" />
                <NavButton icon="bell" onClick={noop} />
                <SubNavDivider width="x-large" />
                <NavButton icon="dots-vertical" onClick={noop} />
            </ButtonGroup>
        </SubNav>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`SubNavDivider` is an invisible spacer, not a rule. Its four widths come from the ' +
                    '`--subnav-divider-width-*` tokens — `small`, `medium` (the default), `large` and ' +
                    '`x-large`. Shown here in increasing order between the buttons.',
            },
        },
    },
} satisfies RenderStory;

// 5. Stacked bars
export const Stacked = {
    render: () => (
        <div>
            <SubNav>
                <ButtonGroup align="start">
                    <NavButton icon="search" onClick={noop} />
                </ButtonGroup>
                <ButtonGroup align="end">
                    <Button text="Save" type="primary" onClick={noop} />
                </ButtonGroup>
            </SubNav>
            <SubNav color="subdued">
                <ButtonGroup align="start" padded={true}>
                    <Button text="Something" onClick={noop} />
                    <Button text="Else" onClick={noop} />
                </ButtonGroup>
            </SubNav>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Two bars stacked. The second one drops to `--subnav-z-index-stacked` automatically via ' +
                    'the `.subnav + .subnav` rule, so its shadow falls behind the bar above rather than ' +
                    'across it.',
            },
        },
    },
} satisfies RenderStory;

// 6. Theme
export const Theme = {
    render: () => (
        <div className="d-flex flex-col gap-2">
            <div>
                <div className="mb-1 text-sm font-medium text-color-muted">theme=&quot;light&quot;</div>
                <SubNav theme="light" color="subdued">
                    <ButtonGroup align="start">
                        <NavButton icon="search" onClick={noop} />
                    </ButtonGroup>
                    <ButtonGroup align="end">
                        <Button text="Cancel" onClick={noop} />
                        <Button text="Save" type="primary" onClick={noop} />
                    </ButtonGroup>
                </SubNav>
            </div>
            <div>
                <div className="mb-1 text-sm font-medium text-color-muted">theme=&quot;dark&quot;</div>
                <SubNav theme="dark" color="subdued">
                    <ButtonGroup align="start">
                        <NavButton icon="search" onClick={noop} />
                    </ButtonGroup>
                    <ButtonGroup align="end">
                        <Button text="Cancel" onClick={noop} />
                        <Button text="Save" type="primary" onClick={noop} />
                    </ButtonGroup>
                </SubNav>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Setting `theme` stamps `data-theme` on the bar, so the surface tokens re-resolve for it ' +
                    'and everything inside it — the same `color` lands on a different colour under each ' +
                    'theme. Leave it unset to inherit the surrounding theme.',
            },
        },
    },
} satisfies RenderStory;

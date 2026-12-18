import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {LeftMenu} from './LeftMenu';
import {Heading} from './Text/Heading';

const meta = {
    title: 'Components/Navigation/LeftMenu',
    component: LeftMenu,
    parameters: {
        docs: {
            description: {
                component:
                    'Vertical navigation for settings-style pages. By default it is a borderless, rounded panel ' +
                    'inset from the layout edge; `docked` makes it a square, full-height panel flush with the ' +
                    'edge, with an end border.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        docked: {
            control: 'boolean',
            description: 'Square, full-height panel flush with the layout edge, with an end border',
            table: {defaultValue: {summary: 'false'}},
        },
        style: {
            control: 'select',
            options: ['default', 'blanc'],
            description: 'Blanc removes the background and the group dividers',
            table: {defaultValue: {summary: 'default'}},
        },
        theme: {
            control: 'select',
            options: [undefined, 'light', 'dark'],
            description: 'Renders the navigation in this theme regardless of the surrounding one',
        },
        size: {
            control: 'select',
            options: ['medium', 'large'],
            table: {defaultValue: {summary: 'medium'}},
        },
        reverseItemBorder: {
            control: 'boolean',
            description: "Draws the current item's indicator on the start edge",
            table: {defaultValue: {summary: 'false'}},
        },
        activeItemId: {control: 'text'},
        ariaLabel: {control: 'text'},
        onSelect: {action: 'selected'},
    },
} satisfies Meta<typeof LeftMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        ariaLabel: 'Settings',
        activeItemId: '3',
        docked: false,
        style: 'default',
        size: 'medium',
        reverseItemBorder: false,
        groups: [
            {
                label: 'System settings',
                items: [
                    {id: '1', label: 'General'},
                    {id: '2', label: 'Email settings'},
                    {id: '3', label: 'Spell checking'},
                ],
            },
            {
                label: 'Workflow',
                items: [
                    {id: '4', label: 'Desk'},
                    {id: '5', label: 'User Roles & Privileges'},
                ],
            },
        ],
        onSelect: () => undefined,
    },
};

const sections = ['Section 1', 'Section 2', 'Section 3', 'Section 4', 'Section 5'].map((label, index) => ({
    id: String(index + 1),
    label,
    ref: `left-menu-story-section-${index + 1}`,
}));

export const ScrollSpy = {
    render: () => (
        <div className="sd-stories-panel-frame sd-stories-max-w-lg border-light radius-md">
            <LeftMenu
                ariaLabel="Sections"
                docked
                scrollSpy="#left-menu-story-scroll"
                groups={[
                    {label: 'Main sections', items: sections.slice(0, 3)},
                    {label: 'Other sections', items: sections.slice(3)},
                ]}
                onSelect={() => undefined}
            />
            <div id="left-menu-story-scroll" className="flex-grow overflow-y-auto surface-color-base">
                {sections.map(({ref, label}) => (
                    <section key={ref} id={ref} className="sd-stories-scroll-section p-3 border-light">
                        <Heading type="h3">{label}</Heading>
                    </section>
                ))}
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Each item has the `ref` (element id) of its section, and `scrollSpy` names the scrolling ' +
                    'container. Clicking an item scrolls to its section; scrolling marks the item for the ' +
                    'visible section. `offset` shifts the point where a section counts as visible (default -300).',
            },
        },
    },
} satisfies RenderStory;

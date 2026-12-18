import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {QuickNavBar} from './QuickNavBar';
import {Heading} from '../Text/Heading';

const sections = [
    {id: 'quicknav-story-headline', icon: 'heading-1', title: 'Headline'},
    {id: 'quicknav-story-body', icon: 'align-left', title: 'Body'},
    {id: 'quicknav-story-media', icon: 'picture', title: 'Media'},
    {id: 'quicknav-story-attachments', icon: 'attachment-large', title: 'Attachments'},
];

const meta = {
    title: 'Components/Navigation/QuickNavBar',
    component: QuickNavBar,
    parameters: {
        storyWrapper: 'sd-stories-panel-frame sd-stories-list-reset sd-stories-max-w-md border-light radius-md',
        docs: {
            description: {
                component:
                    'Narrow icon bar for jumping between sections of a long form or editor. With `scrollSpy`, ' +
                    'clicking an item scrolls its section into view, and the item for the visible section ' +
                    'shows as active. Icons come from the legacy icon font.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {
            control: 'object',
            description:
                "Items and `'divider'` entries. An item has an `icon` (icon-font name), and optionally a " +
                '`tooltip`, an `onClick`, and the `id` of its section for scrollspy.',
        },
        scrollSpy: {
            control: false,
            description: 'CSS selector of the scrolling container whose sections the items track.',
        },
        offset: {control: 'number', description: 'Scrollspy offset in pixels.', table: {defaultValue: {summary: '0'}}},
        side: {control: false, description: 'Not used by the component.'},
    },
} satisfies Meta<typeof QuickNavBar>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        items: [
            {icon: 'heading-1', tooltip: 'Headline', onClick: () => undefined},
            {icon: 'align-left', tooltip: 'Body', onClick: () => undefined},
            'divider',
            {icon: 'picture', tooltip: 'Media', onClick: () => undefined},
        ],
    },
    parameters: {
        docs: {
            description: {story: 'Without `scrollSpy`, the clicked item shows as active; clicking it again clears it.'},
        },
    },
};

export const ScrollSpy = {
    render: () => (
        <>
            <QuickNavBar
                scrollSpy="#quicknav-story-scroll"
                items={sections.map(({id, icon, title}) => ({id, icon, tooltip: title}))}
            />
            <div id="quicknav-story-scroll" className="flex-grow overflow-y-auto surface-color-base">
                {sections.map(({id, title}) => (
                    <section key={id} id={id} className="sd-stories-scroll-section p-3 border-light">
                        <Heading type="h3">{title}</Heading>
                    </section>
                ))}
            </div>
        </>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Each item has the `id` of its section, and `scrollSpy` names the scrolling container. ' +
                    'Scroll the content or click an item.',
            },
        },
    },
} satisfies RenderStory;

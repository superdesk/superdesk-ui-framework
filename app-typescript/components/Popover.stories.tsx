import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {Button} from './Button';
import {Popover} from './Popover';

const meta = {
    title: 'Components/Menus and Overlays/Popover',
    component: Popover,
    parameters: {
        docs: {
            page: ConsolidationDocsPage,
            // Popper.js 1 misplaces the popover under the docs preview's transformed wrapper, so the
            // story gets its own frame here.
            story: {inline: false, height: '280px'},
            description: {
                component:
                    'Panel with a title that opens next to a trigger. The trigger is any element matched by ' +
                    '`triggerSelector`, which must be in the page when the popover mounts; clicking it opens ' +
                    'and closes the popover. A click outside also closes it.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        title: {control: 'text'},
        triggerSelector: {control: false, description: 'CSS selector of the element that opens the popover.'},
        displayCloseButton: {control: 'boolean', table: {defaultValue: {summary: 'true'}}},
        placement: {
            control: 'select',
            options: [
                'auto',
                'top',
                'top-start',
                'top-end',
                'right',
                'right-start',
                'right-end',
                'bottom',
                'bottom-start',
                'bottom-end',
                'left',
                'left-start',
                'left-end',
            ],
            table: {defaultValue: {summary: 'auto'}},
        },
        theme: {
            control: 'inline-radio',
            options: [undefined, 'light-ui', 'dark-ui'],
            description: 'Forces a theme on the popover instead of the page theme.',
        },
        children: {control: 'text', description: 'Popover content.'},
    },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        title: 'Embargo',
        triggerSelector: '#popover-story-trigger',
        displayCloseButton: true,
        placement: 'bottom-start',
        children: 'This story is under embargo until 14:00. It can be edited, but not published before then.',
    },
    render: (args) => (
        <>
            <Button id="popover-story-trigger" aria-haspopup="true" text="Show embargo" onClick={() => false} />
            <Popover {...args} />
        </>
    ),
};

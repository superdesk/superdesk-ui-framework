import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {BottomNav} from './BottomNav';
import {BottomBarAction} from '../Layouts/BottomBarAction';

const noop = () => undefined;

const meta = {
    title: 'Components/Navigation/BottomNav',
    component: BottomNav,
    parameters: {
        // The layout's bottom bar, with the action button that takes its first column.
        storyWrapper: 'sd-bottom-bar sd-stories-list-reset sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    "Row of open items in the layout's bottom bar, each with a close button, for switching " +
                    'between them. The item clicked last shows as active. Removing an item is up to the ' +
                    'parent, through `onRemove`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {
            control: 'object',
            description:
                "Items with a `title`, `onClick` and `onRemove` (called with the item's index), and " +
                'optionally an icon-font `icon` and `active`.',
        },
        side: {control: false, description: 'Not used by the component.'},
    },
    render: (args) => (
        <>
            <BottomBarAction onClick={noop} />
            <BottomNav {...args} />
        </>
    ),
} satisfies Meta<typeof BottomNav>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        items: [
            {title: 'Morning briefing', icon: 'text', onClick: noop, onRemove: noop},
            {title: 'Election results', icon: 'text', onClick: noop, onRemove: noop},
            {title: 'Photo gallery', icon: 'picture', onClick: noop, onRemove: noop},
        ],
    },
};

export const RemovingItems = {
    render: function Render() {
        const [titles, setTitles] = React.useState(['Morning briefing', 'Election results', 'Photo gallery']);

        return (
            <>
                <BottomBarAction onClick={noop} />
                <BottomNav
                    items={titles.map((title) => ({
                        title,
                        onClick: noop,
                        onRemove: (index: number) => setTitles(titles.filter((_, i) => i !== index)),
                    }))}
                />
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'The parent drops the item from `items` when `onRemove` is called.'}},
    },
} satisfies RenderStory;

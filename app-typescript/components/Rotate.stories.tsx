import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Rotate} from './Rotate';
import {IconButton} from './IconButton';

const meta = {
    title: 'Components/Helpers/Rotate',
    component: Rotate,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Rotates its children by a number of degrees, for example to turn an icon button when its state ' +
                    'changes.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        degrees: {control: {type: 'range', min: -180, max: 180, step: 15}},
        children: {control: false},
    },
} satisfies Meta<typeof Rotate>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        degrees: 90,
        children: <IconButton iconV2="pin" ariaValue="Pin" onClick={() => false} />,
    },
};

export const Toggle = {
    render: function Render() {
        const [pinned, setPinned] = React.useState(false);

        return (
            <Rotate degrees={pinned ? 0 : 45}>
                <IconButton iconV2="pin" ariaValue={pinned ? 'Unpin' : 'Pin'} onClick={() => setPinned(!pinned)} />
            </Rotate>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Click the button to toggle its rotation.'}},
    },
} satisfies RenderStory;

import type {Meta, StoryObj} from '@storybook/react';
import {Loader} from './Loader';

const meta = {
    title: 'Components/Basic Components/Loader',
    component: Loader,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-frame',
        docs: {
            description: {
                component:
                    'Animated three-dot loader. With `overlay` it covers its nearest positioned parent; ' +
                    'without it, it fills the space it is given.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        overlay: {control: 'boolean', description: 'Covers the nearest positioned parent.'},
        width: {control: 'text', description: 'Inline only: width of the loader.'},
        height: {control: 'text', description: 'Inline only: height of the loader.'},
        backgroundColor: {control: 'text', description: 'Background behind the dots.'},
    },
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        overlay: true,
    },
};

export const Inline: Story = {
    args: {
        overlay: false,
    },
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Fills its parent; `width` and `height` set a size instead.'}},
    },
};

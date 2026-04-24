import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Badge} from './Badge';
import {Button} from '../Button';

const meta = {
    title: 'Basic Components/Badge',
    component: Badge,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Small inline indicator for displaying short counts or single characters. Use for digits and single letters — for full words use `Label`. Can wrap another component to attach a badge to it.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {
            control: 'text',
            description: 'Badge text content.',
        },
        type: {
            control: 'select',
            options: ['default', 'primary', 'success', 'warning', 'alert', 'highlight', 'light'],
            description: 'Semantic colour variant. Cannot be combined with `color`.',
            table: {defaultValue: {summary: 'default'}},
        },
        color: {
            control: 'text',
            description: 'Extended colour palette class name (e.g. `indigo--500`). Cannot be combined with `type`.',
        },
        hexColor: {
            control: 'color',
            description: 'Custom hex colour.',
        },
        shape: {
            control: 'select',
            options: ['round', 'square'],
            description: 'Badge shape.',
            table: {defaultValue: {summary: 'round'}},
        },
    },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        text: '2',
        type: 'primary',
    },
};

// 2. Shapes
export const Shapes = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Badge text="1" />
                <Badge text="2" type="primary" />
                <Badge text="a" type="success" />
                <Badge text="b" type="warning" />
                <Badge text="6" type="alert" />
                <Badge text="2318" type="highlight" />
                <Badge text="76" type="light" />
            </div>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Badge text="1" shape="square" />
                <Badge text="2" type="primary" shape="square" />
                <Badge text="a" type="success" shape="square" />
                <Badge text="b" type="warning" shape="square" />
                <Badge text="6" type="alert" shape="square" />
                <Badge text="d" type="highlight" shape="square" />
                <Badge text="9" type="light" shape="square" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Round (default) and square shapes across all semantic types.',
            },
        },
    },
} satisfies RenderStory;

// 3. Extended colours
export const ExtendedColors = {
    render: () => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Badge text="1" color="indigo--300" />
                <Badge text="2" color="indigo--400" />
                <Badge text="3" color="indigo--500" />
                <Badge text="A" color="deep-orange--400" shape="square" />
                <Badge text="B" color="deep-orange--500" shape="square" />
                <Badge text="C" color="deep-orange--600" shape="square" />
                <Badge text="4" color="light-green--500" />
                <Badge text="5" color="light-green--600" />
                <Badge text="6" color="light-green--700" />
            </div>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                <Badge text="1" hexColor="#008773" />
                <Badge text="2" hexColor="#0000FF" />
                <Badge text="3" hexColor="#00D100" />
                <Badge text="4" hexColor="#5531D9" shape="square" />
                <Badge text="5" hexColor="#960E0F" shape="square" />
                <Badge text="6" hexColor="#DB60FF" shape="square" />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Extended colour palette via `color` and fully custom colours via `hexColor`. `color` and `type` are mutually exclusive.',
            },
        },
    },
} satisfies RenderStory;

// 4. Element with badge
export const WithChildren = {
    render: () => (
        <div style={{display: 'flex', gap: '16px', alignItems: 'center'}}>
            <Badge text="8" type="primary">
                <Button text="Secondary" type="secondary" onClick={() => undefined} />
            </Badge>
            <Badge text="6">
                <Button text="Primary" type="primary" onClick={() => undefined} />
            </Badge>
            <Badge text="4" type="highlight">
                <Button text="Tertiary" type="tertiary" onClick={() => undefined} />
            </Badge>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Wrap a component with `Badge` to attach a badge indicator to it.',
            },
        },
    },
} satisfies RenderStory;

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Container} from './Container';
import {Button} from '../Button';
import {ButtonGroup} from '../ButtonGroup';
import {Heading} from '../Text/Heading';
import {Text} from '../Text/Text';

const meta = {
    title: 'Components/Layout/Container',
    component: Container,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Generic layout box. It is a flex row by default; `display`, `direction` and `gap` change the ' +
                    'layout, and `className` adds utility classes for padding, borders, surfaces and so on.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        display: {
            control: 'select',
            options: ['flex', 'inline-flex', 'block'],
            table: {defaultValue: {summary: 'flex'}},
        },
        direction: {
            control: 'select',
            options: ['row', 'column'],
            description: 'Flex direction. Ignored with `display="block"`.',
            table: {defaultValue: {summary: 'row'}},
        },
        gap: {
            control: 'select',
            options: ['none', 'x-small', 'small', 'medium', 'large'],
            description:
                'Space between children: x-small 4px, small 8px, medium 12px, large 16px. Ignored with ' +
                '`display="block"`.',
            table: {defaultValue: {summary: 'none'}},
        },
        theme: {
            control: 'select',
            options: [undefined, 'light', 'dark'],
            description: 'Forces the light or dark theme on the container and its children.',
        },
        className: {control: 'text', description: 'Extra classes, usually utility classes.'},
        id: {control: 'text'},
        children: {control: false},
    },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const box = (label: string) => (
    <div key={label} className="surface-color-subdued radius-sm p-1">
        {label}
    </div>
);

export const Playground: Story = {
    args: {
        gap: 'small',
        className: 'border-light radius-md p-2',
        children: [box('One'), box('Two'), box('Three')],
    },
};

export const Direction = {
    render: () => (
        <>
            <Container gap="small" className="border-light radius-md p-2">
                {box('One')}
                {box('Two')}
                {box('Three')}
            </Container>
            <Container gap="small" direction="column" className="border-light radius-md p-2">
                {box('One')}
                {box('Two')}
                {box('Three')}
            </Container>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2',
        controls: {disable: true},
        docs: {description: {story: 'A row by default. A column aligns its children to the start.'}},
    },
} satisfies RenderStory;

export const Gaps = {
    render: () => (
        <>
            {(['none', 'x-small', 'small', 'medium', 'large'] as const).map((gap) => (
                <Container key={gap} gap={gap} className="border-light radius-md p-1">
                    {box(`${gap} 1`)}
                    {box(`${gap} 2`)}
                    {box(`${gap} 3`)}
                </Container>
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const Card = {
    render: () => (
        <Container gap="large" direction="column" className="surface-color-base radius-md shadow--z2 p-3">
            <Heading type="h3">Curabitur blandit tempus porttitor</Heading>
            <Text color="muted">
                Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Sed posuere consectetur est at
                lobortis. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
            </Text>
            <ButtonGroup align="end">
                <Button text="Cancel" style="hollow" onClick={() => false} />
                <Button text="Submit" type="primary" onClick={() => false} />
            </ButtonGroup>
        </Container>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'A column container with surface, radius, shadow and padding utilities.'}},
    },
} satisfies RenderStory;

export const DarkTheme = {
    render: () => (
        <Container gap="large" direction="column" theme="dark" className="surface-color-base radius-md shadow--z2 p-3">
            <Heading type="h3">Curabitur blandit tempus porttitor</Heading>
            <Text color="muted">
                Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Sed posuere consectetur est at
                lobortis.
            </Text>
            <ButtonGroup align="end">
                <Button text="Cancel" style="hollow" onClick={() => false} />
                <Button text="Submit" type="primary" onClick={() => false} />
            </ButtonGroup>
        </Container>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: '`theme="dark"` switches the container and its children to the dark theme.'}},
    },
} satisfies RenderStory;

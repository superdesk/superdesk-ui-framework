import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ToggleBox} from './ToggleBox';
import {Badge} from '../Badge';
import {Text} from '../Text/Text';
import {FormLabel} from '../Form/FormLabel';
import {ContentDivider} from '../ContentDivider';

const meta = {
    title: 'Layout/ToggleBox',
    component: ToggleBox,
    parameters: {
        layout: 'padded',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component:
                    'Collapsible section. The `simple` variant has a clickable title; the `custom-header` variant ' +
                    'keeps any header visible and adds a show more / show less button.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {control: false, description: '`simple` or `custom-header`.'},
        title: {control: 'text', description: '`simple`: section title.'},
        badge: {control: false, description: '`simple`: element shown next to the title, usually a `Badge`.'},
        circledChevron: {control: 'boolean', description: '`simple`: draws the chevron in a circle.'},
        largeTitle: {control: 'boolean', description: '`simple`: larger title.'},
        initiallyOpen: {control: 'boolean', table: {defaultValue: {summary: 'false'}}},
        scrollInView: {control: 'boolean', description: '`simple`: scrolls the box into view each time it opens.'},
        margin: {
            control: 'select',
            options: ['none', 'small', 'normal', 'large'],
            description: '`simple`: space below the box.',
        },
        className: {control: 'text'},
        header: {control: false, description: '`custom-header`: always-visible header content.'},
        getToggleButtonLabel: {control: false, description: '`custom-header`: label of the toggle button.'},
        alwaysRenderChildren: {
            control: 'boolean',
            description: '`custom-header`: renders the children while collapsed too.',
        },
        toggleBoxRef: {control: false},
        children: {control: false},
    },
} satisfies Meta<typeof ToggleBox>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        variant: 'simple',
        title: 'ToggleBox title',
        initiallyOpen: true,
        children: 'ToggleBox content',
    },
};

export const Simple = {
    render: () => (
        <>
            <ToggleBox variant="simple" title="Simple ToggleBox">
                ToggleBox content
            </ToggleBox>
            <ToggleBox variant="simple" title="With badge" badge={<Badge text="2" type="primary" />}>
                ToggleBox content
            </ToggleBox>
            <ToggleBox variant="simple" title="Circled chevron" circledChevron>
                ToggleBox content
            </ToggleBox>
            <ToggleBox variant="simple" title="Large title" largeTitle circledChevron>
                ToggleBox content
            </ToggleBox>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const CustomHeader = {
    render: () => (
        <ToggleBox
            variant="custom-header"
            header={
                <Text size="medium" weight="medium">
                    Planning slugline
                </Text>
            }
            getToggleButtonLabel={(open) => (open ? 'show less' : 'show more')}
        >
            <FormLabel text="Name" />
            <Text size="small" weight="medium">
                Australian Open 2024
            </Text>
            <ContentDivider type="dashed" margin="x-small" />
            <FormLabel text="Date" />
            <Text size="small" weight="medium">
                05.02.2024 @ 10:00
            </Text>
        </ToggleBox>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'The header stays visible; the button below it toggles the content.'}},
    },
} satisfies RenderStory;

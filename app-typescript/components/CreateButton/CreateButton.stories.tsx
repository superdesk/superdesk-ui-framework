import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {CreateButton} from './CreateButton';
import {SubNav} from '../SubNav';
import {ButtonGroup} from '../ButtonGroup';
import {NavButton} from '../NavButton';

const noop = () => undefined;

const meta = {
    title: 'Components/Basic Components/CreateButton',
    component: CreateButton,
    parameters: {
        docs: {
            description: {
                component:
                    'Round "+" button for creating a new item, usually the last button at the end of a `SubNav`. ' +
                    'The circle grows on hover and press. `ariaValue` is both the accessible name and the tooltip.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        ariaValue: {control: 'text', description: 'Accessible name and tooltip text.'},
        toolTipFlow: {
            control: 'select',
            options: ['top', 'left', 'right', 'down'],
            description: 'Side the tooltip opens on.',
            table: {defaultValue: {summary: 'left'}},
        },
        value: {
            control: 'select',
            options: ['button', 'submit', 'reset'],
            description: 'The `<button>` type attribute.',
            table: {defaultValue: {summary: 'button'}},
        },
        id: {control: 'text'},
        onClick: {action: 'clicked'},
    },
} satisfies Meta<typeof CreateButton>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        ariaValue: 'Create',
        onClick: noop,
    },
};

export const InSubNav = {
    render: () => (
        <SubNav>
            <ButtonGroup align="start" spaces="no-space">
                <NavButton icon="filter-large" text="Filter" type="darker" state="active" onClick={noop} />
                <NavButton icon="calendar" text="Calendar" onClick={noop} />
            </ButtonGroup>
            <ButtonGroup align="end" spaces="no-space" padded={true}>
                <NavButton icon="dots-vertical" text="More actions" onClick={noop} />
                <CreateButton ariaValue="Create" onClick={noop} />
            </ButtonGroup>
        </SubNav>
    ),
    parameters: {
        layout: 'fullscreen',
        storyWrapper: 'p-3',
        controls: {disable: true},
        docs: {
            description: {
                story: 'Place it last in the trailing group of a `SubNav`.',
            },
        },
    },
} satisfies RenderStory;

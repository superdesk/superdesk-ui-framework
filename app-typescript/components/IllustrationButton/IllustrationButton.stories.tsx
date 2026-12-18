import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {IllustrationButton} from './IllustrationButton';
import {SvgIconIllustration} from './SvgIconIllustration';

const noop = () => undefined;

const grid = 'sd-grid-list sd-grid-list--xx-small sd-grid-list--gap-s sd-grid-list--no-margin sd-stories-max-w-xs';

const illustrations = ['headlines', 'keywords', 'optimise', 'summary', 'translate'] as const;

const meta = {
    title: 'Components/Basic Components/IllustrationButton',
    component: IllustrationButton,
    subcomponents: {SvgIconIllustration},
    parameters: {
        docs: {
            description: {
                component:
                    'Tile button with an illustration above a text label, for picking one of a few tools or ' +
                    'actions. Pass an `SvgIconIllustration` as the child. Lay several out with the grid list ' +
                    'classes (`sd-grid-list sd-grid-list--xx-small`).',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {control: 'text', description: 'Label under the illustration.'},
        disabled: {
            control: 'boolean',
            description: 'Dims the button and sets the `disabled` attribute.',
            table: {defaultValue: {summary: 'false'}},
        },
        onClick: {action: 'clicked'},
        children: {
            control: false,
            description: 'The illustration, usually an `SvgIconIllustration`.',
        },
    },
} satisfies Meta<typeof IllustrationButton>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        text: 'Headlines',
        onClick: noop,
    },
    render: (args) => (
        <IllustrationButton {...args}>
            <SvgIconIllustration illustration="headlines" />
        </IllustrationButton>
    ),
};

export const Illustrations = {
    render: () => (
        <div className={grid}>
            {illustrations.map((illustration) => (
                <IllustrationButton key={illustration} text={illustration} onClick={noop}>
                    <SvgIconIllustration illustration={illustration} />
                </IllustrationButton>
            ))}
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'All five `SvgIconIllustration` values in a grid list.',
            },
        },
    },
} satisfies RenderStory;

export const Disabled: Story = {
    args: {
        text: 'Translate',
        disabled: true,
        onClick: noop,
    },
    render: (args) => (
        <IllustrationButton {...args}>
            <SvgIconIllustration illustration="translate" />
        </IllustrationButton>
    ),
};

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ToggleBox} from './ToggleBox';
import {Badge} from '../Badge';
import {Label} from '../Label';
import {IconV2} from '../IconV2';
import {AvatarGroup, IAvatarInGroup} from '../Avatar/AvatarGroup';
import {SimpleList, SimpleListItem} from '../Lists/SimpleList';

const meta = {
    title: 'Layout/ToggleBox',
    component: ToggleBox,
    parameters: {
        layout: 'padded',
        storyWrapper: 'sd-stories-max-w-md',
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
        largeTitle: {
            control: 'boolean',
            description: '`simple`: larger title. Always use it together with `circledChevron`.',
        },
        indentContent: {
            control: 'boolean',
            description: '`simple`: indents the content so it lines up with the title.',
            table: {defaultValue: {summary: 'false'}},
        },
        initiallyOpen: {control: 'boolean', table: {defaultValue: {summary: 'false'}}},
        scrollInView: {control: 'boolean', description: '`simple`: scrolls the box into view each time it opens.'},
        margin: {
            control: 'select',
            options: ['none', 'small', 'normal', 'large'],
            description: '`simple`: space below the box.',
            table: {defaultValue: {summary: 'normal'}},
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

const LongText = () => (
    <div className="text-sm line-height-lg">
        <p className="mb-2">
            Maecenas sed diam eget risus varius blandit sit amet non magna. Nulla vitae elit libero, a pharetra augue.
            Donec id elit non mi porta gravida at eget metus. Integer posuere erat a ante venenatis dapibus posuere
            velit aliquet. Curabitur blandit tempus porttitor.
        </p>
        <p className="mb-2">
            Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Nullam quis risus eget urna mollis
            ornare vel eu leo. Donec id elit non mi porta gravida at eget metus. Nullam id dolor id nibh ultricies
            vehicula ut id elit.
        </p>
        <p className="mb-0">
            Aenean lacinia bibendum nulla sed consectetur. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
            Vestibulum id ligula porta felis euismod semper. Cras justo odio, dapibus ac facilisis in, egestas eget
            quam.
        </p>
    </div>
);

type IFactsProps = {facts: Array<[string, string]>} & Omit<React.ComponentProps<typeof SimpleList>, 'children'>;

const Facts = ({facts, ...listProps}: IFactsProps) => (
    <SimpleList border {...listProps}>
        {facts.map(([label, data]) => (
            <SimpleListItem key={label} stacked>
                <span className="simple-list__item-label">{label}</span>
                <span className="simple-list__item-data">{data}</span>
            </SimpleListItem>
        ))}
    </SimpleList>
);

const eventFacts: Array<[string, string]> = [
    ['Name', 'Australian Open 2024'],
    ['Current date', '05.02.2024 @ 10:00'],
    ['Current repeat summary', 'Every 1 day(s) until CET 28 Feb 2024'],
    ['No. of events', '1'],
];

export const Playground: Story = {
    args: {
        variant: 'simple',
        title: 'ToggleBox title',
        initiallyOpen: true,
        children: <LongText />,
    },
};

export const Simple = {
    render: () => (
        <>
            <ToggleBox variant="simple" title="Simple ToggleBox" initiallyOpen>
                <LongText />
            </ToggleBox>
            <ToggleBox variant="simple" title="With badge" badge={<Badge text="2" type="primary" />}>
                <Facts facts={eventFacts} className="mt-0" />
            </ToggleBox>
            <ToggleBox variant="simple" title="Circled chevron" circledChevron>
                <Facts facts={eventFacts} className="mt-0" />
            </ToggleBox>
            <ToggleBox variant="simple" title="Large title" largeTitle circledChevron>
                <LongText />
            </ToggleBox>
            <ToggleBox variant="simple" title="Indented content" indentContent initiallyOpen>
                <Facts facts={eventFacts} className="mt-0" />
            </ToggleBox>
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

const avatars: Array<IAvatarInGroup> = [
    {
        imageUrl: null,
        initials: 'VS',
        displayName: 'Vladimir Stefanovic',
        icon: {name: 'text', color: 'var(--color-highlight-default)'},
    },
    {
        imageUrl: null,
        initials: 'JL',
        displayName: 'Jeffrey Lebowski',
        icon: {name: 'photo', color: 'var(--color-highlight-default)'},
    },
    {
        imageUrl: null,
        initials: 'WS',
        displayName: 'Walter Sobchak',
        icon: {name: 'video', color: 'var(--color-highlight-default)'},
    },
    {
        imageUrl: null,
        initials: 'ML',
        displayName: 'Maude Lebowski',
        icon: {name: 'file', color: 'var(--color-highlight-default)'},
    },
];

export const CustomHeader = {
    render: () => (
        <ToggleBox
            variant="custom-header"
            header={
                <div role="listitem" className="sd-list-item sd-list-item--no-hover">
                    <div className="sd-list-item__border sd-list-item__border--locked" />
                    <div className="sd-list-item__column sd-list-item__column--no-border pe-0-5">
                        <IconV2 name="calendar" size="medium" className="text-color-primary" />
                    </div>
                    <div className="sd-list-item__column sd-list-item__column--grow sd-list-item__column--no-border">
                        <div className="sd-list-item__row">
                            <span className="sd-list-item__slugline">Planning slugline</span>
                        </div>
                        <div className="sd-list-item__row sd-list-item__row--overflow-visible me-1 mb-1-5">
                            <Label text="draft" style="translucent" />
                            <span className="ms-auto">
                                <AvatarGroup size="x-small" items={avatars} />
                            </span>
                        </div>
                    </div>
                </div>
            }
            getToggleButtonLabel={(open) => (open ? 'show less' : 'show more')}
        >
            <Facts facts={eventFacts} borderTop={false} borderBottom={false} paddingBottom={false} className="my-0" />
        </ToggleBox>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'The header stays visible; the button below it toggles the content.'}},
    },
} satisfies RenderStory;

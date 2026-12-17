import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {BoxedList, BoxedListItem, BoxedListContentRow} from './BoxedList';
import {Avatar} from '../Avatar';
import {Button} from '../Button';
import {ButtonGroup} from '../ButtonGroup';
import {Heading} from '../Text/Heading';
import {IconButton} from '../IconButton';
import {IconV2} from '../IconV2';
import {Label} from '../Label';
import {Text} from '../Text/Text';

const meta = {
    title: 'Components/Lists/BoxedList',
    component: BoxedListItem,
    subcomponents: {BoxedList, BoxedListContentRow},
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Vertical list of separate raised boxes. `BoxedList` renders the `<ul>` and sets the gap ' +
                    'between items (`density`: compact 8px, comfortable 12px). Each `BoxedListItem` is an `<li>` ' +
                    'with optional `media` at the start, `actions` at the end and a `footer` below; put the ' +
                    'content in one or more `BoxedListContentRow`s. Unknown props on either component go to the ' +
                    'element, and both forward a ref to it.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: [undefined, 'default', 'primary', 'success', 'warning', 'alert', 'highlight'],
            description: 'Colored bar on the start edge. Unset, there is no bar.',
        },
        density: {
            control: 'select',
            options: ['compact', 'comfortable', 'loose'],
            description: 'Padding inside the item: compact 8px, comfortable 12px, loose 16px.',
            table: {defaultValue: {summary: 'comfortable'}},
        },
        coloredBg: {
            control: 'boolean',
            description: 'Tints the background with the `type` color. No effect with `type` unset or `default`.',
            table: {defaultValue: {summary: 'false'}},
        },
        clickable: {
            control: 'boolean',
            description: 'Hover and active styles and a pointer cursor. Combine with `onClick`.',
            table: {defaultValue: {summary: 'false'}},
        },
        selected: {control: 'boolean', description: 'Selected state.', table: {defaultValue: {summary: 'false'}}},
        unread: {control: 'boolean', description: 'Unread state.', table: {defaultValue: {summary: 'false'}}},
        alignVertical: {
            control: 'select',
            options: [undefined, 'start', 'center'],
            description: 'Vertical alignment of media, content and actions.',
        },
        slideInActions: {
            control: 'boolean',
            description: 'Hides `actions` until the item is hovered.',
            table: {defaultValue: {summary: 'false'}},
        },
        media: {control: false, description: 'Icon, avatar or other media at the start.'},
        actions: {control: false, description: 'Buttons at the end. Clicks on them do not fire `onClick`.'},
        footer: {control: false, description: 'Content below the item, such as a `ButtonGroup`.'},
        children: {control: false, description: 'The content, usually `BoxedListContentRow`s.'},
        onClick: {description: 'Called on a click anywhere in the item except `actions`.'},
    },
} satisfies Meta<typeof BoxedListItem>;

export default meta;
type Story = StoryObj<typeof meta>;
type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const moreActions = <IconButton icon="dots-vertical" ariaValue="More actions" onClick={() => false} />;

export const Playground: Story = {
    args: {
        type: 'primary',
        density: 'comfortable',
        clickable: true,
        selected: false,
        unread: false,
        coloredBg: false,
        slideInActions: false,
    },
    render: (args) => (
        <BoxedList>
            <BoxedListItem
                {...args}
                media={<Avatar size="medium" imageUrl={null} initials="JL" displayName="Jeffrey Lebowski" />}
                actions={moreActions}
            >
                <BoxedListContentRow>
                    Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque
                    nisl consectetur et.
                </BoxedListContentRow>
            </BoxedListItem>
        </BoxedList>
    ),
};

export const Types: RenderStory = {
    render: () => (
        <BoxedList>
            <BoxedListItem>No type: no bar.</BoxedListItem>
            <BoxedListItem type="default">Default</BoxedListItem>
            <BoxedListItem type="primary">Primary</BoxedListItem>
            <BoxedListItem type="success">Success</BoxedListItem>
            <BoxedListItem type="warning">Warning</BoxedListItem>
            <BoxedListItem type="alert">Alert</BoxedListItem>
            <BoxedListItem type="highlight">Highlight</BoxedListItem>
        </BoxedList>
    ),
};

export const ColoredBackground: RenderStory = {
    render: () => (
        <BoxedList>
            <BoxedListItem coloredBg type="primary">
                Primary
            </BoxedListItem>
            <BoxedListItem coloredBg type="success">
                Success
            </BoxedListItem>
            <BoxedListItem coloredBg type="warning">
                Warning
            </BoxedListItem>
            <BoxedListItem coloredBg type="alert">
                Alert
            </BoxedListItem>
            <BoxedListItem coloredBg type="highlight">
                Highlight
            </BoxedListItem>
        </BoxedList>
    ),
};

export const States: RenderStory = {
    render: () => (
        <BoxedList>
            <BoxedListItem clickable onClick={() => false}>
                Clickable: hover to see the effect.
            </BoxedListItem>
            <BoxedListItem selected>Selected</BoxedListItem>
            <BoxedListItem unread>Unread</BoxedListItem>
        </BoxedList>
    ),
};

export const Density: RenderStory = {
    render: () => (
        <div className="d-flex flex-col gap-3">
            <BoxedList density="compact">
                <BoxedListItem density="compact">Compact item, compact list</BoxedListItem>
                <BoxedListItem density="compact">Compact item, compact list</BoxedListItem>
            </BoxedList>
            <BoxedList density="comfortable">
                <BoxedListItem density="comfortable">Comfortable item, comfortable list</BoxedListItem>
                <BoxedListItem density="comfortable">Comfortable item, comfortable list</BoxedListItem>
            </BoxedList>
            <BoxedList density="comfortable">
                <BoxedListItem density="loose">Loose item, comfortable list</BoxedListItem>
                <BoxedListItem density="loose">Loose item, comfortable list</BoxedListItem>
            </BoxedList>
        </div>
    ),
};

export const MediaAndActions: RenderStory = {
    render: () => (
        <BoxedList>
            <BoxedListItem
                type="success"
                clickable
                media={<IconV2 name="images" size="medium" />}
                actions={moreActions}
            >
                <BoxedListContentRow>
                    Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis
                    euismod semper.
                </BoxedListContentRow>
            </BoxedListItem>
            <BoxedListItem
                type="primary"
                clickable
                media={<Avatar size="medium" imageUrl={null} initials="WS" displayName="Walter Sobchak" />}
                actions={
                    <>
                        <IconButton icon="pencil" ariaValue="Edit" onClick={() => false} />
                        <IconButton icon="trash" ariaValue="Delete" onClick={() => false} />
                    </>
                }
            >
                <BoxedListContentRow>
                    Nullam id dolor id nibh ultricies vehicula ut id elit. Etiam porta sem malesuada magna mollis
                    euismod.
                </BoxedListContentRow>
                <BoxedListContentRow>
                    <Label type="success" text="In progress" style="translucent" />
                </BoxedListContentRow>
            </BoxedListItem>
        </BoxedList>
    ),
};

export const SlideInActions: RenderStory = {
    render: () => (
        <BoxedList>
            <BoxedListItem clickable slideInActions actions={moreActions}>
                Hover the item to show its actions.
            </BoxedListItem>
            <BoxedListItem clickable actions={moreActions}>
                Actions always visible.
            </BoxedListItem>
        </BoxedList>
    ),
};

export const WithFooter: RenderStory = {
    render: () => (
        <BoxedList>
            <BoxedListItem
                type="warning"
                alignVertical="start"
                media={<Avatar size="medium" imageUrl={null} initials="BL" displayName="Bunny Lebowski" />}
                actions={<IconButton icon="pencil" ariaValue="Edit" onClick={() => false} />}
                footer={
                    <ButtonGroup align="end">
                        <Button size="small" style="hollow" text="Decline" onClick={() => false} />
                        <Button size="small" style="hollow" type="primary" text="Accept" onClick={() => false} />
                    </ButtonGroup>
                }
            >
                <BoxedListContentRow>
                    <Heading className="me-auto" type="h4">
                        Dolor Bibendum
                    </Heading>
                    <Text color="muted">23.12.2021</Text>
                </BoxedListContentRow>
                <BoxedListContentRow>
                    <Text>
                        Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Integer posuere erat a
                        ante venenatis dapibus posuere velit aliquet.
                    </Text>
                </BoxedListContentRow>
            </BoxedListItem>
        </BoxedList>
    ),
};

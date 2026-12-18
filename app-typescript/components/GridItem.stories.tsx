import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {
    GridItem,
    GridItemCheckWrapper,
    GridItemContent,
    GridItemFooter,
    GridItemFooterActions,
    GridItemFooterBlock,
    GridItemMedia,
    GridItemSlug,
    GridItemText,
    GridItemTime,
    GridItemTitle,
    GridItemTopActions,
} from './GridItem';
import {GridList} from './GridList';
import {Badge} from './Badge';
import {Checkbox} from './Checkbox';
import {IconButton} from './IconButton';
import {IconV2} from './IconV2';
import image1 from '../../examples/img/image_01.jpg';
import image2 from '../../examples/img/image_02.jpg';

const meta = {
    title: 'Components/Lists/GridItem',
    component: GridItem,
    subcomponents: {
        GridItemMedia,
        GridItemContent,
        GridItemTime,
        GridItemSlug,
        GridItemTitle,
        GridItemText,
        GridItemFooter,
        GridItemFooterBlock,
        GridItemFooterActions,
        GridItemTopActions,
        GridItemCheckWrapper,
    } as Record<string, React.ComponentType<unknown>>,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Card for a content item in a grid: media, content and a footer with the item type and ' +
                    'actions. Use it inside `GridList`, which sets its width; on its own it fills its parent.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        itemtype: {
            control: 'select',
            options: ['audio', 'composite', 'file', 'graphic', 'photo', 'slideshow', 'text', 'video'],
            description: 'Content type. Sets the placeholder shown when the media area is empty.',
            table: {defaultValue: {summary: 'file'}},
        },
        status: {
            control: 'check',
            options: ['selected', 'activated', 'actioning'],
            description: 'State classes. Several can apply at once.',
            table: {defaultValue: {summary: '[]'}},
        },
        locked: {control: 'boolean', table: {defaultValue: {summary: 'false'}}},
        fetched: {control: 'boolean', table: {defaultValue: {summary: 'false'}}},
        onClick: {description: 'Makes the whole item clickable and adds a hover state.'},
    },
} satisfies Meta<typeof GridItem>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const typeIcons: Record<string, string> = {
    audio: 'audio-lines',
    composite: 'file',
    file: 'file',
    graphic: 'image',
    photo: 'image',
    slideshow: 'gallery-horizontal',
    text: 'file-text',
    video: 'video',
};

const footer = (itemtype: string, badges = true) => (
    <GridItemFooter>
        <GridItemFooterBlock align="left">
            <IconV2 name={typeIcons[itemtype] ?? 'file'} className="sd-grid-item__type-icn" />
            {badges && <Badge text="2" type="alert" />}
            {badges && <Badge text="5" shape="square" type="light" />}
        </GridItemFooterBlock>
        <GridItemFooterActions>
            <IconButton iconV2="ellipsis-vertical" ariaValue="Actions" onClick={() => false} />
        </GridItemFooterActions>
    </GridItemFooter>
);

const content = (title: string) => (
    <GridItemContent>
        <GridItemTime time="10.11.2026" />
        <GridItemTitle>{title}</GridItemTitle>
        <GridItemText>
            Cras mattis consectetur purus sit amet fermentum. Vivamus sagittis lacus vel augue laoreet...
        </GridItemText>
    </GridItemContent>
);

export const Playground: Story = {
    args: {
        itemtype: 'photo',
        status: [],
        locked: false,
        fetched: false,
    },
    render: (args) => (
        <GridList size="small" gap="medium" margin="0">
            <GridItem {...args}>
                <GridItemMedia>
                    <img src={image1} alt="" />
                </GridItemMedia>
                {content('Nulla vitae elit libero, a pharetra augue')}
                {footer(args.itemtype ?? 'file')}
            </GridItem>
        </GridList>
    ),
};

export const FullStructure = {
    render: function Render() {
        const [selected, setSelected] = React.useState(true);

        return (
            <GridList size="small" gap="medium" margin="0">
                <GridItem itemtype="photo" status={selected ? ['selected'] : []} onClick={() => false}>
                    <GridItemCheckWrapper>
                        <Checkbox
                            checked={selected}
                            label={{text: 'Select item', hidden: true}}
                            onChange={(value) => setSelected(value)}
                        />
                    </GridItemCheckWrapper>
                    <GridItemTopActions>
                        <IconButton iconV2="maximize" ariaValue="Full-screen preview" onClick={() => false} />
                    </GridItemTopActions>
                    <GridItemMedia>
                        <img src={image1} alt="" />
                    </GridItemMedia>
                    <GridItemContent>
                        <GridItemTime time="10.11.2026" />
                        <GridItemSlug>Harbour</GridItemSlug>
                        <GridItemTitle>Nulla vitae elit libero, a pharetra augue</GridItemTitle>
                        <GridItemText>
                            Cras mattis consectetur purus sit amet fermentum. Vivamus sagittis lacus vel augue
                            laoreet...
                        </GridItemText>
                    </GridItemContent>
                    {footer('photo')}
                </GridItem>
            </GridList>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Every part: a selection checkbox, top actions, media, time, slugline, title, text and the ' +
                    'footer. Toggle the checkbox to see the selected state.',
            },
        },
    },
} satisfies RenderStory;

export const MinimalStructure = {
    render: () => (
        <GridList size="small" gap="medium" margin="0">
            <GridItem itemtype="photo" onClick={() => false}>
                <GridItemMedia>
                    <img src={image2} alt="" />
                </GridItemMedia>
                <GridItemContent>
                    <GridItemTitle>Fusce dapibus, tellus ac cursus commodo</GridItemTitle>
                </GridItemContent>
            </GridItem>
            <GridItem itemtype="text" onClick={() => false}>
                <GridItemMedia />
                <GridItemContent>
                    <GridItemTitle>Maecenas faucibus mollis interdum</GridItemTitle>
                </GridItemContent>
            </GridItem>
        </GridList>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Only media and a title. All other parts are optional.'}},
    },
} satisfies RenderStory;

export const ItemTypes = {
    render: () => (
        <GridList size="small" gap="medium" margin="0">
            {(['audio', 'composite', 'file', 'graphic', 'photo', 'slideshow', 'text', 'video'] as const).map(
                (itemtype) => (
                    <GridItem key={itemtype} itemtype={itemtype}>
                        <GridItemMedia />
                        <GridItemContent>
                            <GridItemTitle>{itemtype}</GridItemTitle>
                        </GridItemContent>
                        {footer(itemtype, false)}
                    </GridItem>
                ),
            )}
        </GridList>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'With an empty media area, each type shows its own placeholder.'}},
    },
} satisfies RenderStory;

export const States = {
    render: () => (
        <GridList size="small" gap="medium" margin="0">
            <GridItem itemtype="photo" status={['selected']}>
                <GridItemMedia>
                    <img src={image1} alt="" />
                </GridItemMedia>
                {content('Selected')}
                {footer('photo', false)}
            </GridItem>
            <GridItem itemtype="photo" status={['activated']}>
                <GridItemMedia>
                    <img src={image2} alt="" />
                </GridItemMedia>
                {content('Activated')}
                {footer('photo', false)}
            </GridItem>
            <GridItem itemtype="photo" status={['actioning']}>
                <GridItemMedia>
                    <img src={image1} alt="" />
                </GridItemMedia>
                {content('Actioning')}
                {footer('photo', false)}
            </GridItem>
            <GridItem itemtype="audio" locked>
                <GridItemMedia />
                {content('Locked')}
                {footer('audio', false)}
            </GridItem>
            <GridItem itemtype="slideshow" fetched>
                <GridItemMedia />
                {content('Fetched')}
                {footer('slideshow', false)}
            </GridItem>
        </GridList>
    ),
    parameters: {
        controls: {disable: true},
    },
} satisfies RenderStory;

export const FooterActions = {
    render: () => (
        <GridList size="small" gap="medium" margin="0">
            <GridItem itemtype="photo">
                <GridItemMedia>
                    <img src={image2} alt="" />
                </GridItemMedia>
                {content('Actions on hover')}
                {footer('photo', false)}
            </GridItem>
            <GridItem itemtype="photo">
                <GridItemMedia>
                    <img src={image2} alt="" />
                </GridItemMedia>
                {content('Actions always visible')}
                <GridItemFooter>
                    <GridItemFooterBlock align="left">
                        <IconV2 name="image" className="sd-grid-item__type-icn" />
                    </GridItemFooterBlock>
                    <GridItemFooterActions autohide={false}>
                        <IconButton iconV2="ellipsis-vertical" ariaValue="Actions" onClick={() => false} />
                    </GridItemFooterActions>
                </GridItemFooter>
            </GridItem>
        </GridList>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Footer actions show on hover. `autohide={false}` on `GridItemFooterActions` keeps them ' +
                    'visible.',
            },
        },
    },
} satisfies RenderStory;

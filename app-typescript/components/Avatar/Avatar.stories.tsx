import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Avatar, IPropsAvatar} from './Avatar';
import {AvatarGroup, IAvatarGroupItem, IAvatarInGroup} from './AvatarGroup';
import {AvatarPlaceholder} from './AvatarPlaceholder';
import {AvatarContentNumber} from './AvatarContentNumber';
import avatarImage from '../../../examples/img/avatar.jpg';
import avatarImage3 from '../../../examples/img/avatar-3.jpg';
import avatarImage4 from '../../../examples/img/avatar-4.jpg';
import avatarImage5 from '../../../examples/img/avatar-5.jpg';

const noop = () => undefined;

const SIZES: Array<IPropsAvatar['size']> = ['x-small', 'small', 'medium', 'large', 'x-large', 'xx-large'];

const avatars: Array<IAvatarInGroup> = [
    {imageUrl: avatarImage, initials: 'JL', displayName: 'Jeffrey Lebowski'},
    {imageUrl: null, initials: 'WS', displayName: 'Walter Sobchak'},
    {imageUrl: null, initials: 'DK', displayName: 'Donny Kerabatsos'},
    {imageUrl: avatarImage3, initials: 'JJB', displayName: 'Jean-Jacques Burnel'},
    {imageUrl: avatarImage4, initials: 'DH', displayName: 'Deborah Ann Harry'},
    {imageUrl: avatarImage5, initials: 'CW', displayName: 'Christopher George Latore Wallace'},
];

const coverages: Array<IAvatarGroupItem> = [
    {
        imageUrl: null,
        initials: null,
        displayName: 'Unassigned',
        icon: {name: 'text', color: 'var(--color-text-subdued)'},
        statusDot: {color: 'var(--color-warning-default)'},
    },
    {
        imageUrl: avatarImage,
        initials: 'JL',
        displayName: 'Jeffrey Lebowski',
        icon: {name: 'photo', color: 'var(--color-success-default)'},
        statusDot: {color: 'var(--color-success-default)'},
    },
    {
        imageUrl: null,
        initials: 'WS',
        displayName: 'Walter Sobchak',
        icon: {name: 'video', color: 'var(--color-interactive-highlight)'},
        statusDot: {color: 'var(--color-alert-default)'},
    },
    {kind: 'plus-button', icon: {name: 'audio', color: 'var(--color-text-subdued)'}},
];

const PLACEMENTS = ['top', 'right', 'bottom', 'left'] as const;

// One example per size. With `sizeRows`, the docs show each row as a line of sizes, captioned.
const bySize = (render: (size: IPropsAvatar['size']) => React.ReactElement) =>
    SIZES.map((size) => React.cloneElement(render(size), {key: size}));

const sizeRows = (rows: number) => ({
    storyWrapper: 'sd-stories-size-grid sd-stories-caption-below',
    storyItemLabels: Array.from({length: rows}, () => SIZES).flat(),
});

const meta = {
    title: 'Components/Basic Components/Avatar',
    component: Avatar,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Round representation of a user: a picture, up to three initials, or a placeholder silhouette. ' +
                    'Can carry an online/offline outline, an administrator indicator, an icon badge ' +
                    'and a status dot, and shows the name as a tooltip (default), inline, or not at all. ' +
                    'Use `AvatarGroup` for several avatars and `AvatarPlaceholder` for empty or "add" slots.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: SIZES,
            description: 'x-small 20px, small 24px, medium 30px, large 48px, x-large 96px, xx-large 120px.',
        },
        imageUrl: {
            control: 'text',
            description: 'Picture URL. When `null`, initials are shown; with no initials either, a placeholder.',
        },
        initials: {
            control: 'text',
            description: 'Up to three letters, shown when there is no `imageUrl`.',
        },
        displayName: {
            control: 'text',
            description: 'User name, used for the tooltip and inline text.',
        },
        statusIndicator: {
            control: 'select',
            options: [undefined, 'online', 'offline'],
            description: 'Outline around the avatar showing presence.',
        },
        administratorIndicator: {
            control: 'boolean',
            description: 'Shows the administrator cog at the top-start corner.',
        },
        icon: {
            control: 'object',
            description:
                'Icon badge at the bottom-end of the circle. `name` is a legacy icon name; `color` sets the badge background.',
        },
        statusDot: {
            control: 'object',
            description:
                'Small dot inside the icon badge, e.g. a coverage state; ignored without `icon`. `color` sets its fill. Size and position follow the avatar size.',
        },
        noAvatarPlaceholderColor: {
            control: 'select',
            options: ['strong', 'subtle'],
            description: 'Placeholder colour scheme when there is no image or initials.',
            table: {defaultValue: {summary: 'strong'}},
        },
        nameDisplay: {
            control: 'object',
            description:
                '`{kind: "tooltip", placement?, content?}`, `{kind: "inline", placement?: "start" | "end"}` or `{kind: "none"}`.',
            table: {defaultValue: {summary: '{kind: "tooltip"}'}},
        },
        customContent: {
            control: false,
            description: 'Replaces the avatar content, e.g. a rendered `AvatarContentText` or `AvatarContentImage`.',
        },
    },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        size: 'large',
        imageUrl: avatarImage,
        initials: 'JL',
        displayName: 'Jeffrey Lebowski',
        icon: {name: 'text', color: 'var(--color-text-subdued)'},
        statusDot: {color: 'var(--color-warning-default)'},
    },
};

// 2. Sizes
export const Sizes = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar size={size} imageUrl={avatarImage} initials="JL" displayName="Jeffrey Lebowski" />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(1),
        controls: {disable: true},
        docs: {description: {story: 'The six sizes, from x-small (20px) to xx-large (120px).'}},
    },
} satisfies RenderStory;

// 3. Content
export const Content = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar size={size} imageUrl={avatarImage} initials="JL" displayName="Jeffrey Lebowski" />
            ))}
            {bySize((size) => (
                <Avatar size={size} imageUrl={null} initials="W" displayName="Walter" />
            ))}
            {bySize((size) => (
                <Avatar size={size} imageUrl={null} initials="DK" displayName="Donny Kerabatsos" />
            ))}
            {bySize((size) => (
                <Avatar size={size} imageUrl={null} initials="JJB" displayName="Jean-Jacques Burnel" />
            ))}
            {bySize((size) => (
                <Avatar size={size} imageUrl={null} initials={null} displayName="Unknown" />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={null}
                    initials={null}
                    displayName="Unknown"
                    noAvatarPlaceholderColor="subtle"
                />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={null}
                    initials={null}
                    displayName="3 more"
                    customContent={<AvatarContentNumber number="3" />}
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(7),
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Picture; one, two and three initials; the placeholder in its `strong` (default) and `subtle` colours; ' +
                    'and `customContent` rendering a count.',
            },
        },
    },
} satisfies RenderStory;

// 4. Status indicator
export const StatusIndicator = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={avatarImage}
                    initials="JL"
                    displayName="Jeffrey Lebowski"
                    statusIndicator="online"
                />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={null}
                    initials="WS"
                    displayName="Walter Sobchak"
                    statusIndicator="offline"
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(2),
        controls: {disable: true},
        docs: {description: {story: '`statusIndicator` draws an `online` or `offline` outline around the avatar.'}},
    },
} satisfies RenderStory;

// 5. Administrator indicator
export const AdministratorIndicator = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={avatarImage}
                    initials="JL"
                    displayName="Jeffrey Lebowski"
                    administratorIndicator
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(1),
        controls: {disable: true},
        docs: {description: {story: '`administratorIndicator` adds a cog at the top-start corner.'}},
    },
} satisfies RenderStory;

// 6. Icon
export const WithIcon = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar size={size} imageUrl={null} initials={null} displayName="Unassigned" icon={{name: 'text'}} />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={avatarImage}
                    initials="JL"
                    displayName="Jeffrey Lebowski"
                    icon={{name: 'audio', color: 'var(--color-success-default)'}}
                />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={null}
                    initials="JL"
                    displayName="Jeffrey Lebowski"
                    icon={{name: 'video-cancel', color: 'var(--color-interactive-highlight)'}}
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(3),
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'The icon badge sits on the circle at 45°, bottom-end. `icon.color` sets the badge background; ' +
                    'without it the badge uses `--avatar-icon-color-bg`. Badge, glyph and border sizes come from the `--avatar-icon-*-{size}` tokens.',
            },
        },
    },
} satisfies RenderStory;

// 7. Status dot
export const StatusDot = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={null}
                    initials={null}
                    displayName="Unassigned"
                    icon={{name: 'text', color: 'var(--color-text-subdued)'}}
                    statusDot={{color: 'var(--color-warning-default)'}}
                />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={avatarImage}
                    initials="JL"
                    displayName="Jeffrey Lebowski"
                    icon={{name: 'photo', color: 'var(--color-success-default)'}}
                    statusDot={{color: 'var(--color-success-default)'}}
                />
            ))}
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={null}
                    initials="WS"
                    displayName="Walter Sobchak"
                    icon={{name: 'video', color: 'var(--color-interactive-highlight)'}}
                    statusDot={{color: 'var(--color-alert-default)'}}
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(3),
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`statusDot` marks a state inside the icon badge, e.g. the coverage status in Planning, and is only rendered with an `icon`. ' +
                    'Its size and position follow the badge: ' +
                    '`--avatar-status-dot-size-{size}` sets the diameter, and ' +
                    '`--avatar-status-dot-offset-block-{size}` / `--avatar-status-dot-offset-inline-{size}` move it from the ' +
                    "badge's block-end and inline-start edges (positive moves inward). The ring uses the badge border width.",
            },
        },
    },
} satisfies RenderStory;

// 8. Combined
export const Combined = {
    render: () => (
        <>
            {bySize((size) => (
                <Avatar
                    size={size}
                    imageUrl={avatarImage}
                    initials="JL"
                    displayName="Jeffrey Lebowski"
                    statusIndicator="online"
                    administratorIndicator
                    icon={{name: 'print', color: 'var(--color-interactive-highlight)'}}
                    statusDot={{color: 'var(--color-warning-default)'}}
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(1),
        controls: {disable: true},
        docs: {description: {story: 'All indicators together.'}},
    },
} satisfies RenderStory;

// 9. Name display
export const NameDisplay = {
    render: () => (
        <>
            <Avatar
                size="medium"
                imageUrl={avatarImage}
                initials="JL"
                displayName="Jeffrey Lebowski"
                nameDisplay={{kind: 'tooltip'}}
            />
            <Avatar
                size="medium"
                imageUrl={null}
                initials="DK"
                displayName="Donny Kerabatsos"
                nameDisplay={{kind: 'tooltip', content: 'Donny - Professional Bowler'}}
            />
            <Avatar
                size="medium"
                imageUrl={avatarImage}
                initials="JL"
                displayName="Jeffrey Lebowski"
                nameDisplay={{kind: 'none'}}
            />
            <Avatar
                size="medium"
                imageUrl={avatarImage}
                initials="JL"
                displayName="Jeffrey Lebowski"
                nameDisplay={{kind: 'inline'}}
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-wrap items-end gap-4',
        storyItemLabels: ['tooltip', 'tooltip with content', 'none', 'inline'],
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`tooltip` (default) shows `displayName`, or `content` when given, on hover. ' +
                    '`none` shows nothing. ' +
                    '`inline` renders the name next to the avatar like a chip.',
            },
        },
    },
} satisfies RenderStory;

// 10. Tooltip placement
export const TooltipPlacement = {
    render: () => (
        <>
            {PLACEMENTS.map((placement) => (
                <Avatar
                    key={placement}
                    size="large"
                    imageUrl={avatarImage}
                    initials="JL"
                    displayName={`Tooltip ${placement}`}
                    nameDisplay={{kind: 'tooltip', placement}}
                />
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex items-end gap-4 p-5',
        storyItemLabels: PLACEMENTS,
        controls: {disable: true},
        docs: {description: {story: '`nameDisplay.placement` positions the tooltip. Defaults to `top`.'}},
    },
} satisfies RenderStory;

// 11. Inline text placement
export const InlineTextPlacement = {
    render: () => (
        <>
            <Avatar
                size="medium"
                imageUrl={avatarImage}
                initials="JL"
                displayName="Text at the end"
                nameDisplay={{kind: 'inline', placement: 'end'}}
            />
            <Avatar
                size="medium"
                imageUrl={null}
                initials="WS"
                displayName="With an icon"
                icon={{name: 'text', color: 'var(--color-text-subdued)'}}
                nameDisplay={{kind: 'inline', placement: 'end'}}
            />
            <Avatar
                size="medium"
                imageUrl={avatarImage}
                initials="JL"
                displayName="Text at the start"
                nameDisplay={{kind: 'inline', placement: 'start'}}
            />
            <Avatar
                size="medium"
                imageUrl={null}
                initials="WS"
                displayName="With an icon"
                icon={{name: 'text', color: 'var(--color-text-subdued)'}}
                nameDisplay={{kind: 'inline', placement: 'start'}}
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-wrap items-end gap-4',
        storyItemLabels: ['end', 'end, with icon', 'start', 'start, with icon'],
        controls: {disable: true},
        docs: {
            description: {
                story: 'In `inline` mode, `placement` puts the name after (`end`, default) or before (`start`) the avatar.',
            },
        },
    },
} satisfies RenderStory;

// 12. Placeholder
export const Placeholder = {
    render: () => (
        <>
            {bySize((size) => (
                <AvatarPlaceholder kind="plus-button" size={size} tooltip="Add" />
            ))}
            {bySize((size) => (
                <AvatarPlaceholder kind="plus-button" size={size} tooltip="Assign" onClick={noop} />
            ))}
            {bySize((size) => (
                <AvatarPlaceholder
                    kind="user-icon"
                    size={size}
                    tooltip="Unassigned"
                    icon={{name: 'photo', color: 'var(--color-text-subdued)'}}
                />
            ))}
        </>
    ),
    parameters: {
        ...sizeRows(3),
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`AvatarPlaceholder` fills an empty slot: `plus-button` (static, or clickable with `onClick`) ' +
                    'and `user-icon`. Both accept an `icon` badge.',
            },
        },
    },
} satisfies RenderStory;

// 13. Group
export const Group = {
    render: () => (
        <>
            {SIZES.map((size) => (
                <AvatarGroup key={size} size={size} items={avatars} />
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-3',
        storyItemLabels: SIZES,
        controls: {disable: true},
        docs: {
            description: {
                story: '`AvatarGroup` stacks avatars. Past `max` (default 4) a "+n" button opens a popover with the full list.',
            },
        },
    },
} satisfies RenderStory;

// 14. Group max
export const GroupMax = {
    render: () => (
        <>
            <AvatarGroup size="large" items={avatars} max={2} />
            <AvatarGroup size="large" items={avatars} max="show-all" />
            <AvatarGroup
                size="large"
                items={avatars.slice(0, 3)}
                popoverTrigger="group"
                popoverContent={({closePopup}) => (
                    <div className="avatar-popup">
                        <span className="text-sm">Three people are assigned.</span>
                        <button type="button" className="btn btn--small" onClick={closePopup}>
                            Close
                        </button>
                    </div>
                )}
            />
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-3',
        storyItemLabels: ['max 2', 'show-all', 'custom popover, whole group'],
        controls: {disable: true},
        docs: {
            description: {
                story: '`max` limits the visible avatars; `show-all` disables the limit. `popoverContent` replaces the default list, and `popoverTrigger="group"` makes the whole group open it, even when nothing is hidden.',
            },
        },
    },
} satisfies RenderStory;

// 15. Group with icons and status dots
export const GroupWithIcons = {
    render: () => (
        <>
            {SIZES.map((size) => (
                <AvatarGroup key={size} size={size} items={coverages} max="show-all" />
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-3',
        storyItemLabels: SIZES,
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'When any avatar has an icon or administrator indicator, the group spaces the avatars out instead of overlapping them. ' +
                    'Placeholders can be mixed in.',
            },
        },
    },
} satisfies RenderStory;

import * as React from 'react';
import classNames from 'classnames';
import {Placement} from '@popperjs/core';
import {Avatar, IAvatarWithTooltip, IPropsAvatar} from './Avatar';
import {AvatarContentNumber} from './AvatarContentNumber';
import {AvatarPlaceholder, IPropsAvatarPlaceholder} from './AvatarPlaceholder';
import {WithPopover} from '../WithPopover';

export type IAvatarInGroup = {nameDisplay?: IAvatarWithTooltip} & Omit<IPropsAvatar, 'size' | 'nameDisplay'>;
export type IAvatarPlaceholderInGroup = Omit<IPropsAvatarPlaceholder, 'size'>;

export type IAvatarGroupItem = IAvatarInGroup | IAvatarPlaceholderInGroup;

type IGap = 'none' | 'small' | 'medium' | 'large';

export interface IPropsAvatarGroup {
    size: IPropsAvatar['size'];
    items: Array<IAvatarGroupItem>;

    /**
     * maximum number of avatars to shown inline; defaults to 4
     * if exceeded, "+1"/"+2"/"+n" button will be shown
     */
    max?: number | 'show-all';

    /**
     * Replaces the default popover list (an avatar and name per item).
     * The content is rendered as is, so it brings its own popup surface.
     */
    popoverContent?(props: {closePopup(): void}): React.ReactNode;

    /**
     * What opens the popover. Defaults to `plus-button`.
     * - `plus-button`: the "+n" button, shown only when `max` is exceeded
     * - `group`: the whole group, always clickable
     */
    popoverTrigger?: 'plus-button' | 'group';

    /** Defaults to `bottom-end`. */
    popoverPlacement?: Placement;
}

function isAvatar(item: IAvatarInGroup | IAvatarPlaceholderInGroup): item is IAvatarInGroup {
    return (item as any)['kind'] == null;
}

export class AvatarGroup extends React.PureComponent<IPropsAvatarGroup> {
    render() {
        const {
            size,
            items,
            popoverContent,
            popoverTrigger = 'plus-button',
            popoverPlacement = 'bottom-end',
        } = this.props;
        const someIconsHaveExtraElements = items
            .filter(isAvatar)
            .some(({icon, administratorIndicator}) => icon != null || administratorIndicator != null);
        const gap: IGap = someIconsHaveExtraElements ? 'medium' : 'none';

        const max: number = (() => {
            if (this.props.max === 'show-all') {
                return this.props.items.length;
            } else if (this.props.max == null) {
                return 4;
            } else {
                return this.props.max;
            }
        })();
        const itemsOverLimit = items.length - max;

        const someHaveDisplayName = this.props.items.some((item) => isAvatar(item) && item.displayName.length > 0);

        const defaultPopoverContent = () => (
            <div className="avatar-popup">
                {this.props.items.map((item, index) => {
                    return someHaveDisplayName ? (
                        <div className="d-flex items-center gap-1" key={index}>
                            {isAvatar(item) ? (
                                <Avatar
                                    size="medium"
                                    imageUrl={item.imageUrl}
                                    initials={item.initials}
                                    displayName={item.displayName}
                                    icon={item.icon}
                                    statusDot={item.statusDot}
                                    nameDisplay={{kind: 'none'}}
                                />
                            ) : (
                                <AvatarPlaceholder
                                    kind="plus-button"
                                    size="medium"
                                    icon={item.icon}
                                    onClick={item.onClick}
                                />
                            )}
                            {isAvatar(item) && item.displayName}
                        </div>
                    ) : (
                        <div>
                            <AvatarPlaceholder
                                kind="plus-button"
                                size="medium"
                                icon={item.icon}
                                onClick={isAvatar(item) ? undefined : item.onClick}
                                key={index}
                            />
                        </div>
                    );
                })}
            </div>
        );

        return (
            <WithPopover
                placement={popoverPlacement}
                component={({closePopup}) => <>{(popoverContent ?? defaultPopoverContent)({closePopup})}</>}
            >
                {(onToggle) => {
                    // Stops the click from also reaching a clickable parent, such as a list row.
                    const toggle = (event: React.MouseEvent<HTMLElement>) => {
                        event.stopPropagation();
                        onToggle(event.currentTarget);
                    };

                    const plusAvatar =
                        itemsOverLimit > 0 ? (
                            <Avatar
                                size={size}
                                imageUrl={null}
                                displayName=""
                                initials={null}
                                customContent={<AvatarContentNumber number={`${itemsOverLimit}`} />}
                                nameDisplay={{kind: 'none'}}
                            />
                        ) : null;

                    const avatars = (
                        <>
                            {items.slice(0, max).map((item, index) => {
                                if (isAvatar(item)) {
                                    return (
                                        <Avatar
                                            {...item}
                                            key={index}
                                            size={size}
                                            nameDisplay={item.nameDisplay ?? {kind: 'none'}}
                                        />
                                    );
                                } else {
                                    return <AvatarPlaceholder {...item} key={index} size={size} />;
                                }
                            })}

                            {plusAvatar != null && popoverTrigger === 'plus-button' ? (
                                <button type="button" className="avatar-group-trigger" onClick={toggle}>
                                    {plusAvatar}
                                </button>
                            ) : (
                                plusAvatar
                            )}
                        </>
                    );

                    const className = classNames(
                        'sd-avatar-group',
                        'sd-avatar-group--stacked',
                        `sd-avatar-group--stacked--gap-${gap}`,
                    );

                    if (popoverTrigger === 'group') {
                        return (
                            <button
                                type="button"
                                className={classNames(className, 'avatar-group-trigger')}
                                onClick={toggle}
                            >
                                {avatars}
                            </button>
                        );
                    } else {
                        return (
                            <div className={className} role="group">
                                {avatars}
                            </div>
                        );
                    }
                }}
            </WithPopover>
        );
    }
}

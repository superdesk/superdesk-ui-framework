import * as React from 'react';
import classNames from 'classnames';
import {IconV2} from './IconV2';
import type {IIconV2Props} from './IconV2';
import {getSpriteIcon, getSpriteIconSize, getLegacyIconName} from './IconV2';

export interface IIconProps {
    name?: string;
    size?: 'small' | 'big'; // defaults to 'small'
    type?: 'default' | 'primary' | 'success' | 'warning' | 'alert' | 'highlight' | 'light' | 'white';
    className?: string;
    scale?: '1.5x' | '2x' | '3x' | '4x';
    ariaHidden?: boolean;
    color?: string;
}

/**
 * The icon font scales through font-size, so any value works; the sprite has fixed steps, so each
 * scale takes the nearest. `4x` is the one that loses something — the font reaches 64px and the
 * sprite stops at 48.
 */
const SCALE_TO_SPRITE_SIZE: {[scale: string]: NonNullable<IIconV2Props['size']>} = {
    '1.5x': 'medium',
    '2x': 'large',
    '3x': '2x-large',
    '4x': '2x-large',
};

/**
 * Renders `name` from the SVG sprite, falling back to the icon font where the sprite has no
 * equivalent. Every name in the font maps today, so the fallback is reached only by names from
 * outside it — extensions, and icons persisted before a rename.
 *
 * `name` may carry the `icon-` class prefix, and may be a class list such as `icon-event icon--blue`,
 * the form superdesk-planning stores: the first class names the icon and the rest are added to it.
 *
 * Prefer `IconV2` in new code: it takes sprite symbol ids directly and offers six sizes against
 * the two this component inherited from the font.
 */
export class Icon extends React.PureComponent<IIconProps> {
    render() {
        const {size, type, className, scale, ariaHidden, color} = this.props;
        const [name, ...modifiers] = (this.props.name ?? '').trim().split(/\s+/);
        const spriteName = name !== '' ? getSpriteIcon(name) : null;

        if (spriteName != null) {
            const icon = (
                <IconV2
                    name={spriteName}
                    size={scale != null ? SCALE_TO_SPRITE_SIZE[scale] : getSpriteIconSize(size ?? 'small')}
                    className={classNames(className, modifiers, {[`color--${type}`]: type != null})}
                    ariaLabel={ariaHidden === true ? undefined : name}
                />
            );

            // `color` is a runtime value — planning tints coverage icons by status — so it cannot
            // become a class. The svg strokes with currentColor, so colouring a wrapper is enough.
            return color != null ? <span style={{color}}>{icon}</span> : icon;
        }

        // LEGACY_ICON_FONT_FALLBACK: the name has no sprite equivalent
        const legacyName = name !== '' ? getLegacyIconName(name) : '';
        const classes = classNames(className, modifiers, {
            [`icon-${legacyName}`]: legacyName !== '' && (!size || size === 'small'),
            [`big-icon--${legacyName}`]: legacyName !== '' && size === 'big',
            [`color--${type}`]: type,
            [`scale--${scale}`]: scale,
        });

        return (
            <i
                className={classes}
                aria-label={name !== '' ? name : undefined}
                aria-hidden={ariaHidden}
                style={{color}}
            />
        );
    }
}

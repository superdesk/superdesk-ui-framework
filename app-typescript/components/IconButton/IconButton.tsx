import * as React from 'react';
import {Icon} from '../Icon';
import {IconV2, getSpriteIcon, getLegacyIconSize} from '../IconV2';
import type {IIconV2Props} from '../IconV2';
import {Tooltip} from '../Tooltip';
import classNames from 'classnames';

type TIconButtonSize = 'small' | 'medium' | 'large' | 'x-large';

/**
 * 'default' is a deprecated alias of 'medium', kept so existing consumers keep compiling.
 */
type TIconButtonSizeProp = TIconButtonSize | 'default';

function normalizeSize(size: TIconButtonSizeProp | undefined): TIconButtonSize {
    if (size == null || size === 'default') {
        return 'medium';
    }

    return size;
}

interface IPropsBase {
    id?: string; // used for tooltip
    ariaValue: string;
    toolTipFlow?: 'top' | 'left' | 'right' | 'down';
    size?: TIconButtonSizeProp; // defaults to 'medium'; 24px / 32px / 40px / 48px
    style?: 'default' | 'outline' | 'outlineWhite';
    disabled?: boolean;
    className?: string;
    'data-test-id'?: string;
    'data-test-value'?: string;
    onClick(event: React.MouseEvent): void;
}

interface IPropsIcon extends IPropsBase {
    icon: string; // legacy icon font (to be deprecated); kept for existing consumers
    iconV2?: never;
}

interface IPropsIconV2 extends IPropsBase {
    iconV2: string; // sprite icon (IconV2)
    icon?: never;
}

type IProps = IPropsIcon | IPropsIconV2;

export type {IProps as IIconButtonProps};

/**
 * Icon size per button size. Legacy `icon` names go through it too, so a name that resolves to a
 * sprite symbol is drawn at the same size as the equivalent `iconV2`.
 */
const iconV2SizeMap: {[key in TIconButtonSize]: NonNullable<IIconV2Props['size']>} = {
    small: 'small',
    medium: 'small-medium',
    large: 'medium',
    'x-large': 'medium',
};

function renderIcon(props: IProps, size: NonNullable<IIconV2Props['size']>): JSX.Element {
    const spriteName = props.iconV2 ?? (props.icon != null ? getSpriteIcon(props.icon) : null);

    if (spriteName != null) {
        return <IconV2 name={spriteName} size={size} />;
    }

    // LEGACY_ICON_FONT_FALLBACK: the name has no sprite equivalent
    return <Icon name={props.icon} size={getLegacyIconSize(size)} ariaHidden={true} />;
}

export const IconButton: React.FC<IProps> = (props) => {
    const size = normalizeSize(props.size);

    const classes = classNames(
        'icn-btn',
        {
            [`icn-btn--${size}`]: size !== 'medium',
            [`icn-btn--${props.style}`]: props.style || props.style !== undefined,
            'icn-btn--disabled': props.disabled,
        },
        props.className,
    );

    return (
        <Tooltip text={props.disabled ? null : props.ariaValue} flow={props.toolTipFlow}>
            <button
                id={props.id}
                tabIndex={0}
                onClick={props.onClick}
                className={classes}
                disabled={props.disabled}
                aria-label={props.ariaValue}
                data-test-id={props['data-test-id']}
                data-test-value={props['data-test-value']}
            >
                {renderIcon(props, iconV2SizeMap[size])}
            </button>
        </Tooltip>
    );
};

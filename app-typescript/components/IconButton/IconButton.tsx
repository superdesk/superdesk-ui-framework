import * as React from 'react';
import {Icon} from '../Icon';
import {IconV2} from '../IconV2';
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

const iconV2SizeMap: {[key in TIconButtonSize]: 'small' | 'medium'} = {
    'small': 'small',
    'medium': 'small',
    'large': 'medium',
    'x-large': 'medium',
};

export const IconButton: React.FC<IProps> = (props) => {
    const size = normalizeSize(props.size);

    const classes = classNames('icn-btn', {
        [`icn-btn--${size}`]: size !== 'medium',
        [`icn-btn--${props.style}`]: props.style || props.style !== undefined,
        'icn-btn--disabled': props.disabled,
    });

    return (
        <Tooltip text={props.disabled ? null : props.ariaValue} flow={props.toolTipFlow}>
            <button
                id={props.id}
                tabIndex={0}
                onClick={props.onClick}
                className={classes}
                disabled={props.disabled}
                aria-label={props.ariaValue}
            >
                {props.iconV2 != null ? (
                    <IconV2 name={props.iconV2} size={iconV2SizeMap[size]} />
                ) : (
                    <Icon name={props.icon} ariaHidden={true} />
                )}
            </button>
        </Tooltip>
    );
};

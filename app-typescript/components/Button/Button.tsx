import * as React from 'react';
import classNames from 'classnames';
import {Icon} from '../Icon';
import {IconV2} from '../IconV2';
import {Spinner} from '../Spinner';
import {Tooltip} from '../Tooltip';

type TButtonSize = 'small' | 'medium' | 'large';

/**
 * 'normal' is a deprecated alias of 'medium', kept so existing consumers keep compiling.
 */
type TButtonSizeProp = TButtonSize | 'normal';

function normalizeSize(size: TButtonSizeProp | undefined): TButtonSize {
    if (size == null || size === 'normal') {
        return 'medium';
    }

    return size;
}

interface IPropsButton {
    text: string;
    onClick(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void;

    expand?: boolean;
    style?: 'filled' | 'hollow' | 'text-only'; // defaults to 'filled'
    shape?: 'square' | 'round'; // defaults to 'square'
    isLoading?: boolean;
    loadingLabel?: string;
    tooltip?: string;
    id?: string;
    theme?: 'light' | 'dark'; // defaults to 'light'
    type?:
        | 'primary'
        | 'secondary'
        | 'tertiary'
        | 'default'
        | 'success'
        | 'warning'
        | 'alert'
        | 'highlight'
        | 'sd-green';
    size?: TButtonSizeProp; // defaults to 'medium'; 24px / 32px / 40px
    textAlign?: 'start' | 'center' | 'end'; // defaults to 'center'
    children?: never;
    disabled?: boolean;
    iconOnly?: boolean;
    noMargin?: boolean;
    ariaLabel?: string;
    'data-test-id'?: string;
}

/**
 * The icon is optional, but the two versions are mutually exclusive:
 * 'icon' is the legacy icon font, 'iconV2' the sprite.
 */
type TButtonIconProps =
    | {icon?: string; iconV2?: never}
    | {iconV2?: string; icon?: never};

type IProps = IPropsButton & TButtonIconProps;

/**
 * Only applies to 'iconV2'. The legacy icon font is pinned to 16px at every button size
 * by the .icon-* classes themselves, so it does not follow this scale.
 */
const iconV2SizeMap: {[key in TButtonSize]: 'small' | 'medium'} = {
    'small': 'small',
    'medium': 'small',
    'large': 'medium',
};

export class Button extends React.PureComponent<IProps> {
    private renderIcon(size: TButtonSize) {
        if (this.props.isLoading) {
            return null;
        }

        if (this.props.iconV2) {
            return <IconV2 name={this.props.iconV2} size={iconV2SizeMap[size]} />;
        }

        if (this.props.icon) {
            return <Icon ariaHidden name={this.props.icon} />;
        }

        return null;
    }

    render() {
        const size = normalizeSize(this.props.size);

        let classes = classNames('btn', {
            'btn--expanded': this.props.expand,
            'btn--hollow': this.props.type === 'tertiary' || this.props.style === 'hollow',
            [`btn--${size}`]: size !== 'medium',
            [`btn--${this.props.type}`]: this.props.type !== 'secondary' && this.props.type !== undefined,
            [`btn--${this.props.type}`]: this.props.type !== 'default' && this.props.type !== undefined,
            [`btn--${this.props.style}`]: this.props.style !== 'filled' && this.props.style !== undefined,

            'btn--disabled': this.props.disabled,
            'btn--icon-only': this.props.iconOnly,
            'btn--ui-dark': this.props.theme === 'dark',
            'btn--icon-only-circle': this.props.shape === 'round' && this.props.iconOnly,
            'justify-start': this.props.textAlign === 'start',
            'justify-end': this.props.textAlign === 'end',
        });

        return (
            <TooltipWrapper tooltipText={this.props.tooltip}>
                {({attributes}) => (
                    <button
                        {...attributes}
                        id={this.props.id}
                        className={classes}
                        tabIndex={0}
                        disabled={this.props.disabled || this.props.isLoading}
                        data-loading={this.props.isLoading}
                        onClick={this.props.disabled ? () => false : (event) => this.props.onClick(event)}
                        aria-label={this.props.ariaLabel ?? (this.props.iconOnly ? this.props.text : undefined)}
                        data-test-id={this.props['data-test-id']}
                        style={this.props.noMargin ? {margin: 0} : undefined}
                    >
                        {this.props.isLoading ? <Spinner size="mini" /> : null}
                        {this.renderIcon(size)}
                        {this.props.iconOnly ? null : this.props.text}
                    </button>
                )}
            </TooltipWrapper>
        );
    }
}

interface ITooltipWrapperProps {
    tooltipText: string | null | undefined;
    children: (options: {attributes: React.HTMLAttributes<HTMLElement>}) => React.ReactNode;
}

class TooltipWrapper extends React.PureComponent<ITooltipWrapperProps> {
    render() {
        const {tooltipText, children} = this.props;

        return tooltipText != null && (tooltipText ?? '').length > 0 ? (
            <Tooltip content={tooltipText}>{({attributes}) => children({attributes})}</Tooltip>
        ) : (
            <>{children({attributes: {}})}</>
        );
    }
}

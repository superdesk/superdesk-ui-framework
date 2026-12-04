import * as React from 'react';
import classNames from 'classnames';
import {Icon} from './Icon';
import {Badge} from './Badge';
import {Tooltip} from './Tooltip';

interface IProps {
    id?: string;
    icon?: string;
    text?: string;
    iconSize?: 'small' | 'big'; // defaults to 'small'
    theme?: 'light' | 'dark'; // defaults to 'light'
    type?: 'default' | 'primary' | 'highlight' | 'darker' | 'dark';
    state?: 'normal' | 'active'; // defaults to 'normal'
    value?: 'button' | 'submit' | 'reset'; // defaults to 'button'
    toolTipFlow?: 'top' | 'left' | 'right' | 'down'; // defaults to 'top'
    className?: string;
    badgeValue?: string;
    'data-test-id'?: string;

    /** Optional because a wrapping `Dropdown` supplies its own. */
    onClick?(e: React.MouseEvent<HTMLButtonElement>): void;

    /** Set by a wrapping `Dropdown`, or by hand, when the button opens a menu. */
    'aria-haspopup'?: 'menu';
    'aria-expanded'?: boolean;
}

export class NavButton extends React.PureComponent<IProps> {
    render() {
        const {icon, text} = this.props;
        const classes = classNames(
            'sd-navbtn',
            {
                'sd-navbtn-dark': this.props.theme === 'dark',
                'sd-navbtn--active': this.props.state === 'active',
                [`sd-navbtn--${this.props.type}`]: this.props.type,
                'sd-navbtn--textual': !icon && text,
            },
            this.props.className,
        );
        const value = this.props.value === undefined ? 'button' : this.props.value;
        const button = (
            <button
                data-test-id={this.props['data-test-id']}
                type={value}
                className={classes}
                tabIndex={0}
                onClick={this.props.onClick}
                aria-label={text}
                aria-haspopup={this.props['aria-haspopup']}
                aria-expanded={this.props['aria-expanded']}
                id={this.props.id}
            >
                {this.props.badgeValue && <Badge text={this.props.badgeValue} type="primary" />}
                {icon ? <Icon name={icon} size={this.props.iconSize} /> : null}
                {!icon && text ? <span className="sd-navbtn__text">{text}</span> : null}
            </button>
        );

        // As on IconButton, an icon button's text is its accessible name and shows as its tooltip.
        // A textual button already shows its text, so it gets none.
        return icon && text ? (
            <Tooltip text={text} flow={this.props.toolTipFlow}>
                {button}
            </Tooltip>
        ) : (
            button
        );
    }
}

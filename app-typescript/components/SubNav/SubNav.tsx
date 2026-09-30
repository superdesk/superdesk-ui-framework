import * as React from 'react';
import classNames from 'classnames';

type ISubNavColor = 'default' | 'base' | 'muted' | 'subdued' | 'faded' | 'emphasis' | 'emphasis-strong' | 'transparent';

interface IProps {
    color?: ISubNavColor; // defaults to 'default'
    boxed?: boolean; // detaches the bar with inline/block margins and a radius
    theme?: 'light' | 'dark'; // defaults to 'light
    className?: string;
    children?: React.ReactNode;
    ['data-test-id']?: string;
}
interface IPropsDivider {
    width?: 'small' | 'medium' | 'large' | 'x-large'; // defaults to 'medium'
}

export class SubNavDivider extends React.PureComponent<IPropsDivider> {
    render() {
        let classes = classNames('subnav__divider', {
            'subnav__divider--medium': this.props.width === undefined,
            [`subnav__divider--${this.props.width}`]: this.props.width || this.props.width !== undefined,
        });

        return <div className={classes}></div>;
    }
}

export class SubNav extends React.PureComponent<IProps> {
    render() {
        // These two backgrounds stay dark under either theme, so the subtree has
        // to be flipped for the children to pick light text and borders.
        const darkColors: Array<ISubNavColor> = ['emphasis', 'emphasis-strong'];

        let classes = classNames(
            'subnav',
            {
                [`subnav--${this.props.color}`]: this.props.color !== undefined,
                'subnav--boxed': this.props.boxed === true,
            },
            this.props.className,
        );

        let defaultTheme = this.props.color !== undefined && darkColors.includes(this.props.color) ? 'dark-ui' : null;

        return (
            <div
                data-theme={this.props.theme ? `${this.props.theme}-ui` : defaultTheme}
                className={classes}
                data-test-id={this.props['data-test-id']}
            >
                {this.props.children}
            </div>
        );
    }
}

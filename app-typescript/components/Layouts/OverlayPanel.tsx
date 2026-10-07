import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children?: React.ReactNode;
    open?: boolean;
    theme?: 'light-ui' | 'dark-ui'; // inherits the surrounding theme when not set
    size?: 'medium' | 'large' | {custom: React.CSSProperties['width']}; // defaults to 'medium'
    // Renders without the `sd-main-content-grid__overlay` wrapper, for use outside `LayoutContainer`.
    standalone?: boolean;
    className?: string;
    'data-test-id'?: string;
}

export class OverlayPanel extends React.PureComponent<IProps> {
    render() {
        const {open, theme, size, standalone} = this.props;

        const classes = classNames(
            'sd-overlay-panel',
            {
                'sd-overlay-panel--open': open,
                'sd-overlay-panel--large': size === 'large',
            },
            this.props.className,
        );

        // A custom width only applies while open, so the closed panel still collapses to 0.
        const style: React.CSSProperties | undefined =
            open && size != null && typeof size === 'object' ? {width: size.custom} : undefined;

        // A closed panel is only collapsed, so keep its content out of the tab order and the accessibility tree.
        // `inert` is spread in because React 16's types don't know it.
        const closedProps = open ? {} : {inert: '', 'aria-hidden': true};

        const panel = (
            <div
                className={classes}
                style={style}
                data-theme={theme}
                data-test-id={this.props['data-test-id']}
                {...closedProps}
            >
                <div
                    className={classNames('side-panel side-panel--shadow-right', {
                        'side-panel--dark-ui': theme === 'dark-ui',
                    })}
                >
                    {this.props.children}
                </div>
            </div>
        );

        return standalone ? panel : <div className="sd-main-content-grid__overlay">{panel}</div>;
    }
}

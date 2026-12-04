import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children?: React.ReactNode;
    panelOpen?: boolean;
    panelId?: string;
}

export class CoreLayoutAssistantPanel extends React.PureComponent<IProps> {
    render() {
        const classes = classNames('sd-assistant-panel', {
            'sd-assistant-panel--open': this.props.panelOpen,
        });

        // A closed panel is only collapsed, so keep its content out of the tab order and the accessibility tree.
        // `inert` is spread in because React 16's types don't know it.
        const closedProps = this.props.panelOpen === true ? {} : {inert: '', 'aria-hidden': true};

        return (
            <div id={this.props.panelId} className={classes} data-theme="dark-ui" {...closedProps}>
                <div className="sd-assistant-panel__inner">{this.props.children}</div>
            </div>
        );
    }
}

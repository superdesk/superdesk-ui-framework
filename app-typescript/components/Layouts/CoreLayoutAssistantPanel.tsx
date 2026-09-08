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

        return (
            <div id={this.props.panelId} className={classes} data-theme="dark-ui">
                <div className="sd-assistant-panel__inner">{this.props.children}</div>
            </div>
        );
    }
}

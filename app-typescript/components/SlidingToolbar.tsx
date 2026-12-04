import * as React from 'react';

interface IProps {
    /**
     * Which end of the bar the children sit at. Defaults to 'end', where they take the width
     * any leading content leaves. Use 'start' to place them directly, with no trailing group.
     */
    side?: 'start' | 'end';
}

export class SlidingToolbar extends React.PureComponent<IProps> {
    render() {
        return (
            <div className="sliding-toolbar">
                {this.props.side === 'start' ? (
                    this.props.children
                ) : (
                    <div className="sliding-toolbar__right">{this.props.children}</div>
                )}
            </div>
        );
    }
}

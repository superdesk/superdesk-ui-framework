import * as React from 'react';

interface IProps {
    children?: React.ReactNode;
    theme?: string;
}

export class AuthoringFrameContainer extends React.PureComponent<IProps> {
    render() {
        return (
            <div className="sd-editor-grid" data-theme={this.props.theme}>
                {this.props.children}
            </div>
        );
    }
}

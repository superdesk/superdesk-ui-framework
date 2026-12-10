import * as React from 'react';
import {IPropsBase} from './interfaces';

interface IPropsTextAvatar extends IPropsBase {
    text: string; // limited to 3 characters
}

export class AvatarContentText extends React.PureComponent<IPropsTextAvatar> {
    render() {
        const initials = this.props.text.slice(0, 3);
        return (
            <span className="sd-avatar-content sd-avatar-content--text" title={this.props.tooltipText}>
                <span data-len={initials.length}>{initials}</span>
            </span>
        );
    }
}

import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    text: string;
    style?: 'normal' | 'light'; // defaults to normal
    noMinHeight?: boolean;
    noMinWidth?: boolean;
    title?: string; // native tooltip, e.g. for a label that may be cut off
}

export class FormLabel extends React.PureComponent<IProps> {
    render() {
        const classes = classNames('form-label form-label--block', {
            'form-label--light': this.props.style === 'light',
            'form-label--no-min-width': this.props.noMinWidth,
            'form-label--no-min-height': this.props.noMinHeight,
        });

        return (
            <label className={classes} title={this.props.title}>
                {this.props.text}
            </label>
        );
    }
}

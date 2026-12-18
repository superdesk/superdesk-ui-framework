import * as React from 'react';

interface IProps {
    text: string;
    onClick(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void;
    children?: React.ReactNode;
    disabled?: boolean;
}

export class IllustrationButton extends React.PureComponent<IProps> {
    render() {
        return (
            <button
                type="button"
                className="illustration-button"
                disabled={this.props.disabled}
                onClick={this.props.onClick}
            >
                {this.props.children}
                <span className="illustration-button__text-label">{this.props.text}</span>
            </button>
        );
    }
}

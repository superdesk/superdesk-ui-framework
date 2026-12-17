import * as React from 'react';
import {Icon} from '../Icon';
import {Tooltip} from '../Tooltip';

interface IProps {
    id?: string;
    ariaValue: string;
    toolTipFlow?: 'top' | 'left' | 'right' | 'down';
    value?: 'button' | 'submit' | 'reset'; // defaults to 'button'
    onClick(): void;
}

export class CreateButton extends React.PureComponent<IProps> {
    static defaultProps = {
        toolTipFlow: 'left',
    };

    render() {
        return (
            <Tooltip text={this.props.ariaValue} flow={this.props.toolTipFlow}>
                <button
                    type={this.props.value ?? 'button'}
                    className="sd-create-btn"
                    tabIndex={0}
                    onClick={this.props.onClick}
                    aria-label={this.props.ariaValue}
                    id={this.props.id}
                >
                    <Icon name="plus-large" />
                    <span className="circle"></span>
                </button>
            </Tooltip>
        );
    }
}

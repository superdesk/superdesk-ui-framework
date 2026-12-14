import * as React from 'react';
import nextId from 'react-id-generator';
interface IProps {
    label: {
        text: string;
        side?: 'start' | 'end'; // defaults to 'right'
        hidden?: boolean;
    };
    checked?: boolean;
    disabled?: boolean;
    /** Shows the value but blocks changes. Unlike `disabled`, it can still be focused. */
    readOnly?: boolean;
    required?: boolean;
    tabindex?: number;
    onChange(nextValue: boolean): void;
}
export class Checkbox extends React.Component<IProps> {
    htmlId = nextId();

    constructor(props: IProps) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        if (!this.props.disabled && !this.props.readOnly) {
            this.props.onChange(event.target.checked);
        }
    }

    render() {
        return (
            <span
                className={
                    this.props.readOnly
                        ? 'sd-check-new__wrapper sd-check-new__wrapper--readonly'
                        : 'sd-check-new__wrapper'
                }
                label-position={this.props.label.side || null}
                tabIndex={this.props.tabindex === undefined ? undefined : -1}
            >
                <input
                    type="checkbox"
                    className="sd-check-new__input"
                    id={this.htmlId}
                    tabIndex={this.props.tabindex}
                    checked={this.props.checked}
                    onChange={this.handleChange}
                    // native checkboxes ignore `readonly`
                    onClick={this.props.readOnly ? (event) => event.preventDefault() : undefined}
                    aria-readonly={this.props.readOnly}
                    disabled={this.props.disabled}
                    required={this.props.required}
                />

                <span className="sd-check-new"></span>

                {this.props.label.hidden ? <label htmlFor={this.htmlId} aria-label={this.props.label.text} /> : null}
                {!this.props.label.hidden ? <label htmlFor={this.htmlId}>{this.props.label.text}</label> : null}
            </span>
        );
    }
}

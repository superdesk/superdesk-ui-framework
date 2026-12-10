import * as React from 'react';
import nextId from 'react-id-generator';
import {Icon} from '../Icon';
import {Tooltip} from '../Tooltip';

interface IProps {
    label: {
        text: string;

        /**
         * Drawn from the sprite, falling back to the icon font for names it has no symbol for.
         */
        icon?: string;
        hidden?: boolean;
    };
    checked?: boolean;

    /**
     * Where the tooltip an icon-only button gets sits. Defaults to `top`.
     */
    toolTipFlow?: 'top' | 'left' | 'right' | 'down';
    disabled?: boolean;
    /**
     * Shows the value at full contrast but doesn't let it change. Unlike `disabled`, the control
     * can still be focused and is announced as read-only.
     */
    readOnly?: boolean;
    required?: boolean;
    tabindex?: number;
    'data-test-id'?: string;
    onChange(nextValue: boolean): void;
}

export class CheckboxButton extends React.Component<IProps> {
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
        const {label} = this.props;

        // The text is there for screen readers only, so sighted users need it on hover instead.
        const iconOnly = label.hidden === true && label.icon != null;

        const button = (
            <span
                className={
                    this.props.readOnly
                        ? 'sd-check-button sd-check-button--native sd-check-button--readonly'
                        : 'sd-check-button sd-check-button--native'
                }
                data-test-id={this.props['data-test-id']}
                tabIndex={this.props.tabindex === undefined ? undefined : -1}
            >
                <input
                    type="checkbox"
                    className="sd-check-button__input"
                    id={this.htmlId}
                    tabIndex={this.props.tabindex}
                    checked={this.props.checked}
                    onChange={this.handleChange}
                    // a native checkbox ignores `readonly`, so the click that would toggle it is cancelled
                    onClick={this.props.readOnly ? (event) => event.preventDefault() : undefined}
                    aria-readonly={this.props.readOnly}
                    disabled={this.props.disabled}
                    required={this.props.required}
                    aria-label={iconOnly ? label.text : undefined}
                />

                <label className="sd-check-button__text-label" htmlFor={this.htmlId}>
                    {this.props.label.icon ? <Icon name={this.props.label.icon} ariaHidden={true} /> : null}
                    {!this.props.label.hidden || !this.props.label.icon ? (
                        <span className="sd-check-button__text-label-inner">{this.props.label.text}</span>
                    ) : null}
                </label>
            </span>
        );

        return iconOnly ? (
            <Tooltip text={label.text} flow={this.props.toolTipFlow}>
                {button}
            </Tooltip>
        ) : (
            button
        );
    }
}

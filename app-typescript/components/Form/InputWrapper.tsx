import * as React from 'react';
import classNames from 'classnames';

export interface IInputCommon {
    label?: string;
    info?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    /**
     * Shows the value at full contrast but doesn't let it change.
     *
     * `Input`, `TextArea`, `TimePicker` and `DurationInput` can still be focused. The inputs built on
     * a native select or on PrimeReact have no read-only mode and are disabled underneath, so they
     * can't be focused and assistive technology announces them as unavailable.
     */
    readOnly?: boolean;
    preview?: boolean;
    inlineLabel?: boolean;
    labelHidden?: boolean;
    tabindex?: number;

    /**
     * Defaults to `true`
     * If set to false, it will be as wide as content
     */
    fullWidth?: boolean;

    boxedStyle?: boolean;
    boxedLable?: boolean;
}

export interface IInputWrapper extends IInputCommon {
    invalid?: boolean;

    inputWrapper?: {
        kind: 'custom'; // added to allow union types later
        component: React.ComponentType<{label: string; input: React.ReactNode; 'data-test-id'?: string}>;
    };
}

interface IProps extends IInputWrapper {
    children: React.ReactNode;
    maxLength?: number;
    value?: string | number;
    htmlId?: string;
    size?: 'medium' | 'large' | 'x-large'; // default: 'medium'
    'data-test-id'?: string;
}

interface IState {
    value: string | number;
}

export class InputWrapper extends React.Component<IProps, IState> {
    constructor(props: IProps) {
        super(props);

        this.state = {
            value: this.props.value ?? '',
        };
    }

    render() {
        if (this.props.inputWrapper?.kind === 'custom') {
            const Component = this.props.inputWrapper.component;

            return (
                <Component
                    input={this.props.children}
                    label={this.props.label ?? ''}
                    data-test-id={this.props['data-test-id']}
                />
            );
        }

        const fullWidth = this.props.fullWidth ?? true;

        const classes = classNames('sd-input', {
            'sd-input--inline-label': this.props.inlineLabel,
            'sd-input--required': this.props.required,
            'sd-input--disabled': this.props.disabled,
            'sd-input--readonly': this.props.readOnly,
            'sd-input--full-width': fullWidth,
            'sd-input--content-width': !fullWidth,
            'sd-input--invalid': this.props.invalid,
            'sd-input--medium': this.props.size === undefined,
            [`sd-input--${this.props.size}`]: this.props.size || this.props.size !== undefined,
            'sd-input--boxed-style': this.props.boxedStyle,
            'sd-input--boxed-label': this.props.boxedLable,
        });

        const labelClasses = classNames('sd-input__label', {
            'a11y-only': this.props.labelHidden,
            'sd-input__label--boxed': this.props.boxedLable,
        });

        return (
            <div className={classes} data-test-id={this.props['data-test-id']}>
                <label
                    className={labelClasses}
                    htmlFor={this.props.htmlId}
                    id={this.props.htmlId + 'label'}
                    tabIndex={this.props.tabindex === undefined ? undefined : -1}
                >
                    <span>{this.props.label}</span>
                </label>
                <div className="sd-input__input-container">{this.props.children}</div>
                {this.props.maxLength && (
                    <div className="sd-input__char-count">
                        {this.props.value?.toString().length} / {this.props.maxLength}
                    </div>
                )}
                <div className="sd-input__message-box">
                    {this.props.info && !this.props.invalid && <div className="sd-input__hint">{this.props.info}</div>}
                    {this.props.invalid && (
                        // The id lets the input point at its error with aria-describedby.
                        <div className="sd-input__message" id={this.props.htmlId + 'message'}>
                            {this.props.error}
                        </div>
                    )}
                </div>
            </div>
        );
    }
}

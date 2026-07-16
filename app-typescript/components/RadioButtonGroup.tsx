import * as React from 'react';
import classNames from 'classnames';
import nextId from 'react-id-generator';
import {FormLabel} from './Form/FormLabel';
import {SegmentedRadioGroup} from './Segmented/SegmentedRadioGroup';

interface IOption {
    label: string;
    value: string;
    icon?: string; // legacy icon font (to be deprecated); kept for existing consumers
    iconV2?: string; // sprite icon (IconV2), used by the segmented variant
    labelHidden?: boolean;
    disabled?: boolean;
}

interface IProps {
    value: string;
    onChange(nextValue: string): void;
    variant?: 'default' | 'segmented'; // defaults to 'default'
    disabled?: boolean;
    group?: {
        orientation?: 'horizontal' | 'vertical'; // defaults to 'horizontal'
        grid?: boolean;
        align?: 'start' | 'end' | 'center' | 'inline'; // defaults to 'left'
        padded?: boolean; // adds predefined space to the side based on the alignment and orientation.
        groupLabel?: string;
        groupLabelledBy?: string;
    };
    options: Array<IOption>;
    required?: boolean;
    tabindex?: number;
    'data-test-id'?: string;
}

export type {IOption as IRadioButtonGroupOption};

export class RadioButtonGroup extends React.Component<IProps> {
    htmlId = nextId();

    constructor(props: IProps) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(item: any) {
        if (this.props.disabled !== true && item.disabled !== true) {
            this.props.onChange(item.value);
        }
    }

    render() {
        if (this.props.variant === 'segmented') {
            return (
                <SegmentedRadioGroup
                    htmlId={this.htmlId}
                    value={this.props.value}
                    options={this.props.options}
                    disabled={this.props.disabled}
                    required={this.props.required}
                    tabindex={this.props.tabindex}
                    groupLabel={this.props.group?.groupLabel}
                    groupLabelledBy={this.props.group?.groupLabelledBy}
                    data-test-id={this.props['data-test-id']}
                    onChange={this.props.onChange}
                />
            );
        }

        let classes = classNames('sd-check-button__group', {
            [`sd-check-button__group--${this.props.group?.align}`]: this.props.group?.align,
            [`sd-check-button__group--start`]: !this.props.group?.grid && this.props.group?.align === undefined,
            [`sd-check-button__group--vertical`]: this.props.group?.orientation === 'vertical',
            [`sd-check-button__group--grid`]: this.props.group?.grid,
            [`sd-check-button__group--padded`]: this.props.group?.padded === true,
        });

        const selectedOption =
            this.props.value == null ? undefined : this.props.options.find(({value}) => value === this.props.value);

        return (
            <React.Fragment>
                {!this.props.group?.groupLabel ? (
                    <div
                        role="radiogroup"
                        className={classes}
                        aria-labelledby={this.props.group?.groupLabelledBy}
                        data-test-id={this.props['data-test-id']}
                        data-test-value={selectedOption == null ? undefined : selectedOption.label}
                    >
                        {this.props.options.map((item: any, index: number) => (
                            <span
                                className="sd-check-button sd-check-button--native"
                                key={index}
                                tabIndex={this.props.tabindex === undefined ? undefined : -1}
                            >
                                <input
                                    type="radio"
                                    className="sd-check-button__input"
                                    id={this.htmlId + index}
                                    tabIndex={this.props.tabindex}
                                    name={this.htmlId}
                                    onChange={() => this.handleChange(item)}
                                    disabled={this.props.disabled || item.disabled}
                                    required={this.props.required}
                                    checked={item.value === this.props.value}
                                />
                                <label
                                    className="sd-check-button__text-label"
                                    htmlFor={this.htmlId + index}
                                    aria-label={item.labelHidden ? item.label : undefined}
                                    data-test-id="item"
                                    data-test-value={item.label}
                                >
                                    {item.icon ? <i className={`icon-${item.icon}`} aria-hidden="true" /> : null}
                                    {!item.labelHidden || !item.icon ? (
                                        <span className="sd-check-button__text-label-inner">{item.label}</span>
                                    ) : null}
                                </label>
                            </span>
                        ))}
                    </div>
                ) : null}
                {this.props.group?.groupLabel ? (
                    <div
                        className="sd-check-button__group-wrapper"
                        data-test-id={this.props['data-test-id']}
                        data-test-value={selectedOption == null ? undefined : selectedOption.label}
                    >
                        <FormLabel forId={this.htmlId + 'group'} text={this.props.group.groupLabel} />
                        <div role="radiogroup" id={this.htmlId + 'group'} className={classes}>
                            {this.props.options.map((item: any, index: number) => (
                                <span className="sd-check-button sd-check-button--native" key={index} tabIndex={-1}>
                                    <input
                                        type="radio"
                                        className="sd-check-button__input"
                                        id={this.htmlId + index}
                                        tabIndex={0}
                                        name={this.htmlId}
                                        onChange={() => this.handleChange(item)}
                                        disabled={this.props.disabled || item.disabled}
                                        required={this.props.required}
                                        checked={item.value === this.props.value}
                                    />
                                    <label
                                        className="sd-check-button__text-label"
                                        htmlFor={this.htmlId + index}
                                        aria-label={item.labelHidden ? item.label : undefined}
                                    >
                                        {item.icon ? <i className={`icon-${item.icon}`} aria-hidden="true" /> : null}
                                        {!item.labelHidden || !item.icon ? (
                                            <span className="sd-check-button__text-label-inner">{item.label}</span>
                                        ) : null}
                                    </label>
                                </span>
                            ))}
                        </div>
                    </div>
                ) : null}
            </React.Fragment>
        );
    }
}

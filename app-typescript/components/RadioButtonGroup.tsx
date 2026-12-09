import * as React from 'react';
import classNames from 'classnames';
import nextId from 'react-id-generator';
import {FormLabel} from './Form/FormLabel';
import {Icon} from './Icon';
import {IconV2} from './IconV2';
import {SegmentedRadioGroup} from './Segmented/SegmentedRadioGroup';
import {Tooltip} from './Tooltip';

interface IOption {
    label: string;
    value: string;
    icon?: string; // legacy name, resolved against the sprite and falling back to the icon font
    iconV2?: string; // sprite icon (IconV2)
    labelHidden?: boolean;
    disabled?: boolean;
}

interface IProps {
    value: string;
    onChange(nextValue: string): void;
    variant?: 'default' | 'segmented'; // defaults to 'default'
    disabled?: boolean;
    /**
     * Shows the value at full contrast but doesn't let it change. Unlike `disabled`, the control
     * can still be focused and is announced as read-only.
     */
    readOnly?: boolean;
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
        if (this.props.disabled !== true && this.props.readOnly !== true && item.disabled !== true) {
            this.props.onChange(item.value);
        }
    }

    renderOption(item: IOption, index: number, tabindex: number | undefined, testAttributes: boolean) {
        const hasIcon = item.icon != null || item.iconV2 != null;

        // The text is there for screen readers only, so sighted users need it on hover instead.
        const iconOnly = item.labelHidden === true && hasIcon;

        // `Icon` resolves the legacy name against the sprite and renders the icon font only for
        // the names it has no symbol for.
        const icon = (() => {
            if (item.iconV2 != null) {
                return <IconV2 name={item.iconV2} />;
            }

            if (item.icon != null) {
                return <Icon name={item.icon} ariaHidden={true} />;
            }

            return null;
        })();

        const option = (
            <span
                className={classNames('sd-check-button', 'sd-check-button--native', {
                    'sd-check-button--readonly': this.props.readOnly,
                })}
                key={index}
                tabIndex={tabindex === undefined ? undefined : -1}
            >
                <input
                    type="radio"
                    className="sd-check-button__input"
                    id={`${this.htmlId}-${index}`}
                    tabIndex={tabindex}
                    name={this.htmlId}
                    onChange={() => this.handleChange(item)}
                    // a native radio ignores `readonly`; this cancels clicks and arrow keys
                    onClick={this.props.readOnly ? (event) => event.preventDefault() : undefined}
                    disabled={this.props.disabled || item.disabled}
                    required={this.props.required}
                    checked={item.value === this.props.value}
                />
                <label
                    className="sd-check-button__text-label"
                    htmlFor={`${this.htmlId}-${index}`}
                    aria-label={item.labelHidden ? item.label : undefined}
                    data-test-id={testAttributes ? 'item' : undefined}
                    data-test-value={testAttributes ? item.label : undefined}
                >
                    {icon}
                    {!item.labelHidden || !hasIcon ? (
                        <span className="sd-check-button__text-label-inner">{item.label}</span>
                    ) : null}
                </label>
            </span>
        );

        if (iconOnly) {
            return (
                <Tooltip text={item.label} key={index}>
                    {option}
                </Tooltip>
            );
        }

        return option;
    }

    render() {
        if (this.props.variant === 'segmented') {
            return (
                <SegmentedRadioGroup
                    htmlId={this.htmlId}
                    value={this.props.value}
                    options={this.props.options}
                    disabled={this.props.disabled}
                    readOnly={this.props.readOnly}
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
                        aria-readonly={this.props.readOnly}
                        data-test-id={this.props['data-test-id']}
                        data-test-value={selectedOption == null ? undefined : selectedOption.label}
                    >
                        {this.props.options.map((item, index) =>
                            this.renderOption(item, index, this.props.tabindex, true),
                        )}
                    </div>
                ) : null}
                {this.props.group?.groupLabel ? (
                    <div
                        className="sd-check-button__group-wrapper"
                        data-test-id={this.props['data-test-id']}
                        data-test-value={selectedOption == null ? undefined : selectedOption.label}
                    >
                        <FormLabel forId={this.htmlId + 'group'} text={this.props.group.groupLabel} />
                        <div
                            role="radiogroup"
                            id={this.htmlId + 'group'}
                            className={classes}
                            aria-readonly={this.props.readOnly}
                        >
                            {this.props.options.map((item, index) => this.renderOption(item, index, 0, false))}
                        </div>
                    </div>
                ) : null}
            </React.Fragment>
        );
    }
}

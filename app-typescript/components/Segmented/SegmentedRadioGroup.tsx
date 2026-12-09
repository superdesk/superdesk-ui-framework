import * as React from 'react';
import classNames from 'classnames';
import {FormLabel} from '../Form/FormLabel';
import {Icon} from '../Icon';
import {IconV2} from '../IconV2';
import {Tooltip} from '../Tooltip';
import {SegmentedIndicator, useSegmentedIndicator} from './SegmentedIndicator';

interface ISegmentedOption {
    label: string;
    value: string;
    icon?: string; // legacy name, resolved against the sprite and falling back to the icon font
    iconV2?: string; // sprite icon (IconV2)
    labelHidden?: boolean;
    disabled?: boolean;
}

interface IProps {
    htmlId: string;
    value: string;
    options: Array<ISegmentedOption>;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    tabindex?: number;
    groupLabel?: string;
    groupLabelledBy?: string;
    'data-test-id'?: string;
    onChange(nextValue: string): void;
}

export function SegmentedRadioGroup(props: IProps) {
    const {listRef, indicatorRef} = useSegmentedIndicator(props.value, props.options.length);

    function handleChange(item: ISegmentedOption) {
        if (props.disabled !== true && props.readOnly !== true && item.disabled !== true) {
            props.onChange(item.value);
        }
    }

    const selectedOption = props.value == null ? undefined : props.options.find(({value}) => value === props.value);

    const list = (
        <div
            role="radiogroup"
            ref={listRef}
            className="sd-segmented-control__list"
            id={props.groupLabel != null ? props.htmlId + 'group' : undefined}
            aria-labelledby={props.groupLabelledBy}
            aria-readonly={props.readOnly}
        >
            <SegmentedIndicator ref={indicatorRef} />
            {props.options.map((item, index) => {
                const isActive = item.value === props.value;
                const showLabel = !item.labelHidden || (!item.icon && !item.iconV2);

                const option = (
                    <span className="sd-segmented-control__item-wrap" key={index}>
                        <input
                            type="radio"
                            className="sd-segmented-control__input"
                            id={`${props.htmlId}-${index}`}
                            tabIndex={props.tabindex}
                            name={props.htmlId}
                            onChange={() => handleChange(item)}
                            // a native radio ignores `readonly`; this cancels clicks and arrow keys
                            onClick={props.readOnly ? (event) => event.preventDefault() : undefined}
                            disabled={props.disabled || item.disabled}
                            required={props.required}
                            checked={isActive}
                        />
                        <label
                            className="sd-segmented-control__item"
                            htmlFor={`${props.htmlId}-${index}`}
                            data-segmented-item
                            data-segmented-active={isActive ? 'true' : 'false'}
                            aria-label={item.labelHidden ? item.label : undefined}
                            data-test-id="item"
                            data-test-value={item.label}
                        >
                            {item.iconV2 != null ? (
                                <IconV2 name={item.iconV2} className="sd-segmented-control__item-icon" />
                            ) : item.icon != null ? (
                                <Icon name={item.icon} className="sd-segmented-control__item-icon" ariaHidden={true} />
                            ) : null}
                            {showLabel ? <span className="sd-segmented-control__item-label">{item.label}</span> : null}
                        </label>
                    </span>
                );

                // The text is there for screen readers only, so sighted users need it on hover instead.
                return showLabel ? (
                    option
                ) : (
                    <Tooltip text={item.label} key={index}>
                        {option}
                    </Tooltip>
                );
            })}
        </div>
    );

    const rootClasses = classNames('sd-segmented-control', 'sd-segmented-control--radio-button-group', {
        'sd-segmented-control--readonly': props.readOnly,
    });

    return (
        <div
            className={rootClasses}
            data-test-id={props['data-test-id']}
            data-test-value={selectedOption == null ? undefined : selectedOption.label}
        >
            {props.groupLabel != null ? <FormLabel forId={props.htmlId + 'group'} text={props.groupLabel} /> : null}
            {list}
        </div>
    );
}

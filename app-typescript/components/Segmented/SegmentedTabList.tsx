import * as React from 'react';
import classNames from 'classnames';
import {IconV2} from '../IconV2';
import {SegmentedIndicator, useSegmentedIndicator} from './SegmentedIndicator';

interface ISegmentedTab {
    label: string;
    iconV2?: string;
}

interface IProps {
    tabs: Array<ISegmentedTab>;
    activeIndex: number;
    size?: 'normal' | 'large' | 'small';
    theme?: 'light' | 'dark';
    ariaLabel?: string;
    'data-test-id'?: string;
    onSelect(index: number): void;
}

export function SegmentedTabList(props: IProps) {
    const {listRef, indicatorRef} = useSegmentedIndicator(props.activeIndex, props.tabs.length);

    const classes = classNames('sd-segmented-control', 'sd-segmented-control--tablist', {
        [`sd-segmented-control--${props.size}`]: props.size != null && props.size !== 'normal',
        'sd-segmented-control--ui-dark': props.theme === 'dark',
    });

    return (
        <div className={classes} data-test-id={props['data-test-id']}>
            <div
                className="sd-segmented-control__list"
                ref={listRef}
                role="tablist"
                aria-label={props.ariaLabel ?? 'tabs'}
            >
                <SegmentedIndicator ref={indicatorRef} />
                {props.tabs.map((tab, index) => {
                    const isActive = index === props.activeIndex;

                    return (
                        <button
                            key={index}
                            type="button"
                            role="tab"
                            aria-selected={isActive ? 'true' : 'false'}
                            className="sd-segmented-control__item"
                            data-segmented-item
                            data-segmented-active={isActive ? 'true' : 'false'}
                            data-test-id="item"
                            data-test-value={tab.label}
                            onClick={() => props.onSelect(index)}
                        >
                            {tab.iconV2 != null ? (
                                <IconV2 name={tab.iconV2} className="sd-segmented-control__item-icon" />
                            ) : null}
                            <span className="sd-segmented-control__item-label">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

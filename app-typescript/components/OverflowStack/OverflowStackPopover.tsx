import * as React from 'react';
import {renderHiddenItemDefault} from './utils';
import type {IPropsOverflowStack} from './OverflowStack';

interface IPopoverContentProps<T> {
    max: number;
    closePopup(): void;
    showOnlyHiddenInPopover: boolean;
    propsRef: {current: IPropsOverflowStack<T> | null};
    'data-test-id'?: string;
}

export class OverflowStackPopover<T> extends React.Component<IPopoverContentProps<T>> {
    render() {
        const {propsRef, max, showOnlyHiddenInPopover, closePopup} = this.props;
        const props = propsRef.current;

        if (props == null) {
            return null;
        }

        const itemsToShow = showOnlyHiddenInPopover ? props.items.slice(max) : props.items;
        const testId = this.props['data-test-id'];

        if (props.type === 'data') {
            /**
             * Widened so `renderVisibleItem`, which takes no `closePopup`, can stand in for
             * `renderHiddenItem` without the extra argument becoming a type error.
             */
            const renderFn: (data: T, index: number, close: () => void) => React.ReactNode =
                props.renderHiddenItem ?? props.renderVisibleItem;

            return (
                <div className="overflow-stack__popover" data-test-id={testId}>
                    {itemsToShow.map((data, index) => (
                        <div key={index} className="overflow-stack__popover-item">
                            {renderFn(data as T, showOnlyHiddenInPopover ? index + max : index, closePopup)}
                        </div>
                    ))}
                </div>
            );
        } else {
            const renderFn = props.renderPopoverItem ?? renderHiddenItemDefault;

            return (
                <div className="overflow-stack__popover" data-test-id={testId}>
                    {itemsToShow.map((item, index) =>
                        renderFn(item, showOnlyHiddenInPopover ? index + max : index, closePopup),
                    )}
                </div>
            );
        }
    }
}

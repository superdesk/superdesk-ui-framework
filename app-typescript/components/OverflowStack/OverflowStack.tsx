import * as React from 'react';
import classNames from 'classnames';
import debounce from 'lodash/debounce';
import {WithPopover} from '../WithPopover';
import {HeadlessButton} from '../HeadlessButton';
import {IconButton} from '../IconButton';
import {OverflowStackPopover} from './OverflowStackPopover';
import {defaultIndicator} from './utils';

interface IPropsOverflowStackBase {
    /**
     * Default: {type: `fixed`, max: 4}
     */
    overflow?:
        | {
              type: 'fixed';
              max?: number | 'show-all';
          }
        | {
              type: 'auto';
          };

    /**
     * Defaults to `compact`
     */
    gap?: 'compact' | 'loose' | 'none';

    /**
     * Where the items sit when the stack is wider than they are — which `auto` overflow always
     * is, since it fills its container in order to measure it. Defaults to `start`.
     */
    align?: 'start' | 'end' | 'center';

    /**
     * When `true`, items will have negative margin and expand on hover
     */
    overlap?: boolean;

    showOnlyHiddenInPopover?: boolean;

    /**
     * Defaults to `count`
     * `count`: Shows "+N" with the number of hidden items
     * `dots`: Shows a three dots icon without the count
     */
    indicatorStyle?: 'count' | 'dots';

    /**
     * Icon for the `dots` indicator. Defaults to `dots`.
     */
    indicatorIcon?: string;

    renderIndicator?: (count: number) => React.ReactNode;
    onIndicatorClick?: () => void;

    /**
     * Defaults to `full`
     * Border radius for the indicator button
     */
    indicatorRadius?: 'x-small' | 'small' | 'medium' | 'full';

    containerClassName?: string;

    /**
     * Set on the container. The indicator and the popover derive their own from it,
     * suffixed `--indicator` and `--popover`, so both stay reachable once the popover
     * is portalled out of the container.
     */
    'data-test-id'?: string;
}

interface IPropsOverflowStackSimple extends IPropsOverflowStackBase {
    type: 'simple';
    items: Array<React.ReactNode>;

    /**
     * Custom render function for items in the popover.
     * Useful if you just want to wrap children, but still keep everything else default.
     * If not provided, items will be rendered as-is.
     *
     * `closePopup` is passed so action-shaped items can dismiss the popover when picked.
     * Items that toggle state (checkboxes and the like) simply ignore it and the popover
     * stays open.
     */
    renderPopoverItem?: (item: React.ReactNode, index: number, closePopup: () => void) => React.ReactNode;
}

interface IPropsOverflowStackData<T> extends IPropsOverflowStackBase {
    type: 'data';
    items: Array<T>;

    renderVisibleItem: (data: T, index: number) => React.ReactNode;

    /**
     * If not provided, `renderVisibleItem` will be used.
     *
     * `closePopup` is passed so action-shaped items can dismiss the popover when picked.
     * Items that toggle state (checkboxes and the like) simply ignore it and the popover
     * stays open.
     */
    renderHiddenItem?: (data: T, index: number, closePopup: () => void) => React.ReactNode;
}

export type IPropsOverflowStack<T> = IPropsOverflowStackSimple | IPropsOverflowStackData<T>;

interface IStateOverflowStack {
    /**
     * Number of visible items when using auto overflow
     */
    visibleCount: number;
}

export class OverflowStack<T> extends React.PureComponent<IPropsOverflowStack<T>, IStateOverflowStack> {
    private containerRef = React.createRef<HTMLDivElement>();
    private itemRefs: Array<React.RefObject<HTMLDivElement>> = [];
    private indicatorRef = React.createRef<HTMLDivElement>();
    private resizeObserver: ResizeObserver | null = null;
    private popoverContentRef = React.createRef<OverflowStackPopover<T>>();

    /**
     * Use a ref to avoid closure when passing props.
     */
    private currentPropsRef: {current: IPropsOverflowStack<T> | null} = {current: null};

    /**
     * Debounced calculation to avoid excessive updates during resize
     */
    private debouncedCalculate = debounce(() => {
        this.calculateVisibleItems();
    }, 50);

    constructor(props: IPropsOverflowStack<T>) {
        super(props);
        const itemCount = this.getItemCount(props);
        this.state = {
            visibleCount: itemCount,
        };

        this.itemRefs = Array.from({length: itemCount}, () => React.createRef<HTMLDivElement>());
        this.currentPropsRef.current = props;
    }

    private getItemCount(props: IPropsOverflowStack<T>): number {
        if (props.type === 'data') {
            return props.items.length;
        }

        return props.items?.length ?? 0;
    }

    componentDidMount() {
        if (this.props.overflow?.type === 'auto') {
            this.setupResizeObserver();

            requestAnimationFrame(() => {
                this.calculateVisibleItems();
            });
        }
    }

    componentDidUpdate(prevProps: IPropsOverflowStack<T>) {
        // Update the props ref for the popover
        this.currentPropsRef.current = this.props;
        this.popoverContentRef.current?.forceUpdate?.();

        const isAutoMode = this.props.overflow?.type === 'auto';

        if (prevProps.overflow !== this.props.overflow) {
            if (isAutoMode) {
                this.setupResizeObserver();
            } else {
                this.cleanupResizeObserver();
            }
        }

        if (isAutoMode) {
            const prevItemCount = this.getItemCount(prevProps);
            const currentItemCount = this.getItemCount(this.props);

            if (prevItemCount !== currentItemCount) {
                // Recreate refs if item count changed
                this.itemRefs = Array.from({length: currentItemCount}, () => React.createRef<HTMLDivElement>());

                this.setState({visibleCount: currentItemCount}, () => {
                    requestAnimationFrame(() => this.calculateVisibleItems());
                });
            } else {
                requestAnimationFrame(() => this.calculateVisibleItems());
            }
        }
    }

    componentWillUnmount() {
        this.cleanupResizeObserver();
        this.debouncedCalculate.cancel();
    }

    private setupResizeObserver() {
        if (this.resizeObserver) {
            return;
        }

        this.resizeObserver = new ResizeObserver(() => {
            this.debouncedCalculate();
        });

        if (this.containerRef.current) {
            this.resizeObserver.observe(this.containerRef.current);
        }
    }

    private cleanupResizeObserver() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
        }
    }

    /**
     * Read back from the DOM rather than mirrored from the SCSS: the spacing comes from
     * `--gap-*` tokens, and a hardcoded copy here would silently drift the moment one changes.
     */
    private getGapSize(): number {
        const container = this.containerRef.current;

        if (container == null) {
            return 0;
        }

        // Overlapping items are pulled together by a negative margin, not by `gap`.
        // The first item has none, so measure the second.
        if (this.props.overlap === true) {
            const overlappingItem = this.itemRefs[1]?.current;

            if (overlappingItem == null) {
                return 0;
            }

            const margin = parseFloat(window.getComputedStyle(overlappingItem).marginInlineStart);

            return Number.isNaN(margin) ? 0 : margin;
        }

        const columnGap = parseFloat(window.getComputedStyle(container).columnGap);

        return Number.isNaN(columnGap) ? 0 : columnGap;
    }

    /**
     * Natural width of every item, or `null` while any of them is still unmeasurable.
     *
     * Hidden items keep their intrinsic width because `--measuring` takes them out of flow
     * rather than out of the DOM, so this reads the same whatever is currently on screen.
     */
    private getItemWidths(): Array<number> | null {
        const widths: Array<number> = [];

        for (const ref of this.itemRefs) {
            const width = ref.current?.offsetWidth ?? 0;

            if (width === 0) {
                return null;
            }

            widths.push(width);
        }

        return widths;
    }

    private setVisibleCount(visibleCount: number) {
        if (this.state.visibleCount !== visibleCount) {
            this.setState({visibleCount});
        }
    }

    private calculateVisibleItems() {
        if (this.containerRef.current == null || this.props.overflow?.type !== 'auto') {
            return;
        }

        const containerWidth = this.containerRef.current.offsetWidth;
        const itemWidths = this.getItemWidths();

        // Not measurable right now — a container collapsed mid-resize, or items not yet laid out.
        // Hold the last answer rather than deciding from a zero: a resize can report the collapse
        // and the new size as separate observations, and writing "show everything" on the first
        // one sticks if the second never comes.
        if (containerWidth === 0 || itemWidths == null) {
            return;
        }

        const gap = this.getGapSize();
        const widthOfFirst = (count: number) =>
            itemWidths.slice(0, count).reduce((total, width, i) => total + width + (i > 0 ? gap : 0), 0);

        // Whether everything fits has to be asked first, against the undiminished width.
        // Reserving room for an indicator before knowing one is needed is what made a stack
        // that exactly fits give up items it had space for.
        if (widthOfFirst(itemWidths.length) <= containerWidth) {
            this.setVisibleCount(itemWidths.length);

            return;
        }

        // Something has to move into the popover, so the indicator takes up room as well.
        // It stays mounted in auto mode, so this is a measured width rather than a guess.
        const indicatorWidth = this.indicatorRef.current?.offsetWidth ?? 0;
        const available = containerWidth - indicatorWidth - gap;

        let visibleCount = 0;

        while (visibleCount < itemWidths.length && widthOfFirst(visibleCount + 1) <= available) {
            visibleCount++;
        }

        // Zero is left as zero: where not even one item fits beside the indicator, an indicator
        // on its own is honest, and forcing one out would overflow the container.
        this.setVisibleCount(visibleCount);
    }

    render() {
        const {
            gap = 'compact',
            align = 'start',
            overlap = false,
            overflow = {
                type: 'fixed',
                max: 4,
            },
            showOnlyHiddenInPopover = false,
            indicatorStyle = 'count',
            indicatorIcon = 'dots',
            renderIndicator,
            onIndicatorClick,
            indicatorRadius = 'full',
            containerClassName: className,
            'data-test-id': testId,
        } = this.props;

        const itemCount = this.getItemCount(this.props);

        let max: number;

        if (overflow.type === 'auto') {
            max = this.state.visibleCount;
        } else if (overflow.max === 'show-all') {
            max = itemCount;
        } else {
            max = overflow.max ?? 4;
        }

        const itemsOverLimit = itemCount - max;

        const renderVisibleItems = () => {
            const renderItemWrapper = (content: React.ReactNode, index: number) => {
                const isVisible = index < max;

                return (
                    <div
                        key={index}
                        ref={overflow.type === 'auto' ? this.itemRefs[index] : undefined}
                        className={classNames('overflow-stack__item', {
                            'overflow-stack__item--measuring': overflow.type === 'auto' && !isVisible,
                        })}
                    >
                        {content}
                    </div>
                );
            };

            const {props} = this;

            if (props.type === 'data') {
                const itemsToRender = overflow.type === 'auto' ? props.items : props.items.slice(0, max);

                return itemsToRender.map((data, index) =>
                    renderItemWrapper(props.renderVisibleItem(data, index), index),
                );
            } else {
                const itemsToRender = overflow.type === 'auto' ? props.items : props.items.slice(0, max);

                return itemsToRender.map((item, index) => renderItemWrapper(item, index));
            }
        };

        const ariaLabel = showOnlyHiddenInPopover
            ? `Show ${itemsOverLimit} hidden items`
            : `Show ${itemsOverLimit} more items`;

        const renderIndicatorButton = (onToggle: (ref: HTMLElement) => void) => {
            const handleClick = (e: React.MouseEvent<HTMLElement>) => {
                e.stopPropagation();

                if (onIndicatorClick == null) {
                    onToggle(e.currentTarget);
                } else {
                    onIndicatorClick();
                }
            };

            let indicator: React.ReactNode;

            if (indicatorStyle === 'dots') {
                indicator = (
                    <IconButton
                        size="small"
                        icon={indicatorIcon}
                        ariaValue={ariaLabel}
                        onClick={handleClick}
                        data-test-id={testId == null ? undefined : `${testId}--indicator`}
                    />
                );
            } else {
                const content = renderIndicator?.(itemsOverLimit) ?? defaultIndicator(itemsOverLimit);

                indicator = (
                    <HeadlessButton
                        radius={indicatorRadius}
                        onClick={handleClick}
                        ariaLabel={ariaLabel}
                        tooltip={ariaLabel}
                        data-test-id={testId == null ? undefined : `${testId}--indicator`}
                    >
                        {content}
                    </HeadlessButton>
                );
            }

            // Auto mode keeps the indicator mounted even when nothing overflows, so its width is
            // always measured rather than guessed. `--measuring` takes the unused one out of flow,
            // out of sight and out of the accessibility tree.
            if (overflow.type === 'auto') {
                return (
                    <div
                        ref={this.indicatorRef}
                        className={classNames('overflow-stack__indicator-measure', {
                            'overflow-stack__item--measuring': itemsOverLimit <= 0,
                        })}
                    >
                        {indicator}
                    </div>
                );
            }

            return indicator;
        };

        const classes = classNames(
            'overflow-stack',
            {
                'overflow-stack--overlap': overlap,
                'overflow-stack--auto': overflow.type === 'auto',
                [`overflow-stack--gap-${gap}`]: !overlap,
                [`overflow-stack--align-${align}`]: align !== 'start',
            },
            className,
        );

        return (
            <WithPopover
                component={({closePopup}) => (
                    <OverflowStackPopover
                        ref={this.popoverContentRef}
                        propsRef={this.currentPropsRef}
                        max={max}
                        showOnlyHiddenInPopover={showOnlyHiddenInPopover}
                        closePopup={closePopup}
                        data-test-id={testId == null ? undefined : `${testId}--popover`}
                    />
                )}
            >
                {(onToggle) => {
                    const stackContent = (
                        <div ref={this.containerRef} className={classes} role="group" data-test-id={testId}>
                            {renderVisibleItems()}
                            {(itemsOverLimit > 0 || overflow.type === 'auto') && renderIndicatorButton(onToggle)}
                        </div>
                    );

                    if (overflow.type === 'auto') {
                        return <div className="overflow-stack__auto-wrapper">{stackContent}</div>;
                    }

                    return stackContent;
                }}
            </WithPopover>
        );
    }
}

import * as React from 'react';

/**
 * Measures the active item of a segmented RadioButtonGroup or TabList and writes its rectangle to
 * CSS custom properties on the indicator, so the sliding animation is a CSS transition.
 *
 * Physical coordinates are deliberate: the offset from the container's left/top edge is already
 * correct in both LTR and RTL.
 */
export function useSegmentedIndicator(activeKey: string | number, itemCount: number) {
    const listRef = React.useRef<HTMLDivElement>(null);
    const indicatorRef = React.useRef<HTMLSpanElement>(null);
    const isFirstMeasure = React.useRef(true);

    const measure = React.useCallback(() => {
        const list = listRef.current;
        const indicator = indicatorRef.current;

        if (list == null || indicator == null) {
            return;
        }

        const active = list.querySelector<HTMLElement>('[data-segmented-item][data-segmented-active="true"]');

        if (active == null) {
            indicator.style.setProperty('--segmented-active-opacity', '0');

            return;
        }

        // Suppress the transition on the first measurement, or the indicator animates in from 0x0.
        // Reading the rects below forces a style flush, so useLayoutEffect alone does not prevent it.
        const suppressTransition = isFirstMeasure.current;

        if (suppressTransition) {
            indicator.style.transition = 'none';
        }

        const listRect = list.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();

        indicator.style.setProperty(
            '--segmented-active-left',
            `${activeRect.left - listRect.left + list.scrollLeft}px`,
        );
        indicator.style.setProperty('--segmented-active-top', `${activeRect.top - listRect.top + list.scrollTop}px`);
        indicator.style.setProperty('--segmented-active-width', `${activeRect.width}px`);
        indicator.style.setProperty('--segmented-active-height', `${activeRect.height}px`);
        indicator.style.setProperty('--segmented-active-opacity', '1');

        if (suppressTransition) {
            // Force the new geometry to be adopted before restoring the
            // transition, so the first paint is already in position and later
            // selection changes still animate.
            indicator.getBoundingClientRect();
            indicator.style.transition = '';
            isFirstMeasure.current = false;
        }
    }, []);

    // Before paint, so the indicator never lags the active segment.
    React.useLayoutEffect(() => {
        measure();
    }, [measure, activeKey, itemCount]);

    // Catches async layout changes: font load, container resize, translated label lengths.
    React.useEffect(() => {
        const list = listRef.current;

        if (list == null || typeof ResizeObserver === 'undefined') {
            return;
        }

        const observer = new ResizeObserver(() => measure());

        observer.observe(list);
        list.querySelectorAll('[data-segmented-item]').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [measure, itemCount]);

    return {listRef, indicatorRef};
}

/** The raised surface behind the active segment. Decorative. */
export const SegmentedIndicator = React.forwardRef<HTMLSpanElement>((_props, ref) => (
    <span ref={ref} className="sd-segmented-control__indicator" aria-hidden="true" />
));

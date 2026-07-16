import * as React from 'react';

/**
 * Shared measurement logic for the "segmented" variant used by both
 * RadioButtonGroup and TabList.
 *
 * The active item's rectangle is measured relative to the list container and
 * exposed as CSS custom properties on the indicator element, so the sliding
 * animation is pure CSS (a `transition` in SCSS) rather than JS-driven.
 *
 * Physical geometry is used deliberately here: `getBoundingClientRect()` returns
 * physical coordinates, and the offset from the container's physical left/top
 * edge is already correct in both LTR and RTL, so a physical `translate()` in
 * SCSS positions the indicator correctly regardless of writing direction.
 *
 * The CSS variables are set imperatively on a ref (never as a static JSX `style`
 * object) so no design values live in the markup — SCSS consumes these
 * runtime-measured values.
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

        // On the first measurement the indicator has no meaningful previous
        // geometry, so the transition is suppressed — otherwise it animates in
        // from 0x0 on mount. Reading the rects below forces a style flush, which
        // is what gives the transition a zero "before-change" style to animate
        // from, so useLayoutEffect alone does not prevent this.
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

    // Re-measure synchronously before paint whenever the selection or the number
    // of items changes, so the indicator never lags the active segment.
    React.useLayoutEffect(() => {
        measure();
    }, [measure, activeKey, itemCount]);

    // Keep the indicator in sync with async layout changes (font load, container
    // resize, label length changes from i18n) for as long as the variant is used.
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

/**
 * Presentational indicator element (the raised/white active segment surface).
 * Rendered only by the segmented variants; purely decorative.
 */
export const SegmentedIndicator = React.forwardRef<HTMLSpanElement>((_props, ref) => (
    <span ref={ref} className="sd-segmented-control__indicator" aria-hidden="true" />
));

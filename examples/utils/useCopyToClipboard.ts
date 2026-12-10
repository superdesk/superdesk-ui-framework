import * as React from 'react';

/**
 * Returns `[copiedValue, copy]`.
 *
 * `copiedValue` is the text most recently copied (null when the reset delay has elapsed).
 * Compare it against a key to highlight a specific item in multi-item UIs, or cast to
 * boolean for single-item UIs (`copied = copiedValue != null`).
 *
 * Cancels pending resets on rapid re-copy and clears the timeout on unmount.
 */
export function useCopyToClipboard(resetDelay = 1200): [string | null, (text: string) => Promise<void>] {
    const [copiedValue, setCopiedValue] = React.useState<string | null>(null);
    const timeoutRef = React.useRef<ReturnType<typeof window.setTimeout> | null>(null);

    React.useEffect(() => {
        return () => {
            if (timeoutRef.current != null) {
                window.clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const copy = React.useCallback(
        async (text: string) => {
            try {
                await navigator.clipboard.writeText(text);
                setCopiedValue(text);

                if (timeoutRef.current != null) {
                    window.clearTimeout(timeoutRef.current);
                }

                timeoutRef.current = window.setTimeout(() => {
                    setCopiedValue(null);
                    timeoutRef.current = null;
                }, resetDelay);
            } catch {
                setCopiedValue(null);
            }
        },
        [resetDelay],
    );

    return [copiedValue, copy];
}

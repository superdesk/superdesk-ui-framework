import * as React from 'react';

interface IProps {
    children?: React.ReactNode;
    ariaLabel?: string;
    'data-test-id'?: string;
}

/**
 * Scrolling conversation region.
 *
 * Follows new content only while the reader is already at the end — scrolling up to re-read
 * an earlier answer must not be undone by the next token arriving.
 */
export function AiAssistantThread(props: IProps) {
    const scrollRef = React.useRef<HTMLDivElement | null>(null);
    const stickToEnd = React.useRef(true);

    const handleScroll = React.useCallback(() => {
        const element = scrollRef.current;

        if (element == null) {
            return;
        }

        const distanceFromEnd = element.scrollHeight - element.scrollTop - element.clientHeight;

        stickToEnd.current = distanceFromEnd < 32;
    }, []);

    React.useLayoutEffect(() => {
        const element = scrollRef.current;

        if (element != null && stickToEnd.current) {
            element.scrollTop = element.scrollHeight;
        }
    });

    return (
        <div
            className="ai-assistant__thread"
            ref={scrollRef}
            onScroll={handleScroll}
            role="log"
            aria-label={props.ariaLabel ?? 'Conversation'}
            aria-live="polite"
            aria-relevant="additions"
            data-test-id={props['data-test-id']}
        >
            <div className="ai-assistant__thread-inner">{props.children}</div>
        </div>
    );
}

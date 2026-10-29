import * as React from 'react';
import ToastText from './ToastText';
import classNames from 'classnames';

export type MessageProp = React.ReactNode | string;

export type Position = 'top' | 'bottom' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

export type NotesType = 'default' | 'primary' | 'success' | 'warning' | 'alert' | 'highlight' | 'light';

export interface IMessageOptions {
    id: string;
    position: Position;
    message?: MessageProp;
    duration?: number | null;
    type?: NotesType;
    icon?: string;
    size?: 'fixed-s' | 'fixed-m' | 'fixed-l' | 'fixed-xl';
}

interface IProps extends IMessageOptions {
    closeElement(id: string, position: Position): void;
}

// entering: collapsed and hidden; opening: growing into the stack; open: settled; exiting: fading, then collapsing
type Phase = 'entering' | 'opening' | 'open' | 'exiting';

// Finishes a phase whose transition never reports an end: with reduced motion, or in a
// background tab, where the browser holds transitions back.
const TRANSITION_FALLBACK_MS = 1000;

export const ToastMessage = ({id, message, type, icon, size, duration, position, closeElement}: IProps) => {
    const [phase, setPhase] = React.useState<Phase>('entering');
    const [enter, setEnter] = React.useState(false);
    const removed = React.useRef(false);
    const slotRef = React.useRef<HTMLDivElement>(null);
    let timer: number;

    // Reading the layout makes the browser apply the collapsed styles first, so it has a
    // start point to animate from. Unlike waiting for a frame, this also works in a background tab.
    React.useLayoutEffect(() => {
        slotRef.current?.getBoundingClientRect();
        setPhase('opening');

        const fallback = window.setTimeout(() => {
            setPhase((current) => (current === 'opening' ? 'open' : current));
        }, TRANSITION_FALLBACK_MS);

        return () => clearTimeout(fallback);
    }, []);

    function remove() {
        if (!removed.current) {
            removed.current = true;
            closeElement(id, position);
        }
    }

    function onTransitionEnd(event: React.TransitionEvent<HTMLDivElement>) {
        if (event.target !== event.currentTarget || event.propertyName !== 'grid-template-rows') {
            return;
        }

        if (phase === 'opening') {
            setPhase('open');
        } else if (phase === 'exiting') {
            remove();
        }
    }

    if (typeof duration === 'number') {
        React.useEffect(() => {
            timer = window.setTimeout(() => {
                close();
            }, duration);
            return () => clearTimeout(timer);
        }, [enter]);
    }

    function onMouseEnter() {
        clearTimeout(timer);
    }

    function onMouseLeave() {
        setEnter(false);
    }

    function close() {
        setPhase('exiting');
        setTimeout(remove, TRANSITION_FALLBACK_MS);
    }

    const classes = classNames('sd-toast', {
        [`sd-toast--${type}`]: type,
        [`sd-toast--${size}`]: size,
    });

    return (
        <div ref={slotRef} className={`toast-slot toast-slot--${phase}`} onTransitionEnd={onTransitionEnd}>
            <div className="toast-slot__inner">
                <div
                    className={classes}
                    onMouseEnter={onMouseEnter}
                    onMouseLeave={onMouseLeave}
                    aria-live="assertive"
                    aria-atomic="true"
                >
                    <ToastText id={id} title={message} icon={icon} onClose={close} />
                </div>
            </div>
        </div>
    );
};

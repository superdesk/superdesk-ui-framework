import React from 'react';

/**
 * Annotations point at elements by CSS selector, searched in the whole document, since a dialog
 * renders outside the shot.
 * - `gap-x`: a band over the horizontal gap between two elements, as tall as they are.
 * - `gap-y`: a band over the vertical gap between two elements, at the start of the shot.
 * - `edge-h`: a line across the shot at the top or bottom of an element.
 * - `edge-v`: a line down the shot at the start of an element.
 * - `path`: a line down the start of each element in turn, stepping across between them.
 */
export type IAnnotation =
    | {kind: 'gap-x'; from: string; to: string}
    | {kind: 'gap-y'; from: string; to: string}
    | {kind: 'edge-h'; of: string; side: 'top' | 'bottom'}
    | {kind: 'edge-v'; of: string}
    | {kind: 'path'; of: Array<string>};

interface IProps {
    /** Width of the shot; a dialog shot fills the viewport instead. */
    size: 'form' | 'choice' | 'choice-wide' | 'dialog';
    annotations?: Array<IAnnotation>;
    /** Fades the lower part of the shot out. */
    fade?: boolean;
    children: React.ReactNode;
}

interface IBox {
    top: number;
    bottom: number;
    left: number;
    right: number;
}

// Annotation geometry, in CSS pixels.
const INSET = 8;
const BAND = 24;
const TICK = 48;

export const Shot = ({size, annotations = [], fade, children}: IProps) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const [marks, setMarks] = React.useState<Array<React.ReactNode>>([]);
    const [frame, setFrame] = React.useState({width: 0, height: 0});

    React.useEffect(() => {
        // Dialogs and fonts settle after the first paint.
        const timer = window.setTimeout(() => {
            const shot = ref.current;

            if (shot == null) {
                return;
            }

            const origin = shot.getBoundingClientRect();
            const box = (selector: string): IBox => {
                const element = document.querySelector(selector);

                if (element == null) {
                    throw new Error(`Annotation target not found: ${selector}`);
                }

                const rect = element.getBoundingClientRect();

                return {
                    top: rect.top - origin.top,
                    bottom: rect.bottom - origin.top,
                    left: rect.left - origin.left,
                    right: rect.right - origin.left,
                };
            };
            const width = origin.width;
            const height = origin.height;
            const next: Array<React.ReactNode> = [];

            annotations.forEach((annotation, i) => {
                if (annotation.kind === 'gap-x') {
                    const a = box(annotation.from);
                    const b = box(annotation.to);
                    const top = Math.min(a.top, b.top) - INSET;
                    const bottom = Math.max(a.bottom, b.bottom) + INSET;

                    next.push(
                        <g key={i}>
                            <rect
                                className="guideline-shot__band"
                                x={a.right}
                                y={top}
                                width={b.left - a.right}
                                height={bottom - top}
                            />
                            <line className="guideline-shot__line" x1={a.right} y1={top} x2={a.right} y2={bottom} />
                            <line className="guideline-shot__line" x1={b.left} y1={top} x2={b.left} y2={bottom} />
                        </g>,
                    );
                } else if (annotation.kind === 'gap-y') {
                    const a = box(annotation.from);
                    const b = box(annotation.to);

                    next.push(
                        <g key={i}>
                            <rect
                                className="guideline-shot__band"
                                x={INSET}
                                y={a.bottom}
                                width={BAND}
                                height={b.top - a.bottom}
                            />
                            <line
                                className="guideline-shot__line"
                                x1={0}
                                y1={a.bottom}
                                x2={INSET + TICK}
                                y2={a.bottom}
                            />
                            <line className="guideline-shot__line" x1={0} y1={b.top} x2={INSET + TICK} y2={b.top} />
                        </g>,
                    );
                } else if (annotation.kind === 'edge-h') {
                    const a = box(annotation.of);
                    const y = annotation.side === 'top' ? a.top : a.bottom;

                    next.push(<line key={i} className="guideline-shot__line" x1={0} y1={y} x2={width} y2={y} />);
                } else if (annotation.kind === 'edge-v') {
                    const a = box(annotation.of);

                    next.push(
                        <line
                            key={i}
                            className="guideline-shot__line"
                            x1={a.left}
                            y1={a.top}
                            x2={a.left}
                            y2={height - INSET}
                        />,
                    );
                } else {
                    const boxes = annotation.of.map(box);
                    const points: Array<string> = [];

                    boxes.forEach((b, j) => {
                        const next_ = boxes[j + 1];
                        const top = j === 0 ? b.top : (boxes[j - 1].bottom + b.top) / 2;
                        const bottom = next_ == null ? height - INSET : (b.bottom + next_.top) / 2;

                        points.push(`${b.left},${top}`, `${b.left},${bottom}`);
                    });

                    next.push(<polyline key={i} className="guideline-shot__line" points={points.join(' ')} />);
                }
            });

            setFrame({width, height});
            setMarks(next);
        }, 400);

        return () => window.clearTimeout(timer);
    }, []);

    return (
        <div ref={ref} className={`guideline-shot guideline-shot--${size}`} data-guideline-shot="">
            {children}
            {fade && <div className="guideline-shot__fade" />}
            {marks.length > 0 && (
                <svg className="guideline-shot__annotations" width={frame.width} height={frame.height}>
                    {marks}
                </svg>
            )}
        </div>
    );
};

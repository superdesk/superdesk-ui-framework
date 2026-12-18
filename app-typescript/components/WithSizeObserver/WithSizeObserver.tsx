import * as React from 'react';

interface ISize {
    width: number;
    height: number;
}

interface IProps {
    children: (props: ISize) => JSX.Element;
    style?: React.CSSProperties;
}

interface IState {
    dimensions: ISize | 'not-initialized';
}

/**
 * Higher order component for dynamically retrieving dimensions of any element.
 * It uses `ResizeObserver` to listen for updates and re-render children efficiently.
 */
export class WithSizeObserver extends React.PureComponent<IProps, IState> {
    private el: HTMLDivElement | null;
    private observerInstance?: ResizeObserver;
    private frame: number | null;

    constructor(props: IProps) {
        super(props);

        this.state = {
            dimensions: 'not-initialized',
        };

        this.el = null;
        this.frame = null;
    }

    componentDidMount() {
        this.observerInstance = new ResizeObserver((entries) => {
            const {width, height} = entries[0].contentRect;

            /**
             * Render on the next frame, not inside the callback. The inner element is absolutely
             * positioned, but its content still adds to an ancestor's scrollable overflow. While
             * the container animates, children rendered at the previous width can toggle that
             * ancestor's scrollbar and resize this element within the same frame, which the browser
             * reports as "ResizeObserver loop completed with undelivered notifications".
             */
            if (this.frame != null) {
                cancelAnimationFrame(this.frame);
            }

            this.frame = requestAnimationFrame(() => {
                this.frame = null;
                this.setState({
                    dimensions: {
                        width: Math.floor(width),
                        height: Math.floor(height),
                    },
                });
            });
        });

        if (this.el != null) {
            this.observerInstance.observe(this.el);
        }
    }

    componentWillUnmount() {
        if (this.frame != null) {
            cancelAnimationFrame(this.frame);
        }

        this.observerInstance?.disconnect();
    }

    render() {
        const {dimensions} = this.state;

        return (
            <div
                ref={(el) => {
                    this.el = el;
                }}
                className="sd-size-observer"
                style={this.props.style}
            >
                {/**
                 * Absolute positioning is needed for accurate calculation.
                 * Otherwise, initial calculation would work well,
                 * but if parent of `ResizeObserverComponent` is resized down,
                 * it would include its own size(which is based on the initial result from this component),
                 * including children, into calculation and would produce a wrong result.
                 */}
                <div className="sd-size-observer__inner">
                    {dimensions === 'not-initialized' ? null : this.props.children(dimensions)}
                </div>
            </div>
        );
    }
}

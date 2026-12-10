import * as React from 'react';
import {createPortal} from 'react-dom';

interface IProps {
    active: boolean;
    'data-test-id'?: string;
}

export function findParent(element: HTMLElement | null) {
    let dataTheme = element;

    while (dataTheme != null && dataTheme?.getAttribute('data-theme') == null) {
        dataTheme = dataTheme.parentElement ?? null;
    }

    return dataTheme;
}

export class WithPortal extends React.Component<IProps> {
    private ref: React.RefObject<HTMLDivElement>;
    private dataTheme: string | undefined;

    constructor(props: IProps) {
        super(props);

        this.ref = React.createRef();
    }

    componentDidMount(): void {
        const themed = findParent(this.ref.current);

        // The portal renders into body, so it already follows a theme set on body or html, including
        // later switches. Only a nested theme scope needs copying.
        const isPageTheme = themed === document.body || themed === document.documentElement;

        this.dataTheme = isPageTheme ? undefined : (themed?.getAttribute('data-theme') ?? undefined);
    }

    render() {
        return (
            <div ref={this.ref}>
                {this.props.active &&
                    createPortal(
                        <div data-theme={this.dataTheme} data-test-id={this.props['data-test-id']}>
                            {this.props.children}
                        </div>,
                        document.body,
                    )}
            </div>
        );
    }
}

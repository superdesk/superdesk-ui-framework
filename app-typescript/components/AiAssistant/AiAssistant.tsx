import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children?: React.ReactNode;
    className?: string;
    'data-test-id'?: string;
}

/**
 * Chat shell. Knows nothing about where it is mounted, so the same block works inside the
 * assistant panel, an authoring side panel or a modal.
 */
export function AiAssistant(props: IProps) {
    return (
        <div className={classNames('ai-assistant', props.className)} data-test-id={props['data-test-id']}>
            {props.children}
        </div>
    );
}

import * as React from 'react';

interface IProps {
    title?: React.ReactNode;
    actions?: React.ReactNode;
    'data-test-id'?: string;
}

export function AiAssistantHeader(props: IProps) {
    return (
        <div className="ai-assistant__header" data-test-id={props['data-test-id']}>
            <div className="ai-assistant__header-title">{props.title}</div>
            {props.actions != null ? <div className="ai-assistant__header-actions">{props.actions}</div> : null}
        </div>
    );
}

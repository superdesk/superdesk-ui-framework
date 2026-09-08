import * as React from 'react';
import classNames from 'classnames';

type TVariant = 'prompt' | 'response' | 'notice';

interface IProps {
    variant: TVariant;
    children?: React.ReactNode;
    /** Model name, timestamp — anything that belongs on the line under the message. */
    meta?: React.ReactNode;
    /** Copy, retry, rate. Revealed on hover and on keyboard focus. */
    actions?: React.ReactNode;
    'data-test-id'?: string;
}

export function AiAssistantMessage(props: IProps) {
    const classes = classNames('ai-assistant__message', `ai-assistant__message--${props.variant}`);
    const showFooter = props.meta != null || props.actions != null;

    return (
        <div className={classes} data-test-id={props['data-test-id']}>
            {props.variant === 'prompt' ? (
                <div className="ai-assistant__bubble">{props.children}</div>
            ) : (
                <div className="ai-assistant__message-body">{props.children}</div>
            )}
            {showFooter ? (
                <div className="ai-assistant__message-meta">
                    {props.meta}
                    {props.actions != null ? (
                        <div className="ai-assistant__message-actions">{props.actions}</div>
                    ) : null}
                </div>
            ) : null}
        </div>
    );
}

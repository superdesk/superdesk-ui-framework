import * as React from 'react';
import classNames from 'classnames';
import {IconV2} from '../IconV2';

interface IProps {
    value: string;
    onChange(value: string): void;
    onSubmit(): void;
    placeholder?: string;
    disabled?: boolean;
    /** A response is streaming: the submit button turns into a stop button. */
    busy?: boolean;
    onStop?(): void;
    hint?: string;
    /** Leading toolbar slot, for the model picker. */
    children?: React.ReactNode;
    /** Trailing toolbar slot before the submit button, e.g. for attachments. */
    tools?: React.ReactNode;
    ariaLabel?: string;
    'data-test-id'?: string;
}

export function AiAssistantComposer(props: IProps) {
    const canSubmit = props.disabled !== true && props.busy !== true && props.value.trim() !== '';

    function submit() {
        if (canSubmit) {
            props.onSubmit();
        }
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
        // Enter while an IME is composing confirms the candidate, it is not a submit.
        if (event.key !== 'Enter' || event.nativeEvent.isComposing) {
            return;
        }

        // Shift+Enter is the only combination that inserts a newline.
        if (event.shiftKey) {
            return;
        }

        event.preventDefault();
        submit();
    }

    const submitClasses = classNames('ai-assistant__composer-submit', {
        'ai-assistant__composer-submit--stop': props.busy === true,
    });

    return (
        <div className="ai-assistant__composer" data-test-id={props['data-test-id']}>
            <div className="ai-assistant__composer-field-wrapper" data-replicated-value={props.value}>
                <textarea
                    className="ai-assistant__composer-field"
                    rows={1}
                    value={props.value}
                    placeholder={props.placeholder ?? 'Ask the assistant…'}
                    disabled={props.disabled}
                    aria-label={props.ariaLabel ?? 'Message the assistant'}
                    onChange={(event) => props.onChange(event.target.value)}
                    onKeyDown={handleKeyDown}
                />
            </div>
            <div className="ai-assistant__composer-toolbar">
                {props.children}
                {props.hint != null ? <span className="ai-assistant__composer-hint">{props.hint}</span> : null}
                <div className="ai-assistant__composer-tools">
                    {props.tools}
                    {props.busy === true ? (
                        <button
                            type="button"
                            className={submitClasses}
                            aria-label="Stop generating"
                            onClick={props.onStop}
                        >
                            <IconV2 name="square" size="small" />
                        </button>
                    ) : (
                        <button
                            type="button"
                            className={submitClasses}
                            aria-label="Send message"
                            disabled={!canSubmit}
                            onClick={submit}
                        >
                            <IconV2 name="send-horizontal" size="small" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

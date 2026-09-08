import * as React from 'react';
import {
    AiAssistant,
    AiAssistantHeader,
    AiAssistantThread,
    AiAssistantMessage,
    AiAssistantComposer,
    AiAssistantModelPicker,
    IconButton,
} from '../../../../../app-typescript/index';
import type {IAssistantProvider} from '../../../../../app-typescript/index';

const providers: Array<IAssistantProvider> = [
    {
        id: 'openai',
        label: 'OpenAI',
        iconV2: 'open-ai-logo',
        models: [
            {id: 'gpt-4o', label: 'GPT-4o', hint: 'Fast, general purpose'},
            {id: 'gpt-4o-mini', label: 'GPT-4o mini', hint: 'Cheapest, short tasks'},
        ],
    },
    {
        id: 'anthropic',
        label: 'Anthropic',
        iconV2: 'brain-circuit',
        models: [
            {id: 'claude-opus', label: 'Claude Opus', hint: 'Long documents'},
            {id: 'claude-sonnet', label: 'Claude Sonnet', hint: 'Balanced'},
        ],
    },
    {
        id: 'local',
        label: 'Self-hosted',
        iconV2: 'server',
        models: [{id: 'llama-70b', label: 'Llama 3.1 70B', hint: 'Stays on your infrastructure'}],
    },
];

interface IDemoMessage {
    variant: 'prompt' | 'response';
    text: string;
    meta?: string;
}

const initialMessages: Array<IDemoMessage> = [
    {
        variant: 'prompt',
        text: 'Summarise the council budget piece in three bullets, and flag anything that needs a second source.',
    },
    {
        variant: 'response',
        text:
            'The council approved the 2026 budget by a 9–4 margin after a four-hour session. Transit funding rose ' +
            '12 per cent, the largest single increase in the package. The library closure proposal was withdrawn ' +
            'before the vote. The 12 per cent figure appears only in the councillor’s statement, so it needs a ' +
            'second source before it runs.',
        meta: 'GPT-4o · 14:32',
    },
];

const cannedReply =
    'Transit gets its biggest boost in a decade under the 2026 budget the council approved on Tuesday, a ' +
    '12 per cent increase that survived a four-hour session and a 9–4 vote.';

export function AiAssistantDemo() {
    const [model, setModel] = React.useState('gpt-4o');
    const [draft, setDraft] = React.useState('');
    const [messages, setMessages] = React.useState(initialMessages);
    const [busy, setBusy] = React.useState(false);
    const replyTimeout = React.useRef<number | undefined>(undefined);

    React.useEffect(() => {
        return () => window.clearTimeout(replyTimeout.current);
    }, []);

    function stop() {
        window.clearTimeout(replyTimeout.current);
        setBusy(false);
    }

    // Canned latency so the streaming and stop states are demoable without a backend.
    function send() {
        setMessages(messages.concat({variant: 'prompt', text: draft}));
        setDraft('');
        setBusy(true);

        replyTimeout.current = window.setTimeout(() => {
            setMessages((current) => current.concat({variant: 'response', text: cannedReply, meta: 'GPT-4o · now'}));
            setBusy(false);
        }, 2000);
    }

    return (
        <AiAssistant>
            <AiAssistantHeader
                title="Assistant"
                actions={
                    <React.Fragment>
                        <IconButton iconV2="history" size="small" ariaValue="Chat history" onClick={() => false} />
                        <IconButton iconV2="plus" size="small" ariaValue="New conversation" onClick={() => false} />
                    </React.Fragment>
                }
            />
            <AiAssistantThread>
                {messages.map((message, index) => (
                    <AiAssistantMessage key={index} variant={message.variant} meta={message.meta}>
                        {message.text}
                    </AiAssistantMessage>
                ))}
            </AiAssistantThread>
            <AiAssistantComposer
                value={draft}
                onChange={setDraft}
                onSubmit={send}
                busy={busy}
                onStop={stop}
                hint="⌘↵ to send"
                tools={<IconButton iconV2="paperclip" size="small" ariaValue="Attach a file" onClick={() => false} />}
            >
                <AiAssistantModelPicker providers={providers} value={model} onChange={setModel} />
            </AiAssistantComposer>
        </AiAssistant>
    );
}

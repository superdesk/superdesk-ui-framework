import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {AiAssistant} from './AiAssistant';
import {AiAssistantHeader} from './AiAssistantHeader';
import {AiAssistantThread} from './AiAssistantThread';
import {AiAssistantMessage} from './AiAssistantMessage';
import {AiAssistantComposer} from './AiAssistantComposer';
import {AiAssistantModelPicker} from './AiAssistantModelPicker';
import type {IAssistantProvider} from './AiAssistantModelPicker';
import {IconButton} from '../IconButton';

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

const conversation: Array<IDemoMessage> = [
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
    {
        variant: 'prompt',
        text: 'Rewrite the lede so it leads on the transit money.',
    },
    {
        variant: 'response',
        text:
            'Transit gets its biggest boost in a decade under the 2026 budget the council approved on Tuesday, a ' +
            '12 per cent increase that survived a four-hour session and a 9–4 vote.',
        meta: 'GPT-4o · 14:34',
    },
];

function AiAssistantDemo({wide}: {wide?: boolean}) {
    const [model, setModel] = React.useState('gpt-4o');
    const [draft, setDraft] = React.useState('');
    const [messages, setMessages] = React.useState(conversation);

    function send() {
        setMessages(messages.concat({variant: 'prompt', text: draft}));
        setDraft('');
    }

    return (
        <div
            className={
                wide === true ? 'sd-stories-ai-assistant sd-stories-ai-assistant--wide' : 'sd-stories-ai-assistant'
            }
        >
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
                    hint="⌘↵ to send"
                    tools={
                        <IconButton iconV2="paperclip" size="small" ariaValue="Attach a file" onClick={() => false} />
                    }
                >
                    <AiAssistantModelPicker providers={providers} value={model} onChange={setModel} />
                </AiAssistantComposer>
            </AiAssistant>
        </div>
    );
}

const meta = {
    title: 'Components/Composite Components/AiAssistant',
    component: AiAssistant,
    parameters: {
        docs: {
            description: {
                component:
                    'Chat UI for the assistant panel. Prompts sit in a bubble on the inline end; responses run the ' +
                    'full measure with no bubble, which is what makes them readable at panel width. The composer is ' +
                    'a raised card whose whole surface is the focus target, with provider and model in one grouped ' +
                    'menu. Presentational only — the host application owns state and transport.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Playground: Story = {
    render: () => <AiAssistantDemo />,
};

export const Empty: Story = {
    render: () => {
        function EmptyDemo() {
            const [model, setModel] = React.useState('claude-sonnet');
            const [draft, setDraft] = React.useState('');

            return (
                <div className="sd-stories-ai-assistant">
                    <AiAssistant>
                        <AiAssistantHeader title="Assistant" />
                        <AiAssistantThread>
                            <div className="ai-assistant__empty">
                                <div className="ai-assistant__empty-title">How can I help?</div>
                                <div className="ai-assistant__empty-text">
                                    Ask about the item you have open, or start from a suggestion.
                                </div>
                                <div className="ai-assistant__suggestions">
                                    <button type="button" className="ai-assistant__suggestion">
                                        Summarise this item in three bullets
                                    </button>
                                    <button type="button" className="ai-assistant__suggestion">
                                        Suggest five headlines
                                    </button>
                                    <button type="button" className="ai-assistant__suggestion">
                                        Find related coverage in the archive
                                    </button>
                                </div>
                            </div>
                        </AiAssistantThread>
                        <AiAssistantComposer value={draft} onChange={setDraft} onSubmit={() => false}>
                            <AiAssistantModelPicker providers={providers} value={model} onChange={setModel} />
                        </AiAssistantComposer>
                    </AiAssistant>
                </div>
            );
        }

        return <EmptyDemo />;
    },
};

export const Streaming: Story = {
    render: () => {
        function StreamingDemo() {
            const [model, setModel] = React.useState('gpt-4o');

            return (
                <div className="sd-stories-ai-assistant">
                    <AiAssistant>
                        <AiAssistantHeader title="Assistant" />
                        <AiAssistantThread>
                            <AiAssistantMessage variant="prompt">Draft a 200-word backgrounder.</AiAssistantMessage>
                            <AiAssistantMessage variant="response">
                                The council has debated the transit levy since
                            </AiAssistantMessage>
                        </AiAssistantThread>
                        <AiAssistantComposer
                            value=""
                            onChange={() => false}
                            onSubmit={() => false}
                            busy={true}
                            onStop={() => false}
                        >
                            <AiAssistantModelPicker providers={providers} value={model} onChange={setModel} />
                        </AiAssistantComposer>
                    </AiAssistant>
                </div>
            );
        }

        return <StreamingDemo />;
    },
};

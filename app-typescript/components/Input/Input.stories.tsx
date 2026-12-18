import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {Input} from './Input';

const meta = {
    title: 'Components/Form Components/Input',
    component: Input,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form d-flex flex-col gap-3',
        docs: {
            description: {
                component: 'Single-line text, number or password field with a label, hint, error and character count.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['text', 'number', 'password'],
            description: 'Input type.',
            table: {defaultValue: {summary: 'text'}},
        },
        value: {control: 'text', description: 'Input value.'},
        label: {control: 'text', description: 'Label text.'},
        placeholder: {control: 'text', description: 'Placeholder text.'},
        info: {control: 'text', description: 'Hint shown under the input.'},
        error: {control: 'text', description: 'Error message. Setting it marks the input as invalid.'},
        maxLength: {control: 'number', description: 'Maximum length; shows a character count.'},
        size: {
            control: 'select',
            options: ['medium', 'large', 'x-large'],
            description: 'Input height.',
            table: {defaultValue: {summary: 'medium'}},
        },
        required: {control: 'boolean', description: 'Marks the field as required.'},
        disabled: {control: 'boolean'},
        preview: {control: 'boolean', description: 'Shows the value as plain text instead of an input.'},
        inlineLabel: {control: 'boolean', description: 'Places the label beside the input.'},
        labelHidden: {control: 'boolean', description: 'Hides the label visually; it stays the accessible name.'},
        fullWidth: {
            control: 'boolean',
            description: 'Takes the full container width. Set to `false` to size to content.',
            table: {defaultValue: {summary: 'true'}},
        },
        boxedLable: {control: 'boolean', description: 'Boxed label style, for authoring-like environments.'},
        tabindex: {control: 'number'},
        onChange: {description: 'Called with the new value: a string, or a number for `type="number"`.'},
    },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        type: 'text',
        label: 'Input label',
        value: '',
        info: 'This is some hint message',
        maxLength: 30,
        required: true,
        onChange: () => undefined,
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return <Input {...args} onChange={(value: string | number) => updateArgs({value})} />;
    },
};

export const Types = {
    render: function Render() {
        const [text, setText] = React.useState('');
        const [number, setNumber] = React.useState(0);
        const [password, setPassword] = React.useState('');

        return (
            <>
                <Input type="text" label="Text" value={text} onChange={setText} />
                <Input
                    type="number"
                    label="Number"
                    value={number}
                    info="Morbi leo risus porta ac consectetur ac."
                    onChange={setNumber}
                />
                <Input type="password" label="Password" value={password} onChange={setPassword} />
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {description: {story: '`onChange` receives a number for `type="number"` and a string otherwise.'}},
    },
} satisfies RenderStory;

export const States = {
    render: () => (
        <>
            <Input type="text" label="Required" value="" required onChange={() => undefined} />
            <Input type="text" label="Disabled" value="Can't touch this" disabled onChange={() => undefined} />
            <Input
                type="text"
                label="Invalid"
                value="Wrong value"
                error="This value is not allowed"
                onChange={() => undefined}
            />
            <Input type="text" label="Preview" value="Shown as plain text" preview onChange={() => undefined} />
        </>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Required, disabled, invalid (via `error`) and preview.'}},
    },
} satisfies RenderStory;

export const Labels = {
    render: () => (
        <>
            <Input type="text" label="Inline label" value="" inlineLabel onChange={() => undefined} />
            <Input
                type="text"
                label="Hidden label"
                value=""
                placeholder="Placeholder"
                info="Donec id elit non mi porta gravida at eget metus."
                inlineLabel
                labelHidden
                onChange={() => undefined}
            />
            <Input
                type="text"
                label="Boxed label"
                value=""
                placeholder="Placeholder"
                maxLength={30}
                boxedLable
                onChange={() => undefined}
            />
        </>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Inline, visually hidden and boxed labels. A hidden label stays the accessible name. ' +
                    'Use the boxed label only in authoring and similar environments.',
            },
        },
    },
} satisfies RenderStory;

export const Sizes = {
    render: () => (
        <>
            <Input type="text" label="Medium" value="" size="medium" onChange={() => undefined} />
            <Input type="text" label="Large" value="" size="large" onChange={() => undefined} />
            <Input type="text" label="X-large" value="" size="x-large" onChange={() => undefined} />
        </>
    ),
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

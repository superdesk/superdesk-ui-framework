import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {TimePicker} from './TimePicker';

const meta = {
    title: 'Components/Form Components/TimePicker',
    component: TimePicker,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component: 'Time input with a popup for picking hours and minutes. The value is an ISO 8601 time.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {control: 'text', description: 'Time such as `16:55`, or `null`.'},
        allowSeconds: {control: 'boolean', description: 'Adds seconds, e.g. `16:55:30`.'},
        canClear: {control: 'boolean', table: {defaultValue: {summary: 'true'}}},
        headerTemplate: {control: false, description: 'Content above the popup.'},
        footerTemplate: {control: false, description: 'Content below the popup.'},
        label: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: "Shows the value but doesn't let it change. Can still be focused."},
        inlineLabel: {control: 'boolean'},
        onChange: {description: 'Called with the new time, or `null` when cleared.'},
        onBlur: {description: 'Called when focus leaves both the input and the popup.'},
    },
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [value, setValue] = React.useState<string | null>('14:00');

        return <TimePicker label="Time" value={value} onChange={setValue} />;
    },
} satisfies RenderStory;

export const WithSeconds = {
    render: function Render() {
        const [value, setValue] = React.useState<string | null>('14:00:30');

        return <TimePicker label="Time with seconds" value={value} allowSeconds onChange={setValue} />;
    },
} satisfies RenderStory;

export const ReadOnly = {
    render: () => <TimePicker label="Time" value="14:00" readOnly onChange={() => undefined} />,
} satisfies RenderStory;

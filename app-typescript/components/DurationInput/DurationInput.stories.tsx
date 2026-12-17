import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {DurationInput} from './DurationInput';

const meta = {
    title: 'Components/Form Components/DurationInput',
    component: DurationInput,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component:
                    'Hours, minutes and seconds input for a duration. Takes and returns the total in seconds; ' +
                    '`getDurationString` formats a number of seconds the same way.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        seconds: {control: 'number', description: 'Duration in seconds.'},
        hours: {control: 'number'},
        minutes: {control: 'number'},
        label: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: "Shows the value but doesn't let it change. Can still be focused."},
        inlineLabel: {control: 'boolean'},
        onChange: {description: 'Called with the total duration in seconds.'},
    },
} satisfies Meta<typeof DurationInput>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [seconds, setSeconds] = React.useState(5400);

        return <DurationInput label="Duration" seconds={seconds} onChange={setSeconds} />;
    },
} satisfies RenderStory;

export const ReadOnly = {
    render: () => <DurationInput label="Duration" seconds={5400} readOnly onChange={() => undefined} />,
} satisfies RenderStory;

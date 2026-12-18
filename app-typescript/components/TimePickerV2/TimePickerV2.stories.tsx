import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {TimePickerV2} from './TimePickerV2';

const meta = {
    title: 'Components/Form Components/TimePickerV2',
    component: TimePickerV2,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component:
                    'Time input built from native selects, one per unit. Individual hours, minutes or seconds ' +
                    'can be disabled.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {control: 'text', description: 'ISO 8601 time, e.g. `13:59:01`.'},
        allowSeconds: {control: 'boolean'},
        disabledOptions: {control: 'object', description: 'Hours, minutes and seconds that cannot be chosen.'},
        label: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: "Shows the value but doesn't let it change. Can't be focused."},
        onChange: {description: 'Called with the new time.'},
    },
} satisfies Meta<typeof TimePickerV2>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [value, setValue] = React.useState('14:00');

        return <TimePickerV2 label="Time" value={value} disabledOptions={{}} onChange={setValue} />;
    },
} satisfies RenderStory;

export const DisabledOptions = {
    render: function Render() {
        const [value, setValue] = React.useState('09:00:00');

        return (
            <TimePickerV2
                label="Office hours"
                value={value}
                allowSeconds
                disabledOptions={{hours: [0, 1, 2, 3, 4, 5, 6, 7, 20, 21, 22, 23]}}
                onChange={setValue}
            />
        );
    },
    parameters: {
        docs: {description: {story: 'Hours outside 8 to 19 cannot be chosen.'}},
    },
} satisfies RenderStory;

export const ReadOnly = {
    render: () => <TimePickerV2 label="Time" value="14:00" disabledOptions={{}} readOnly onChange={() => undefined} />,
} satisfies RenderStory;

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {DateTimePicker} from './DateTimePicker';

const meta = {
    title: 'Components/Form Components/DateTimePicker',
    component: DateTimePicker,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component:
                    'Date and time input. With `valueType: "date"` the value is a `Date`; with `"object"` it is ' +
                    '`{date, time}` as ISO 8601 strings, so either part can be empty.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        valueType: {control: false, description: '`date` or `object`.'},
        value: {control: false},
        dateFormat: {control: 'text', description: 'Date display format, e.g. `YYYY-MM-DD`.'},
        allowSeconds: {control: 'boolean'},
        timeRequiresDate: {control: 'boolean', description: '`object`: a time can only be set together with a date.'},
        timeHeaderTemplate: {control: false},
        timeFooterTemplate: {control: false},
        locale: {control: 'object'},
        label: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {
            control: 'boolean',
            description: "Shows the value but doesn't let it change. Only the time can be focused.",
        },
        preview: {control: 'boolean'},
        fullWidth: {control: 'boolean'},
        onChange: {description: 'Called with the new value.'},
    },
} satisfies Meta<typeof DateTimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [value, setValue] = React.useState<Date | null>(null);

        return (
            <DateTimePicker
                label="Date and time"
                valueType="date"
                dateFormat="YYYY-MM-DD"
                value={value}
                onChange={setValue}
            />
        );
    },
} satisfies RenderStory;

export const ObjectValue = {
    render: function Render() {
        const [value, setValue] = React.useState<{date?: string; time?: string}>({});

        return (
            <DateTimePicker
                label="Date and time"
                valueType="object"
                dateFormat="YYYY-MM-DD"
                value={value}
                timeRequiresDate
                allowSeconds
                onChange={setValue}
            />
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'The value keeps date and time apart. `timeRequiresDate` blocks a time without a date.',
            },
        },
    },
} satisfies RenderStory;

export const ReadOnly = {
    render: () => (
        <DateTimePicker
            label="Date and time"
            valueType="date"
            dateFormat="YYYY-MM-DD"
            value={new Date(2026, 11, 8, 14, 0)}
            readOnly
            onChange={() => undefined}
        />
    ),
} satisfies RenderStory;

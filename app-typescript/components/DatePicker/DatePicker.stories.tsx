import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {DatePicker, DatePickerISO} from './DatePicker';

const meta = {
    title: 'Components/Form Components/DatePicker',
    component: DatePicker,
    subcomponents: {DatePickerISO},
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {
                component:
                    'Date input with a calendar popup. `DatePicker` works with `Date` values; ' +
                    '`DatePickerISO` takes and returns ISO 8601 date strings.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        value: {control: false, description: 'Selected date, or `null`.'},
        dateFormat: {
            control: 'text',
            description: 'Display format: `YYYY`, `MM` and `DD` with any separator, e.g. `DD.MM.YYYY`.',
        },
        headerButtonBar: {
            control: 'object',
            description: 'Shortcuts to a date relative to today, e.g. `{days: 1, label: "tomorrow"}`.',
        },
        locale: {control: 'object', description: 'Calendar locale: a locale code, or full locale settings.'},
        minDate: {control: false},
        maxDate: {control: false},
        minYearRange: {control: 'text'},
        maxYearRange: {control: 'text'},
        hideClearButton: {control: 'boolean'},
        label: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: "Shows the value but doesn't let it change. Can't be focused."},
        inlineLabel: {control: 'boolean'},
        onChange: {description: 'Called with the new date, or `null` when cleared.'},
    },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [value, setValue] = React.useState<Date | null>(null);

        return <DatePicker label="Date" dateFormat="DD.MM.YYYY" value={value} onChange={setValue} />;
    },
} satisfies RenderStory;

export const IsoValue = {
    render: function Render() {
        const [value, setValue] = React.useState('');

        return <DatePickerISO label="ISO date" dateFormat="YYYY-MM-DD" value={value} onChange={setValue} />;
    },
    parameters: {
        docs: {description: {story: '`DatePickerISO` returns `YYYY-MM-DD`, or an empty string when cleared.'}},
    },
} satisfies RenderStory;

export const Shortcuts = {
    render: function Render() {
        const [value, setValue] = React.useState<Date | null>(null);

        return (
            <DatePicker
                label="Date"
                dateFormat="YYYY-MM-DD"
                value={value}
                headerButtonBar={[
                    {days: 0, label: 'today'},
                    {days: 1, label: 'tomorrow'},
                    {days: 2, label: 'in 2 days'},
                ]}
                onChange={setValue}
            />
        );
    },
    parameters: {
        docs: {description: {story: '`headerButtonBar` adds buttons that jump to a date relative to today.'}},
    },
} satisfies RenderStory;

export const Locale = {
    render: function Render() {
        const [value, setValue] = React.useState<Date | null>(null);

        return (
            <DatePicker
                label="Datum"
                dateFormat="DD.MM.YYYY"
                value={value}
                locale={{type: 'code-only', code: 'de-DE'}}
                onChange={setValue}
            />
        );
    },
    parameters: {
        docs: {description: {story: 'A locale code sets the day names and the first day of the week.'}},
    },
} satisfies RenderStory;

export const ReadOnly = {
    render: () => (
        <DatePicker
            label="Date"
            dateFormat="DD.MM.YYYY"
            value={new Date(2026, 11, 8)}
            readOnly
            onChange={() => undefined}
        />
    ),
} satisfies RenderStory;

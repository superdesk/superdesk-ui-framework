import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Autocomplete} from './Autocomplete';

interface IItem {
    name: string;
    description: string;
}

const items: Array<IItem> = [
    {name: 'Agriculture', description: 'Farming, fisheries and food production'},
    {name: 'Arts', description: 'Culture, entertainment and media'},
    {name: 'Business', description: 'Economy, finance and industry'},
    {name: 'Education', description: 'Schools, universities and learning'},
    {name: 'Elections', description: 'Votes, campaigns and results'},
    {name: 'Environment', description: 'Climate, nature and pollution'},
    {name: 'Health', description: 'Medicine, diseases and care'},
    {name: 'Science', description: 'Research and technology'},
    {name: 'Sport', description: 'Competitions, teams and athletes'},
];

const meta = {
    title: 'Components/Form Components/Autocomplete',
    component: Autocomplete,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form sd-stories-menu-room d-flex flex-col gap-3',
        docs: {
            description: {
                component:
                    'Text input that suggests matching items as the user types. Items are strings, or objects with ' +
                    '`keyValue` naming the field to show and match. By default it matches the start of the text; ' +
                    '`search` replaces that with your own, for example a server request.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {control: false, description: 'Items to suggest from. Not used when `search` is set.'},
        keyValue: {control: 'text', description: 'For object items: the field to show and match.'},
        minLength: {
            control: 'number',
            description: 'Characters to type before suggestions appear.',
            table: {defaultValue: {summary: '1'}},
        },
        value: {control: false, description: 'Initial value. Read only on mount.'},
        label: {control: 'text', description: "With `isSearchField`, used as the search icon's accessible name."},
        placeholder: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text', description: 'Shown when `invalid` is set.'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        invalid: {control: 'boolean'},
        inlineLabel: {control: 'boolean', description: 'Puts the label beside the input instead of above it.'},
        isSearchField: {
            control: 'boolean',
            description: 'Search bar look: a search icon instead of the label, and a clear button.',
        },
        listItemTemplate: {control: false, description: 'Renders each suggestion.'},
        search: {
            control: false,
            description:
                'Custom search: gets the typed text and a callback for the results, and returns `{cancel}`, ' +
                'called when a newer search starts.',
        },
        onChange: {description: 'Called on every change, typed or selected.'},
        onSelect: {description: 'Called when a suggestion is chosen.'},
    },
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        label: 'Subject',
        items,
        keyValue: 'name',
        placeholder: 'Start typing, e.g. "e"',
        info: 'Pick a subject from the list.',
        error: 'Choose a subject from the list.',
        required: false,
        disabled: false,
        invalid: false,
        inlineLabel: false,
        isSearchField: false,
        onChange: () => false,
    },
};

export const States = {
    render: () => (
        <>
            <Autocomplete label="Default" items={items} keyValue="name" info="Info text" onChange={() => false} />
            <Autocomplete label="Required" items={items} keyValue="name" required onChange={() => false} />
            <Autocomplete
                label="Invalid"
                items={items}
                keyValue="name"
                invalid
                error="Choose a subject from the list."
                onChange={() => false}
            />
            <Autocomplete label="Disabled" items={items} keyValue="name" disabled onChange={() => false} />
            <Autocomplete label="Inline label" items={items} keyValue="name" inlineLabel onChange={() => false} />
        </>
    ),
    parameters: {
        controls: {disable: true},
    },
} satisfies RenderStory;

export const StringItems = {
    render: () => (
        <Autocomplete
            label="Country"
            items={['Austria', 'Belgium', 'Croatia', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France']}
            placeholder='Type "c"'
            onChange={() => false}
        />
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: "With string items, `keyValue` isn't needed."}},
    },
} satisfies RenderStory;

export const SearchField = {
    render: function Render() {
        // onChange gets the typed text, or the item object once one is selected.
        const [value, setValue] = React.useState<string | IItem>('');

        return (
            <>
                <Autocomplete
                    label="Search subjects"
                    items={items}
                    keyValue="name"
                    placeholder="Search subjects"
                    isSearchField
                    onChange={(newValue) => setValue(newValue)}
                />
                <span className="text-color-muted">
                    Value: {typeof value === 'string' ? value || 'empty' : value.name}
                </span>
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: '`isSearchField` shows a search bar: a search icon instead of the label, and a clear button.',
            },
        },
    },
} satisfies RenderStory;

export const CustomSearchAndTemplate = {
    render: () => (
        <Autocomplete
            label="Subject"
            items={[]}
            keyValue="name"
            placeholder='Type any part, e.g. "ence"'
            info="Matches anywhere in the name."
            search={(term, callback) => {
                const timeout = window.setTimeout(() => {
                    callback(items.filter((item) => item.name.toLowerCase().includes(term.toLowerCase())));
                }, 300);

                return {cancel: () => window.clearTimeout(timeout)};
            }}
            listItemTemplate={(item: IItem) => (
                <div className="d-flex flex-col">
                    <strong>{item.name}</strong>
                    <span className="text-color-muted">{item.description}</span>
                </div>
            )}
            onChange={() => false}
        />
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`search` replaces the built-in matching, here with a delayed search that matches anywhere ' +
                    'in the name. `listItemTemplate` renders each suggestion with its description.',
            },
        },
    },
} satisfies RenderStory;

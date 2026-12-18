import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {TreeSelect, ITreeNode} from './TreeSelect';

interface ICategory {
    name: string;
    bgColor?: string;
}

const options: Array<ITreeNode<ICategory>> = [
    {
        value: {name: 'Category 1'},
        children: [
            {
                value: {name: 'Sub-category 1'},
                children: [{value: {name: 'Item 1'}}, {value: {name: 'Item 2'}}, {value: {name: 'Item 3'}}],
            },
            {
                value: {name: 'Sub-category 2'},
                children: [{value: {name: 'Item 4'}}, {value: {name: 'Item 5'}}],
            },
        ],
    },
    {
        value: {name: 'Category 2'},
        children: [{value: {name: 'Item 6'}}, {value: {name: 'Item 7'}}],
    },
    {
        value: {name: 'Category 3', bgColor: 'var(--color-highlight-default)'},
        children: [{value: {name: 'Item 8'}}],
    },
];

function searchOptions(term: string, callback?: (result: Array<ITreeNode<ICategory>>) => void) {
    const timeout = setTimeout(() => {
        callback?.(options.filter((item) => item.value.name.toLowerCase().includes(term.toLowerCase())));
    }, 1000);

    return () => clearTimeout(timeout);
}

const meta = {
    title: 'Components/Form Components/TreeSelect',
    component: TreeSelect,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-max-w-md',
        // The tree is configured through functions, so the snippet shows their bodies.
        jsx: {showFunctions: true},
        docs: {
            description: {
                component:
                    'Select for options arranged in a tree. Options come from `getOptions` (`kind: "synchronous"`) ' +
                    'or from `searchOptions` as the user types (`kind: "asynchronous"`).',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        kind: {control: false, description: '`synchronous` or `asynchronous`.'},
        value: {control: false, description: 'Selected items.'},
        getOptions: {control: false, description: 'Returns the option tree. Required for `synchronous`.'},
        searchOptions: {
            control: false,
            description: '`asynchronous`: searches for options and calls back with them; returns a cancel function.',
        },
        search: {
            control: false,
            description: '`synchronous`: custom search. By default the label is matched against the search term.',
        },
        getId: {control: false, description: 'Returns a unique id for an item.'},
        getLabel: {control: false, description: 'Returns the label of an item.'},
        getBackgroundColor: {control: false, description: 'Returns the background colour of a selected item.'},
        getBorderColor: {control: false, description: 'Returns the border colour of a selected item.'},
        optionTemplate: {control: false, description: 'Custom rendering of an option.'},
        valueTemplate: {control: false, description: 'Custom rendering of a selected item, inside `Wrapper`.'},
        label: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        placeholder: {control: 'text'},
        searchPlaceholder: {control: 'text'},
        noResultsFoundMessage: {control: 'text'},
        allowMultiple: {control: 'boolean', description: 'Allows selecting more than one item.'},
        selectBranchWithChildren: {
            control: 'boolean',
            description: 'Lets a branch be selected as a whole, besides opening it.',
        },
        singleLevelSearch: {control: 'boolean', description: 'Searches only the level that is open.'},
        sortable: {control: 'boolean', description: 'Lets the selected items be reordered by dragging.'},
        clearable: {control: 'boolean', description: 'Adds a button that clears the selection.'},
        readOnly: {control: 'boolean'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        loading: {control: 'boolean'},
        width: {control: 'select', options: ['medium', 'match-input'], description: 'Width of the dropdown.'},
        dropdownInitiallyOpen: {control: 'boolean'},
        onChange: {description: 'Called with the selected items.'},
    },
} satisfies Meta<typeof TreeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [value, setValue] = React.useState<Array<ICategory>>([{name: 'Category 1'}]);

        return (
            <TreeSelect
                kind="synchronous"
                label="TreeSelect label"
                info="Info message"
                value={value}
                getOptions={() => options}
                getId={(item) => item.name}
                getLabel={(item) => item.name}
                allowMultiple
                selectBranchWithChildren
                onChange={(nextValue) => setValue(nextValue)}
            />
        );
    },
} satisfies RenderStory;

export const SingleValue = {
    render: function Render() {
        const [value, setValue] = React.useState<Array<ICategory>>([]);

        return (
            <TreeSelect
                kind="synchronous"
                label="Single value"
                placeholder="Choose an item"
                value={value}
                getOptions={() => options}
                getId={(item) => item.name}
                getLabel={(item) => item.name}
                clearable
                onChange={(nextValue) => setValue(nextValue)}
            />
        );
    },
    parameters: {
        docs: {description: {story: 'Without `allowMultiple` the select holds one item.'}},
    },
} satisfies RenderStory;

export const CustomValueTemplate = {
    render: function Render() {
        const [value, setValue] = React.useState<Array<ICategory>>([options[2].value]);

        return (
            <TreeSelect
                kind="synchronous"
                label="Coloured values"
                value={value}
                getOptions={() => options}
                getId={(item) => item.name}
                getLabel={(item) => item.name}
                getBackgroundColor={(item) => item.bgColor ?? ''}
                valueTemplate={(item, Wrapper) => (
                    <Wrapper backgroundColor={item.bgColor}>
                        <span>{item.name}</span>
                    </Wrapper>
                )}
                allowMultiple
                selectBranchWithChildren
                onChange={(nextValue) => setValue(nextValue)}
            />
        );
    },
    parameters: {
        docs: {
            description: {story: '`valueTemplate` renders each selected item inside the given `Wrapper`.'},
            // The snippet would show the template's compiled JSX.
            source: {
                code: [
                    '<TreeSelect',
                    '    kind="synchronous"',
                    '    label="Coloured values"',
                    '    value={value}',
                    '    getOptions={() => options}',
                    '    getId={(item) => item.name}',
                    '    getLabel={(item) => item.name}',
                    "    getBackgroundColor={(item) => item.bgColor ?? ''}",
                    '    valueTemplate={(item, Wrapper) => (',
                    '        <Wrapper backgroundColor={item.bgColor}>',
                    '            <span>{item.name}</span>',
                    '        </Wrapper>',
                    '    )}',
                    '    allowMultiple',
                    '    selectBranchWithChildren',
                    '    onChange={(nextValue) => setValue(nextValue)}',
                    '/>',
                ].join('\n'),
            },
        },
    },
} satisfies RenderStory;

export const Sortable = {
    render: function Render() {
        const [value, setValue] = React.useState<Array<ICategory>>([{name: 'Item 1'}, {name: 'Item 6'}]);

        return (
            <TreeSelect
                kind="synchronous"
                label="Sortable"
                value={value}
                getOptions={() => options}
                getId={(item) => item.name}
                getLabel={(item) => item.name}
                allowMultiple
                sortable
                onChange={(nextValue) => setValue(nextValue)}
            />
        );
    },
    parameters: {
        docs: {
            description: {story: 'Selected items can be reordered by dragging.'},
            // The docs page wraps inline stories in a transformed container, which offsets the dragged item.
            story: {inline: false, height: '400px'},
        },
    },
} satisfies RenderStory;

export const Asynchronous = {
    render: function Render() {
        const [value, setValue] = React.useState<Array<ICategory>>([]);

        return (
            <TreeSelect
                kind="asynchronous"
                label="Asynchronous"
                searchPlaceholder="Type to search…"
                value={value}
                searchOptions={(term, callback) => searchOptions(term, callback)}
                getId={(item) => item.name}
                getLabel={(item) => item.name}
                allowMultiple
                selectBranchWithChildren
                onChange={(nextValue) => setValue(nextValue)}
            />
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Options are searched as the user types. Return a function that cancels a pending search.',
            },
        },
    },
} satisfies RenderStory;

import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {fn} from 'storybook/test';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {Button} from './Button';
import {IItem, SelectGrid} from './SelectGrid';

const letters: Array<IItem> = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => ({value: letter, label: letter}));

function getLetters(searchString: string | null): Promise<Array<IItem>> {
    if (searchString == null) {
        return Promise.resolve(letters);
    }

    return Promise.resolve(letters.filter(({label}) => label.toLowerCase().includes(searchString.toLowerCase())));
}

const LetterTemplate = ({item}: {item: IItem | null}) => <span className="text-xl">{item?.label}</span>;

const meta = {
    title: 'Components/Form Components/SelectGrid',
    component: SelectGrid,
    parameters: {
        docs: {
            page: ConsolidationDocsPage,
            description: {
                component:
                    'Picks one item from a searchable grid of three columns. The trigger is yours to render; ' +
                    'it gets the `onClick` that opens the grid. In the grid, arrow keys and Page Up/Down move ' +
                    'between items, Enter picks one, and Escape closes the grid. Enter in the search field picks ' +
                    'the only match. `IconPicker` is built on it.',
            },
        },
    },
    tags: ['autodocs'],
    args: {onChange: fn()},
    argTypes: {
        label: {control: 'text'},
        filterPlaceholder: {control: 'text', table: {defaultValue: {summary: 'Search...'}}},
        getItems: {
            control: false,
            description:
                'Returns the items as a promise. Gets the typed search in lowercase, or `null` when the grid opens.',
        },
        itemTemplate: {control: false, description: 'Renders each item in the grid.'},
        triggerTemplate: {control: false, description: 'Renders the trigger. Call its `onClick` to open the grid.'},
        onChange: {description: 'Called with the picked item.'},
    },
} satisfies Meta<typeof SelectGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        label: 'Letter',
        filterPlaceholder: 'Search letters',
        getItems: getLetters,
        itemTemplate: LetterTemplate,
        triggerTemplate: () => null,
    },
    render: function Render(args) {
        const [selected, setSelected] = React.useState(letters[0]);

        return (
            <SelectGrid
                {...args}
                onChange={(item) => {
                    setSelected(item);
                    args.onChange(item);
                }}
                triggerTemplate={({onClick}) => <Button text={selected.label} onClick={onClick} />}
            />
        );
    },
};

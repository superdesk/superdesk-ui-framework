import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {MultiSelect} from './MultiSelect';

interface ICategory {
    name: string;
}

const categories: Array<ICategory> = [{name: 'Politics'}, {name: 'Sport'}, {name: 'Culture'}, {name: 'Weather'}];

const meta = {
    title: 'Form Components/MultiSelect',
    component: MultiSelect,
    parameters: {
        layout: 'centered',
        storyWrapper: 'sd-stories-form',
        docs: {
            description: {component: 'Picks several options from a list. The chosen ones show as chips.'},
        },
    },
    tags: ['autodocs'],
    argTypes: {
        label: {control: 'text'},
        placeholder: {control: 'text'},
        info: {control: 'text'},
        error: {control: 'text'},
        filter: {control: 'boolean', description: 'Shows a search field above the options.'},
        showClear: {control: 'boolean', description: 'Shows a button that clears the selection.'},
        required: {control: 'boolean'},
        disabled: {control: 'boolean'},
        readOnly: {control: 'boolean', description: "Shows the value but doesn't let it change. Can't be focused."},
        onChange: {description: 'Called with the new list of chosen options.'},
    },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground = {
    render: function Render() {
        const [value, setValue] = React.useState<Array<ICategory>>([categories[0]]);

        return (
            <MultiSelect
                label="Categories"
                value={value}
                options={categories}
                optionLabel={(option) => option?.name ?? ''}
                filter
                showClear
                onChange={setValue}
            />
        );
    },
} satisfies RenderStory;

export const ReadOnly = {
    render: () => (
        <MultiSelect
            label="Categories"
            value={categories.slice(0, 2)}
            options={categories}
            optionLabel={(option) => option?.name ?? ''}
            showClear
            readOnly
            onChange={() => undefined}
        />
    ),
} satisfies RenderStory;

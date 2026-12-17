import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {fn} from 'storybook/test';
import {ConsolidationDocsPage} from '../../.storybook/ConsolidationDocsPage';
import {IconPicker} from './IconPicker';

const meta = {
    title: 'Components/Form Components/IconPicker',
    component: IconPicker,
    parameters: {
        docs: {
            page: ConsolidationDocsPage,
            description: {
                component:
                    'Picks an icon from a searchable grid. The trigger is an icon button showing the current ' +
                    'icon. The search matches icon names and labels. Built on `SelectGrid`.',
            },
        },
    },
    tags: ['autodocs'],
    args: {onChange: fn()},
    argTypes: {
        value: {control: 'text', description: 'Name of the chosen icon.'},
        label: {control: 'text', table: {defaultValue: {summary: 'Icon'}}},
        filterPlaceholder: {control: 'text', table: {defaultValue: {summary: 'Search...'}}},
        translateFunction: {
            control: false,
            description: 'Translates the icon labels. Read once, on mount.',
        },
        onChange: {description: 'Called with the name of the picked icon.'},
    },
} satisfies Meta<typeof IconPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        value: 'amp',
        label: 'Icon',
        filterPlaceholder: 'Search icons',
    },
    render: function Render(args) {
        const [value, setValue] = React.useState(args.value);

        React.useEffect(() => setValue(args.value), [args.value]);

        return (
            <IconPicker
                {...args}
                value={value}
                onChange={(icon) => {
                    setValue(icon);
                    args.onChange(icon);
                }}
            />
        );
    },
};

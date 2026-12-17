import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {TreeMenu, ITreeMenuNode} from './TreeMenu';
import {Button} from './Button';
import {IconV2} from './IconV2';

interface IOption {
    name: string;
    icon?: string;
    color?: string;
}

// Leaves report the picked item back to the story through `select`.
function getOptions(select: (name: string) => void): Array<ITreeMenuNode<IOption>> {
    const leaf = (name: string, extra: Partial<IOption> = {}, disabled?: boolean): ITreeMenuNode<IOption> => ({
        value: {name, ...extra},
        disabled,
        onSelect: () => select(name),
    });

    return [
        {
            value: {name: 'Text', icon: 'type'},
            children: [
                {value: {name: 'Headings'}, children: [leaf('Headline'), leaf('Subheadline'), leaf('Kicker')]},
                {value: {name: 'Body'}, children: [leaf('Body text'), leaf('Abstract'), leaf('Footer')]},
            ],
        },
        {
            value: {name: 'Media', icon: 'image'},
            children: [
                leaf('Image', {icon: 'image'}),
                leaf('Gallery', {icon: 'images'}),
                leaf('Video', {icon: 'video'}),
            ],
        },
        {
            value: {name: 'Metadata', icon: 'tags'},
            children: [leaf('Keywords'), leaf('Place'), leaf('Urgency', {}, true)],
        },
    ];
}

const Selection = ({name}: {name: string}) => <span className="text-color-muted">Selected: {name || 'nothing'}</span>;

const meta = {
    title: 'Components/Menus and Overlays/TreeMenu',
    component: TreeMenu,
    parameters: {
        storyWrapper: 'd-flex flex-col gap-2 sd-stories-menu-room',
        docs: {
            description: {
                component:
                    'Menu for picking one item from a tree, opened from a trigger you render. Branches open ' +
                    'their own level, with a back button to return; leaves run their `onSelect`. The search ' +
                    'covers every leaf, or only the current level with `singleLevelSearch`. The keyboard ' +
                    'works too: arrows move, Backspace goes back a level, Escape closes.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        getOptions: {
            control: false,
            description:
                'The tree. A branch has a `value` and `children`; a leaf has a `value`, an `onSelect` and ' +
                'optionally `disabled`. Read once, when the menu mounts.',
        },
        getLabel: {control: false},
        getId: {control: false},
        getBackgroundColor: {control: false, description: 'Background colour for an item, for example a category.'},
        getBorderColor: {control: false, description: 'Border colour for an item.'},
        optionTemplate: {control: false, description: 'Renders an item in place of its label.'},
        children: {
            control: false,
            description: 'Renders the trigger. Gets a `toggle` function that opens and closes the menu.',
        },
        searchPlaceholder: {control: 'text'},
        singleLevelSearch: {
            control: 'boolean',
            description: 'Searches only the level that is open, instead of every leaf.',
            table: {defaultValue: {summary: 'false'}},
        },
    },
    render: function Render(args) {
        const [selected, setSelected] = React.useState('');
        const [options] = React.useState(() => getOptions(setSelected));

        return (
            <>
                <TreeMenu {...args} getOptions={() => options}>
                    {(toggle) => <Button text="Add field" onClick={toggle} />}
                </TreeMenu>
                <Selection name={selected} />
            </>
        );
    },
} satisfies Meta<typeof TreeMenu<IOption>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        searchPlaceholder: 'Search fields',
        singleLevelSearch: false,
        getLabel: (item: IOption) => item.name,
        getId: (item: IOption) => item.name,
        children: () => <span />,
    },
};

export const CustomTemplate: Story = {
    args: {
        ...Playground.args,
        optionTemplate: (item: IOption) => (
            <span className="d-flex gap-1 items-center">
                {item.icon != null && <IconV2 name={item.icon} size="small" />}
                {item.name}
            </span>
        ),
    },
    parameters: {
        controls: {disable: true},
        docs: {description: {story: '`optionTemplate` renders each item, here with an icon before the label.'}},
    },
};

export const ItemColors: Story = {
    args: {
        ...Playground.args,
        getBackgroundColor: (item: IOption) => item.color ?? '',
    },
    render: function Render(args) {
        const [selected, setSelected] = React.useState('');
        const [options] = React.useState<Array<ITreeMenuNode<IOption>>>(() => [
            {
                value: {name: 'Politics', color: 'var(--color-info-default)'},
                onSelect: () => setSelected('Politics'),
            },
            {
                value: {name: 'Sport', color: 'var(--color-success-default)'},
                onSelect: () => setSelected('Sport'),
            },
            {
                value: {name: 'Culture', color: 'var(--color-highlight-default)'},
                onSelect: () => setSelected('Culture'),
            },
        ]);

        return (
            <>
                <TreeMenu {...args} getOptions={() => options}>
                    {(toggle) => <Button text="Pick a category" onClick={toggle} />}
                </TreeMenu>
                <Selection name={selected} />
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`getBackgroundColor` shows an item as a coloured pill, for example to match its category. ' +
                    'The text is always white, so use a strong colour.',
            },
        },
    },
};

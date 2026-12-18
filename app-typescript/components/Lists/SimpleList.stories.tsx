import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {SimpleList, SimpleListItem} from './SimpleList';
import {IconV2} from '../IconV2';
import {Label} from '../Label';

const meta = {
    title: 'Components/Lists/SimpleList',
    component: SimpleList,
    subcomponents: {SimpleListItem},
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Vertical list of rows for short facts, such as metadata in a preview. ' +
                    '`SimpleList` sets the row spacing, the dotted separators, the space below the list and an optional fixed width. ' +
                    'Each `SimpleListItem` is a flex row; give it `simple-list__item-label` and `simple-list__item-data` children ' +
                    'for label/value pairs.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        density: {
            control: 'select',
            options: ['compact', 'comfortable', 'loose'],
            description: 'Row block padding: compact 8px, comfortable 12px, loose 16px.',
            table: {defaultValue: {summary: 'compact'}},
        },
        border: {
            control: 'boolean',
            description: 'Dotted line around every row.',
            table: {defaultValue: {summary: 'false'}},
        },
        borderTop: {
            control: 'boolean',
            description: 'Line above the first row. Only applies with `border`.',
            table: {defaultValue: {summary: 'true'}},
        },
        borderBottom: {
            control: 'boolean',
            description: 'Line below the last row. Only applies with `border`.',
            table: {defaultValue: {summary: 'true'}},
        },
        paddingBottom: {
            control: 'boolean',
            description: 'Space below the list (24px).',
            table: {defaultValue: {summary: 'true'}},
        },
        width: {
            control: 'select',
            options: ['none', 'x-small', 'small', 'medium', 'large'],
            description: 'Fixed width: x-small 320px, small 400px, medium 480px, large 560px.',
            table: {defaultValue: {summary: 'none'}},
        },
        className: {
            control: 'text',
            description: 'Extra classes for the `<ul>`.',
        },
        children: {control: false},
    },
} satisfies Meta<typeof SimpleList>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const facts = [
    {label: 'Slugline', data: 'Election results'},
    {label: 'Desk', data: 'Politics'},
    {label: 'Due', data: '12.10.2026 14:00'},
    {label: 'Language', data: 'English'},
];

const FactItems = () => (
    <>
        {facts.map(({label, data}) => (
            <SimpleListItem key={label}>
                <span className="simple-list__item-label">{label}</span>
                <span className="simple-list__item-data">{data}</span>
            </SimpleListItem>
        ))}
    </>
);

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        density: 'compact',
        border: true,
        width: 'small',
    },
    render: (args) => (
        <SimpleList {...args}>
            <FactItems />
        </SimpleList>
    ),
};

// 2. Density
export const Density = {
    render: () => (
        <>
            <SimpleList density="compact" border width="x-small">
                <FactItems />
            </SimpleList>
            <SimpleList density="comfortable" border width="x-small">
                <FactItems />
            </SimpleList>
            <SimpleList density="loose" border width="x-small">
                <FactItems />
            </SimpleList>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-wrap items-start gap-4',
        storyItemLabels: ['compact', 'comfortable', 'loose'],
        controls: {disable: true},
        docs: {
            description: {
                story: 'Row spacing: compact (default), comfortable and loose.',
            },
        },
    },
} satisfies RenderStory;

// 3. Border
export const Border = {
    render: () => (
        <>
            <SimpleList border paddingBottom={false} width="x-small">
                <FactItems />
            </SimpleList>
            <SimpleList border borderTop={false} borderBottom={false} paddingBottom={false} width="x-small">
                <FactItems />
            </SimpleList>
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-wrap items-start gap-4',
        storyItemLabels: ['border', 'border, borderTop={false}, borderBottom={false}'],
        controls: {disable: true},
        docs: {
            description: {
                story: '`border` draws a dotted line around every row. `borderTop` and `borderBottom` drop the outer lines.',
            },
        },
    },
} satisfies RenderStory;

// 4. Width
export const Width = {
    render: () => (
        <>
            {(['x-small', 'small', 'medium', 'large'] as const).map((width) => (
                <SimpleList key={width} border width={width} paddingBottom={false}>
                    <SimpleListItem>
                        <span className="simple-list__item-label">Width</span>
                        <span className="simple-list__item-data">{width}</span>
                    </SimpleListItem>
                </SimpleList>
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'd-flex flex-col gap-3',
        storyItemLabels: ['x-small', 'small', 'medium', 'large'],
        controls: {disable: true},
        docs: {
            description: {
                story: 'Fixed widths. Without `width` the list fills its container.',
            },
        },
    },
} satisfies RenderStory;

// 5. Stacked items
export const Stacked = {
    render: () => (
        <SimpleList border width="small">
            {facts.map(({label, data}) => (
                <SimpleListItem key={label} stacked>
                    <span className="simple-list__item-label">{label}</span>
                    <span className="simple-list__item-data">{data}</span>
                </SimpleListItem>
            ))}
        </SimpleList>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {story: '`stacked` puts the label above the value, both aligned to the start.'},
        },
    },
} satisfies RenderStory;

// 6. Item gap
export const ItemGap = {
    render: () => (
        <SimpleList border width="small">
            {(['none', 'small', 'medium', 'large'] as const).map((gap) => (
                <SimpleListItem key={gap} gap={gap}>
                    <IconV2 name="file-text" size="small" />
                    <span>gap {gap}</span>
                </SimpleListItem>
            ))}
        </SimpleList>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: "Space between an item's children. Defaults to `medium`.",
            },
        },
    },
} satisfies RenderStory;

// 7. Item justification
export const ItemJustify = {
    render: () => (
        <SimpleList border width="small">
            {(['flex-start', 'center', 'flex-end', 'space-between'] as const).map((justify) => (
                <SimpleListItem key={justify} justify={justify}>
                    <span>{justify}</span>
                    <Label text="Label" />
                </SimpleListItem>
            ))}
        </SimpleList>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {story: "`justify` distributes an item's children along the row. Defaults to `flex-start`."},
        },
    },
} satisfies RenderStory;

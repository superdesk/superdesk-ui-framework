import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {ContentList, ContentListItem} from './ContentList';
import {IconButton} from '../IconButton';
import {IconLabel} from '../IconLabel';
import {IconV2} from '../IconV2';
import {Label} from '../Label';

const meta = {
    title: 'Components/Lists/ContentList',
    component: ContentList,
    subcomponents: {ContentListItem},
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'List of content items, such as rundowns or articles, built from data. Each entry in `items` ' +
                    'is one row: `itemColum` holds its columns, each column holds `itemRow` lines, and each line ' +
                    'holds `content`. A column with `fullwidth` takes the remaining width; `border` draws a ' +
                    'separator after it. `action` sits at the end of the row. Single click and double click call ' +
                    'different handlers, and a click that selects text does not count.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {control: false, description: 'The rows. See the description above for the shape.'},
    },
} satisfies Meta<typeof ContentList>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = (title: string, time: string, status: {text: string; type: 'warning' | 'success' | 'primary'}) => ({
    itemColum: [
        {itemRow: [{content: <IconV2 name="file-text" size="small" />}], border: true},
        {
            itemRow: [
                {
                    content: (
                        <>
                            <span className="sd-list-item__slugline">{time}</span>
                            <IconLabel style="translucent" innerLabel="Duration:" text="00:38" size="small" />
                            <time className="ms-auto">11:08, 01.06.2022</time>
                        </>
                    ),
                },
                {
                    content: (
                        <>
                            <span className="sd-list-item__compound-text">
                                <span className="sd-list-item__text-label">Template:</span>
                                <span>Marker Daily</span>
                            </span>
                            <span className="text-ellipsis sd-list-item--element-grow sd-list-item__headline">
                                {title}
                            </span>
                            <Label style="translucent" text={status.text} type={status.type} />
                        </>
                    ),
                },
            ],
            fullwidth: true,
        },
    ],
    action: <IconButton icon="dots-vertical" ariaValue="More actions" onClick={() => false} />,
});

export const Playground: Story = {
    args: {
        items: [
            {
                ...row('Marker // 01.06.2022', '19:00 – 19:45', {text: 'In progress', type: 'warning'}),
                onClick: () => false,
            },
            {
                ...row('Evening news // 01.06.2022', '20:00 – 20:30', {text: 'Ready', type: 'success'}),
                onClick: () => false,
            },
            {
                ...row('Late show // 01.06.2022', '22:00 – 23:00', {text: 'Draft', type: 'primary'}),
                onClick: () => false,
            },
        ],
    },
};

export const States: Story = {
    args: {
        items: [
            {...row('Default', '19:00 – 19:45', {text: 'Draft', type: 'primary'})},
            {...row('Selected', '19:00 – 19:45', {text: 'Draft', type: 'primary'}), selected: true},
            {...row('Activated', '19:00 – 19:45', {text: 'Draft', type: 'primary'}), activated: true},
            {...row('Locked', '19:00 – 19:45', {text: 'Draft', type: 'primary'}), locked: true},
            {...row('Archived', '19:00 – 19:45', {text: 'Draft', type: 'primary'}), archived: true},
            {...row('Loading', '19:00 – 19:45', {text: 'Draft', type: 'primary'}), loading: true},
        ],
    },
};

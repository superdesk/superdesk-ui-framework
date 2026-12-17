import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {DropZone} from './DropZone';

const meta = {
    title: 'Components/Basic Components/DropZone',
    component: DropZone,
    parameters: {
        docs: {
            description: {
                component:
                    'Accepts dropped items and, as a `panel` with `onFileSelect`, picked files. `canDrop` decides ' +
                    'which drags it takes; an accepted drop does not reach drop handlers further up. The `plain` ' +
                    'appearance wraps existing content and shows the drop target only while dragging.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        appearance: {
            control: 'select',
            options: ['panel', 'plain'],
            table: {defaultValue: {summary: 'panel'}},
        },
        icon: {control: 'boolean'},
        iconSmall: {control: 'boolean', description: 'Smaller icon; needs `icon`'},
        heading: {control: 'text'},
        text: {control: 'text'},
        multiple: {control: 'boolean', description: 'Allow picking several files'},
        fileAccept: {control: 'text', description: 'The file input `accept` attribute'},
        disabled: {control: 'boolean'},
        className: {control: 'text'},
        onDrop: {action: 'dropped'},
        onFileSelect: {action: 'files selected'},
        canDrop: {control: false},
        width: {table: {disable: true}},
        state: {table: {disable: true}},
        value: {table: {disable: true}},
    },
} satisfies Meta<typeof DropZone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        appearance: 'panel',
        icon: true,
        heading: 'Upload files',
        text: 'Drag one or more files here to upload them, or click to pick them.',
        multiple: true,
        disabled: false,
    },
};

export const Plain: Story = {
    args: {
        appearance: 'plain',
        children: <div className="p-3 text-sm">Existing content. Drag a file over it to see the drop target.</div>,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        text: 'Uploads are not available right now.',
    },
};

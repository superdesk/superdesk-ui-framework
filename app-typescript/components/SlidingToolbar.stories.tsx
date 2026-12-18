import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {SlidingToolbar} from './SlidingToolbar';
import {Button} from './Button';
import {ButtonGroup} from './ButtonGroup';
import {SubNav} from './SubNav';

const meta = {
    title: 'Components/Containers/SlidingToolbar',
    component: SlidingToolbar,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Toolbar that slides over a bar, for example save and cancel while editing. It covers its ' +
                    'positioned parent. Inside a panel header, use `PanelHeaderSlidingToolbar`.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        side: {
            control: 'select',
            options: ['end', 'start'],
            description: 'Where the children sit. `start` places them directly, with no trailing group.',
            table: {defaultValue: {summary: 'end'}},
        },
    },
} satisfies Meta<typeof SlidingToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {side: 'end'},
    render: (args) => (
        <SubNav>
            <span className="p-2">Bar content underneath</span>
            <SlidingToolbar {...args}>
                <ButtonGroup align="end">
                    <Button text="Cancel" style="hollow" onClick={() => false} />
                    <Button text="Save" type="primary" onClick={() => false} />
                </ButtonGroup>
            </SlidingToolbar>
        </SubNav>
    ),
};

export const Toggle = {
    render: function Render() {
        const [editing, setEditing] = React.useState(false);

        return (
            <SubNav>
                <ButtonGroup align="end" padded>
                    <Button text="Edit" onClick={() => setEditing(true)} />
                </ButtonGroup>
                {editing && (
                    <SlidingToolbar>
                        <ButtonGroup align="end">
                            <Button text="Cancel" style="hollow" onClick={() => setEditing(false)} />
                            <Button text="Save" type="primary" onClick={() => setEditing(false)} />
                        </ButtonGroup>
                    </SlidingToolbar>
                )}
            </SubNav>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Click Edit to slide the toolbar in; Cancel or Save hides it.'}},
    },
} satisfies RenderStory;

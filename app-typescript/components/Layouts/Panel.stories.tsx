import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Panel, PanelContent, PanelContentBlock, PanelFooter, PanelHeader, PanelHeaderSlidingToolbar} from './Panel';
import {Button} from '../Button';
import {ButtonGroup} from '../ButtonGroup';
import {IconButton} from '../IconButton';
import {Rotate} from '../Rotate';
import {EmptyState} from '../EmptyState';

const meta = {
    title: 'Components/Containers/Panel',
    component: Panel,
    subcomponents: {
        PanelHeader,
        PanelHeaderSlidingToolbar,
        PanelContent,
        PanelContentBlock,
        PanelFooter,
    } as Record<string, React.ComponentType<unknown>>,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'Side panel with a header, scrolling content and a footer. It takes no width until `open` is ' +
                    'set, then slides to its `size`. Place it in a flex row next to the content it belongs to.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        open: {control: 'boolean', description: 'Shows the panel. Closed, it has no width.'},
        side: {control: 'select', options: ['left', 'right'], description: 'Which side the border is on.'},
        size: {
            control: 'select',
            options: [
                'xx-small',
                'x-small',
                'small',
                'medium',
                'large',
                'x-large',
                'xx-large',
                'xxx-large',
                'full',
                'auto',
            ],
            description:
                'Width when open: xx-small 240px, x-small 320px, small 400px, medium 480px, large 560px. ' +
                '`{custom: width}` sets any width.',
            table: {defaultValue: {summary: 'small'}},
        },
        background: {
            control: 'select',
            options: ['base', 'muted', 'subdued', 'transparent'],
            table: {defaultValue: {summary: 'base'}},
        },
        theme: {control: 'select', options: [undefined, 'light', 'dark']},
        className: {control: 'text'},
        children: {control: false},
    },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const text = (
    <>
        <p className="mb-2">
            Maecenas sed diam eget risus varius blandit sit amet non magna. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Maecenas faucibus mollis interdum. Cras justo odio, dapibus ac facilisis in, egestas eget
            quam.
        </p>
        <p>
            Aenean lacinia bibendum nulla sed consectetur. Etiam porta sem malesuada magna mollis euismod. Aenean eu leo
            quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.
        </p>
    </>
);

// The page the panel opens next to.
const page = (onOpen?: () => void) => (
    <div className="d-flex flex-grow items-center justify-center">
        {onOpen != null && <Button text="Open panel" type="primary" onClick={onOpen} />}
    </div>
);

export const Playground: Story = {
    args: {
        open: true,
        side: 'right',
        size: 'x-small',
        background: 'base',
    },
    render: (args) => (
        <div className="sd-stories-panel-frame border-light surface-color-muted">
            {page()}
            <Panel {...args}>
                <PanelHeader title="Panel title" onClose={() => false} />
                <PanelContent>
                    <PanelContentBlock>{text}</PanelContentBlock>
                </PanelContent>
                <PanelFooter>
                    <Button text="Clear" style="hollow" onClick={() => false} />
                    <Button text="Submit" type="primary" onClick={() => false} />
                </PanelFooter>
            </Panel>
        </div>
    ),
};

export const LeftPanel = {
    render: function Render() {
        const [open, setOpen] = React.useState(true);
        const [pinned, setPinned] = React.useState(false);

        return (
            <div className="sd-stories-panel-frame border-light surface-color-muted">
                <Panel side="left" size="x-small" open={open}>
                    <PanelHeader
                        title="Left panel"
                        onClose={() => setOpen(false)}
                        iconButtons={[
                            <Rotate key="pin" degrees={pinned ? 0 : 45}>
                                <IconButton
                                    iconV2="pin"
                                    ariaValue={pinned ? 'Unpin' : 'Pin'}
                                    onClick={() => setPinned(!pinned)}
                                />
                            </Rotate>,
                        ]}
                    />
                    <PanelContent>
                        <PanelContentBlock>{text}</PanelContentBlock>
                    </PanelContent>
                    <PanelFooter>
                        <Button text="Clear" style="hollow" onClick={() => false} />
                        <Button text="Submit" type="primary" onClick={() => false} />
                    </PanelFooter>
                </Panel>
                {page(open ? undefined : () => setOpen(true))}
            </div>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`iconButtons` adds buttons before the close button. Close the panel and open it again to see ' +
                    'it slide.',
            },
        },
    },
} satisfies RenderStory;

export const HeaderColors = {
    render: () => (
        <>
            {(['base', 'muted', 'emphasis', 'emphasis-strong'] as const).map((color) => (
                <div key={color} className="sd-stories-panel-frame border-light surface-color-muted">
                    {page()}
                    <Panel side="right" size="x-small" open>
                        <PanelHeader title={`color="${color}"`} color={color} onClose={() => false} />
                        <PanelContent>
                            <PanelContentBlock>{text}</PanelContentBlock>
                        </PanelContent>
                    </Panel>
                </div>
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg d-flex flex-col gap-2',
        controls: {disable: true},
        docs: {
            description: {
                story: '`emphasis` and `emphasis-strong` headers stay dark in both themes, so their content is light.',
            },
        },
    },
} satisfies RenderStory;

export const DarkTheme = {
    render: () => (
        <div className="sd-stories-panel-frame border-light surface-color-muted">
            {page()}
            <Panel side="right" size="small" open theme="dark">
                <PanelHeader title="Dark panel" color="emphasis-strong" onClose={() => false} />
                <PanelContent>
                    <PanelContentBlock>{text}</PanelContentBlock>
                </PanelContent>
                <PanelFooter>
                    <Button text="Clear" style="hollow" onClick={() => false} />
                    <Button text="Submit" type="primary" onClick={() => false} />
                </PanelFooter>
            </Panel>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: '`theme="dark"` switches the panel to the dark theme.'}},
    },
} satisfies RenderStory;

export const HeaderSlidingToolbar = {
    render: function Render() {
        const [editing, setEditing] = React.useState(false);

        return (
            <div className="sd-stories-panel-frame border-light surface-color-muted">
                {page()}
                <Panel side="right" size="small" open>
                    <PanelHeader title="Donec sed odio dui" onClose={() => false}>
                        {editing && (
                            <PanelHeaderSlidingToolbar right>
                                <ButtonGroup align="end">
                                    <Button text="Cancel" style="hollow" onClick={() => setEditing(false)} />
                                    <Button text="Save" type="primary" onClick={() => setEditing(false)} />
                                </ButtonGroup>
                            </PanelHeaderSlidingToolbar>
                        )}
                    </PanelHeader>
                    <PanelContent>
                        <PanelContentBlock>{text}</PanelContentBlock>
                    </PanelContent>
                    {!editing && (
                        <PanelFooter>
                            <Button text="Edit" onClick={() => setEditing(true)} />
                        </PanelFooter>
                    )}
                </Panel>
            </div>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`PanelHeaderSlidingToolbar` covers the header, for example with save and cancel while ' +
                    'editing. Click Edit to show it.',
            },
        },
    },
} satisfies RenderStory;

export const ContentStates = {
    render: () => (
        <div className="d-flex flex-col gap-2">
            <div className="sd-stories-panel-frame border-light surface-color-muted">
                {page()}
                <Panel side="right" size="x-small" open>
                    <PanelHeader title="Loading" />
                    <PanelContent loading>
                        <PanelContentBlock>{text}</PanelContentBlock>
                    </PanelContent>
                </Panel>
            </div>
            <div className="sd-stories-panel-frame border-light surface-color-muted">
                {page()}
                <Panel side="right" size="x-small" open>
                    <PanelHeader title="Empty" />
                    <PanelContent
                        empty
                        emptyTemplate={
                            <EmptyState title="Nothing here yet" description="Items you add show up here." />
                        }
                    />
                </Panel>
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: '`loading` covers the content with a spinner; `empty` shows `emptyTemplate` instead.',
            },
        },
    },
} satisfies RenderStory;

export const ContentBlockPadding = {
    render: () => (
        <div className="sd-stories-panel-frame border-light surface-color-muted">
            {page()}
            <Panel side="right" size="small" open>
                <PanelHeader title="Padding" />
                <PanelContent>
                    {([undefined, '0', '1-5', '3'] as const).map((padding) => (
                        <PanelContentBlock key={padding ?? 'default'} padding={padding}>
                            <div className="surface-color-subdued p-1">padding={padding ?? 'unset (16px)'}</div>
                        </PanelContentBlock>
                    ))}
                </PanelContent>
            </Panel>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: '`PanelContentBlock` padding: 0, 1-5 (12px), unset (16px) or 3 (24px).'}},
    },
} satisfies RenderStory;

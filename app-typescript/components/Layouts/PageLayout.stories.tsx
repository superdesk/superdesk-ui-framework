import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {PageLayout} from './PageLayout';
import {Panel, PanelHeader, PanelContent, PanelContentBlock} from './Panel';
import {SubNav} from '../SubNav';
import {ButtonGroup} from '../ButtonGroup';
import {NavButton} from '../NavButton';
import {Heading} from '../Text/Heading';
import {BoxedList, BoxedListItem} from '../Lists/BoxedList';
import {IconButton} from '../IconButton';
import {Label} from '../Label';
import {EmptyState} from '../EmptyState';

const noop = () => undefined;

const meta = {
    title: 'Patterns/Three-pane layout',
    component: PageLayout,
    parameters: {
        layout: 'padded',
        storyWrapper: 'sd-stories-page-frame border-light',
        docs: {
            description: {
                component:
                    'A header over a list, with a panel on each side: filters on the left, a preview of the ' +
                    'selected item on the right. `PageLayout` places the four parts and slides each side panel in ' +
                    'and out with `leftPanelOpen` and `rightPanelOpen`; the `Panel` inside it takes the same ' +
                    '`open` value. Panels push the main area aside rather than covering it.\n\n' +
                    '- Toggle the left panel from a `NavButton` at the start of the header.\n' +
                    '- Open the right panel by selecting an item, and mark that item `selected`.\n' +
                    '- Close either panel from its `PanelHeader`.\n' +
                    '- Set `fullHeight` when the parent is not a grid, so the layout fills it.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

const ITEMS = [
    {id: 1, status: 'Published', type: 'success', title: 'Select an item to open the right panel'},
    {id: 2, status: 'In progress', type: 'warning', title: 'Parturient pellentesque aenean commodo'},
    {id: 3, status: 'Canceled', type: 'alert', title: 'Lorem fringilla malesuada cursus'},
] as const;

const ThreePaneLayout = () => {
    const [leftPanelOpen, setLeftPanelOpen] = React.useState(false);
    const [selectedId, setSelectedId] = React.useState<number | null>(ITEMS[0].id);
    const selected = ITEMS.find((item) => item.id === selectedId);

    return (
        <PageLayout
            fullHeight
            header={
                <SubNav>
                    <ButtonGroup align="inline">
                        <NavButton
                            type="darker"
                            icon="filter-large"
                            text="Toggle filters"
                            toolTipFlow="right"
                            state={leftPanelOpen ? 'active' : 'normal'}
                            onClick={() => setLeftPanelOpen(!leftPanelOpen)}
                        />
                    </ButtonGroup>
                    <Heading type="h3" className="ms-2">
                        Layout example
                    </Heading>
                    <ButtonGroup align="end">
                        <NavButton icon="dots-vertical" text="More actions" toolTipFlow="left" onClick={noop} />
                    </ButtonGroup>
                </SubNav>
            }
            leftPanelOpen={leftPanelOpen}
            leftPanel={
                <Panel side="left" background="subdued" open={leftPanelOpen} size="x-small">
                    <PanelHeader title="Filters" onClose={() => setLeftPanelOpen(false)} />
                    <PanelContent>
                        <EmptyState
                            title="No filters yet"
                            description="Saved filters show up here."
                            size="small"
                            illustration="1"
                        />
                    </PanelContent>
                </Panel>
            }
            rightPanelOpen={selected != null}
            rightPanel={
                <Panel side="right" open={selected != null} size="x-small">
                    <PanelHeader title="Preview" onClose={() => setSelectedId(null)} />
                    <PanelContent>
                        <PanelContentBlock>
                            <p className="mb-2">{selected?.title}</p>
                            <p>
                                Maecenas sed diam eget risus varius blandit sit amet non magna. Lorem ipsum dolor sit
                                amet, consectetur adipiscing elit.
                            </p>
                        </PanelContentBlock>
                    </PanelContent>
                </Panel>
            }
            main={
                <BoxedList>
                    {ITEMS.map((item) => (
                        <BoxedListItem
                            key={item.id}
                            alignVertical="center"
                            clickable
                            density="compact"
                            selected={item.id === selectedId}
                            onClick={() => setSelectedId(item.id === selectedId ? null : item.id)}
                            actions={
                                <IconButton icon="dots-vertical" size="small" ariaValue="More actions" onClick={noop} />
                            }
                        >
                            <div className="d-flex items-center gap-1">
                                <Label style="translucent" text={item.status} type={item.type} />
                                <span>{item.title}</span>
                            </div>
                        </BoxedListItem>
                    ))}
                </BoxedList>
            }
        />
    );
};

const code = `
const [leftPanelOpen, setLeftPanelOpen] = React.useState(false);
const [selectedId, setSelectedId] = React.useState<number | null>(items[0].id);
const selected = items.find((item) => item.id === selectedId);

<PageLayout
    fullHeight
    header={
        <SubNav>
            <ButtonGroup align="inline">
                <NavButton
                    type="darker"
                    icon="filter-large"
                    text="Toggle filters"
                    toolTipFlow="right"
                    state={leftPanelOpen ? 'active' : 'normal'}
                    onClick={() => setLeftPanelOpen(!leftPanelOpen)}
                />
            </ButtonGroup>
            <Heading type="h3" className="ms-2">Layout example</Heading>
            <ButtonGroup align="end">
                <NavButton icon="dots-vertical" text="More actions" toolTipFlow="left" onClick={openMenu} />
            </ButtonGroup>
        </SubNav>
    }
    leftPanelOpen={leftPanelOpen}
    leftPanel={
        <Panel side="left" background="subdued" open={leftPanelOpen} size="x-small">
            <PanelHeader title="Filters" onClose={() => setLeftPanelOpen(false)} />
            <PanelContent>
                <EmptyState title="No filters yet" description="Saved filters show up here." size="small" illustration="1" />
            </PanelContent>
        </Panel>
    }
    rightPanelOpen={selected != null}
    rightPanel={
        <Panel side="right" open={selected != null} size="x-small">
            <PanelHeader title="Preview" onClose={() => setSelectedId(null)} />
            <PanelContent>
                <PanelContentBlock>{/* preview of the selected item */}</PanelContentBlock>
            </PanelContent>
        </Panel>
    }
    main={
        <BoxedList>
            {items.map((item) => (
                <BoxedListItem
                    key={item.id}
                    alignVertical="center"
                    clickable
                    density="compact"
                    selected={item.id === selectedId}
                    onClick={() => setSelectedId(item.id === selectedId ? null : item.id)}
                    actions={<IconButton icon="dots-vertical" size="small" ariaValue="More actions" onClick={openMenu} />}
                >
                    <div className="d-flex items-center gap-1">
                        <Label style="translucent" text={item.status} type={item.type} />
                        <span>{item.title}</span>
                    </div>
                </BoxedListItem>
            ))}
        </BoxedList>
    }
/>`;

export const Playground: Story = {
    name: 'Three-pane layout',
    render: () => <ThreePaneLayout />,
    parameters: {
        controls: {disable: true},
        docs: {source: {code: code.trim(), language: 'tsx'}},
    },
};

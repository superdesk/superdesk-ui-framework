import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {OverflowStack} from './OverflowStack';
import {Label} from '../Label';
import {Tag} from '../Tag';
import {Checkbox} from '../Checkbox';
import {CheckboxButton} from '../CheckboxButton';
import {IconButton} from '../IconButton';
import {Icon} from '../Icon';
import {ResizablePanels} from '../ResizablePanels';

const meta = {
    title: 'Components/Composite Components/OverflowStack',
    component: OverflowStack,
    parameters: {
        docs: {
            description: {
                component:
                    'Lays items out in a horizontal stack and moves the ones that do not fit into a popover. ' +
                    'Overflow is either `fixed` (a set number stays visible) or `auto` (measured against the ' +
                    'available width). Two APIs: `simple` takes ready-made nodes, `data` takes records plus render ' +
                    'functions, so an item can look different in the stack than it does in the popover.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['simple', 'data'],
            description:
                '`simple` renders the nodes in `items` as-is; `data` renders records through `renderVisibleItem` / `renderHiddenItem`.',
        },
        overflow: {
            description:
                '`{type: "fixed", max}` keeps a set number visible — `max: 0` collapses everything into the popover, ' +
                '`max: "show-all"` never overflows. `{type: "auto"}` measures the container and ' +
                'recalculates on resize.',
            table: {
                defaultValue: {summary: '{type: "fixed", max: 4}'},
            },
        },
        gap: {
            control: 'select',
            options: ['compact', 'loose', 'none'],
            table: {
                defaultValue: {summary: 'compact'},
            },
        },
        indicatorStyle: {
            control: 'select',
            options: ['count', 'dots'],
            description: '`count` shows "+N", `dots` shows an icon button.',
            table: {
                defaultValue: {summary: 'count'},
            },
        },
        indicatorIcon: {
            control: 'text',
            description: 'Icon for the `dots` indicator.',
            table: {
                defaultValue: {summary: 'dots'},
            },
        },
        showOnlyHiddenInPopover: {
            control: 'boolean',
            description: 'When true the popover lists only the items that did not fit, rather than all of them.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        overlap: {
            control: 'boolean',
            description: 'Pulls items together with a negative margin and lifts them on hover. For avatar stacks.',
            table: {
                defaultValue: {summary: 'false'},
            },
        },
        indicatorRadius: {
            control: 'select',
            options: ['x-small', 'small', 'medium', 'full'],
            table: {
                defaultValue: {summary: 'full'},
            },
        },
    },
} satisfies Meta<typeof OverflowStack>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

const labelItems = [
    <Label size="large" key="1" text="Breaking News" type="primary" />,
    <Label size="large" key="2" text="Sports" type="success" />,
    <Label size="large" key="3" text="Entertainment" type="warning" />,
    <Label size="large" key="4" text="Politics" type="highlight" />,
    <Label size="large" key="5" text="Technology" type="primary" />,
    <Label size="large" key="6" text="Health" type="success" />,
];

const tagItems = [
    <Tag key="1" text="React" />,
    <Tag key="2" text="TypeScript" />,
    <Tag key="3" text="JavaScript" />,
    <Tag key="4" text="HTML" />,
    <Tag key="5" text="CSS" />,
];

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        type: 'simple',
        items: labelItems,
        overflow: {type: 'fixed', max: 3},
    },
};

// 2. Fixed overflow
export const FixedOverflow = {
    name: 'Fixed overflow',
    render: () => (
        <div className="d-flex flex-col gap-2">
            <OverflowStack type="simple" items={labelItems} overflow={{type: 'fixed', max: 3}} />
            <OverflowStack type="simple" items={tagItems} overflow={{type: 'fixed', max: 2}} />
            <OverflowStack type="simple" items={tagItems} overflow={{type: 'fixed', max: 'show-all'}} />
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'A set number of items stays visible and the rest go behind the "+N" indicator. ' +
                    '`max: "show-all"` opts out of overflowing entirely — the third row shows no indicator.',
            },
        },
    },
} satisfies RenderStory;

// 3. Auto overflow
export const AutoOverflow = {
    name: 'Auto overflow',
    render: () => (
        <ResizablePanels direction="horizontal" secondarySize={{default: 30}}>
            <div className="p-2 border-medium radius-lg me-0-5">
                <OverflowStack type="simple" items={labelItems} overflow={{type: 'auto'}} indicatorStyle="dots" />
            </div>
            <div className="p-2" />
        </ResizablePanels>
    ),
    parameters: {
        layout: 'padded',
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Drag the divider. The stack measures its container and recalculates how many items fit, ' +
                    'down to a minimum of one. Hidden items stay mounted so their width can be measured.',
            },
        },
    },
} satisfies RenderStory;

// 4. Collapse everything
export const CollapseAll = {
    name: 'Collapse all',
    render: () => (
        <OverflowStack
            type="simple"
            items={labelItems}
            overflow={{type: 'fixed', max: 0}}
            indicatorStyle="dots"
            indicatorIcon="dots-vertical"
        />
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    '`max: 0` puts every item in the popover and leaves only the indicator. Use it when the ' +
                    'caller already knows there is no room — a compact toolbar, say — instead of measuring. ' +
                    '`indicatorIcon` picks the glyph for the `dots` indicator.',
            },
        },
    },
} satisfies RenderStory;

interface IContentType {
    id: string;
    label: string;
    icon: string;
    checked: boolean;
}

const CONTENT_TYPES: Array<IContentType> = [
    {id: 'text', label: 'Text', icon: 'text', checked: false},
    {id: 'photo', label: 'Photo', icon: 'photo', checked: true},
    {id: 'video', label: 'Video', icon: 'video', checked: false},
    {id: 'audio', label: 'Audio', icon: 'audio', checked: true},
    {id: 'slideshow', label: 'Slideshow', icon: 'slideshow', checked: false},
    {id: 'composite', label: 'Composite', icon: 'composite', checked: false},
];

const MultiSelectExample = () => {
    const [contentTypes, setContentTypes] = React.useState(CONTENT_TYPES);

    const toggle = (id: string, checked: boolean) => {
        setContentTypes((current) => current.map((item) => (item.id === id ? {...item, checked} : item)));
    };

    return (
        <OverflowStack
            type="data"
            items={contentTypes}
            overflow={{type: 'fixed', max: 3}}
            indicatorStyle="dots"
            renderVisibleItem={(data) => (
                <CheckboxButton
                    checked={data.checked}
                    label={{text: data.label, icon: data.icon, hidden: true}}
                    onChange={(checked) => toggle(data.id, checked)}
                />
            )}
            renderHiddenItem={(data) => (
                <Checkbox
                    checked={data.checked}
                    label={{text: data.label}}
                    onChange={(checked) => toggle(data.id, checked)}
                />
            )}
        />
    );
};

// 5. Data-driven multi-select
export const MultiSelect = {
    name: 'Multi-select',
    render: () => <MultiSelectExample />,
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'The `data` API renders the same record two ways: an icon toggle in the stack, a labelled ' +
                    'checkbox in the popover, both driven by one piece of caller state. The popover closes only on ' +
                    'a click outside it, so toggling several items in a row keeps it open.',
            },
        },
    },
} satisfies RenderStory;

interface IAction {
    label: string;
    icon: string;
}

const ACTIONS: Array<IAction> = [
    {label: 'Edit', icon: 'pencil'},
    {label: 'Duplicate', icon: 'copy'},
    {label: 'Export', icon: 'upload'},
    {label: 'Print', icon: 'print'},
    {label: 'Spike', icon: 'trash'},
];

const ActionMenuExample = () => {
    const [lastTriggered, setLastTriggered] = React.useState<string | null>(null);

    return (
        <div className="d-flex flex-col gap-2">
            <ResizablePanels direction="horizontal" secondarySize={{default: 30}}>
                <div className="p-2 border-medium radius-lg me-0-5">
                    <OverflowStack
                        type="data"
                        items={ACTIONS}
                        overflow={{type: 'auto'}}
                        indicatorStyle="dots"
                        indicatorIcon="dots-vertical"
                        showOnlyHiddenInPopover={true}
                        data-test-id="actions"
                        renderVisibleItem={(action) => (
                            <IconButton
                                icon={action.icon}
                                ariaValue={action.label}
                                data-test-id={action.label}
                                onClick={() => setLastTriggered(action.label)}
                            />
                        )}
                        renderHiddenItem={(action, index, closePopup) => (
                            <button
                                className="overflow-stack__menu-item"
                                aria-label={action.label}
                                data-test-id={action.label}
                                onClick={() => {
                                    setLastTriggered(action.label);
                                    closePopup();
                                }}
                            >
                                <Icon name={action.icon} />
                                <span>{action.label}</span>
                            </button>
                        )}
                    />
                </div>
                <div className="p-2" />
            </ResizablePanels>
            <p className="text-sm text-color-muted">
                {lastTriggered == null ? 'No action triggered yet.' : `Triggered: ${lastTriggered}`}
            </p>
        </div>
    );
};

// 6. Action toolbar
export const ActionToolbar = {
    name: 'Action toolbar',
    render: () => <ActionMenuExample />,
    parameters: {
        layout: 'padded',
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'The opposite case to multi-select: picking an item should dismiss the popover. ' +
                    '`renderHiddenItem` receives `closePopup` as its third argument for exactly that — items that ' +
                    'toggle state simply ignore it. `data-test-id` on the stack also gives the indicator and the ' +
                    'popover their own ids (`actions--indicator`, `actions--popover`), which matters because the ' +
                    'popover is portalled out of the container.',
            },
        },
    },
} satisfies RenderStory;

// 7. Overlap
export const Overlap = {
    render: () => <OverflowStack type="simple" items={tagItems} overflow={{type: 'fixed', max: 3}} overlap={true} />,
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Items are pulled together and lift on hover. Built for avatar stacks.',
            },
        },
    },
} satisfies RenderStory;

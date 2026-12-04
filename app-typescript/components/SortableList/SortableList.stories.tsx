import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import classNames from 'classnames';
import {SortableList, ISortableListMessages} from './SortableList';
import {BoxedList, BoxedListItem, BoxedListContentRow} from '../Lists/BoxedList';
import {DragHandle} from '../DragHandle';
import {IconButton} from '../IconButton';
import {IconV2} from '../IconV2';

const meta = {
    title: 'Components/SortableList',
    component: SortableList,
    parameters: {
        docs: {
            description: {
                component:
                    'Reorders a single list by dragging, built on `@hello-pangea/dnd`. ' +
                    'It adds no wrapper elements: `renderItem` receives `itemProps` for the item’s own root element and ' +
                    '`handleProps` for the element the user grabs, and `renderList` receives `listProps` for the list’s own container. ' +
                    'Spread them onto DOM elements, or onto components that forward their ref and pass unknown props through ' +
                    '(`BoxedList`, `BoxedListItem` and `DragHandle` do). Merge `itemProps.className` and `listProps.className` ' +
                    'with your own classes instead of overwriting them.\n\n' +
                    'The list is controlled: `onReorder` gets the reordered array, and the parent stores it. ' +
                    'Dropping an item outside the list, or pressing Escape, puts it back where it was.\n\n' +
                    '**Keyboard:** focus a handle with Tab, press Space to pick the item up, move it with the arrow keys, ' +
                    'press Space again to drop it, or Escape to cancel. Screen readers announce each step.\n\n' +
                    '**Limits:** one list per `SortableList`, so items can’t move between lists, and a `SortableList` can’t sit inside ' +
                    'another drag-and-drop context. Lists that wrap onto several rows, and grids, are not supported.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        items: {
            control: false,
            description: 'The items, in their current order.',
            table: {type: {summary: 'Array<T>'}},
        },
        getId: {
            control: false,
            description:
                'Returns a stable, unique id for an item. It is used as the React key and the drag id, so never use the index.',
            table: {type: {summary: '(item: T) => string'}},
        },
        renderItem: {
            control: false,
            description:
                'Renders an item. Spread `itemProps` onto its root element and `handleProps` onto the root or a handle inside it. ' +
                'Also receives `index`, `isDragging`, `isDropAnimating` and `isDragDisabled`.',
            table: {type: {summary: '(item: T, props: ISortableItemRenderProps) => ReactElement'}},
        },
        renderList: {
            control: false,
            description: 'Renders the container. Spread `listProps` onto it and render `children` as its only content.',
            table: {
                type: {summary: '(props: ISortableListRenderProps) => ReactElement'},
                defaultValue: {summary: '<div {...listProps}>{children}</div>'},
            },
        },
        onReorder: {
            control: false,
            description: 'Called after a drop that changed the order, with the reordered array and the move.',
            table: {type: {summary: '(items: Array<T>, change: {item, from, to}) => void'}},
        },
        direction: {
            control: 'inline-radio',
            options: ['vertical', 'horizontal'],
            description: 'Axis the items are laid out and dragged along.',
            table: {defaultValue: {summary: 'vertical'}},
        },
        disabled: {
            control: 'boolean',
            description: 'Turns dragging off for the whole list. Items render as usual.',
            table: {defaultValue: {summary: 'false'}},
        },
        isItemDisabled: {
            control: false,
            description: 'Returns true for items that can’t be picked up. Other items can still move past them.',
            table: {type: {summary: '(item: T, index: number) => boolean'}},
        },
        dragFromInteractiveElements: {
            control: 'boolean',
            description:
                'Lets a drag start on buttons, inputs and other interactive elements inside the handle. ' +
                'Off by default, so they keep working as usual.',
            table: {defaultValue: {summary: 'false'}},
        },
        portal: {
            control: 'boolean',
            description:
                'Renders the dragged item into `document.body`, so an ancestor with a `transform`, `filter` or `contain` ' +
                '(modals, sliding panels, the Storybook docs page) can’t offset it. Turn it off only when the item’s ' +
                'styles depend on the list’s classes or on a theme set on an ancestor.',
            table: {defaultValue: {summary: 'true'}},
        },
        messages: {
            control: false,
            description:
                'Screen reader texts: `instructions`, `lifted`, `moved`, `movedOutside`, `dropped` and `cancelled`. ' +
                'Positions are 1-based. Pass translated texts; anything left out falls back to English.',
            table: {type: {summary: 'ISortableListMessages'}},
        },
        onDragStart: {
            control: false,
            description: 'Called when an item is picked up.',
            table: {type: {summary: '(item: T, index: number) => void'}},
        },
        onDragEnd: {
            control: false,
            description:
                'Called when a drag ends, whether or not the order changed. `to` is null when the drag was cancelled ' +
                'or the item was dropped outside the list.',
            table: {type: {summary: '(item: T, from: number, to: number | null) => void'}},
        },
        className: {
            control: 'text',
            description: 'Extra classes, added to `listProps.className`.',
        },
    },
} satisfies Meta;

export default meta;
type Story = StoryObj;

interface IArticle {
    id: string;
    slugline: string;
    headline: string;
    desk: string;
    type: 'default' | 'primary' | 'success' | 'warning' | 'alert' | 'highlight';
}

const articles: Array<IArticle> = [
    {id: 'a1', slugline: 'ELECTION-RESULTS', headline: 'Coalition talks begin', desk: 'Politics', type: 'primary'},
    {id: 'a2', slugline: 'STORM-WARNING', headline: 'Coastal towns prepare', desk: 'Weather', type: 'warning'},
    {id: 'a3', slugline: 'MARKETS-CLOSE', headline: 'Shares end the week higher', desk: 'Business', type: 'success'},
    {id: 'a4', slugline: 'CUP-FINAL', headline: 'Extra time decides the cup', desk: 'Sport', type: 'default'},
    {id: 'a5', slugline: 'FESTIVAL-OPENS', headline: 'Film festival opens tonight', desk: 'Culture', type: 'highlight'},
];

const getArticleId = (article: IArticle) => article.id;

const ArticleContent = ({article}: {article: IArticle}) => (
    <>
        <BoxedListContentRow>
            <span className="text-xs font-medium text-color-muted">{article.slugline}</span>
        </BoxedListContentRow>
        <BoxedListContentRow>
            <span className="text-sm">{article.headline}</span>
        </BoxedListContentRow>
    </>
);

const useArticles = () => React.useState<Array<IArticle>>(articles);

interface IArticleListArgs {
    direction?: 'vertical' | 'horizontal';
    disabled?: boolean;
    dragFromInteractiveElements?: boolean;
    portal?: boolean;
    className?: string;
}

const ArticleList = (args: IArticleListArgs) => {
    const [items, setItems] = useArticles();

    return (
        <div className="sortable-list-story">
            <SortableList
                {...args}
                direction="vertical"
                items={items}
                getId={getArticleId}
                onReorder={setItems}
                renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
                renderItem={(article, {itemProps, handleProps}) => (
                    <BoxedListItem {...itemProps} {...handleProps} type={article.type}>
                        <ArticleContent article={article} />
                    </BoxedListItem>
                )}
            />
        </div>
    );
};

// Code for the "Show code" panel. Stories render through small stateful wrappers,
// which the generated preview would show instead of `SortableList`.
const tsx = (code: string) => ({code: code.trim(), language: 'tsx'});

const boxedListRender = `
    renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}`;

const boxedItemRender = `
    renderItem={(article, {itemProps, handleProps}) => (
        <BoxedListItem {...itemProps} {...handleProps} type={article.type}>
            <BoxedListContentRow>{article.headline}</BoxedListContentRow>
        </BoxedListItem>
    )}`;

const articleListCode = (args: IArticleListArgs = {}) => {
    const props = [
        args.disabled ? '\n    disabled' : '',
        args.dragFromInteractiveElements ? '\n    dragFromInteractiveElements' : '',
        args.portal === false ? '\n    portal={false}' : '',
        args.className ? `\n    className="${args.className}"` : '',
    ].join('');

    return `
const [articles, setArticles] = React.useState(initialArticles);

<SortableList
    items={articles}
    getId={(article) => article.id}
    onReorder={setArticles}${props}${boxedListRender}${boxedItemRender}
/>`;
};

// 1. PLAYGROUND
export const Playground: Story = {
    args: {
        disabled: false,
        dragFromInteractiveElements: false,
        portal: true,
    },
    argTypes: {
        direction: {control: false},
    },
    render: (args) => <ArticleList {...args} />,
    parameters: {
        docs: {
            // Dynamic, so the code follows the Controls.
            source: {
                type: 'dynamic',
                language: 'tsx',
                transform: (_code: string, {args}: {args: IArticleListArgs}) => articleListCode(args).trim(),
            },
            description: {
                story:
                    '`BoxedList` as the container and `BoxedListItem` as the item, ' +
                    'with the whole item as the handle. ' +
                    'The markup is the same as a plain `BoxedList`; only the drag attributes are added.',
            },
        },
    },
};

// 2. DRAG HANDLE
const ArticleListWithHandle = () => {
    const [items, setItems] = useArticles();

    return (
        <div className="sortable-list-story">
            <SortableList
                items={items}
                getId={getArticleId}
                onReorder={setItems}
                renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
                renderItem={(article, {itemProps, handleProps}) => (
                    <BoxedListItem
                        {...itemProps}
                        type={article.type}
                        media={<DragHandle {...handleProps} blank dotRows="fill" />}
                    >
                        <ArticleContent article={article} />
                    </BoxedListItem>
                )}
            />
        </div>
    );
};

export const DragHandleOnly = {
    name: 'Drag handle',
    render: () => <ArticleListWithHandle />,
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
const [articles, setArticles] = React.useState(initialArticles);

<SortableList
    items={articles}
    getId={(article) => article.id}
    onReorder={setArticles}${boxedListRender}
    renderItem={(article, {itemProps, handleProps}) => (
        <BoxedListItem
            {...itemProps}
            type={article.type}
            media={<DragHandle {...handleProps} blank dotRows="fill" />}
        >
            <BoxedListContentRow>{article.headline}</BoxedListContentRow>
        </BoxedListItem>
    )}
/>`),
            description: {
                story:
                    'Spread `handleProps` onto a handle instead of the item, so only the handle starts a drag and the rest ' +
                    'of the item stays free for clicks and text selection. Here it is a `DragHandle` in the `media` slot, ' +
                    'with `dotRows="fill"` so the dots run the full height of the item, whatever that height is.',
            },
        },
    },
};

// 3. LOCKED ITEMS
const LockedItemsList = () => {
    const [items, setItems] = useArticles();
    const locked = new Set(['a1', 'a4']);

    return (
        <div className="sortable-list-story">
            <SortableList
                items={items}
                getId={getArticleId}
                onReorder={setItems}
                isItemDisabled={(article) => locked.has(article.id)}
                renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
                renderItem={(article, {itemProps, handleProps, isDragDisabled}) => (
                    <BoxedListItem
                        {...itemProps}
                        {...handleProps}
                        type={article.type}
                        alignVertical="center"
                        actions={isDragDisabled ? <IconV2 name="lock-keyhole" size="small" /> : undefined}
                    >
                        <ArticleContent article={article} />
                    </BoxedListItem>
                )}
            />
        </div>
    );
};

export const LockedItems = {
    render: () => <LockedItemsList />,
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
const [articles, setArticles] = React.useState(initialArticles);
const lockedIds = new Set(['a1', 'a4']);

<SortableList
    items={articles}
    getId={(article) => article.id}
    onReorder={setArticles}
    isItemDisabled={(article) => lockedIds.has(article.id)}${boxedListRender}
    renderItem={(article, {itemProps, handleProps, isDragDisabled}) => (
        <BoxedListItem
            {...itemProps}
            {...handleProps}
            type={article.type}
            actions={isDragDisabled ? <IconV2 name="lock-keyhole" size="small" /> : undefined}
        >
            <BoxedListContentRow>{article.headline}</BoxedListContentRow>
        </BoxedListItem>
    )}
/>`),
            description: {
                story:
                    '`isItemDisabled` stops single items from being picked up; `renderItem` gets `isDragDisabled` to mark them. ' +
                    'Other items can still be dropped above or below them.',
            },
        },
    },
};

// 4. DISABLED
export const Disabled = {
    render: () => <ArticleList disabled />,
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(articleListCode({disabled: true})),
            description: {
                story: '`disabled` turns dragging off for the whole list, for example while the order is being saved.',
            },
        },
    },
};

// 5. INTERACTIVE CONTENT
const InteractiveList = ({dragFromInteractiveElements}: {dragFromInteractiveElements: boolean}) => {
    const [items, setItems] = useArticles();

    return (
        <SortableList
            items={items}
            getId={getArticleId}
            onReorder={setItems}
            dragFromInteractiveElements={dragFromInteractiveElements}
            renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
            renderItem={(article, {itemProps, handleProps}) => (
                <BoxedListItem
                    {...itemProps}
                    {...handleProps}
                    type={article.type}
                    alignVertical="center"
                    actions={
                        <IconButton
                            iconV2="trash"
                            ariaValue="Remove"
                            size="small"
                            onClick={() => setItems(items.filter(({id}) => id !== article.id))}
                        />
                    }
                >
                    <ArticleContent article={article} />
                </BoxedListItem>
            )}
        />
    );
};

const interactiveCode = (dragFromInteractiveElements: boolean) => `
<SortableList
    items={articles}
    getId={(article) => article.id}
    onReorder={setArticles}${dragFromInteractiveElements ? '\n    dragFromInteractiveElements' : ''}${boxedListRender}
    renderItem={(article, {itemProps, handleProps}) => (
        <BoxedListItem
            {...itemProps}
            {...handleProps}
            type={article.type}
            actions={
                <IconButton
                    iconV2="trash"
                    ariaValue="Remove"
                    size="small"
                    onClick={() => setArticles(articles.filter(({id}) => id !== article.id))}
                />
            }
        >
            <BoxedListContentRow>{article.headline}</BoxedListContentRow>
        </BoxedListItem>
    )}
/>`;

export const InteractiveContent = {
    render: () => (
        <div className="d-flex flex-wrap items-start gap-4">
            <div className="sortable-list-story d-flex flex-col gap-1">
                <span className="text-xs text-color-muted">dragFromInteractiveElements off (default)</span>
                <InteractiveList dragFromInteractiveElements={false} />
            </div>
            <div className="sortable-list-story d-flex flex-col gap-1">
                <span className="text-xs text-color-muted">dragFromInteractiveElements on</span>
                <InteractiveList dragFromInteractiveElements />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
const [articles, setArticles] = React.useState(initialArticles);

// Left: the default
${interactiveCode(false).trim()}

// Right
${interactiveCode(true).trim()}`),
            description: {
                story:
                    'By default a drag can’t start on a button, input, textarea, select or contenteditable inside the handle, ' +
                    'so the remove button just works. With `dragFromInteractiveElements`, pressing it and moving starts a drag.',
            },
        },
    },
};

// 6. HORIZONTAL
const tags = ['Politics', 'Economy', 'Sport', 'Culture', 'Science'];

const HorizontalList = () => {
    const [items, setItems] = React.useState(tags);

    return (
        <SortableList
            items={items}
            getId={(tag) => tag}
            onReorder={setItems}
            direction="horizontal"
            renderList={({listProps, children}) => (
                <ul {...listProps} className={classNames(listProps.className, 'sortable-list-story__chips')}>
                    {children}
                </ul>
            )}
            renderItem={(tag, {itemProps, handleProps}) => (
                <li
                    {...itemProps}
                    {...handleProps}
                    className={classNames(
                        itemProps.className,
                        'sortable-list-story__chip text-sm surface-color-base radius-full',
                    )}
                >
                    {tag}
                </li>
            )}
        />
    );
};

export const Horizontal = {
    render: () => <HorizontalList />,
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
const [tags, setTags] = React.useState(['Politics', 'Economy', 'Sport', 'Culture', 'Science']);

<SortableList
    items={tags}
    getId={(tag) => tag}
    onReorder={setTags}
    direction="horizontal"
    renderList={({listProps, children}) => (
        <ul {...listProps} className={classNames(listProps.className, 'tag-list')}>
            {children}
        </ul>
    )}
    renderItem={(tag, {itemProps, handleProps}) => (
        <li {...itemProps} {...handleProps} className={classNames(itemProps.className, 'tag')}>
            {tag}
        </li>
    )}
/>`),
            description: {
                story:
                    '`direction="horizontal"` for a single row. The list must not wrap onto a second row. ' +
                    'This one uses a plain `<ul>` and `<li>` and merges the classes from `listProps` and `itemProps` with its own.',
            },
        },
    },
};

// 7. DEFAULT CONTAINER
const DefaultContainerList = () => {
    const [items, setItems] = React.useState(tags);

    return (
        <div className="sortable-list-story">
            <SortableList
                items={items}
                getId={(tag) => tag}
                onReorder={setItems}
                renderItem={(tag, {itemProps, handleProps, index, isDragging}) => (
                    <div
                        {...itemProps}
                        {...handleProps}
                        className={classNames(
                            itemProps.className,
                            'sortable-list-story__row surface-color-base text-sm',
                        )}
                    >
                        <span className="text-color-muted">{index + 1}.</span>
                        <span>{tag}</span>
                        {isDragging && <span className="text-xs text-color-muted">moving</span>}
                    </div>
                )}
            />
        </div>
    );
};

export const DefaultContainer = {
    render: () => <DefaultContainerList />,
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
const [tags, setTags] = React.useState(['Politics', 'Economy', 'Sport', 'Culture', 'Science']);

<SortableList
    items={tags}
    getId={(tag) => tag}
    onReorder={setTags}
    renderItem={(tag, {itemProps, handleProps, index, isDragging}) => (
        <div {...itemProps} {...handleProps} className={classNames(itemProps.className, 'tag-row')}>
            <span>{index + 1}.</span>
            <span>{tag}</span>
            {isDragging && <span>moving</span>}
        </div>
    )}
/>`),
            description: {
                story:
                    'Without `renderList`, the items go into a `<div>`. ' +
                    '`renderItem` also gets the current `index` and ' +
                    '`isDragging`, used here to number the rows and label the one being moved.',
            },
        },
    },
};

// 8. PORTAL
export const Portal = {
    render: () => (
        <div className="d-flex flex-wrap items-start gap-4">
            <div className="sortable-list-story sortable-list-story__transformed d-flex flex-col gap-1">
                <span className="text-xs text-color-muted">
                    portal off: the dragged item jumps away from the pointer
                </span>
                <ArticleList portal={false} />
            </div>
            <div className="sortable-list-story sortable-list-story__transformed d-flex flex-col gap-1">
                <span className="text-xs text-color-muted">portal on (default)</span>
                <ArticleList />
            </div>
        </div>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
// Left. The right-hand list is the same without \`portal={false}\`.
${articleListCode({portal: false}).trim()}`),
            description: {
                story:
                    'Both lists sit inside an element with a `transform`, like a modal or sliding panel. ' +
                    'The dragged item is positioned with `position: fixed`, which a transformed ancestor breaks. ' +
                    '`portal`, on by default, moves the dragged item into `document.body` ' +
                    'for the length of the drag. ' +
                    '`BoxedListItem` doesn’t need its list’s classes for its styles, so it looks the same there.',
            },
        },
    },
};

// 9. SCROLLING
const desks = ['Politics', 'Weather', 'Business', 'Sport', 'Culture'];
const types: Array<IArticle['type']> = ['primary', 'warning', 'success', 'default', 'highlight'];

const manyArticles: Array<IArticle> = Array.from({length: 30}, (_, i) => ({
    id: `story-${i + 1}`,
    slugline: `STORY-${String(i + 1).padStart(2, '0')}`,
    headline: `${desks[i % desks.length]} update ${i + 1}`,
    desk: desks[i % desks.length],
    type: types[i % types.length],
}));

const ScrollingList = () => {
    const [items, setItems] = React.useState(manyArticles);

    return (
        <div className="sortable-list-story__scroll-area overflow-y-auto">
            <SortableList
                items={items}
                getId={getArticleId}
                onReorder={setItems}
                renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
                renderItem={(article, {itemProps, handleProps}) => (
                    <BoxedListItem {...itemProps} {...handleProps} type={article.type}>
                        <ArticleContent article={article} />
                    </BoxedListItem>
                )}
            />
        </div>
    );
};

export const Scrolling = {
    render: () => <ScrollingList />,
    parameters: {
        layout: 'fullscreen',
        controls: {disable: true},
        docs: {
            source: tsx(`
const [articles, setArticles] = React.useState(initialArticles);

<div className="max-h-30 overflow-y-auto">
    <SortableList
        items={articles}
        getId={(article) => article.id}
        onReorder={setArticles}
        renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
        renderItem={(article, {itemProps, handleProps}) => (
            <BoxedListItem {...itemProps} {...handleProps} type={article.type}>
                <BoxedListContentRow>{article.headline}</BoxedListContentRow>
            </BoxedListItem>
        )}
    />
</div>`),
            description: {
                story:
                    'Thirty items in a container with `overflow-y: auto`. ' +
                    'Drag an item towards the top or bottom edge, or past it, and the container scrolls; ' +
                    'the closer to the edge, the faster. The page scrolls the same way when the list is longer ' +
                    'than the window. Only one scroll container per list is supported.',
            },
        },
    },
};

// 10. EVENTS AND ANNOUNCEMENTS
const EventsList = () => {
    const [items, setItems] = useArticles();
    const [log, setLog] = React.useState<Array<string>>([]);
    const write = (line: string) => setLog((previous) => [line, ...previous].slice(0, 8));

    const announce =
        <TArgs extends Array<number>>(format: (...args: TArgs) => string) =>
        (...args: TArgs) => {
            const message = format(...args);

            write(`announce: ${message}`);

            return message;
        };

    const messages: ISortableListMessages = {
        instructions:
            'Press Space to pick the article up, the arrow keys to move it, Space to drop it and Escape to cancel.',
        lifted: announce((position, total) => `Picked up article ${position} of ${total}.`),
        moved: announce((position, total) => `Now at position ${position} of ${total}.`),
        movedOutside: announce(() => 'Outside the list. Dropping here cancels.'),
        dropped: announce((from, to) => `Moved the article from position ${from} to ${to}.`),
        cancelled: announce((position) => `Cancelled. The article stays at position ${position}.`),
    };

    return (
        <div className="d-flex flex-wrap items-start gap-4">
            <div className="sortable-list-story">
                <SortableList
                    items={items}
                    getId={getArticleId}
                    messages={messages}
                    onDragStart={(article, index) => write(`onDragStart: ${article.slugline} from ${index}`)}
                    onDragEnd={(article, from, to) => write(`onDragEnd: ${article.slugline} ${from} → ${to ?? 'null'}`)}
                    onReorder={(reordered, {item, from, to}) => {
                        write(`onReorder: ${item.slugline} ${from} → ${to}`);
                        setItems(reordered);
                    }}
                    renderList={({listProps, children}) => <BoxedList {...listProps}>{children}</BoxedList>}
                    renderItem={(article, {itemProps, handleProps}) => (
                        <BoxedListItem {...itemProps} {...handleProps} type={article.type}>
                            <ArticleContent article={article} />
                        </BoxedListItem>
                    )}
                />
            </div>
            <ol className="sortable-list-story sortable-list-story__log d-flex flex-col gap-0-5 p-1-5 radius-sm surface-color-base text-xs">
                {log.length === 0 ? (
                    <li className="text-color-muted">Drag an item, or focus one and press Space.</li>
                ) : (
                    log.map((line, i) => <li key={log.length - i}>{line}</li>)
                )}
            </ol>
        </div>
    );
};

export const EventsAndAnnouncements = {
    render: () => <EventsList />,
    parameters: {
        controls: {disable: true},
        docs: {
            source: tsx(`
const [articles, setArticles] = React.useState(initialArticles);

<SortableList
    items={articles}
    getId={(article) => article.id}
    onReorder={(reordered, {item, from, to}) => {
        console.log('onReorder', item.slugline, from, to);
        setArticles(reordered);
    }}
    onDragStart={(article, index) => console.log('onDragStart', article.slugline, index)}
    onDragEnd={(article, from, to) => console.log('onDragEnd', article.slugline, from, to)}
    messages={{
        instructions: gettext('Press Space to pick the article up, the arrow keys to move it, ...'),
        lifted: (position, total) => gettext('Picked up article {{position}} of {{total}}.', {position, total}),
        moved: (position, total) => gettext('Now at position {{position}} of {{total}}.', {position, total}),
        movedOutside: () => gettext('Outside the list. Dropping here cancels.'),
        dropped: (from, to) => gettext('Moved the article from position {{from}} to {{to}}.', {from, to}),
        cancelled: (position) => gettext('Cancelled. The article stays at position {{position}}.', {position}),
    }}${boxedListRender}${boxedItemRender}
/>`),
            description: {
                story:
                    'The log shows the callbacks and, prefixed with `announce`, what a screen reader reads out. ' +
                    'Every text here comes from `messages`; pass translated ones the same way. ' +
                    '`onDragEnd` runs after every drag; `onReorder` only when the order changed. ' +
                    'Drop an item where it started, or press Escape, to see the difference.',
            },
        },
    },
};

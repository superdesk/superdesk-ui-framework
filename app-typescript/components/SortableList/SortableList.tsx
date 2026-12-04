import * as React from 'react';
import classNames from 'classnames';
import {
    DragDropContext,
    Draggable,
    DraggableProvided,
    DraggableProvidedDraggableProps,
    DraggableProvidedDragHandleProps,
    DraggableRubric,
    DraggableStateSnapshot,
    Droppable,
    DroppableProvided,
    DroppableProvidedProps,
    DragStart,
    DragUpdate,
    DropResult,
    ResponderProvided,
} from '@hello-pangea/dnd';

/**
 * Props for the element that becomes the draggable item. Spread them onto the item's root DOM element
 * (or a component that forwards its ref and passes unknown props through). `className` must be merged
 * with the item's own class, not overwritten.
 */
export type ISortableItemProps = DraggableProvidedDraggableProps & {
    ref: (element: HTMLElement | null) => void;
    className: string;
};

/**
 * Props for the element the user grabs. Spread them onto the item root to make the whole item the handle,
 * or onto a dedicated handle inside it. Empty when the item can't be dragged.
 */
export type ISortableHandleProps = Partial<DraggableProvidedDragHandleProps>;

export interface ISortableItemRenderProps {
    itemProps: ISortableItemProps;
    handleProps: ISortableHandleProps;
    index: number;
    isDragging: boolean;
    isDropAnimating: boolean;
    isDragDisabled: boolean;
}

export type ISortableListProps = DroppableProvidedProps & {
    ref: (element: HTMLElement | null) => void;
    className: string;
    style?: React.CSSProperties;
};

export interface ISortableListRenderProps {
    listProps: ISortableListProps;
    // The items followed by the drop placeholder. Render it as the list's only content.
    children: React.ReactNode;
    isDraggingOver: boolean;
}

export interface ISortableListChange<T> {
    item: T;
    from: number;
    to: number;
}

// Screen reader announcements. Positions are 1-based. A message left out falls back to the English default.
export interface ISortableListMessages {
    instructions?: string;
    lifted?(position: number, total: number): string;
    moved?(position: number, total: number): string;
    movedOutside?(): string;
    dropped?(from: number, to: number): string;
    cancelled?(position: number): string;
}

interface IProps<T> {
    items: Array<T>;
    getId(item: T): string;
    renderItem(item: T, props: ISortableItemRenderProps): React.ReactElement;
    renderList?(props: ISortableListRenderProps): React.ReactElement; // defaults to a `<div>`
    onReorder(items: Array<T>, change: ISortableListChange<T>): void;
    direction?: 'vertical' | 'horizontal'; // defaults to 'vertical'
    disabled?: boolean;
    isItemDisabled?(item: T, index: number): boolean;
    dragFromInteractiveElements?: boolean;
    portal?: boolean; // defaults to true
    messages?: ISortableListMessages;
    onDragStart?(item: T, index: number): void;
    onDragEnd?(item: T, from: number, to: number | null): void;
    className?: string;
}

function moveItem<T>(items: Array<T>, from: number, to: number): Array<T> {
    const result = items.slice();
    const [moved] = result.splice(from, 1);

    result.splice(to, 0, moved);

    return result;
}

/**
 * Reorders a single list by dragging, with the mouse, touch or keyboard.
 *
 * It renders no wrapper elements: `renderItem` gets the props for the item's own root element,
 * and `renderList` gets the props for the list's own container.
 */
export function SortableList<T>(props: IProps<T>): React.ReactElement {
    const {items, getId, messages = {}, disabled = false, direction = 'vertical'} = props;
    const total = items.length;
    const listRef = React.useRef<HTMLElement | null>(null);

    // The library measures items by their margin box and ignores `gap`, so displaced items end up off by
    // the gap. While dragging, the gap is swapped for an end margin on every item, and the list's own end margin
    // shrinks by the same amount to keep the layout still. Meanwhile items transition only their transform,
    // and nothing for one frame after the drop, so margins change instantly.
    const [dragSpacing, setDragSpacing] = React.useState<React.CSSProperties | null>(null);
    const [settling, setSettling] = React.useState(false);

    // The library cancels a drag on Escape but lets the key event carry on, so a dialog the list sits in would
    // close too. While dragging, Escape stops at the window. The library listens on the window as well, so it still
    // gets the key. Registered on mount, so it runs before the library's listener and still sees the drag in progress.
    const draggingRef = React.useRef(false);

    React.useEffect(() => {
        const stopEscapeDuringDrag = (event: KeyboardEvent) => {
            if (draggingRef.current && event.key === 'Escape') {
                event.stopPropagation();
            }
        };

        window.addEventListener('keydown', stopEscapeDuringDrag, true);

        return () => window.removeEventListener('keydown', stopEscapeDuringDrag, true);
    }, []);

    const handleBeforeCapture = () => {
        if (listRef.current == null) {
            return;
        }

        const style = window.getComputedStyle(listRef.current);
        const vertical = direction === 'vertical';
        const gap = vertical ? style.rowGap : style.columnGap;

        if (parseFloat(gap) > 0) {
            // Called from the library's native listeners, outside React's batching, so this renders before it measures.
            setDragSpacing({
                '--reorderable-list-drag-gap': gap,
                '--reorderable-list-drag-margin-end': vertical ? style.marginBlockEnd : style.marginInlineEnd,
            } as React.CSSProperties);
        }
    };

    const isDragDisabled = (item: T, index: number) => disabled || props.isItemDisabled?.(item, index) === true;

    const handleDragStart = (start: DragStart, provided: ResponderProvided) => {
        draggingRef.current = true;

        if (messages.lifted != null) {
            provided.announce(messages.lifted(start.source.index + 1, total));
        }

        props.onDragStart?.(items[start.source.index], start.source.index);
    };

    const handleDragUpdate = (update: DragUpdate, provided: ResponderProvided) => {
        if (update.destination == null) {
            if (messages.movedOutside != null) {
                provided.announce(messages.movedOutside());
            }
        } else if (messages.moved != null) {
            provided.announce(messages.moved(update.destination.index + 1, total));
        }
    };

    const handleDragEnd = (result: DropResult, provided: ResponderProvided) => {
        draggingRef.current = false;

        if (dragSpacing != null) {
            setDragSpacing(null);
            setSettling(true);
            window.requestAnimationFrame(() => window.requestAnimationFrame(() => setSettling(false)));
        }

        const from = result.source.index;
        const to = result.reason === 'DROP' && result.destination != null ? result.destination.index : null;

        if (to == null) {
            if (messages.cancelled != null) {
                provided.announce(messages.cancelled(from + 1));
            }
        } else if (messages.dropped != null) {
            provided.announce(messages.dropped(from + 1, to + 1));
        }

        props.onDragEnd?.(items[from], from, to);

        if (to != null && to !== from) {
            props.onReorder(moveItem(items, from, to), {item: items[from], from, to});
        }
    };

    const renderDraggable = (
        item: T,
        index: number,
        provided: DraggableProvided,
        snapshot: DraggableStateSnapshot,
    ): React.ReactElement => {
        const itemDisabled = isDragDisabled(item, index);

        return props.renderItem(item, {
            itemProps: {
                ...provided.draggableProps,
                ref: provided.innerRef,
                className: classNames('reorderable-list__item', {
                    'reorderable-list__item--dragging': snapshot.isDragging,
                    'reorderable-list__item--drag-disabled': itemDisabled,
                }),
            },
            handleProps: provided.dragHandleProps ?? {},
            index,
            isDragging: snapshot.isDragging,
            isDropAnimating: snapshot.isDropAnimating,
            isDragDisabled: itemDisabled,
        });
    };

    const renderClone =
        props.portal !== false
            ? (provided: DraggableProvided, snapshot: DraggableStateSnapshot, rubric: DraggableRubric) =>
                  renderDraggable(items[rubric.source.index], rubric.source.index, provided, snapshot)
            : undefined;

    const renderList =
        props.renderList ?? (({listProps, children}: ISortableListRenderProps) => <div {...listProps}>{children}</div>);

    return (
        <DragDropContext
            onBeforeCapture={handleBeforeCapture}
            onDragStart={handleDragStart}
            onDragUpdate={handleDragUpdate}
            onDragEnd={handleDragEnd}
            dragHandleUsageInstructions={messages.instructions}
        >
            <Droppable
                droppableId="reorderable-list"
                direction={direction}
                isDropDisabled={disabled}
                renderClone={renderClone}
            >
                {(provided: DroppableProvided, snapshot) =>
                    renderList({
                        listProps: {
                            ...provided.droppableProps,
                            ref: (element: HTMLElement | null) => {
                                listRef.current = element;
                                provided.innerRef(element);
                            },
                            className: classNames(
                                'reorderable-list',
                                `reorderable-list--${direction}`,
                                {
                                    'reorderable-list--dragging-over': snapshot.isDraggingOver,
                                    'reorderable-list--gap-as-margin': dragSpacing != null,
                                    'reorderable-list--settling': settling,
                                },
                                props.className,
                            ),
                            ...(dragSpacing != null ? {style: dragSpacing} : {}),
                        },
                        isDraggingOver: snapshot.isDraggingOver,
                        children: (
                            <>
                                {items.map((item, index) => (
                                    <Draggable
                                        key={getId(item)}
                                        draggableId={getId(item)}
                                        index={index}
                                        isDragDisabled={isDragDisabled(item, index)}
                                        disableInteractiveElementBlocking={props.dragFromInteractiveElements}
                                    >
                                        {(draggableProvided, draggableSnapshot) =>
                                            renderDraggable(item, index, draggableProvided, draggableSnapshot)
                                        }
                                    </Draggable>
                                ))}
                                {provided.placeholder}
                            </>
                        ),
                    })
                }
            </Droppable>
        </DragDropContext>
    );
}

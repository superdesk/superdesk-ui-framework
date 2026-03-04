import * as React from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';
import {Droppable, Draggable, DraggableProvidedDragHandleProps} from '@hello-pangea/dnd';
import {ILayoutRow, ILayoutItem, IItemWidth, widthToFraction} from './FormLayoutEditor';
import {FormLayoutItem} from './FormLayoutItem';
import {Button} from '../Button';
import {DragHandle} from '../DragHandle';
import {WithPopover} from '../WithPopover';

interface IProps {
    row: ILayoutRow;
    isPhantom: boolean;
    isDragging: boolean;
    isDraggingAny: boolean;
    activeItemDragSourceRowId: string | null;
    dragHandleProps: DraggableProvidedDragHandleProps | null | undefined;
    rowRef: React.RefObject<HTMLDivElement>;
    renderItem: (item: ILayoutItem) => React.ReactNode;
    onEditItem: (itemId: string) => void;
    onRemoveItem: (itemId: string) => void;
    onAddItem: (rowId: string) => void;
    onResizeStart: (
        rowId: string,
        leftItemId: string,
        rightItemId: string | null,
        startX: number,
        leftStartWidth: IItemWidth,
        rightStartWidth: IItemWidth | null,
    ) => void;
    activeResizeLeftId: string | null;
    renderAddItemContent?: (rowId: string, closePopover: () => void) => React.ReactNode;
    phantomIsDraggingOver: boolean;
}

export class FormLayoutRow extends React.PureComponent<IProps> {
    render() {
        const {
            row,
            isPhantom,
            isDragging,
            isDraggingAny,
            activeItemDragSourceRowId,
            dragHandleProps,
            rowRef,
            renderItem,
            onEditItem,
            onRemoveItem,
            onAddItem,
            onResizeStart,
            activeResizeLeftId,
            renderAddItemContent,
            phantomIsDraggingOver,
        } = this.props;

        const rowClasses = classNames('form-layout-editor__row', {
            'form-layout-editor__row--phantom': isPhantom,
            'form-layout-editor__row--is-dragging': isDragging,
        });

        const canAddMore = row.items.length < 4;

        // Cumulative left-edge % for each internal resize handle (boundary after item[i]).
        const resizeHandlePositions: Array<number> = [];
        let cumPct = 0;
        for (let i = 0; i < row.items.length - 1; i++) {
            cumPct += widthToFraction(row.items[i].width) * 100;
            resizeHandlePositions.push(cumPct);
        }

        // Right-edge handle position (after the last item, when >= 2 items).
        const hasRightEdgeHandle = row.items.length >= 2;
        const rightEdgePct = row.items.reduce((sum, item) => sum + widthToFraction(item.width) * 100, 0);

        // Render the add-item button, optionally wrapped in WithPopover.
        const renderAddButton = (rowId: string) => {
            if (renderAddItemContent != null) {
                return (
                    <WithPopover component={({closePopup}) => <>{renderAddItemContent!(rowId, closePopup)}</>}>
                        {(toggle) => (
                            <Button
                                text="Add item"
                                iconOnly={true}
                                shape="round"
                                type="tertiary"
                                tooltip="Add item"
                                icon="plus-large"
                                noMargin={true}
                                size="small"
                                onClick={(e) => toggle(e.currentTarget as HTMLElement)}
                            />
                        )}
                    </WithPopover>
                );
            }
            return (
                <Button
                    text="Add item"
                    iconOnly={true}
                    shape="round"
                    type="primary"
                    tooltip="Add item"
                    icon="plus-large"
                    noMargin={true}
                    size="small"
                    onClick={() => onAddItem(rowId)}
                />
            );
        };

        return (
            <div className={rowClasses}>
                {!isPhantom && (
                    <div className="form-layout-editor__row-handle" {...dragHandleProps}>
                        <DragHandle dotRows="7" dotsInRow="2" blank={true} />
                    </div>
                )}

                <div className="form-layout-editor__row-body">
                    {/*
                     * form-layout-editor__droppable-area is position:relative so the Droppable fills it
                     * and absolutely-positioned resize handles key off the same coordinate
                     * space as the item flex-basis percentages.
                     */}
                    <div className="form-layout-editor__droppable-area" ref={rowRef}>
                        <Droppable
                            droppableId={row.id}
                            direction="horizontal"
                            type="ITEM"
                            isDropDisabled={
                                !isPhantom &&
                                row.items.length >= 4 &&
                                activeItemDragSourceRowId !== null &&
                                activeItemDragSourceRowId !== row.id
                            }
                        >
                            {(provided, snapshot) => {
                                return (
                                <div
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                    className={classNames(
                                        'form-layout-editor__row-items',
                                        `form-layout-editor__row-items--count-${row.items.length}`,
                                        {
                                            'form-layout-editor__row-items--drag-over': snapshot.isDraggingOver,
                                        },
                                    )}
                                >
                                    {!isPhantom && row.items.map((item, itemIndex) => (
                                        <Draggable key={item.id} draggableId={item.id} index={itemIndex}>
                                            {(provided2, snapshot2) => {
                                                const child = (
                                                    <div
                                                        ref={provided2.innerRef}
                                                        {...provided2.draggableProps}
                                                        className={`form-layout-editor__item-slot form-layout-editor__item-slot--width-${item.width}`}
                                                        style={provided2.draggableProps.style}
                                                    >
                                                        <FormLayoutItem
                                                            item={item}
                                                            isDragging={snapshot2.isDragging}
                                                            isDraggingAny={isDraggingAny}
                                                            dragHandleProps={provided2.dragHandleProps}
                                                            renderItem={renderItem}
                                                            onEditItem={onEditItem}
                                                            onRemoveItem={onRemoveItem}
                                                        />
                                                    </div>
                                                );
                                                return snapshot2.isDragging
                                                    ? ReactDOM.createPortal(child, document.body)
                                                    : child;
                                            }}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                                );
                            }}
                        </Droppable>

                        {/*
                         * phantom-inner lives OUTSIDE the Droppable's innerRef so DnD
                         * never sees it as a non-Draggable child.  position:absolute
                         * (inset:0) means it visually covers the droppable area without
                         * affecting the flex layout DnD measures.
                         * Visibility is driven by phantomIsDraggingOver (from onDragUpdate
                         * in FormLayoutEditor) rather than snapshot.isDraggingOver to avoid
                         * keeping non-Draggable content inside the innerRef subtree.
                         */}
                        {isPhantom && (
                            <div className={classNames('form-layout-editor__phantom-inner', {
                                'form-layout-editor__phantom-inner--drag-over': phantomIsDraggingOver,
                            })}>
                                <span className="form-layout-editor__empty-prompt">
                                    Drag an item here to create a new row
                                </span>
                                {renderAddButton(row.id)}
                            </div>
                        )}

                        {/*
                         * Resize handles live OUTSIDE the Droppable DOM subtree.
                         * In-flow siblings (even non-Draggable ones) inflate the measured
                         * container size and shift item positions, causing the ghost to
                         * appear far from the cursor.  Absolutely-positioned overlays
                         * avoid this completely.
                         */}
                        {!isPhantom && canAddMore && (resizeHandlePositions.length > 0 || hasRightEdgeHandle) && (
                            <div className="form-layout-editor__resize-overlays">
                                {resizeHandlePositions.map((leftPct, i) => {
                                    const leftItem = row.items[i];
                                    const rightItem = row.items[i + 1];
                                    return (
                                        <div
                                            key={leftItem.id}
                                            className={classNames('form-layout-editor__resize-handle', {
                                                'form-layout-editor__resize-handle--active': activeResizeLeftId === leftItem.id,
                                            })}
                                            style={{left: `${leftPct}%`}}
                                            onMouseDown={(e) => {
                                                e.preventDefault();
                                                onResizeStart(
                                                    row.id,
                                                    leftItem.id,
                                                    rightItem.id,
                                                    e.clientX,
                                                    leftItem.width,
                                                    rightItem.width,
                                                );
                                            }}
                                        />
                                    );
                                })}
                                {hasRightEdgeHandle &&
                                    (() => {
                                        const lastItem = row.items[row.items.length - 1];
                                        return (
                                            <div
                                                key={`${lastItem.id}-right-edge`}
                                                className={classNames('form-layout-editor__resize-handle', {
                                                    'form-layout-editor__resize-handle--active': activeResizeLeftId === lastItem.id,
                                                })}
                                                style={{left: `${rightEdgePct}%`}}
                                                onMouseDown={(e) => {
                                                    e.preventDefault();
                                                    onResizeStart(
                                                        row.id,
                                                        lastItem.id,
                                                        null,
                                                        e.clientX,
                                                        lastItem.width,
                                                        null,
                                                    );
                                                }}
                                            />
                                        );
                                    })()}
                            </div>
                        )}
                    </div>

                    {/* Add button slot — always rendered to keep row width consistent across item counts */}
                    {!isPhantom && (
                        <div className="form-layout-editor__add-button-slot">
                            {canAddMore ? renderAddButton(row.id) : null}
                        </div>
                    )}
                </div>
            </div>
        );
    }
}

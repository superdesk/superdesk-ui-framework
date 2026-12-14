import * as React from 'react';
import classNames from 'classnames';

class BoxedListMedia extends React.PureComponent {
    render() {
        return <div className="boxed-list__item-media">{this.props.children}</div>;
    }
}

class BoxedListContent extends React.PureComponent {
    render() {
        return <div className="boxed-list__item-content">{this.props.children}</div>;
    }
}

interface IPropsContentRow {
    children?: React.ReactNode;
    className?: string;
}

class BoxedListContentRow extends React.PureComponent<IPropsContentRow> {
    render() {
        return (
            <div className={classNames('boxed-list__item-content-row', this.props.className)}>
                {this.props.children}
            </div>
        );
    }
}

class BoxedListFooter extends React.PureComponent {
    render() {
        return <div className="boxed-list__item-footer">{this.props.children}</div>;
    }
}

interface IPropsActions {
    children?: React.ReactNode;
    slideIn?: boolean; // defaults to 'compact'
}

class BoxedListActions extends React.PureComponent<IPropsActions> {
    public rootElement?: HTMLDivElement | null;

    render() {
        let classes = classNames({
            'boxed-list__actions--static': this.props.slideIn === undefined,
            'boxed-list__actions--slide-in': this.props.slideIn === true || this.props.slideIn !== undefined,
        });
        return (
            <div
                className={classes}
                ref={(el) => {
                    this.rootElement = el;
                }}
            >
                {this.props.children}
            </div>
        );
    }
}

// Unknown props go to the `<li>`, and a ref points at it.
interface IPropsItem extends Omit<React.HTMLAttributes<HTMLLIElement>, 'onClick'> {
    media?: React.ReactNode;
    footer?: React.ReactNode;
    actions?: React.ReactNode;
    children?: React.ReactNode;
    density?: 'compact' | 'comfortable' | 'loose';
    type?: 'default' | 'primary' | 'success' | 'warning' | 'alert' | 'highlight'; // defaults to 'default'
    clickable?: boolean;
    alignVertical?: 'start' | 'center';
    slideInActions?: boolean;
    coloredBg?: boolean;
    selected?: boolean;
    unread?: boolean;
    onClick?(): void;
    'data-test-id'?: string;
    'data-test-value'?: string;
}

interface IPropsItemBase extends IPropsItem {
    innerRef: React.Ref<HTMLLIElement>;
}

class BoxedListItemBase extends React.PureComponent<IPropsItemBase> {
    private actionsRef: BoxedListActions | null;

    constructor(props: IPropsItemBase) {
        super(props);

        this.actionsRef = null;
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick(event: React.MouseEvent<HTMLLIElement, MouseEvent>) {
        if (this.actionsRef?.rootElement != null && this.actionsRef.rootElement.contains(event.target as HTMLElement)) {
            return;
        } else {
            this.props.onClick?.();
        }
    }

    render() {
        const {
            media,
            footer,
            actions,
            children,
            density,
            type,
            clickable,
            alignVertical,
            slideInActions,
            coloredBg,
            selected,
            unread,
            onClick,
            innerRef,
            className,
            ...rest
        } = this.props;

        let classes = classNames(
            'boxed-list__item',
            {
                'boxed-list__item--comfortable': density === undefined,
                [`boxed-list__item--${density}`]: density || density !== undefined,
                'boxed-list__item--clickable': clickable === true,
                'boxed-list__item--selected': selected,
                'boxed-list__item--unread': unread,
                'boxed-list__item--colored-bg': coloredBg,
                [`boxed-list__item--${type}`]: type || type !== undefined,
                [`boxed-list__item--align-${alignVertical}`]: alignVertical,
            },
            className,
        );
        return (
            <li {...rest} ref={innerRef} className={classes} onClick={this.handleClick}>
                {media && <BoxedListMedia>{media}</BoxedListMedia>}

                <BoxedListContent>{children}</BoxedListContent>

                {footer && <BoxedListFooter>{footer}</BoxedListFooter>}

                {actions && (
                    <BoxedListActions
                        slideIn={slideInActions}
                        ref={(ref) => {
                            this.actionsRef = ref;
                        }}
                    >
                        {actions}
                    </BoxedListActions>
                )}
            </li>
        );
    }
}

const BoxedListItem = React.forwardRef<HTMLLIElement, IPropsItem>((props, ref) => (
    <BoxedListItemBase {...props} innerRef={ref} />
));

BoxedListItem.displayName = 'BoxedListItem';

// Unknown props go to the `<ul>`, and a ref points at it.
interface IProps extends React.HTMLAttributes<HTMLUListElement> {
    children?: React.ReactNode;
    density?: 'compact' | 'comfortable'; // defaults to 'compact'
    className?: string;
    style?: React.CSSProperties;
    'data-test-id'?: string;
    'data-test-value'?: string;
}

const BoxedList = React.forwardRef<HTMLUListElement, IProps>(({children, density, className, ...rest}, ref) => {
    let classes = classNames(
        'boxed-list',
        {
            'boxed-list--compact': density === undefined,
            [`boxed-list--${density}`]: density || density !== undefined,
        },
        className,
    );
    return (
        <ul {...rest} ref={ref} className={classes}>
            {children}
        </ul>
    );
});

BoxedList.displayName = 'BoxedList';

export {BoxedList, BoxedListItem, BoxedListContentRow, BoxedListActions, BoxedListFooter};

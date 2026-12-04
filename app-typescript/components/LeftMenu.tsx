import * as React from 'react';
import classNames from 'classnames';
import Scrollspy from 'react-scrollspy';

interface IMenuItem {
    id: string;
    label: string;
    route?: string;
    ref?: string;
    onClick?(): void;
}

interface IMenuGroup {
    label: string;
    items: Array<IMenuItem>;
}

interface IMenu {
    className?: string;
    groups: Array<IMenuGroup>;
    activeItemId?: string;
    scrollTo?: string;
    ariaLabel?: string;
    scrollSpy?: string;
    offset?: number;
    reverseItemBorder?: boolean;
    /**
     * Square, full-height panel flush with the layout edge, with an end border.
     * Without it the panel is borderless, rounded and inset from the edge.
     */
    docked?: boolean;
    style?: 'default' | 'blanc';
    /** Renders the navigation in this theme regardless of the surrounding one. */
    theme?: 'light' | 'dark';
    size?: 'medium' | 'large';
    onSelect(id: string, route: string): void;
}

interface IState {
    active: string;
}

export class LeftMenu extends React.PureComponent<IMenu, IState> {
    constructor(props: IMenu) {
        super(props);

        this.state = {
            active: this.props.activeItemId ? this.props.activeItemId : '',
        };
    }

    handleClick(item: IMenuItem, event?: React.MouseEvent) {
        event?.preventDefault();

        this.setState({
            active: item.id,
        });

        if (item.ref) {
            return document.getElementById(item.ref)?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
        }

        if (item.onClick) {
            return item.onClick();
        }

        this.props.onSelect(item.id, item.route ? item.route : '');
    }

    componentDidUpdate(prevProps: IMenu) {
        if (prevProps.activeItemId !== this.props.activeItemId) {
            this.setState({active: this.props.activeItemId ?? ''});
        }
    }

    componentDidMount() {
        if (this.props.scrollTo) {
            return document.getElementById(this.props.scrollTo)?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
        }
    }

    render() {
        const classes = classNames(
            'sd-left-nav',
            {
                [`sd-left-nav--${this.props.style}`]: this.props.style != null && this.props.style !== 'default',
                'sd-left-nav--large': this.props.size === 'large',
                'sd-left-nav--docked': this.props.docked,
                'sd-left-nav--reverse-border': this.props.reverseItemBorder,
            },
            this.props.className,
        );

        const scrollspyList = () => {
            let scrollSpyList: Array<string> = [];
            let scrollSpyItems: Array<JSX.Element> = [];
            this.props.groups.forEach((element, index) => {
                if (element.label) {
                    scrollSpyList = [...scrollSpyList, element.label];
                    scrollSpyItems.push(
                        <span className="sd-left-nav__group-header" key={'group-' + index}>
                            {element.label}
                        </span>,
                    );
                }

                element.items.forEach((elementOfItem, indexOfItem) => {
                    scrollSpyList = [...scrollSpyList, `${elementOfItem.ref}`];

                    scrollSpyItems.push(
                        <a
                            key={`item-${index}-${indexOfItem}`}
                            href={elementOfItem.ref ? `#${elementOfItem.ref}` : undefined}
                            onClick={(event) => {
                                this.handleClick(elementOfItem, event);
                            }}
                            className="sd-left-nav__btn"
                        >
                            {elementOfItem.label}
                        </a>,
                    );
                });
            });

            return (
                <Scrollspy
                    offset={this.props.offset ? this.props.offset : -300}
                    items={scrollSpyList}
                    rootEl={this.props.scrollSpy}
                    currentClassName="sd-left-nav__btn--active"
                >
                    {scrollSpyItems.map((element) => element)}
                </Scrollspy>
            );
        };

        const defaultList = () => {
            return this.props.groups.map((group, i) => {
                return (
                    <React.Fragment key={i}>
                        {group.label && <span className="sd-left-nav__group-header">{group.label}</span>}
                        {group.items.map((item, j) => {
                            return (
                                <button
                                    key={j}
                                    type="button"
                                    aria-current={item.id === this.state.active ? 'page' : undefined}
                                    onClick={(event) => {
                                        this.handleClick(item, event);
                                    }}
                                    className={
                                        item.id === this.state.active
                                            ? 'sd-left-nav__btn sd-left-nav__btn--active'
                                            : 'sd-left-nav__btn'
                                    }
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                    </React.Fragment>
                );
            });
        };

        return (
            <nav
                className={classes}
                aria-label={this.props.ariaLabel}
                data-theme={this.props.theme == null ? undefined : `${this.props.theme}-ui`}
            >
                {this.props.scrollSpy ? scrollspyList() : defaultList()}
            </nav>
        );
    }
}

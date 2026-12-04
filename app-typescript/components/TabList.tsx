import * as React from 'react';
import classNames from 'classnames';
import {SegmentedTabList} from './Segmented/SegmentedTabList';

interface ITabList {
    size?: 'normal' | 'large' | 'small'; // defaults to 'normal'
    theme?: 'light' | 'dark'; // defaults to 'light'
    variant?: 'default' | 'segmented'; // defaults to 'default'
    children: Array<any>;
}

interface IState {
    index: number;
}

interface ITab {
    label: string;
    iconV2?: string; // sprite icon (IconV2), used by the segmented variant
}

class Tab extends React.PureComponent<ITab> {
    render() {
        return (
            <div className="sd-nav-tabs__pane" role="tabpanel">
                {this.props.children}
            </div>
        );
    }
}

class TabList extends React.PureComponent<ITabList, IState> {
    private getTabs(): Array<React.ReactElement<ITab>> {
        return React.Children.toArray(this.props.children).filter(React.isValidElement) as Array<
            React.ReactElement<ITab>
        >;
    }

    constructor(props: ITabList) {
        super(props);
        this.state = {
            index: 0,
        };
        this.handleChange = this.handleChange.bind(this);
        this.goTo = this.goTo.bind(this);
    }

    private handleChange(index: number) {
        this.setState({
            index: index,
        });
    }

    public goTo(label: string) {
        const tabs = this.getTabs();

        this.setState({
            index: tabs.findIndex((item) => item.props.label === label),
        });
    }

    render() {
        const tabs = this.getTabs();

        if (this.props.variant === 'segmented') {
            return (
                <React.Fragment>
                    <SegmentedTabList
                        tabs={tabs.map((item) => ({
                            label: item.props.label,
                            iconV2: item.props.iconV2,
                        }))}
                        activeIndex={this.state.index}
                        size={this.props.size}
                        theme={this.props.theme}
                        onSelect={this.handleChange}
                    />
                    <div
                        className={
                            'sd-nav-tabs__content' +
                            (this.props.theme === 'dark' ? ' sd-nav-tabs__content--ui-dark' : '')
                        }
                    >
                        {tabs[this.state.index]}
                    </div>
                </React.Fragment>
            );
        }

        let classes = classNames('sd-nav-tabs', {
            [`sd-nav-tabs--${this.props.size}`]: this.props.size && this.props.size !== undefined,
            'sd-nav-tabs--ui-dark': this.props.theme === 'dark',
        });

        return (
            <React.Fragment>
                <div className={classes} role="tablist">
                    {tabs.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => this.handleChange(index)}
                            role="tab"
                            aria-selected={this.state.index === index ? 'true' : 'false'}
                            className={
                                'sd-nav-tabs__tab' + (this.state.index === index ? ' sd-nav-tabs__tab--active' : '')
                            }
                        >
                            <span>{item.props.label}</span>
                        </button>
                    ))}
                </div>
                <div
                    className={
                        'sd-nav-tabs__content' + (this.props.theme === 'dark' ? ' sd-nav-tabs__content--ui-dark' : '')
                    }
                >
                    {tabs[this.state.index]}
                </div>
            </React.Fragment>
        );
    }
}

export {Tab, TabList};

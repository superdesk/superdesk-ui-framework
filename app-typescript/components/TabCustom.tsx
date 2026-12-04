import * as React from 'react';
import classNames from 'classnames';
import {SegmentedTabList} from './Segmented/SegmentedTabList';

interface ITabs {
    size?: 'normal' | 'large' | 'small'; // defaults to 'normal'
    theme?: 'light' | 'dark'; // defaults to 'light'
    style?: 'default' | 'segmented'; // defaults to 'default'
    ariaLabel?: string;
    children: Array<any>;
    onClick(i: number): void;
    initiallySelectedIndex?: number;

    /** Makes the selection controlled: the selected tab follows this prop, `onClick` reports clicks */
    selectedIndex?: number;
    'data-test-id'?: string;
}

interface ITabLabel {
    label: string;
    indexValue: number;
}

interface ITabContent {
    theme?: 'light' | 'dark'; // defaults to 'light'
    children: any;
    activePanel: number;
}

interface ITabPanel {
    indexValue: number;
    children: any;
}

export const TabLabel = ({label}: ITabLabel) => {
    return <span>{label}</span>;
};

export const Tabs = (props: ITabs) => {
    const {initiallySelectedIndex, selectedIndex, size, theme, style, ariaLabel, children, onClick} = props;

    // Falsy children (`{condition && <TabLabel />}`) get no tab, but a tab's index stays its position among
    // the children, so it keeps matching the `indexValue` of its `TabPanel`.
    const tabPositions: Array<number> = [];

    children.forEach((item, i) => {
        if (React.isValidElement(item)) {
            tabPositions.push(i);
        }
    });
    const [uncontrolledIndex, setIndex] = React.useState(initiallySelectedIndex ?? 0);
    const index = selectedIndex ?? uncontrolledIndex;

    function handleSelected(i: number) {
        setIndex(i);
        handleClick(i);
    }

    const handleClick = (i: number) => {
        onClick(i);
    };

    const handleSegmentSelected = (segmentIndex: number) => {
        handleSelected(tabPositions[segmentIndex]);
    };

    if (style === 'segmented') {
        return (
            <SegmentedTabList
                tabs={tabPositions.map((i) => ({label: children[i].props.label}))}
                activeIndex={tabPositions.indexOf(index)}
                size={size}
                theme={theme}
                ariaLabel={ariaLabel}
                data-test-id={props['data-test-id']}
                onSelect={handleSegmentSelected}
            />
        );
    }

    let classes = classNames('sd-nav-tabs', {
        [`sd-nav-tabs--${size}`]: size && size !== undefined,
        'sd-nav-tabs--ui-dark': theme === 'dark',
    });

    return (
        <div
            className={classes}
            role="tablist"
            aria-label={ariaLabel ? ariaLabel : 'tabs'}
            data-test-id={props['data-test-id']}
        >
            {tabPositions.map((i) => (
                <button
                    key={i}
                    aria-controls={'tabpanel-' + i}
                    className={'sd-nav-tabs__tab' + (index === i ? ' sd-nav-tabs__tab--active' : '')}
                    onClick={() => handleSelected(i)}
                    role="tab"
                    aria-selected={index === i ? 'true' : 'false'}
                >
                    {children[i]}
                </button>
            ))}
        </div>
    );
};

export const TabContent = ({theme, children, activePanel}: ITabContent) => {
    return (
        <div className={'sd-nav-tabs__content' + (theme === 'dark' ? ' sd-nav-tabs__content--ui-dark' : '')}>
            {React.Children.toArray(children).map(
                (panel: any, i: number) =>
                    React.isValidElement<ITabPanel>(panel) &&
                    panel.props.indexValue === activePanel && (
                        <div
                            className="sd-nav-tabs__pane"
                            role="tabpanel"
                            aria-labelledby={'tab-' + activePanel}
                            key={i}
                        >
                            {panel}
                        </div>
                    ),
            )}
        </div>
    );
};

export const TabPanel = ({children, indexValue}: ITabPanel) => {
    return <React.Fragment key={indexValue}>{children}</React.Fragment>;
};

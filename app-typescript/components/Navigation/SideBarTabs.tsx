import * as React from 'react';
import {Icon, IIconProps} from '../Icon';
import {IconV2, getSpriteIcon, getSpriteIconSize} from '../IconV2';
import type {ILegacyIconSize} from '../IconV2';
import {Badge} from '../Badge';
import {Tooltip} from '../Tooltip';
import classNames from 'classnames';

// `Icon` scopes its `color--*` classes under the icon-font class names, so they never match an
// svg. The text-colour utilities do. `default` is left out: the sidetab colours its own icons.
const SPRITE_ICON_COLORS: {[type: string]: string} = {
    primary: 'text-color-primary',
    success: 'text-color-success',
    warning: 'text-color-warning',
    alert: 'text-color-alert',
    highlight: 'text-color-highlight',
    light: 'text-color-subdued',
    white: 'text-color-on-dark',
};

interface IProps {
    activeTab: string | null;
    onActiveTabChange(val: string | null): void;
    items: Array<ISideBarTab | 'divider'>;
    side?: 'none' | 'left' | 'right';
    disabled?: boolean;
    ['data-test-id']?: string;
}

export interface ISideBarTab {
    id: string;
    /**
     * A sprite symbol name, or a legacy icon-font name that maps onto one. Names with no sprite
     * equivalent — third-party extension icons, families left out of the sprite — fall back to
     * the icon font.
     */
    icon: string;
    type?: IIconProps['type'];
    size: ILegacyIconSize; // defaults to 'small'
    tooltip?: string;
    badgeValue?: string;
}

export class SideBarTabs extends React.PureComponent<IProps> {
    constructor(props: IProps) {
        super(props);

        this.handleClick = this.handleClick.bind(this);
    }

    componentDidMount(): void {
        const activeItem = this.props.items.find((item) => item !== 'divider' && item.id === this.props.activeTab);

        if (activeItem != null && activeItem !== 'divider') {
            this.props.onActiveTabChange(activeItem.id);
        }
    }

    handleClick(item: ISideBarTab) {
        if (this.props.activeTab === item.id) {
            this.props.onActiveTabChange(null);
        } else {
            this.props.onActiveTabChange(item.id);
        }
    }

    render() {
        return (
            <div className="sd-sidetab-menu sd-sidetab-menu--static" data-test-id={this.props['data-test-id']}>
                <ul>
                    {this.props.items.map((item, index) => {
                        if (item === 'divider') {
                            return <li key={index} className="sd-sidetab-menu__spacer"></li>;
                        } else {
                            const spriteName = getSpriteIcon(item.icon);

                            const button = (
                                <button
                                    disabled={this.props.disabled}
                                    role="button"
                                    aria-label={item.tooltip}
                                    className={classNames('sd-sidetab-menu__btn', {
                                        'sd-sidetab-menu__btn--active':
                                            item.id === this.props.activeTab && this.props.disabled !== true,
                                    })}
                                    onClick={() => this.handleClick(item)}
                                    data-test-id="widget-icon"
                                    data-test-value={item.id}
                                >
                                    {item.badgeValue != null && <Badge text={item['badgeValue']} type="primary" />}

                                    <span className="sd-sidetab-menu__main-icon">
                                        {spriteName != null ? (
                                            <IconV2
                                                name={spriteName}
                                                size={getSpriteIconSize(item.size)}
                                                className={
                                                    item.type != null ? SPRITE_ICON_COLORS[item.type] : undefined
                                                }
                                                ariaLabel={item.tooltip}
                                            />
                                        ) : (
                                            // LEGACY_ICON_FONT_FALLBACK
                                            <Icon size={item.size} name={item.icon} type={item.type} />
                                        )}
                                    </span>

                                    <IconV2 name="x" size="medium" className="sd-sidetab-menu__helper-icon" />
                                </button>
                            );

                            // The popper tooltip renders in the body. A CSS `data-sd-tooltip` one
                            // is clipped by any scrolling ancestor, such as the authoring tabs bar.
                            return (
                                <li key={index}>
                                    {item.tooltip ? (
                                        <Tooltip text={item.tooltip} flow="left">
                                            {button}
                                        </Tooltip>
                                    ) : (
                                        button
                                    )}
                                </li>
                            );
                        }
                    })}
                </ul>
            </div>
        );
    }
}

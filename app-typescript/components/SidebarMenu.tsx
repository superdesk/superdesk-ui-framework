import * as React from 'react';
import {Icon} from './Icon';
import {IconV2, getSpriteIcon, getLegacyIconSize} from './IconV2';
import type {IIconV2Props} from './IconV2';

interface IProps {
    items: Array<IItem | 'divider'>;
}

interface IItem {
    /**
     * A sprite symbol name, or a legacy icon-font name that maps onto one. Names with no sprite
     * equivalent fall back to the icon font.
     */
    icon: string;
    size?: IIconV2Props['size']; // defaults to 'medium'
    tooltip?: string;
    active?: boolean;
}

interface IState {
    index: number;
    closeIndex: number;
}

export class SidebarMenu extends React.PureComponent<IProps, IState> {
    constructor(props: IProps) {
        super(props);
        this.state = {
            index: -1,
            closeIndex: -1,
        };
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick(indexNumber: number) {
        this.setState({
            index: indexNumber,
        });
        if (this.state.index === indexNumber) {
            this.setState({
                closeIndex: indexNumber,
            });
        }
    }

    render() {
        return (
            <div className="sd-sidebar-menu sd-content-wrapper__left-tabs">
                <ul className="authoring-active">
                    {this.props.items.map((item, index) => {
                        if (item === 'divider') {
                            return <li key={index} className="sd-sidebar-menu__spacer"></li>;
                        } else {
                            const size = item.size ?? 'medium';
                            const spriteName = getSpriteIcon(item.icon);

                            return (
                                <li key={index} data-sd-tooltip={item.tooltip} data-flow="right">
                                    <a
                                        className={
                                            'sd-sidebar-menu__btn' +
                                            (index === this.state.closeIndex ? ' sd-sidebar-menu__btn--closed ' : '') +
                                            (item.active
                                                ? ' sd-sidebar-menu__btn--active'
                                                : index === this.state.index
                                                  ? ' sd-sidebar-menu__btn--active'
                                                  : '')
                                        }
                                        onClick={() => this.handleClick(index)}
                                    >
                                        <span className="sd-sidebar-menu__main-icon">
                                            {spriteName != null ? (
                                                <IconV2 name={spriteName} size={size} ariaLabel={item.tooltip} />
                                            ) : (
                                                // LEGACY_ICON_FONT_FALLBACK
                                                <Icon size={getLegacyIconSize(size)} name={item.icon} />
                                            )}
                                        </span>
                                        <IconV2
                                            name="chevron-left"
                                            size="medium"
                                            className="sd-sidebar-menu__helper-icon"
                                        />
                                    </a>
                                </li>
                            );
                        }
                    })}
                </ul>
            </div>
        );
    }
}

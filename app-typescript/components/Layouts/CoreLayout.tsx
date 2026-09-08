import * as React from 'react';

import {
    CoreLayoutContainer,
    CoreLayoutMain,
    CoreLayoutTopMenu,
    CoreLayoutSlideInMenu,
    CoreLayoutAssistantPanel,
    CoreLayoutFooter,
    CoreLayoutOverlay,
} from '.';

interface IProps {
    topMenu?: React.ReactNode;
    main?: React.ReactNode;
    slideInMenu?: React.ReactNode;
    assistantPanel?: React.ReactNode;
    footer?: React.ReactNode;
    overlay?: React.ReactNode;
    heading?: string;
    menuOpen?: boolean;
    /**
     * Rendering of the assistant panel is driven by this flag rather than by its content, so that
     * a panel with nothing in it yet still animates open and closed.
     */
    assistantPanelOpen?: boolean;
    assistantPanelId?: string;
    onClick(): void;
    active?: boolean;
    menuId?: string;
    ariaControls?: string;
    buttonAnimation?: 'spin' | 'squeeze' | 'none';
    editorFullWidth?: boolean;
    openPanel?: boolean;
    theme?: string;
}

export class CoreLayout extends React.PureComponent<IProps> {
    render() {
        return (
            <CoreLayoutContainer theme={this.props.theme}>
                {this.props.slideInMenu && (
                    <CoreLayoutSlideInMenu menuId={this.props.menuId} menuOpen={this.props.menuOpen}>
                        {this.props.slideInMenu}
                    </CoreLayoutSlideInMenu>
                )}
                {this.props.topMenu && (
                    <CoreLayoutTopMenu
                        buttonAnimation={this.props.buttonAnimation}
                        heading={this.props.heading}
                        onClick={this.props.onClick}
                        active={this.props.active}
                        ariaControls={this.props.ariaControls}
                    >
                        {this.props.topMenu}
                    </CoreLayoutTopMenu>
                )}
                <CoreLayoutMain editorFullWidth={this.props.editorFullWidth} openPanel={this.props.openPanel}>
                    {this.props.children}
                </CoreLayoutMain>
                {this.props.assistantPanelOpen != null && (
                    <CoreLayoutAssistantPanel
                        panelId={this.props.assistantPanelId}
                        panelOpen={this.props.assistantPanelOpen}
                    >
                        {this.props.assistantPanel}
                    </CoreLayoutAssistantPanel>
                )}
                {this.props.footer && <CoreLayoutFooter>{this.props.footer}</CoreLayoutFooter>}
                {this.props.overlay && <CoreLayoutOverlay>{this.props.overlay}</CoreLayoutOverlay>}
            </CoreLayoutContainer>
        );
    }
}

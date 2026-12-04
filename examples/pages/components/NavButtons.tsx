import * as React from 'react';

import * as Markup from '../../js/react';

import {SubNav, NavButton, ButtonGroup, PropsList, Prop} from '../../../app-typescript';

export default class NavButtonsDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Navigation button</h2>
                <p></p>
                <Markup.ReactMarkupCodePreview>
                    {`
                    <NavButton type='default' icon='home' onClick={()=> false} />
                `}
                </Markup.ReactMarkupCodePreview>

                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <SubNav>
                            <ButtonGroup align="start" spaces="no-space">
                                <NavButton
                                    toolTipFlow="right"
                                    icon="filter-large"
                                    type="darker"
                                    state="active"
                                    text="Filter"
                                    onClick={() => false}
                                />
                                <NavButton icon="search" text="Search" onClick={() => false} />
                            </ButtonGroup>
                            <ButtonGroup align="end" spaces="no-space">
                                <NavButton icon="list-plus" text="Add to list" onClick={() => false} />
                                <NavButton
                                    toolTipFlow="down"
                                    icon="dots-vertical"
                                    text="More actions"
                                    onClick={() => false}
                                />
                                <NavButton
                                    toolTipFlow="left"
                                    icon="expand-thin"
                                    text="Send to / Publish"
                                    type="highlight"
                                    onClick={() => false}
                                />
                            </ButtonGroup>
                        </SubNav>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <SubNav>
                            <ButtonGroup align='start' spaces='no-space'>
                                <NavButton toolTipFlow='right' icon='filter-large' type='darker' state="active" text="Filter" onClick={() => false} />
                                <NavButton icon='search' text="Search" onClick={() => false} />
                            </ButtonGroup>
                            <ButtonGroup align='end' spaces='no-space'>
                                <NavButton icon='list-plus' text="Add to list" onClick={() => false} />
                                <NavButton toolTipFlow='down' icon='dots-vertical' text="More actions" onClick={() => false} />
                                <NavButton toolTipFlow='left' icon='expand-thin' text='Send to / Publish' type='highlight' onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>        
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>
                <h3 className="docs-page__h3">Styles / Types</h3>
                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <SubNav>
                            <ButtonGroup align="start" spaces="no-space">
                                <NavButton icon="adjust" type="default" text="Adjust" onClick={() => false} />
                                <NavButton icon="eye-open" type="darker" text="View" onClick={() => false} />
                                <NavButton icon="refresh" type="dark" text="Refresh" onClick={() => false} />
                            </ButtonGroup>
                            <ButtonGroup align="end" spaces="no-space">
                                <NavButton icon="edit-line" type="primary" text="Edit" onClick={() => false} />
                                <NavButton icon="expand-thin" type="highlight" text="Expand" onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <SubNav>
                            <ButtonGroup align='start' spaces='no-space'>
                                <NavButton icon='adjust' type='default' text="Adjust" onClick={() => false} />
                                <NavButton icon='eye-open' type='darker' text="View" onClick={() => false} />
                                <NavButton icon='refresh' type='dark' text="Refresh" onClick={() => false} />
                            </ButtonGroup>
                            <ButtonGroup align='end' spaces='no-space'>
                                <NavButton icon='edit-line' type='primary' text="Edit" onClick={() => false} />
                                <NavButton icon='expand-thin' type='highlight' text="Expand" onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>       
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Props</h3>
                <PropsList>
                    <Prop
                        name="icon"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Icon class name without the icon- part."
                    />
                    <Prop
                        name="text"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Accessible name (aria-label). On an icon button it also shows as the tooltip; without an icon it is shown as the label."
                    />
                    <Prop
                        name="iconSize"
                        isRequired={false}
                        type="small | big"
                        default="small"
                        description="Specifies a small or big button"
                    />
                    <Prop
                        name="type"
                        isRequired={false}
                        type="default | primary | highlight | darker | dark"
                        default="default"
                        description="Default + colour variations."
                    />
                    <Prop
                        name="state"
                        isRequired={false}
                        type="normal | active"
                        default="normal"
                        description="Defines the optional state of the button (e.g. active)"
                    />
                    <Prop
                        name="theme"
                        isRequired={false}
                        type="light | dark"
                        default="light"
                        description="Styles nav button for diffrent background."
                    />
                    <Prop
                        name="value"
                        isRequired={false}
                        type="button | submit | reset"
                        default="button"
                        description="Specifies a value of nav button"
                    />
                    <Prop
                        name="toolTipFlow"
                        isRequired={false}
                        type="top | left | right | down"
                        default="top"
                        description="Where the tooltip of an icon button appears."
                    />
                    <Prop
                        name="className"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Extra classes on the button."
                    />
                    <Prop
                        name="onClick"
                        isRequired={false}
                        type="function"
                        default="/"
                        description="Click handler. Optional when a Dropdown wraps the button and supplies its own."
                    />
                    <Prop
                        name="aria-haspopup"
                        isRequired={false}
                        type="menu"
                        default="/"
                        description="Set by a wrapping Dropdown, or by hand, when the button opens a menu."
                    />
                    <Prop
                        name="aria-expanded"
                        isRequired={false}
                        type="boolean"
                        default="/"
                        description="Whether the menu the button opens is currently open."
                    />
                </PropsList>
            </section>
        );
    }
}

import * as React from 'react';
import * as Markup from '../../js/react';
import {SubNav, SubNavDivider, NavButton, Button, ButtonGroup, Divider, PropsList, Prop} from '../../../app-typescript';

export default class SubNavDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Sub Navigation bar</h2>
                <p>
                    Horizontal toolbar that sits under the main navigation. Every visual property is driven by{' '}
                    <code>--subnav-*</code> component tokens, so a variant is a token override rather than a new rule.{' '}
                    <code>color</code> selects a background; <code>boxed</code> detaches the bar from the layout with
                    margins and a corner radius. For inline padding, use the <code>px-*</code> utility classes.
                </p>
                <Markup.ReactMarkupCodePreview>
                    {`
                    <SubNav>
                        <ButtonGroup align='start'>
                            <NavButton icon='search' onClick={()=> false} />
                        </ButtonGroup>
                        <ButtonGroup align='end'>
                            <NavButton icon='dots-vertical' onClick={()=> false} />
                        </ButtonGroup>
                    </SubNav>
                `}
                </Markup.ReactMarkupCodePreview>

                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <SubNav>
                            <ButtonGroup align="start">
                                <NavButton icon="search" onClick={() => false} />
                            </ButtonGroup>
                            <ButtonGroup align="end">
                                <NavButton icon="expand-thin" type="highlight" onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>
                        <SubNav color="subdued">
                            <ButtonGroup align="start">
                                <NavButton icon="filter-large" type="darker" onClick={() => false} />
                            </ButtonGroup>
                            <ButtonGroup align="end">
                                <Button text="Something" onClick={() => false} />
                                <Button text="Else" onClick={() => false} />
                                <Divider border={true} />
                                <Button text="Cancel" onClick={() => false} />
                                <Button text="Save" type="primary" onClick={() => false} />
                                <Divider size="mini" />
                                <ButtonGroup subgroup={true} spaces="no-space">
                                    <NavButton icon="list-plus" onClick={() => false} />
                                    <NavButton icon="dots-vertical" onClick={() => false} />
                                </ButtonGroup>
                            </ButtonGroup>
                        </SubNav>
                        <br />
                        <SubNav color="subdued">
                            <ButtonGroup align="start" padded={true}>
                                <Button text="Something" onClick={() => false} />
                                <Button text="Else" onClick={() => false} />
                                <Divider border={true} />
                                <Button text="Cancel" onClick={() => false} />
                                <Button text="Save" type="primary" onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>
                        <br />
                        <SubNav color="emphasis-strong">
                            <ButtonGroup align="center">
                                <Button text="One" onClick={() => false} />
                                <Button text="Two" onClick={() => false} />
                                <Divider border={true} />
                                <Button text="Three" onClick={() => false} />
                                <Button text="Four" onClick={() => false} />
                                <Divider border={true} />
                                <Button text="Five" onClick={() => false} />
                                <Button text="Six" onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <SubNav>
                            <ButtonGroup align='start'>
                                <NavButton icon='search' onClick={()=> false} />
                            </ButtonGroup>
                            <ButtonGroup align='end'>
                                <NavButton icon='expand-thin' type='highlight' onClick={()=> false} />
                            </ButtonGroup>
                        </SubNav>
                        <SubNav color='subdued'>
                            <ButtonGroup align='start'>
                                <NavButton icon='filter-large' type='darker' onClick={()=> false} />
                            </ButtonGroup>
                            <ButtonGroup align='end'>
                                <Button text='Something' onClick={()=> false} />
                                <Button text='Else' onClick={()=> false} />
                                <Divider border={true} />
                                <Button text='Cancel' onClick={()=> false} />
                                <Button text='Save' type='primary' onClick={()=> false} />
                                <Divider size="mini" />
                                <ButtonGroup subgroup={true} spaces='no-space'>
                                    <NavButton icon='list-plus' onClick={()=> false} />
                                    <NavButton icon='dots-vertical' onClick={()=> false} />
                                </ButtonGroup>
                            </ButtonGroup>
                        </SubNav>

                        <br />

                        <SubNav color='subdued'>
                            <ButtonGroup align='start' padded={true}>
                            <Button text='Something' onClick={()=> false} />
                                <Button text='Else' onClick={()=> false} />
                                <Divider border={true} />
                                <Button text='Cancel' onClick={()=> false} />
                                <Button text='Save' type='primary' onClick={()=> false} />
                            </ButtonGroup>
                        </SubNav>

                        <br />

                        <SubNav color='emphasis-strong'>
                            <ButtonGroup align='center'>
                            <Button text='One' onClick={()=> false} />
                                <Button text='Two' onClick={()=> false} />
                                <Divider border={true} />
                                <Button text='Three' onClick={()=> false} />
                                <Button text='Four' onClick={()=> false} />
                                <Divider border={true} />
                                <Button text='Five' onClick={()=> false} />
                                <Button text='Six' onClick={()=> false} />
                            </ButtonGroup>
                        </SubNav>
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Colours</h3>
                <p>
                    Seven background variants, each mapping to the matching <code>--subnav-color-bg-*</code> token.
                    Apart from <code>default</code>, each neutral value takes its name from the shared surface scale —
                    base, muted, subdued, faded, dimmed, deep — which fixes the vocabulary and the ordering, not the
                    value: what a step resolves to stays a component-level choice. They follow the theme, and in dark
                    theme each step is the lighter one, because the scale recedes from the page surface under either
                    theme. <code>emphasis</code> and <code>emphasis-strong</code> sit outside the scale — they stay dark
                    and carry light text under both themes, flipping their subtree to <code>dark-ui</code> so children
                    pick the right text and border colours. <code>transparent</code> shows the surface underneath.
                </p>

                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <div className="d-flex flex-col gap-2">
                            <SubNav color="default">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="default" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="base">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="base" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="muted">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="muted" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="subdued">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="subdued" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="faded">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="faded" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="emphasis">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="emphasis" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="emphasis-strong">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="emphasis-strong" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav color="transparent">
                                <ButtonGroup align="start" padded={true}>
                                    <Button text="transparent" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                        </div>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <SubNav color='default'> ... </SubNav>
                        <SubNav color='base'> ... </SubNav>
                        <SubNav color='muted'> ... </SubNav>
                        <SubNav color='subdued'> ... </SubNav>
                        <SubNav color='faded'> ... </SubNav>
                        <SubNav color='emphasis'> ... </SubNav>
                        <SubNav color='emphasis-strong'> ... </SubNav>
                        <SubNav color='transparent'> ... </SubNav>
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Boxed</h3>
                <p>
                    <code>boxed</code> detaches the bar from the surrounding layout — inline and block margins, a corner
                    radius and no bottom edge shadow. Pair it with a background that contrasts with the surface
                    underneath.
                </p>

                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <div className="surface-color-subdued">
                            <SubNav boxed={true} color="base">
                                <ButtonGroup align="start">
                                    <NavButton icon="search" onClick={() => false} />
                                </ButtonGroup>
                                <ButtonGroup align="end">
                                    <Button text="Cancel" onClick={() => false} />
                                    <Button text="Save" type="primary" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav boxed={true} color="emphasis">
                                <ButtonGroup align="center">
                                    <Button text="One" onClick={() => false} />
                                    <Button text="Two" onClick={() => false} />
                                    <Divider border={true} />
                                    <Button text="Three" onClick={() => false} />
                                </ButtonGroup>
                            </SubNav>
                        </div>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <div className='surface-color-subdued'>
                            <SubNav boxed={true} color='base'>
                                <ButtonGroup align='start'>
                                    <NavButton icon='search' onClick={()=> false} />
                                </ButtonGroup>
                                <ButtonGroup align='end'>
                                    <Button text='Cancel' onClick={()=> false} />
                                    <Button text='Save' type='primary' onClick={()=> false} />
                                </ButtonGroup>
                            </SubNav>
                            <SubNav boxed={true} color='emphasis'>
                                <ButtonGroup align='center'>
                                    <Button text='One' onClick={()=> false} />
                                    <Button text='Two' onClick={()=> false} />
                                    <Divider border={true} />
                                    <Button text='Three' onClick={()=> false} />
                                </ButtonGroup>
                            </SubNav>
                        </div>
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Dividers</h3>
                <p>
                    <code>SubNavDivider</code> is an invisible spacer, not a rule. Its four widths come from the{' '}
                    <code>--subnav-divider-width-*</code> tokens — <code>small</code>, <code>medium</code> (the
                    default), <code>large</code> and <code>x-large</code>, shown here in increasing order.
                </p>

                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <SubNav color="subdued">
                            <ButtonGroup align="start">
                                <NavButton icon="search" onClick={() => false} />
                                <SubNavDivider width="small" />
                                <NavButton icon="filter-large" onClick={() => false} />
                                <SubNavDivider width="medium" />
                                <NavButton icon="calendar" onClick={() => false} />
                                <SubNavDivider width="large" />
                                <NavButton icon="bell" onClick={() => false} />
                                <SubNavDivider width="x-large" />
                                <NavButton icon="dots-vertical" onClick={() => false} />
                            </ButtonGroup>
                        </SubNav>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <SubNav color='subdued'>
                            <ButtonGroup align='start'>
                                <NavButton icon='search' onClick={()=> false} />
                                <SubNavDivider width='small' />
                                <NavButton icon='filter-large' onClick={()=> false} />
                                <SubNavDivider width='medium' />
                                <NavButton icon='calendar' onClick={()=> false} />
                                <SubNavDivider width='large' />
                                <NavButton icon='bell' onClick={()=> false} />
                                <SubNavDivider width='x-large' />
                                <NavButton icon='dots-vertical' onClick={()=> false} />
                            </ButtonGroup>
                        </SubNav>
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Props</h3>
                <PropsList>
                    <Prop
                        name="color"
                        isRequired={false}
                        type="default | base | subdued | faded | emphasis | emphasis-strong | transparent"
                        default="default"
                        description={
                            'Background colour of the SubNav component. Each value maps to the ' +
                            'matching --subnav-color-bg-* token.'
                        }
                    />
                    <Prop
                        name="boxed"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description={
                            'Detaches the bar from the surrounding layout: inline and block ' +
                            'margins of --space-1, a --radius-lg corner radius and no bottom ' +
                            'edge shadow.'
                        }
                    />
                    <Prop
                        name="theme"
                        isRequired={false}
                        type="light | dark"
                        default="/"
                        description="Choose the UI theme. It will inherit the default theme if not set. All child elements will inherit the theme of the SubNav if it is set."
                    />
                    <Prop
                        name="className"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Add helper classes. Use the px-* utilities for inline padding."
                    />
                    <Prop
                        name="data-test-id"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Test id, written to the wrapper element as a data-test-id attribute."
                    />
                </PropsList>

                <h3 className="docs-page__h3">SubNavDivider props</h3>
                <PropsList>
                    <Prop
                        name="width"
                        isRequired={false}
                        type="small | medium | large | x-large"
                        default="medium"
                        description={
                            'Spacer width. Each value maps to the matching ' + '--subnav-divider-width-* token.'
                        }
                    />
                </PropsList>
            </section>
        );
    }
}

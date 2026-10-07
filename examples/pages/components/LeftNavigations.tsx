import * as React from 'react';
import * as Markup from '../../js/react';
import {Container, Heading, LeftMenu, Prop, PropsList, SimpleList, SimpleListItem} from '../../../app-typescript';

export default class LeftNavigationsDoc extends React.Component<{}> {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Left navigation</h2>

                <Markup.ReactMarkupCodePreview>
                    {`
                    <LeftMenu 
                        activeItemId='1' 
                        groups={[
                                { label: 'SYSTEM SETTINGS', items: [
                                    {id: '1', label: 'General'},
                                    {id: '2', label: 'Email settings'},
                                ]},
                                { label: 'WORKFLOW', items: [
                                    { id: '4', label: 'Desk' },
                                    { id: '5', label: 'User Roles & Privileges'},
                                ]}
                            ]}
                        onSelect={() => false}
                    />
                `}
                </Markup.ReactMarkupCodePreview>

                <h3 className="docs-page__h3">Default</h3>
                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <div className="docs-page__content-row">
                            <div className="docs-page__grid-page-example">
                                <div className="docs-page__grid-page-example__top">
                                    <div className="sd-top-menu">
                                        <a className="sd-top-menu__collapse-nav">
                                            <i className="icon-collapse icon--white"></i>
                                        </a>
                                        <p className="sd-top-menu__header">Top menu</p>
                                    </div>
                                </div>
                                <LeftMenu
                                    ariaLabel={'Left navigation'}
                                    className={'docs-page__grid-page-example__side'}
                                    activeItemId="3"
                                    groups={[
                                        {
                                            label: 'SYSTEM SETTINGS',
                                            items: [
                                                {id: '1', label: 'General'},
                                                {id: '2', label: 'Email settings'},
                                                {id: '3', label: 'Spell checking'},
                                            ],
                                        },
                                        {
                                            label: 'WORKFLOW',
                                            items: [
                                                {id: '4', label: 'Desk'},
                                                {id: '5', label: 'User Roles & Privileges'},
                                            ],
                                        },
                                        {
                                            label: 'CONTENT CONFIG',
                                            items: [
                                                {id: '6', label: 'Image renditions'},
                                                {id: '7', label: 'Controlled Vocabularies'},
                                            ],
                                        },
                                    ]}
                                    onSelect={() => false}
                                />
                                <div className="docs-page__grid-page-example__main"></div>
                            </div>
                        </div>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <LeftMenu 
                            ariaLabel={'Left navigation'}
                            className={'docs-page__grid-page-example__side'}
                            activeItemId='1' 
                            groups={[
                                {label: 'SYSTEM SETTINGS', items: [
                                    {id: '1', label: 'General'},
                                    {id: '2', label: 'Email settings'},
                                    {id: '3', label: 'Spell checking'},
                                ]},
                                {label: 'WORKFLOW', items: [
                                    {id: '4', label: 'Desk'},
                                    {id: '5', label: 'User Roles & Privileges'},
                                ]},
                                {label: 'CONTENT CONFIG', items: [
                                    {id: '6', label: 'Image renditions'},
                                    {id: '7', label: 'Controlled Vocabularies'},
                                ]}
                            ]}
                            onSelect={() => false}
                        />
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>
                <h3 className="docs-page__h3">Docked</h3>
                <p className="docs-page__paragraph">
                    By default the navigation is a borderless, rounded panel inset from the layout edge. Set{' '}
                    <code>docked</code> to make it a square, full-height panel flush with the edge, with an end border.
                </p>
                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <div className="docs-page__content-row">
                            <div className="docs-page__grid-page-example">
                                <div className="docs-page__grid-page-example__top">
                                    <div className="sd-top-menu">
                                        <a className="sd-top-menu__collapse-nav">
                                            <i className="icon-collapse icon--white"></i>
                                        </a>
                                        <p className="sd-top-menu__header">Top menu</p>
                                    </div>
                                </div>
                                <LeftMenu
                                    docked={true}
                                    ariaLabel={'Left navigation'}
                                    className={'docs-page__grid-page-example__side'}
                                    activeItemId="3"
                                    groups={[
                                        {
                                            label: 'SYSTEM SETTINGS',
                                            items: [
                                                {id: '1', label: 'General'},
                                                {id: '2', label: 'Email settings'},
                                                {id: '3', label: 'Spell checking'},
                                            ],
                                        },
                                        {
                                            label: 'WORKFLOW',
                                            items: [
                                                {id: '4', label: 'Desk'},
                                                {id: '5', label: 'User Roles & Privileges'},
                                            ],
                                        },
                                        {
                                            label: 'CONTENT CONFIG',
                                            items: [
                                                {id: '6', label: 'Image renditions'},
                                                {id: '7', label: 'Controlled Vocabularies'},
                                            ],
                                        },
                                    ]}
                                    onSelect={() => false}
                                />
                                <div className="docs-page__grid-page-example__main"></div>
                            </div>
                        </div>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        <LeftMenu 
                            docked={true}
                            ariaLabel={'Left navigation'}
                            className={'docs-page__grid-page-example__side'}
                            activeItemId='1' 
                            groups={[
                                {label: 'SYSTEM SETTINGS', items: [
                                    {id: '1', label: 'General'},
                                    {id: '2', label: 'Email settings'},
                                    {id: '3', label: 'Spell checking'},
                                ]},
                                {label: 'WORKFLOW', items: [
                                    {id: '4', label: 'Desk'},
                                    {id: '5', label: 'User Roles & Privileges'},
                                ]},
                                {label: 'CONTENT CONFIG', items: [
                                    {id: '6', label: 'Image renditions'},
                                    {id: '7', label: 'Controlled Vocabularies'},
                                ]}
                            ]}
                            onSelect={() => false}
                        />
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>
                <h3 className="docs-page__h3">With scrollspy</h3>
                <p className="docs-page__paragraph">
                    The component also supports the scrollspy variant. It is necessary to add ID value to items and add
                    the ID value of scrollable container in the <code>scrollSpy</code> attribute.
                </p>
                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <div className="docs-page__content-row">
                            <div className="docs-page__grid-page-example">
                                <div className="docs-page__grid-page-example__top">
                                    <div className="sd-top-menu">
                                        <a className="sd-top-menu__collapse-nav">
                                            <i className="icon-collapse icon--white"></i>
                                        </a>
                                        <p className="sd-top-menu__header">Top menu</p>
                                    </div>
                                </div>
                                <LeftMenu
                                    ariaLabel={'Left navigation'}
                                    className={'docs-page__grid-page-example__side'}
                                    scrollSpy="#scrollContainer"
                                    offset={-300}
                                    //scrollTo={'section4'}
                                    groups={[
                                        {
                                            label: 'MAIN SECTIONS',
                                            items: [
                                                {id: '1', label: 'Section 1', ref: 'section1'},
                                                {id: '2', label: 'Section 2', ref: 'section2'},
                                                {id: '3', label: 'Section 3', ref: 'section3'},
                                            ],
                                        },
                                        {
                                            label: 'OTHER SECTIONS',
                                            items: [
                                                {id: '4', label: 'Section 4', ref: 'section4'},
                                                {id: '5', label: 'Section 5', ref: 'section5'},
                                            ],
                                        },
                                        {
                                            label: 'OTHER SECTIONS',
                                            items: [
                                                {id: '6', label: 'Section 6', ref: 'section6'},
                                                {id: '7', label: 'Section 7', ref: 'section7'},
                                            ],
                                        },
                                    ]}
                                    onSelect={() => false}
                                />
                                <div
                                    className="docs-page__grid-page-example__main docs-page__scrollspy-example p-4"
                                    id="scrollContainer"
                                >
                                    <SimpleList density="comfortable">
                                        <SimpleListItem stacked={true} id="section1">
                                            <Heading type="h3">Section 1</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                        <SimpleListItem stacked={true} id="section2">
                                            <Heading type="h3">Section 2</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                        <SimpleListItem stacked={true} id="section3">
                                            <Heading type="h3">Section 3</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                        <SimpleListItem stacked={true} id="section4">
                                            <Heading type="h3">Section 4</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                        <SimpleListItem stacked={true} id="section5">
                                            <Heading type="h3">Section 5</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                        <SimpleListItem stacked={true} id="section6">
                                            <Heading type="h3">Section 6</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                        <SimpleListItem stacked={true} id="section7">
                                            <Heading type="h3">Section 7</Heading>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                            <Container
                                                direction="column"
                                                className="radius-md sd-panel-bg--000 shadow--z2 p-3 mb-5"
                                            >
                                                <p>
                                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                                    Repellendus ab porro nihil facilis beatae amet labore laudantium
                                                    repellat enim non sunt aspernatur magni consequuntur tempore,
                                                    aperiam qui doloremque perspiciatis tenetur.
                                                </p>
                                            </Container>
                                        </SimpleListItem>
                                    </SimpleList>
                                </div>
                            </div>
                        </div>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                            <LeftMenu
                                ariaLabel={'Left navigation'}
                                className={'docs-page__grid-page-example__side'}     
                                scrollSpy='#scrollContainer'
                                offset={-300}
                                groups={[
                                    { label: 'MAIN SECTIONS', items: [
                                        { id: '1', label: 'Section 1', ref:'section1'},
                                        { id: '2', label: 'Section 2', ref: 'section2' },
                                        { id: '3', label: 'Section 3', ref: 'section3' }
                                    ]},
                                    {label:'OTHER SECTIONS', items: [
                                        { id: '4', label: 'Section 4', ref: 'section4' },
                                        { id: '5', label: 'Section 5', ref: 'section5' }
                                    ]},
                                    {label:'OTHER SECTIONS', items: [
                                        { id: '6', label: 'Section 6', ref: 'section6' },
                                        { id: '7', label: 'Section 7', ref: 'section7' }
                                    ]}
                                ]}
                                onSelect={() => false}
                            />
                                
                            <div id='scrollContainer'>...</div>
                        `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Props</h3>
                <PropsList>
                    <Prop
                        name="groups"
                        isRequired={true}
                        type="Array<menugroup>"
                        default="/"
                        description="Array of groups."
                    />
                    <Prop
                        name="menugroup label"
                        isRequired={true}
                        type="string"
                        default="/"
                        description="Menugroup label text value."
                    />
                    <Prop
                        name="menugroup items"
                        isRequired={true}
                        type="Array<menuitem>"
                        default="/"
                        description="Array of items."
                    />
                    <Prop
                        name="menuitem id"
                        isRequired={true}
                        type="string"
                        default="/"
                        description="Menugroup id value."
                    />
                    <Prop
                        name="menuitem label"
                        isRequired={true}
                        type="string"
                        default="/"
                        description="Menugroup label text value."
                    />
                    <Prop
                        name="menuitem ref"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Menugroup ref."
                    />
                    <Prop
                        name="menuitem route"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Menugroup route value."
                    />
                    <Prop
                        name="menuitem onClick"
                        isRequired={false}
                        type="function"
                        default="/"
                        description="Called instead of onSelect when the item is clicked."
                    />
                    <Prop
                        name="onSelect"
                        isRequired={true}
                        type="function"
                        default="/"
                        description="Called with the item id and route when an item without ref or onClick is clicked."
                    />
                    <Prop
                        name="docked"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description="Square, full-height panel flush with the layout edge, with an end border. Without it the panel is borderless, rounded and inset."
                    />
                    <Prop
                        name="style"
                        isRequired={false}
                        type="default | blanc"
                        default="default"
                        description="Blanc removes the background and the group dividers."
                    />
                    <Prop
                        name="theme"
                        isRequired={false}
                        type="light | dark"
                        default="/"
                        description="Renders the navigation in this theme regardless of the surrounding one."
                    />
                    <Prop
                        name="size"
                        isRequired={false}
                        type="medium | large"
                        default="medium"
                        description="Width of the navigation and the indent of its items."
                    />
                    <Prop
                        name="reverseItemBorder"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description="Draws the current item's indicator on the start edge instead of the end edge."
                    />
                    <Prop
                        name="ariaLabel"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Accessible name of the navigation landmark."
                    />
                    <Prop
                        name="className"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Extra classes on the nav element."
                    />
                    <Prop
                        name="scrollSpy"
                        isRequired={false}
                        type="string"
                        default="HTML"
                        description="Name of the element of scrollable container."
                    />
                    <Prop
                        name="offset"
                        isRequired={false}
                        type="number"
                        default="-300"
                        description="Offset value that adjusts to determine the elements are in the viewport."
                    />
                    <Prop
                        name="activeItemId"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Id of active item"
                    />
                    <Prop
                        name="scrollTo"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Ref of active item."
                    />
                </PropsList>
            </section>
        );
    }
}

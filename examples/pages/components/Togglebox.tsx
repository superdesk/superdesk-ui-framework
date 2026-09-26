import * as React from 'react';
import * as Markup from '../../js/react';
import {
    PropsList,
    Prop,
    Badge,
    Icon,
    Label,
    AvatarGroup,
    ContentDivider,
    FormLabel,
    Text,
} from '../../../app-typescript';
import {ToggleBox} from './../../../app-typescript/components/ToggleBox/index';
import {IAvatarInGroup} from '../../../app-typescript/components/avatar/avatar-group';

const avatars: Array<IAvatarInGroup> = [
    {
        imageUrl: null,
        initials: 'VS',
        displayName: 'Vladimir Stefanovic',
        icon: {name: 'text', color: 'var(--color-highlight-default)'},
    },
    {
        imageUrl: null,
        initials: 'JL',
        displayName: 'Jeffrey Lebowski',
        icon: {name: 'photo', color: 'var(--color-highlight-default)'},
    },
    {
        imageUrl: null,
        initials: 'WS',
        displayName: 'Walter Sobchak',
        icon: {name: 'video', color: 'var(--color-highlight-default)'},
    },
    {
        imageUrl: null,
        initials: 'ML',
        displayName: 'Maude Lebowski',
        icon: {name: 'file', color: 'var(--color-highlight-default)'},
    },
];

const ToggleboxDocs = () => {
    return (
        <section className="docs-page__container">
            <h2 className="docs-page__h2">Togglebox</h2>
            <Markup.ReactMarkupCodePreview>
                {`
                    <ToggleBox variant="simple" title="togglebox title">togglebox content</ToggleBox>
                `}
            </Markup.ReactMarkupCodePreview>
            <p className="docs-page__paragraph">Simple ToggleBox:</p>
            <Markup.ReactMarkup>
                <Markup.ReactMarkupPreview>
                    <div style={{marginTop: '2em'}}>
                        <ToggleBox variant="simple" title="Simple togglebox">
                            Togglebox content
                        </ToggleBox>
                        <ToggleBox variant="simple" title="With badge" badge={<Badge text="2" type="primary" />}>
                            Togglebox content
                        </ToggleBox>
                        <ToggleBox variant="simple" title="Togglebox - circled chevron" circledChevron={true}>
                            Togglebox content
                        </ToggleBox>
                        <ToggleBox variant="simple" title="Large title" largeTitle={true} circledChevron={true}>
                            <div className="px-4 text-sm line-height-lg">
                                <p className="mb-2">
                                    Maecenas sed diam eget risus varius blandit sit amet non magna. Nulla vitae elit
                                    libero, a pharetra augue. Donec id elit non mi porta gravida at eget metus. Integer
                                    posuere erat a ante venenatis dapibus posuere velit aliquet. Curabitur blandit
                                    tempus porttitor.
                                </p>

                                <p className="mb-2">
                                    Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Nullam quis
                                    risus eget urna mollis ornare vel eu leo. Donec id elit non mi porta gravida at eget
                                    metus. Nullam id dolor id nibh ultricies vehicula ut id elit. Integer posuere erat a
                                    ante venenatis dapibus posuere velit aliquet.
                                </p>

                                <p className="">
                                    Aenean lacinia bibendum nulla sed consectetur. Morbi leo risus, porta ac consectetur
                                    ac, vestibulum at eros. Vestibulum id ligula porta felis euismod semper. Cras justo
                                    odio, dapibus ac facilisis in, egestas eget quam.
                                </p>
                            </div>
                        </ToggleBox>
                    </div>
                </Markup.ReactMarkupPreview>
                <Markup.ReactMarkupCode>{`
                    <ToggleBox variant='simple' title="Simple togglebox">Togglebox content</ToggleBox>
                    <ToggleBox variant='simple' title="With badge" badge={<Badge text='2' type='primary' />}>Togglebox content</ToggleBox>
                    <ToggleBox variant='simple' title="Togglebox - circled chevron" className="toggle-box--circle">Togglebox content</ToggleBox>
                `}</Markup.ReactMarkupCode>
            </Markup.ReactMarkup>

            <p className="docs-page__paragraph">Custom header ToggleBox:</p>
            <Markup.ReactMarkup>
                <Markup.ReactMarkupPreview>
                    <div style={{marginTop: '2em'}}>
                        <ToggleBox
                            variant="custom-header"
                            header={
                                <div role="listitem" className="sd-list-item sd-list-item--no-hover">
                                    <div className="sd-list-item__border sd-list-item__border--locked"></div>
                                    <div className="sd-list-item__column sd-list-item__column--no-border pe-0-5">
                                        <Icon type="primary" name="calendar" scale="1.5x" ariaHidden={true} />
                                    </div>
                                    <div className="sd-list-item__column sd-list-item__column--grow sd-list-item__column--no-border">
                                        <div className="sd-list-item__row">
                                            <span className="sd-list-item__slugline">Planning Slugline</span>
                                        </div>
                                        <div className="sd-list-item__row sd-list-item__row--overflow-visible me-1 mb-1-5">
                                            <Label text="draft" style="translucent" />
                                            <span className="ms-auto">
                                                <AvatarGroup size="x-small" items={avatars} />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            }
                            getToggleButtonLabel={(open) => (open ? 'show less' : 'show more')}
                            onToggle={(isOpen) => false}
                        >
                            <div>
                                <FormLabel text="Name" />
                                <Text size="small" weight="medium">
                                    Australian Open 2024
                                </Text>
                            </div>
                            <ContentDivider type="dashed" margin="x-small" />
                            <div>
                                <FormLabel text="Current Date" />
                                <Text size="small" weight="medium">
                                    05.02.2024 @ 10:00
                                </Text>
                            </div>
                            <ContentDivider type="dashed" margin="x-small" />
                            <div>
                                <FormLabel text="Current Repeat Summary" />
                                <Text size="small" weight="medium">
                                    Every 1 day(s) until CET 28 Feb 2024
                                </Text>
                            </div>
                            <ContentDivider type="dashed" margin="x-small" />
                            <div>
                                <FormLabel text="No. of events" />
                                <Text size="small" weight="medium">
                                    1
                                </Text>
                            </div>
                        </ToggleBox>
                    </div>
                </Markup.ReactMarkupPreview>
                <Markup.ReactMarkupCode>{`
                    <ToggleBox
                        variant='custom-header'
                        header={
                            <div role="listitem" className="sd-list-item sd-list-item--no-hover">
                                <div className="sd-list-item__border sd-list-item__border--locked"></div>
                                <div className="sd-list-item__column sd-list-item__column--no-border pe-0-5">
                                    <Icon type='primary' name='calendar' scale='1.5x' ariaHidden={true} />
                                </div>
                                <div className="sd-list-item__column sd-list-item__column--grow sd-list-item__column--no-border">
                                    <div className="sd-list-item__row">
                                        <span className="sd-list-item__slugline">Planning Slugline</span>
                                    </div>
                                    <div className="sd-list-item__row sd-list-item__row--overflow-visible me-1 mb-1-5">
                                        <Label text='draft' style='translucent'/>
                                        <span className="ms-auto">
                                        <AvatarGroup
                                            size="x-small"
                                            items={avatars}
                                        />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        }
                        onToggle={() => false}
                    >
                        <div>
                            <FormLabel text='Name'/>
                            <Text size='small' weight='medium'>Australian Open 2024</Text>
                        </div>
                        <ContentDivider type="dashed" margin='x-small' />
                        <div>
                            <FormLabel text='Current Date'/>
                            <Text size='small' weight='medium'>05.02.2024 @ 10:00</Text>
                        </div>
                        <ContentDivider type="dashed" margin='x-small' />
                        <div>
                            <FormLabel text='Current Repeat Summary'/>
                            <Text size='small' weight='medium'>Every 1 day(s) until CET 28 Feb 2024</Text>
                        </div>
                        <ContentDivider type="dashed" margin='x-small' />
                        <div>
                            <FormLabel text='No. of events'/>
                            <Text size='small' weight='medium'>1</Text>
                        </div>
                    </ToggleBox>
                `}</Markup.ReactMarkupCode>
            </Markup.ReactMarkup>

            <h3 className="docs-page__h3">Props</h3>
            <PropsList>
                <Prop
                    name="variant"
                    isRequired={true}
                    type="simple | custom header"
                    default="null"
                    description="Type of component."
                />
            </PropsList>

            <h3 className="docs-page__h3">Props: variant: 'simple'</h3>
            <PropsList>
                <Prop name="title" isRequired={true} type="string" default="null" description="Togglebox title" />
                <Prop name="badge" isRequired={false} type="JSX.Element" default="null" description="Badge" />
                <Prop
                    name="initiallyOpen"
                    isRequired={false}
                    type="boolean"
                    default="false"
                    description="Opens togglebox on initial render"
                />
                <Prop
                    name="className"
                    isRequired={false}
                    type="string"
                    default="null"
                    description="Style class of the component"
                />
                <Prop
                    name="margin"
                    isRequired={false}
                    type="none | small | normal | large"
                    default="normal"
                    description="Defines the bottom margin of the toggle box."
                />
                <Prop
                    name="onOpen"
                    isRequired={false}
                    type="function"
                    default="null"
                    description="Callback on open event"
                />
                <Prop
                    name="onClose"
                    isRequired={false}
                    type="function"
                    default="null"
                    description="Callback on close event"
                />
                <Prop
                    name="circledChevron"
                    isRequired={false}
                    type="boolean"
                    default="false"
                    description="Adds a light, circle-shaped background around the chevron."
                />
                <Prop
                    name="largeTitle"
                    isRequired={false}
                    type="boolean"
                    default="false"
                    description="This option will increase the size of the title. Always use a circled chevron (circledChevron) in combination with this option."
                />
                <Prop
                    name="scrollInView"
                    isRequired={false}
                    type="boolean"
                    default="false"
                    description="Scrolls the togglebox into view each time it opens. Useful for a box at the bottom of a scrolling panel, whose content would otherwise open out of sight."
                />
            </PropsList>

            <h3 className="docs-page__h3">Props: variant: 'custom-header'</h3>
            <PropsList>
                <Prop
                    name="header"
                    isRequired={true}
                    type="JSX.Component"
                    default="null"
                    description="Always visible part of component."
                />
                <Prop
                    name="children"
                    isRequired={false}
                    type="JSX.Component"
                    default="null"
                    description="Appear on clicking the button."
                />
                <Prop
                    name="initiallyOpen"
                    isRequired={false}
                    type="boolean"
                    default="false"
                    description="Opens togglebox on initial render."
                />
                <Prop
                    name="onClose"
                    isRequired={false}
                    type="function"
                    default="null"
                    description="Callback on toggle."
                />
            </PropsList>
        </section>
    );
};

export default ToggleboxDocs;

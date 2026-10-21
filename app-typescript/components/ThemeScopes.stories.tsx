import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {Button} from './Button';
import {ButtonGroup} from './ButtonGroup';
import {Input} from './Input';
import {Checkbox} from './Checkbox';
import {CheckGroup} from './CheckGroup';
import {Switch} from './Switch';
import {Label} from './Label';
import {Badge} from './Badge';
import {Alert} from './Alert';
import {Heading} from './Text/Heading';
import {Text} from './Text/Text';
import {ContentDivider} from './ContentDivider';
import {FormLayout, FormGroupV2, FormGroupItem} from './Form';

const noop = () => undefined;

const SCOPES = {
    'light-ui': 'Light scope',
    'dark-ui': 'Dark scope',
};

function ScopeSample({theme}: {theme: keyof typeof SCOPES}) {
    return (
        <section
            data-theme={theme}
            data-test-id={`scope-${theme}`}
            className="d-flex flex-col gap-3 p-4 radius-lg border-solid border-1 border-light surface-color-base text-color-default"
        >
            <div className="d-flex flex-col gap-0-5">
                <Heading type="h4" weight="medium">
                    {SCOPES[theme]}
                </Heading>
                <Text size="small" color="muted" className="m-0">
                    {`data-theme="${theme}"`}
                </Text>
            </div>

            <ContentDivider margin="none" />

            <div className="d-flex flex-col gap-2">
                <ButtonGroup align="start">
                    <Button text="Primary" type="primary" onClick={noop} />
                    <Button text="Default" onClick={noop} />
                    <Button text="Hollow" type="primary" style="hollow" onClick={noop} />
                </ButtonGroup>
                <div className="d-flex flex-row items-center gap-1">
                    <Label text="Draft" type="primary" />
                    <Label text="Embargo" type="warning" style="translucent" />
                    <Badge text="3" type="highlight" />
                </div>
            </div>

            <FormLayout spaces="compact">
                <FormGroupV2 grid>
                    <FormGroupItem colSpan={2}>
                        <Input type="text" label="Headline" value="Storm hits the coast" onChange={noop} />
                    </FormGroupItem>
                    <FormGroupItem colSpan={2}>
                        <Input type="text" label="Slugline" value="" onChange={noop} />
                    </FormGroupItem>
                </FormGroupV2>
                <FormGroupV2>
                    <FormGroupItem>
                        <CheckGroup>
                            <Checkbox label={{text: 'Urgent'}} checked={true} onChange={noop} />
                            <Checkbox label={{text: 'Embargo'}} checked={false} onChange={noop} />
                        </CheckGroup>
                    </FormGroupItem>
                </FormGroupV2>
                <FormGroupV2>
                    <FormGroupItem composite>
                        <Switch label={{content: 'Publish to wire'}} value={true} onChange={noop} />
                    </FormGroupItem>
                </FormGroupV2>
            </FormLayout>

            <Alert type="primary" style="hollow" size="small" margin="none">
                Tokens inside this box resolve against its own theme.
            </Alert>
        </section>
    );
}

const meta = {
    title: 'Demos/Theme Scopes',
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'A `data-theme` attribute on any element re-resolves the semantic and component tokens ' +
                    'for its subtree, in either direction. Switch the toolbar theme: each scope keeps its ' +
                    'own look regardless of the page theme.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Playground: Story = {
    render: () => (
        <div className="theme-scopes-story">
            <ScopeSample theme="light-ui" />
            <ScopeSample theme="dark-ui" />
        </div>
    ),
};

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
import {EDITOR_THEMES, EditorFieldsMock, EditorThemeScope} from './ThemeScopes.mock';
import classNames from 'classnames';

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

            <CommonElements />
        </section>
    );
}

function CommonElements() {
    return (
        <div className="d-flex flex-col gap-3">
            <div className="d-flex flex-col gap-2">
                <ButtonGroup align="start">
                    <Button text="Primary" type="primary" onClick={noop} />
                    <Button text="Secondary" type="secondary" onClick={noop} />
                    <Button text="Tertiary" type="tertiary" onClick={noop} />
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
        </div>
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

export const LightAndDarkScopes: Story = {
    name: 'Light and dark scopes',
    render: () => (
        <div className="theme-scopes-story">
            <ScopeSample theme="light-ui" />
            <ScopeSample theme="dark-ui" />
        </div>
    ),
};

function EditorThemeSwitcher() {
    const [themeKey, setThemeKey] = React.useState('default');
    const theme = EDITOR_THEMES.find(({key}) => key === themeKey) ?? EDITOR_THEMES[0];

    return (
        <div className="theme-scopes-story__editor d-flex flex-col gap-3">
            <div className="d-flex flex-col gap-0-5">
                <Heading type="h4" weight="medium">
                    Editor theme
                </Heading>
                <Text size="small" color="muted" className="m-0">
                    {theme.dataTheme == null
                        ? 'sd-editor--theme-default · follows the page theme'
                        : `sd-editor--theme-${theme.key} · data-theme="${theme.dataTheme}"`}
                </Text>
            </div>

            <div className="color-swatch__list" role="radiogroup" aria-label="Editor theme">
                {EDITOR_THEMES.map((option) => (
                    <div key={option.key} className="d-flex flex-col items-center gap-0-5">
                        <div
                            role="radio"
                            aria-checked={option.key === theme.key}
                            aria-label={option.label}
                            tabIndex={0}
                            className={classNames('color-swatch', `sd-editor--theme-${option.key}`, {
                                'color-swatch--selected': option.key === theme.key,
                            })}
                            data-theme={option.dataTheme}
                            onClick={() => setThemeKey(option.key)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    setThemeKey(option.key);
                                }
                            }}
                        >
                            <span className="color-swatch__inner">a</span>
                        </div>
                        <span className="text-xs text-color-muted text-center">{option.label}</span>
                    </div>
                ))}
            </div>

            <EditorThemeScope theme={theme} className="d-flex flex-col gap-4 p-4 radius-lg">
                <EditorFieldsMock />

                <ContentDivider margin="none" />

                <div className="d-flex flex-col gap-3">
                    <Heading type="h5" weight="medium">
                        Common elements
                    </Heading>
                    <CommonElements />
                </div>
            </EditorThemeScope>
        </div>
    );
}

export const EditorThemes: Story = {
    name: 'Editor themes',
    render: () => <EditorThemeSwitcher />,
    parameters: {
        docs: {
            description: {
                story:
                    'Authoring editor themes, picked as in the editor theme dialog. `Default` follows the page ' +
                    'theme; every other theme sets its `sd-editor--theme-*` class and the matching `data-theme`, ' +
                    'so framework components inside the editor follow its light or dark background.',
            },
        },
    },
};

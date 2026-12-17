import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {FormLayout} from './FormLayout';
import {FormGroupV2} from './FormGroupV2';
import {FormGroupItem} from './FormGroupItem';
import {FormLabel} from '../FormLabel';
import {Input} from '../Input';
import {Button} from '../Button';
import {ButtonGroup} from '../ButtonGroup';
import {CheckGroup} from '../CheckGroup';
import {Checkbox} from '../Checkbox';
import {RadioGroup} from '../RadioGroup';
import {TreeSelect} from '../TreeSelect';

const meta = {
    title: 'Components/Form Components/FormLayout',
    component: FormLayout,
    subcomponents: {FormGroupV2, FormGroupItem} as Record<string, React.ComponentType<unknown>>,
    parameters: {
        // Most Superdesk forms sit on the muted surface.
        storyWrapper: 'sd-stories-max-w-lg surface-color-muted border-light radius-lg p-4',
        docs: {
            description: {
                component: [
                    'Three components that lay out a form together:',
                    '',
                    '- `FormLayout` wraps the form and sets the space between rows. It renders a `fieldset`, ' +
                        'which groups the fields for assistive technology.',
                    '- `FormGroupV2` is one row, laid out as a 4-column grid or as flex.',
                    '- `FormGroupItem` wraps one field. In a grid it spans `colSpan` columns; in flex, ' +
                        '`autoWidth` sizes it to its content.',
                    '',
                    'Put every field in a `FormGroupV2 > FormGroupItem`, including single-field rows, with no ' +
                        'wrapper divs. Most forms in Superdesk sit on the muted surface, as in the examples here.',
                    '',
                    '**Best practices**',
                    '',
                    '- Use several `FormGroupV2` rows to separate the parts of a form. This is the default pattern.',
                    '- Use a grid when columns must line up from row to row.',
                    '- Use flex when items should share a row evenly, or when one item sizes to its content, ' +
                        'such as a button group.',
                    '- Set `preserveSpaces` when some fields have info or error text and others do not.',
                    '- Use `legend` to name a group of fields.',
                    '- Use `rowLabel` for a row that needs one label, such as a group of checkboxes.',
                    '- Use `className` only for what the props cannot do. For spacing and layout, use `spaces`, ' +
                        '`marginBottom`, `grid`, `colSpan` and `autoWidth`.',
                ].join('\n'),
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        spaces: {
            control: 'select',
            options: ['compact', 'standard', 'relaxed'],
            description: 'Space between rows.',
            table: {defaultValue: {summary: 'standard'}},
        },
        marginBottom: {
            control: 'select',
            options: ['none', 'spaces'],
            description: '`spaces` adds a bottom margin equal to the row gap, so two stacked layouts read as one form.',
            table: {defaultValue: {summary: 'none'}},
        },
        legend: {
            control: 'text',
            description: 'Renders the layout as a `fieldset` with this legend.',
        },
        preserveSpaces: {
            control: 'boolean',
            description: 'Reserves room for info and error text under every field, so rows line up.',
            table: {defaultValue: {summary: 'false'}},
        },
        className: {control: 'text'},
        children: {control: false},
    },
} satisfies Meta<typeof FormLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

type Spaces = 'compact' | 'standard' | 'relaxed';
type MarginBottom = 'none' | 'spaces';

const field = (label: string, props: Partial<React.ComponentProps<typeof Input>> = {}) => (
    <Input type="text" label={label} value="" onChange={() => false} {...(props as {})} />
);

// The muted surface most Superdesk forms sit on.
const FormFrame = ({children}: {children: React.ReactNode}) => (
    <div className="surface-color-muted border-light radius-lg p-4">{children}</div>
);

// Settings above an example, like the controls on the old docs pages.
const OptionsPanel = ({children}: {children: React.ReactNode}) => (
    <div className="d-flex flex-wrap gap-4 mb-2 px-2 py-1-5 border-light radius-lg">{children}</div>
);

const contactRows = (prefix = '') => (
    <>
        <FormGroupV2 grid>
            <FormGroupItem colSpan={2}>{field(`${prefix}First name`, {required: true})}</FormGroupItem>
            <FormGroupItem colSpan={2}>{field(`${prefix}Last name`)}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem colSpan={2}>
                {field(`${prefix}Email`, {info: 'Please enter a valid email address'})}
            </FormGroupItem>
            <FormGroupItem colSpan={2}>{field(`${prefix}Phone`, {info: 'Include country code'})}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem colSpan={4}>
                {field(`${prefix}Address`, {info: 'Street address, city and postal code'})}
            </FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem colSpan={2}>{field(`${prefix}Username`)}</FormGroupItem>
            <FormGroupItem colSpan={2}>
                <Input type="password" label={`${prefix}Password`} value="" onChange={() => false} />
            </FormGroupItem>
        </FormGroupV2>
    </>
);

export const Playground: Story = {
    args: {
        spaces: 'standard',
        marginBottom: 'none',
        legend: 'Contact details',
        preserveSpaces: true,
        children: null,
    },
    render: (args) => <FormLayout {...args}>{contactRows()}</FormLayout>,
};

export const StackedLayouts = {
    render: function Render() {
        const [showLegend, setShowLegend] = React.useState(true);
        const [preserveSpaces, setPreserveSpaces] = React.useState(true);
        const [spaces, setSpaces] = React.useState<Spaces>('standard');
        const [marginBottom, setMarginBottom] = React.useState<MarginBottom>('none');

        return (
            <>
                <OptionsPanel>
                    <CheckGroup orientation="vertical">
                        <Checkbox label={{text: 'Show legend'}} checked={showLegend} onChange={setShowLegend} />
                        <Checkbox
                            label={{text: 'Preserve spaces'}}
                            checked={preserveSpaces}
                            onChange={setPreserveSpaces}
                        />
                    </CheckGroup>
                    <div>
                        <FormLabel text="Spacing" />
                        <RadioGroup
                            value={spaces}
                            options={[
                                {label: 'Compact', value: 'compact'},
                                {label: 'Standard', value: 'standard'},
                                {label: 'Relaxed', value: 'relaxed'},
                            ]}
                            onChange={(value) => setSpaces(value as Spaces)}
                        />
                    </div>
                    <div>
                        <FormLabel text="Margin bottom" />
                        <RadioGroup
                            value={marginBottom}
                            options={[
                                {label: 'None', value: 'none'},
                                {label: 'Spaces', value: 'spaces'},
                            ]}
                            onChange={(value) => setMarginBottom(value as MarginBottom)}
                        />
                    </div>
                </OptionsPanel>
                <FormFrame>
                    <FormLayout
                        spaces={spaces}
                        marginBottom={marginBottom}
                        legend={showLegend ? 'Form layout example' : undefined}
                        preserveSpaces={preserveSpaces}
                    >
                        {contactRows()}
                    </FormLayout>
                    <FormLayout spaces={spaces} marginBottom={marginBottom} preserveSpaces={preserveSpaces}>
                        {contactRows('New: ')}
                    </FormLayout>
                </FormFrame>
            </>
        );
    },
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        controls: {disable: true},
        docs: {
            source: {
                language: 'tsx',
                code: `
<FormLayout spaces="standard" marginBottom="spaces" legend="Form layout example" preserveSpaces>
    <FormGroupV2 grid>
        <FormGroupItem colSpan={2}>
            <Input type="text" label="First name" required value={firstName} onChange={setFirstName} />
        </FormGroupItem>
        <FormGroupItem colSpan={2}>
            <Input type="text" label="Last name" value={lastName} onChange={setLastName} />
        </FormGroupItem>
    </FormGroupV2>
    {/* more rows */}
</FormLayout>
<FormLayout spaces="standard" marginBottom="spaces" preserveSpaces>
    <FormGroupV2 grid>
        <FormGroupItem colSpan={2}>
            <Input type="text" label="New: First name" required value={newFirstName} onChange={setNewFirstName} />
        </FormGroupItem>
        <FormGroupItem colSpan={2}>
            <Input type="text" label="New: Last name" value={newLastName} onChange={setNewLastName} />
        </FormGroupItem>
    </FormGroupV2>
    {/* more rows */}
</FormLayout>`.trim(),
            },
            description: {
                story:
                    'Two `FormLayout`s, one under the other. With `marginBottom="none"` the second starts right ' +
                    'under the first. `marginBottom="spaces"` adds the row gap between them, so they read as one ' +
                    'form. Change the settings to see how each option affects the rows.',
            },
        },
    },
} satisfies RenderStory;

export const GridColumns = {
    render: () => (
        <FormLayout>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={1}>{field('1 column')}</FormGroupItem>
                <FormGroupItem colSpan={1}>{field('1 column')}</FormGroupItem>
                <FormGroupItem colSpan={1}>{field('1 column')}</FormGroupItem>
                <FormGroupItem colSpan={1}>{field('1 column')}</FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={2}>{field('2 columns')}</FormGroupItem>
                <FormGroupItem colSpan={2}>{field('2 columns')}</FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={3}>{field('3 columns')}</FormGroupItem>
                <FormGroupItem colSpan={1}>{field('1 column')}</FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={4}>{field('4 columns (full width)')}</FormGroupItem>
            </FormGroupV2>
        </FormLayout>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'With `grid`, a row has 4 columns. `colSpan` on `FormGroupItem` sets how many an item takes.',
            },
        },
    },
} satisfies RenderStory;

export const FlexRow = {
    render: () => (
        <FormLayout>
            <FormGroupV2>
                <FormGroupItem>{field('Shares the row')}</FormGroupItem>
                <FormGroupItem>{field('Shares the row')}</FormGroupItem>
                <FormGroupItem>{field('Shares the row')}</FormGroupItem>
            </FormGroupV2>
            <FormGroupV2>
                <FormGroupItem>{field('Takes the rest')}</FormGroupItem>
                <FormGroupItem autoWidth>
                    <ButtonGroup>
                        <Button text="Cancel" type="tertiary" onClick={() => false} />
                        <Button text="Apply" type="primary" onClick={() => false} />
                    </ButtonGroup>
                </FormGroupItem>
            </FormGroupV2>
        </FormLayout>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Without `grid`, items share the row equally. `autoWidth` sizes an item to its content, for ' +
                    'example a button group.',
            },
        },
    },
} satisfies RenderStory;

export const RowLabel = {
    render: function Render() {
        const [showRowLabel, setShowRowLabel] = React.useState(true);
        const [options, setOptions] = React.useState({first: true, second: false, third: false});

        return (
            <>
                <OptionsPanel>
                    <Checkbox label={{text: 'Show row label'}} checked={showRowLabel} onChange={setShowRowLabel} />
                </OptionsPanel>
                <FormFrame>
                    <FormLayout preserveSpaces>
                        <FormGroupV2 grid>
                            <FormGroupItem colSpan={2}>{field('Name')}</FormGroupItem>
                            <FormGroupItem colSpan={2}>{field('Email')}</FormGroupItem>
                        </FormGroupV2>
                        <FormGroupV2 grid rowLabel={showRowLabel ? 'Preferences' : undefined}>
                            <FormGroupItem colSpan={4}>
                                <CheckGroup>
                                    <Checkbox
                                        label={{text: 'Option 1'}}
                                        checked={options.first}
                                        onChange={(first) => setOptions({...options, first})}
                                    />
                                    <Checkbox
                                        label={{text: 'Option 2'}}
                                        checked={options.second}
                                        onChange={(second) => setOptions({...options, second})}
                                    />
                                    <Checkbox
                                        label={{text: 'Option 3'}}
                                        checked={options.third}
                                        onChange={(third) => setOptions({...options, third})}
                                    />
                                </CheckGroup>
                            </FormGroupItem>
                        </FormGroupV2>
                        <FormGroupV2 grid>
                            <FormGroupItem colSpan={4}>{field('Additional information')}</FormGroupItem>
                        </FormGroupV2>
                    </FormLayout>
                </FormFrame>
            </>
        );
    },
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        controls: {disable: true},
        docs: {
            source: {
                language: 'tsx',
                code: `
<FormGroupV2 grid rowLabel="Preferences">
    <FormGroupItem colSpan={4}>
        <CheckGroup>
            <Checkbox label={{text: 'Option 1'}} checked={options.first} onChange={setFirst} />
            <Checkbox label={{text: 'Option 2'}} checked={options.second} onChange={setSecond} />
            <Checkbox label={{text: 'Option 3'}} checked={options.third} onChange={setThird} />
        </CheckGroup>
    </FormGroupItem>
</FormGroupV2>`.trim(),
            },
            description: {
                story: '`rowLabel` labels a whole row, for example a group of checkboxes.',
            },
        },
    },
} satisfies RenderStory;

export const Spacing = {
    render: () => (
        <>
            {(['compact', 'standard', 'relaxed'] as const).map((spaces) => (
                <FormLayout key={spaces} spaces={spaces}>
                    <FormGroupV2 grid>
                        <FormGroupItem colSpan={2}>{field('First name')}</FormGroupItem>
                        <FormGroupItem colSpan={2}>{field('Last name')}</FormGroupItem>
                    </FormGroupV2>
                    <FormGroupV2 grid>
                        <FormGroupItem colSpan={4}>{field('Email')}</FormGroupItem>
                    </FormGroupV2>
                </FormLayout>
            ))}
        </>
    ),
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg d-flex flex-col gap-3 sd-stories-items-stretch',
        storyItemWrapper: 'surface-color-muted border-light radius-lg p-4',
        storyItemLabels: ['spaces="compact"', 'spaces="standard"', 'spaces="relaxed"'],
        controls: {disable: true},
        docs: {description: {story: '`spaces` sets the gap between rows.'}},
    },
} satisfies RenderStory;

interface ILanguage {
    name: string;
}

const languages: Array<{value: ILanguage}> = [
    {value: {name: 'Norwegian'}},
    {value: {name: 'Suomi'}},
    {value: {name: 'English'}},
];

export const CompleteExample = {
    render: () => (
        <FormLayout preserveSpaces legend="User registration">
            <FormGroupV2 grid>
                <FormGroupItem colSpan={2}>{field('First name', {required: true})}</FormGroupItem>
                <FormGroupItem colSpan={2}>{field('Last name')}</FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={4}>{field('Email')}</FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={2}>
                    <Input
                        type="password"
                        label="Password"
                        required
                        info="Password must be at least 8 characters"
                        value=""
                        onChange={() => false}
                    />
                </FormGroupItem>
                <FormGroupItem colSpan={2}>
                    <Input type="password" label="Confirm password" required value="" onChange={() => false} />
                </FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 grid>
                <FormGroupItem colSpan={4}>
                    <TreeSelect<ILanguage>
                        kind="synchronous"
                        label="Languages"
                        placeholder="Add languages"
                        value={[]}
                        getOptions={() => languages}
                        getId={(item) => item.name}
                        getLabel={(item) => item.name}
                        allowMultiple
                        sortable
                        onChange={() => false}
                    />
                </FormGroupItem>
            </FormGroupV2>
            <FormGroupV2 rowLabel="Additional fields">
                <FormGroupItem>{field('Field name', {labelHidden: true, placeholder: 'Field name'})}</FormGroupItem>
                <FormGroupItem autoWidth>
                    <Button
                        text="Add field"
                        icon="plus-large"
                        iconOnly
                        tooltip="Add field"
                        type="tertiary"
                        onClick={() => false}
                    />
                </FormGroupItem>
            </FormGroupV2>
        </FormLayout>
    ),
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Grid rows, a flex row with an auto-width button, a legend and `rowLabel` in one form.',
            },
        },
    },
} satisfies RenderStory;

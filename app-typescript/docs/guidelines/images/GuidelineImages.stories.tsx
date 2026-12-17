import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {
    Badge,
    Button,
    ButtonGroup,
    CheckGroup,
    Checkbox,
    ContentDivider,
    DatePicker,
    Input,
    Modal,
    Option,
    RadioGroup,
    SearchBar,
    Select,
    SubNav,
    Switch,
    SwitchGroup,
    TimePicker,
    TreeSelect,
} from '../../../index';
import {FormGroupItem, FormGroupV2, FormLayout} from '../../../components/Form';
import {Shot} from './Shot';

// Sources for the screenshots on the design guideline pages. Each story renders one image at
// half its pixel size; the images are captured from these stories at 2x.
const meta = {
    title: 'Design guidelines/Image sources',
    parameters: {layout: 'fullscreen', controls: {disable: true}},
} satisfies Meta;

export default meta;
type Story = StoryObj;

const noop = () => false;

// FIELDS ------------------------------------------------------------------------------------------

type InputProps = Partial<Omit<React.ComponentProps<typeof Input>, 'type' | 'value' | 'onChange'>>;

const text = (label: string, value: string, props: InputProps = {}) => (
    <Input type="text" label={label} value={value} onChange={noop} {...(props as {})} />
);

const select = (label: string, value: string, props: {required?: boolean; inlineLabel?: boolean} = {}) => (
    <Select label={label} value={value} onChange={noop} {...props}>
        <Option value={value}>{value}</Option>
    </Select>
);

interface ITag {
    name: string;
}

const tags = (label: string, names: Array<string>, props: {required?: boolean; clearable?: boolean} = {}) => (
    <TreeSelect<ITag>
        kind="synchronous"
        label={label}
        value={names.map((name) => ({name}))}
        getOptions={() => names.map((name) => ({value: {name}}))}
        getId={(item) => item.name}
        getLabel={(item) => item.name}
        onChange={noop}
        allowMultiple
        {...props}
    />
);

interface IRated {
    name: string;
    badge: React.ReactNode;
}

const rated = (label: string, item: IRated, props: {required?: boolean} = {}) => (
    <TreeSelect<IRated>
        kind="synchronous"
        label={label}
        value={[item]}
        getOptions={() => [{value: item}]}
        getId={(option) => option.name}
        getLabel={(option) => option.name}
        valueTemplate={(option) => (
            <span className="d-flex items-center gap-1">
                {option.badge}
                {option.name}
            </span>
        )}
        onChange={noop}
        {...props}
    />
);

const MEDIUM: IRated = {name: 'Medium', badge: <Badge type="warning" shape="square" text="M" />};
const MAIN_TOPIC: IRated = {name: 'Main topic', badge: <Badge type="alert" text="1" />};

// DIALOGS -----------------------------------------------------------------------------------------

interface IDialogProps {
    title: string;
    size?: 'small' | 'medium';
    closable?: boolean;
    position?: 'center' | 'top';
    children: React.ReactNode;
    footer?: React.ReactNode;
}

const Dialog = ({title, size = 'small', closable = true, position = 'center', children, footer}: IDialogProps) => (
    <Modal
        visible
        size={size}
        position={position}
        className="guideline-shot__dialog"
        headerTemplate={title}
        footerTemplate={footer as JSX.Element | undefined}
        onHide={closable ? noop : undefined}
    >
        {children}
    </Modal>
);

const UNSAVED_TEXT = 'Your changes will be lost if you close now. What would you like to do?';

const unsavedButtons = (order: 'end' | 'start', spaces?: 'no-space') => {
    const buttons = [
        <Button key="cancel" type="tertiary" text="Cancel" onClick={noop} />,
        <Button key="dont-save" type="secondary" text="Don't save" onClick={noop} />,
        <Button key="save" type="primary" text="Save" onClick={noop} />,
    ];

    return (
        <ButtonGroup align={order} spaces={spaces} className="anno-footer">
            {order === 'end' ? buttons : buttons.reverse()}
        </ButtonGroup>
    );
};

export const SimpleDialogStructure: Story = {
    render: () => (
        <Shot size="dialog">
            <Dialog
                title="Dialog header title"
                size="medium"
                footer={
                    <ButtonGroup align="end">
                        <Button type="tertiary" text="Optional action" onClick={noop} />
                        <Button type="secondary" text="Secondary action" onClick={noop} />
                        <Button type="primary" text="Primary action" onClick={noop} />
                    </ButtonGroup>
                }
            >
                Dialog content. Donec id elit non mi porta gravida at eget metus. Cum sociis natoque penatibus et magnis
                dis parturient montes, nascetur ridiculus mus. Maecenas sed diam eget risus varius blandit sit amet non
                magna.
            </Dialog>
        </Shot>
    ),
};

export const DialogDo01: Story = {
    render: () => (
        <Shot size="dialog">
            <Dialog title="You have unsaved changes" footer={unsavedButtons('end')}>
                {UNSAVED_TEXT}
            </Dialog>
        </Shot>
    ),
};

export const DialogDont01: Story = {
    render: () => (
        <Shot size="dialog">
            <Dialog title="You have unsaved changes" footer={unsavedButtons('start')}>
                {UNSAVED_TEXT}
            </Dialog>
        </Shot>
    ),
};

export const DialogDo02: Story = {
    render: () => (
        <Shot
            size="dialog"
            annotations={[
                {kind: 'gap-x', from: '.anno-footer .btn:nth-child(1)', to: '.anno-footer .btn:nth-child(2)'},
                {kind: 'gap-x', from: '.anno-footer .btn:nth-child(2)', to: '.anno-footer .btn:nth-child(3)'},
            ]}
        >
            <Dialog title="You have unsaved changes" footer={unsavedButtons('end')}>
                {UNSAVED_TEXT}
            </Dialog>
        </Shot>
    ),
};

export const DialogDont02: Story = {
    render: () => (
        <Shot size="dialog">
            <Dialog title="You have unsaved changes" footer={unsavedButtons('end', 'no-space')}>
                {UNSAVED_TEXT}
            </Dialog>
        </Shot>
    ),
};

export const DialogDo03: Story = {
    render: () => (
        <Shot size="dialog" fade>
            <Dialog title="You have unsaved changes" position="top" footer={unsavedButtons('end')}>
                {UNSAVED_TEXT}
            </Dialog>
        </Shot>
    ),
};

export const DialogDont03: Story = {
    render: () => (
        <Shot size="dialog" fade>
            <Dialog title="You have unsaved changes" position="top" closable={false} footer={unsavedButtons('end')}>
                {UNSAVED_TEXT}
            </Dialog>
        </Shot>
    ),
};

// CHECKBOX AND RADIO ------------------------------------------------------------------------------

const permissions: Array<[string, boolean]> = [
    ['Desk management', false],
    ['Desk routing', true],
    ['Dictionaries management', false],
    ['Task management', true],
];

const frequencies = [
    {label: 'Every day', value: 'day'},
    {label: 'Every week', value: 'week'},
    {label: 'Every two weeks', value: 'two-weeks'},
    {label: 'Every month', value: 'month'},
];

export const CheckboxDo01: Story = {
    render: () => (
        <Shot size="choice">
            <CheckGroup orientation="vertical">
                {permissions.map(([label, checked]) => (
                    <Checkbox key={label} label={{text: label}} checked={checked} onChange={noop} />
                ))}
            </CheckGroup>
        </Shot>
    ),
};

export const RadioDont02: Story = {
    render: () => (
        <Shot size="choice">
            <div className="guideline-shot__apart">
                <RadioGroup
                    value="day"
                    options={frequencies}
                    labelSide="start"
                    orientation="vertical"
                    onChange={noop}
                />
            </div>
        </Shot>
    ),
};

export const RadioDont03: Story = {
    render: () => (
        <Shot size="choice">
            <RadioGroup value="week" options={frequencies} labelSide="start" orientation="vertical" onChange={noop} />
        </Shot>
    ),
};

export const CheckboxCaution: Story = {
    render: () => (
        <Shot size="choice-wide">
            <div className="d-flex flex-col gap-1">
                <CheckGroup orientation="horizontal">
                    <Checkbox label={{text: 'Desk management'}} checked onChange={noop} />
                    <Checkbox label={{text: 'Desk routing'}} checked={false} onChange={noop} />
                </CheckGroup>
                <CheckGroup orientation="horizontal">
                    <Checkbox label={{text: 'Dictionaries management'}} checked={false} onChange={noop} />
                    <Checkbox label={{text: 'Incoming stage'}} checked onChange={noop} />
                </CheckGroup>
            </div>
        </Shot>
    ),
};

// SWITCH ------------------------------------------------------------------------------------------

const stages: Array<[string, boolean]> = [
    ['Global read', false],
    ['Local read only', true],
    ['Working stage', false],
    ['Incoming stage', true],
];

const switches = (side?: 'left', items = stages) =>
    items.map(([label, value]) => <Switch key={label} label={{content: label, side}} value={value} onChange={noop} />);

export const SwitchDo01: Story = {
    render: () => (
        <Shot size="choice">
            <SwitchGroup>{switches()}</SwitchGroup>
        </Shot>
    ),
};

export const SwitchCaution: Story = {
    render: () => (
        <Shot size="choice">
            <div className="guideline-shot__apart">
                <SwitchGroup>{switches('left')}</SwitchGroup>
            </div>
        </Shot>
    ),
};

export const SwitchDont01: Story = {
    render: () => (
        <Shot size="choice">
            <SwitchGroup>{switches('left')}</SwitchGroup>
        </Shot>
    ),
};

export const SwitchDont02: Story = {
    render: () => (
        <Shot size="choice">
            <div className="d-flex flex-col gap-1">
                <SwitchGroup orientation="horizontal">
                    {switches(undefined, [
                        ['Global read', true],
                        ['Local read only', false],
                    ])}
                </SwitchGroup>
                <SwitchGroup orientation="horizontal">
                    {switches(undefined, [
                        ['Working stage', false],
                        ['Incoming stage', true],
                    ])}
                </SwitchGroup>
            </div>
        </Shot>
    ),
};

// FORMS: LAYOUT AND SPACING -----------------------------------------------------------------------

const alignmentRow = (misaligned: boolean) => (
    <FormLayout>
        <FormGroupV2 className="guideline-shot__thirds">
            <FormGroupItem className="anno-name">
                {text('Name', 'Lipsum', {required: true, maxLength: 12})}
            </FormGroupItem>
            <FormGroupItem className="anno-code">
                {text('X code', '0234', {required: true, maxLength: 12, info: 'Digits only'})}
            </FormGroupItem>
            <FormGroupItem className={misaligned ? 'anno-priority mt-2' : 'anno-priority'}>
                {rated('Priority', MEDIUM)}
            </FormGroupItem>
        </FormGroupV2>
    </FormLayout>
);

const INPUT_BOX = '.anno-name .sd-input__input';

export const FormDo01: Story = {
    render: () => (
        <Shot
            size="form"
            annotations={[
                {kind: 'gap-x', from: '.anno-name', to: '.anno-code'},
                {kind: 'gap-x', from: '.anno-code', to: '.anno-priority'},
                {kind: 'edge-h', of: INPUT_BOX, side: 'top'},
                {kind: 'edge-h', of: INPUT_BOX, side: 'bottom'},
            ]}
        >
            {alignmentRow(false)}
        </Shot>
    ),
};

export const FormDont01: Story = {
    render: () => (
        <Shot
            size="form"
            annotations={[
                {kind: 'edge-h', of: INPUT_BOX, side: 'top'},
                {kind: 'edge-h', of: INPUT_BOX, side: 'bottom'},
            ]}
        >
            {alignmentRow(true)}
        </Shot>
    ),
};

const planningForm = (crammed: boolean) => (
    <FormLayout className={crammed ? 'gap-0' : undefined}>
        <FormGroupV2 grid className="anno-row-1">
            <FormGroupItem>
                {text('Slugline', 'Adipiscing Euismod Slug', {
                    required: true,
                    maxLength: 30,
                    info: 'Curabitur blandit',
                })}
            </FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid className="anno-row-2">
            <FormGroupItem>
                {text('Name', 'Cras mattis consectetur purus sit amet fermentum', {
                    required: true,
                    maxLength: 64,
                    info: 'Define a unique name',
                })}
            </FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid className="anno-row-3">
            <FormGroupItem>{tags('Languages', ['English', 'German'], {required: true})}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid className="anno-row-4">
            <FormGroupItem colSpan={2}>
                <DatePicker
                    label="Planning date"
                    dateFormat="DD.MM.YYYY"
                    value={new Date(2025, 8, 22)}
                    onChange={noop}
                />
            </FormGroupItem>
            <FormGroupItem colSpan={2}>
                <TimePicker label="Time" value="12:00" onChange={noop} />
            </FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid className="anno-row-5">
            <FormGroupItem>{tags('Calendars', ['Sports', 'Entertainment'], {clearable: true})}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid className={crammed ? 'anno-row-6 mt-4' : 'anno-row-6'}>
            <FormGroupItem colSpan={2}>{select('Genre', 'Article (news)')}</FormGroupItem>
            <FormGroupItem colSpan={2}>{select('Media type', 'None')}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid className={crammed ? 'anno-row-7 mt-3' : 'anno-row-7'}>
            <FormGroupItem colSpan={2}>{rated('Urgency', MAIN_TOPIC, {required: true})}</FormGroupItem>
            <FormGroupItem colSpan={2}>{rated('Priority', MEDIUM)}</FormGroupItem>
        </FormGroupV2>
    </FormLayout>
);

export const FormDo02: Story = {
    render: () => (
        <Shot
            size="form"
            annotations={[1, 2, 3, 4, 5, 6].map((row) => ({
                kind: 'gap-y' as const,
                from: `.anno-row-${row}`,
                to: `.anno-row-${row + 1}`,
            }))}
        >
            {planningForm(false)}
        </Shot>
    ),
};

export const FormDont02: Story = {
    render: () => <Shot size="form">{planningForm(true)}</Shot>,
};

// FORMS: ORGANISING FIELDS ------------------------------------------------------------------------

const widthRow = (start: React.ReactNode, end: React.ReactNode, row: number, basis?: 'narrow' | 'wide' | 'half') => (
    <FormGroupV2 grid={basis == null}>
        <FormGroupItem
            colSpan={basis == null ? 2 : undefined}
            className={basis == null ? `anno-start-${row}` : `anno-start-${row} guideline-shot__basis-${basis}`}
        >
            {start}
        </FormGroupItem>
        <FormGroupItem colSpan={basis == null ? 2 : undefined} className={`anno-end-${row}`}>
            {end}
        </FormGroupItem>
    </FormGroupV2>
);

const widthForm = (varied: boolean) => (
    <FormLayout>
        {widthRow(
            text('Slugline', 'Lipsum', {required: true}),
            text('Headline', 'Ultricies Vulputate Cursus', {required: true}),
            1,
            varied ? 'narrow' : undefined,
        )}
        {widthRow(text('Unique name', 'Lipsum'), select('Priority', 'Medium'), 2, varied ? 'wide' : undefined)}
        {widthRow(
            select('Creator', 'Max Mustermann'),
            select('Provider', 'Canadian Press'),
            3,
            varied ? 'half' : undefined,
        )}
        {widthRow(select('From desk', ''), select('To desk', ''), 4)}
    </FormLayout>
);

export const FormDo03: Story = {
    render: () => (
        <Shot
            size="form"
            annotations={[
                {kind: 'edge-v', of: '.anno-start-1'},
                {kind: 'edge-v', of: '.anno-end-1'},
            ]}
        >
            {widthForm(false)}
        </Shot>
    ),
};

export const FormDont03: Story = {
    render: () => (
        <Shot
            size="form"
            annotations={[
                {kind: 'edge-v', of: '.anno-start-1'},
                {kind: 'path', of: ['.anno-end-1', '.anno-end-2', '.anno-end-3', '.anno-end-4']},
            ]}
        >
            {widthForm(true)}
        </Shot>
    ),
};

const nameRow = (
    <FormGroupV2 grid>
        <FormGroupItem colSpan={2}>{text('First name', 'Max', {required: true})}</FormGroupItem>
        <FormGroupItem colSpan={2}>{text('Last name', 'Mustermann', {required: true})}</FormGroupItem>
    </FormGroupV2>
);

const emailRow = (
    <FormGroupV2 grid>
        <FormGroupItem>{text('Email', 'max.mustermann@sourcefabric.org', {required: true})}</FormGroupItem>
    </FormGroupV2>
);

const authorRows = (
    <>
        <FormGroupV2 grid>
            <FormGroupItem colSpan={2}>{select('Default desk', 'News')}</FormGroupItem>
            <FormGroupItem colSpan={2}>{text('Sign-off', 'MaM')}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem colSpan={2}>{text('Job title', '')}</FormGroupItem>
            <FormGroupItem colSpan={2}>{text('Byline', '')}</FormGroupItem>
        </FormGroupV2>
    </>
);

export const FormDo04: Story = {
    render: () => (
        <Shot size="form">
            <div className="d-flex flex-col gap-4">
                <div>
                    <ContentDivider align="left" margin="medium" className="mt-0">
                        Personal information
                    </ContentDivider>
                    <FormLayout>
                        {nameRow}
                        {emailRow}
                    </FormLayout>
                </div>
                <div>
                    <ContentDivider align="left" margin="medium">
                        Author info
                    </ContentDivider>
                    <FormLayout>{authorRows}</FormLayout>
                </div>
            </div>
        </Shot>
    ),
};

export const FormDont04: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout>
                {nameRow}
                {authorRows}
                {emailRow}
            </FormLayout>
        </Shot>
    ),
};

// FORMS: LABELS ------------------------------------------------------------------------------------

export const FormDo05: Story = {
    render: () => (
        <Shot size="form">
            <SearchBar placeholder="Search articles" boxed onSubmit={noop} />
        </Shot>
    ),
};

export const FormDont05: Story = {
    render: () => <Shot size="form">{text('Name', '', {labelHidden: true, placeholder: 'Name'})}</Shot>,
};

export const FormDo06: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout>
                <FormGroupV2 grid>
                    <FormGroupItem>
                        {text('Email address', 'max.mustermann@sourcefabric.org', {
                            info: 'This email address will be used for notifications',
                        })}
                    </FormGroupItem>
                </FormGroupV2>
                <FormGroupV2 grid>
                    <FormGroupItem>
                        {text('Project name', 'My New Project', {info: "This will be your project's display name."})}
                    </FormGroupItem>
                </FormGroupV2>
            </FormLayout>
        </Shot>
    ),
};

export const FormDont06: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout>
                <FormGroupV2 grid>
                    <FormGroupItem>
                        {text(
                            'Enter your email address that will be used for notifications',
                            'max.mustermann@sourcefabric.org',
                        )}
                    </FormGroupItem>
                </FormGroupV2>
                <FormGroupV2 grid>
                    <FormGroupItem>{text('Name of the project you want to create', 'My New Project')}</FormGroupItem>
                </FormGroupV2>
            </FormLayout>
        </Shot>
    ),
};

export const FormDo07: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout>{emailRow}</FormLayout>
        </Shot>
    ),
};

export const FormDo08: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout>
                <FormGroupV2 grid>
                    <FormGroupItem>{text('First name', 'Max', {required: true})}</FormGroupItem>
                </FormGroupV2>
                <FormGroupV2 grid>
                    <FormGroupItem>{text('Last name', 'Mustermann', {required: true})}</FormGroupItem>
                </FormGroupV2>
                {emailRow}
            </FormLayout>
        </Shot>
    ),
};

export const FormDo09: Story = {
    render: () => (
        <Shot size="form">
            <SubNav color="subdued">
                <div className="d-flex items-center gap-3 px-2 flex-1 guideline-shot__natural-labels">
                    <div className="flex-shrink-0">{select('Status', 'Active', {inlineLabel: true})}</div>
                    <div className="d-flex items-center gap-3 ms-auto">
                        <div className="flex-shrink-0">{select('Page size', '25', {inlineLabel: true})}</div>
                        <span className="italic text-color-muted whitespace-nowrap">1-5 of 5</span>
                    </div>
                </div>
            </SubNav>
        </Shot>
    ),
};

export const FormDont08: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout className="guideline-shot__natural-labels">
                <FormGroupV2 grid>
                    <FormGroupItem>{text('First name', 'Max', {inlineLabel: true})}</FormGroupItem>
                </FormGroupV2>
                <FormGroupV2 grid>
                    <FormGroupItem>{text('Last name', 'Mustermann', {inlineLabel: true})}</FormGroupItem>
                </FormGroupV2>
                <FormGroupV2 grid>
                    <FormGroupItem>
                        {text('Email', 'max.mustermann@sourcefabric.org', {inlineLabel: true})}
                    </FormGroupItem>
                </FormGroupV2>
            </FormLayout>
        </Shot>
    ),
};

// FORMS: ERRORS ------------------------------------------------------------------------------------

export const FormDo10: Story = {
    render: () => (
        <Shot size="form">
            <FormLayout>
                <FormGroupV2 grid>
                    <FormGroupItem>{text('Username', 'Max', {required: true})}</FormGroupItem>
                </FormGroupV2>
                <FormGroupV2 grid>
                    <FormGroupItem>
                        <Input
                            type="password"
                            label="Password"
                            value="secret"
                            required
                            error="Password must be at least 8 characters long"
                            onChange={noop}
                        />
                    </FormGroupItem>
                </FormGroupV2>
            </FormLayout>
        </Shot>
    ),
};

const errorForm = (emailError: string) => (
    <FormLayout>
        <FormGroupV2 grid>
            <FormGroupItem>{text('First name', 'Max', {required: true})}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem>{text('Last name', 'Mustermann', {required: true})}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem>{text('Email', '', {required: true, error: emailError})}</FormGroupItem>
        </FormGroupV2>
    </FormLayout>
);

export const FormDo11: Story = {
    render: () => <Shot size="form">{errorForm('Email address is required')}</Shot>,
};

export const FormDont11: Story = {
    render: () => <Shot size="form">{errorForm('Invalid input')}</Shot>,
};

const LAST_NAME_ERROR = 'Last name is a required field';
const EMAIL_ERROR = 'Invalid email format. Please use the format: name@example.com';

const placementForm = (inline: boolean) => (
    <FormLayout>
        <FormGroupV2 grid>
            <FormGroupItem>{text('First name', 'Max', {required: true})}</FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem>
                {text('Last name', '', inline ? {required: true, error: LAST_NAME_ERROR} : {required: true})}
            </FormGroupItem>
        </FormGroupV2>
        <FormGroupV2 grid>
            <FormGroupItem>
                {text(
                    'Email',
                    'max.mustermann@sourcefabric',
                    inline ? {required: true, error: EMAIL_ERROR} : {required: true},
                )}
            </FormGroupItem>
        </FormGroupV2>
    </FormLayout>
);

export const FormDo12: Story = {
    render: () => <Shot size="form">{placementForm(true)}</Shot>,
};

export const FormDont12: Story = {
    render: () => (
        <Shot size="form">
            <ul className="guideline-shot__error-list text-color-alert mb-2">
                <li>{LAST_NAME_ERROR}</li>
                <li>{EMAIL_ERROR}</li>
            </ul>
            {placementForm(false)}
        </Shot>
    ),
};

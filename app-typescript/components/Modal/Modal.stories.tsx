import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {useArgs} from 'storybook/preview-api';
import {Modal} from './Modal';
import {Button} from '../Button';
import {ButtonGroup} from '../ButtonGroup';

const meta = {
    title: 'Components/Basic Components/Modal',
    component: Modal,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Dialog over the page. Shown while `visible` is true; passing `onHide` adds a close button ' +
                    'and lets Escape close it.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        visible: {control: 'boolean'},
        headerTemplate: {control: 'text', description: 'Header content: text or JSX.'},
        footerTemplate: {control: false, description: 'Footer content, usually a `ButtonGroup`.'},
        size: {
            control: 'select',
            options: [undefined, 'small', 'medium', 'large', 'x-large'],
            description: 'Fixed width. Without it the modal adapts to its content.',
        },
        position: {
            control: 'select',
            options: [
                'center',
                'top',
                'bottom',
                'left',
                'right',
                'top-left',
                'top-right',
                'bottom-left',
                'bottom-right',
            ],
            table: {defaultValue: {summary: 'center'}},
        },
        contentBg: {
            control: 'select',
            options: ['default', 'medium', 'dark'],
            description: 'Background of the content area.',
            table: {defaultValue: {summary: 'default'}},
        },
        contentPadding: {
            control: 'select',
            options: ['none', 'small', 'medium', 'large'],
            table: {defaultValue: {summary: 'small'}},
        },
        theme: {
            control: 'select',
            options: [undefined, 'dark'],
            description: 'Forces the dark theme on the modal.',
        },
        maximized: {control: 'boolean', description: 'Fills the viewport.'},
        maximizable: {control: 'boolean', description: 'Adds a button to toggle full-viewport size.'},
        closeOnEscape: {control: 'boolean', table: {defaultValue: {summary: 'true'}}},
        id: {control: 'text'},
        className: {control: 'text'},
        onShow: {description: 'Called once the modal is shown.'},
        onHide: {description: 'Called when the modal asks to close. Set `visible` to false in it.'},
    },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        headerTemplate: 'Modal header',
        visible: false,
        size: 'small',
    },
    render: function Render(args) {
        const [, updateArgs] = useArgs();

        return (
            <>
                <Button text="Open modal" onClick={() => updateArgs({visible: true})} />
                <Modal {...args} onHide={() => updateArgs({visible: false})}>
                    <p>This is some content inside the modal.</p>
                </Modal>
            </>
        );
    },
};

export const Sizes = {
    render: function Render() {
        const [open, setOpen] = React.useState<string | null>(null);

        return (
            <>
                <Button text="No size" onClick={() => setOpen('auto')} />
                <Button text="Small" onClick={() => setOpen('small')} />
                <Button text="Medium" onClick={() => setOpen('medium')} />
                <Button text="Large" onClick={() => setOpen('large')} />
                <Button text="X-large" onClick={() => setOpen('x-large')} />
                <Modal headerTemplate="No size" visible={open === 'auto'} onHide={() => setOpen(null)}>
                    <p>This modal has no fixed size. It adapts to its content.</p>
                </Modal>
                <Modal headerTemplate="Small" size="small" visible={open === 'small'} onHide={() => setOpen(null)}>
                    <p>Content</p>
                </Modal>
                <Modal headerTemplate="Medium" size="medium" visible={open === 'medium'} onHide={() => setOpen(null)}>
                    <p>Content</p>
                </Modal>
                <Modal headerTemplate="Large" size="large" visible={open === 'large'} onHide={() => setOpen(null)}>
                    <p>Content</p>
                </Modal>
                <Modal
                    headerTemplate="X-large"
                    size="x-large"
                    visible={open === 'x-large'}
                    onHide={() => setOpen(null)}
                >
                    <p>Content</p>
                </Modal>
            </>
        );
    },
    parameters: {
        storyWrapper: 'd-flex gap-1',
        controls: {disable: true},
    },
} satisfies RenderStory;

export const WithFooter = {
    render: function Render() {
        const [visible, setVisible] = React.useState(false);

        return (
            <>
                <Button text="Open modal" onClick={() => setVisible(true)} />
                <Modal
                    headerTemplate="Modal with footer"
                    footerTemplate={
                        <ButtonGroup align="end">
                            <Button text="Cancel" onClick={() => setVisible(false)} />
                            <Button text="Save" type="primary" onClick={() => setVisible(false)} />
                        </ButtonGroup>
                    }
                    size="medium"
                    maximizable
                    visible={visible}
                    onHide={() => setVisible(false)}
                >
                    <p>The footer holds the actions. The button next to close toggles full size.</p>
                </Modal>
            </>
        );
    },
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

export const MaximizedDark = {
    render: function Render() {
        const [visible, setVisible] = React.useState(false);

        return (
            <>
                <Button text="Open modal" onClick={() => setVisible(true)} />
                <Modal
                    headerTemplate="Maximized modal"
                    theme="dark"
                    maximized
                    visible={visible}
                    onHide={() => setVisible(false)}
                >
                    <p>Fills the viewport and forces the dark theme.</p>
                </Modal>
            </>
        );
    },
    parameters: {controls: {disable: true}},
} satisfies RenderStory;

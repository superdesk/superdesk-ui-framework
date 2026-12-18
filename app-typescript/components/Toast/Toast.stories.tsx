import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {toasted} from './Toast';
import {Button} from '../Button';
import {HeadingText} from '../HeadingText';

// `toasted` is called, not rendered, so each story spells out its calls as the code snippet.
const meta = {
    title: 'Components/Basic Components/Toast',
    parameters: {
        layout: 'centered',
        storyWrapper: 'd-flex flex-wrap gap-1',
        controls: {disable: true},
        docs: {
            description: {
                component:
                    'Short notification shown over the page. Call `toasted.notify(message, options)`; it returns ' +
                    'an id that `toasted.close(id)` takes. Without a `duration` the toast stays until closed.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const source = (code: string) => ({docs: {source: {code, language: 'tsx', type: 'code'}}});

export const Playground: Story = {
    render: () => <Button text="Show toast" onClick={() => toasted.notify("I'm a tasty default Toast message!", {})} />,
    parameters: source(`toasted.notify("I'm a tasty default Toast message!", {});`),
};

export const Position: Story = {
    render: () => (
        <>
            <Button text="Top" onClick={() => toasted.notify('Position top', {position: 'top'})} />
            <Button text="Top left" onClick={() => toasted.notify('Position top-left', {position: 'top-left'})} />
            <Button text="Top right" onClick={() => toasted.notify('Position top-right', {position: 'top-right'})} />
            <Button text="Bottom" onClick={() => toasted.notify('Position bottom', {position: 'bottom'})} />
            <Button
                text="Bottom left"
                onClick={() => toasted.notify('Position bottom-left', {position: 'bottom-left'})}
            />
            <Button
                text="Bottom right"
                onClick={() => toasted.notify('Position bottom-right', {position: 'bottom-right'})}
            />
        </>
    ),
    parameters: source(
        [
            "toasted.notify('Position top', {position: 'top'});",
            "toasted.notify('Position top-left', {position: 'top-left'});",
            "toasted.notify('Position top-right', {position: 'top-right'});",
            "toasted.notify('Position bottom', {position: 'bottom'});",
            "toasted.notify('Position bottom-left', {position: 'bottom-left'});",
            "toasted.notify('Position bottom-right', {position: 'bottom-right'});",
        ].join('\n'),
    ),
};

export const Duration: Story = {
    render: () => (
        <>
            <Button
                text="Close after 3s"
                onClick={() => toasted.notify('Curabitur blandit tempus porttitor.', {duration: 3000})}
            />
            <Button text="Stay open" onClick={() => toasted.notify('Curabitur blandit tempus porttitor.', {})} />
        </>
    ),
    parameters: source(
        [
            '// Closes after 3 seconds',
            "toasted.notify('Curabitur blandit tempus porttitor.', {duration: 3000});",
            '',
            '// Stays until closed',
            "toasted.notify('Curabitur blandit tempus porttitor.', {});",
        ].join('\n'),
    ),
};

export const TypeAndIcon: Story = {
    render: () => (
        <>
            <Button
                text="Success"
                onClick={() => toasted.notify('Your changes were saved.', {type: 'success', icon: 'ok'})}
            />
            <Button
                text="Primary"
                onClick={() => toasted.notify('A new version is available.', {type: 'primary', icon: 'info-sign'})}
            />
            <Button
                text="Alert"
                onClick={() =>
                    toasted.notify('Danger! Condimentum ridiculus ultricies ornare mollis.', {
                        type: 'alert',
                        icon: 'exclamation-sign',
                    })
                }
            />
        </>
    ),
    parameters: source(
        [
            "toasted.notify('Your changes were saved.', {type: 'success', icon: 'ok'});",
            "toasted.notify('A new version is available.', {type: 'primary', icon: 'info-sign'});",
            "toasted.notify('Danger! Condimentum ridiculus ultricies ornare mollis.', {",
            "    type: 'alert',",
            "    icon: 'exclamation-sign',",
            '});',
        ].join('\n'),
    ),
};

export const FixedWidth: Story = {
    render: () => (
        <>
            {(['fixed-s', 'fixed-m', 'fixed-l', 'fixed-xl'] as const).map((size) => (
                <Button
                    key={size}
                    text={size}
                    onClick={() =>
                        toasted.notify('Et harum quidem rerum facilis est et expedita distinctio.', {
                            position: 'top-left',
                            size,
                        })
                    }
                />
            ))}
        </>
    ),
    parameters: source(
        [
            "toasted.notify('Et harum quidem rerum facilis est et expedita distinctio.', {",
            "    position: 'top-left',",
            "    size: 'fixed-m', // 'fixed-s' | 'fixed-m' | 'fixed-l' | 'fixed-xl'",
            '});',
        ].join('\n'),
    ),
};

const exportMessage = 'The story was sent to all 12 subscribers.';

export const WithHeading: Story = {
    render: () => (
        <>
            <Button
                text="Heading"
                onClick={() =>
                    toasted.notify(<HeadingText heading="Export finished" text={exportMessage} />, {
                        type: 'primary',
                        icon: 'info-sign',
                    })
                }
            />
            <Button
                text="Heading and time"
                onClick={() =>
                    toasted.notify(
                        <HeadingText heading="Export finished" text={exportMessage} timestamp={new Date()} />,
                        {type: 'primary', icon: 'info-sign'},
                    )
                }
            />
        </>
    ),
    parameters: {
        docs: {
            ...source(
                [
                    'toasted.notify(',
                    '    <HeadingText',
                    '        heading="Export finished"',
                    `        text="${exportMessage}"`,
                    '        timestamp={new Date()} // optional, shown in the local date and time format',
                    '    />,',
                    "    {type: 'primary', icon: 'info-sign'},",
                    ');',
                ].join('\n'),
            ).docs,
            description: {
                story: 'Pass a `HeadingText` as the message for a heading above the text, optionally with a time.',
            },
        },
    },
};

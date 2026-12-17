import React from 'react';
import type {Decorator, Preview} from '@storybook/react-webpack5';
import {addons} from 'storybook/preview-api';
import {GLOBALS_UPDATED, SET_GLOBALS} from 'storybook/internal/core-events';

// Import your existing styles
import '../app/styles/app.scss';
import '../app/styles/_stories.scss';

const THEMES = [
    {value: 'light-ui', icon: 'sun', title: 'Light'},
    {value: 'dark-ui', icon: 'moon', title: 'Dark'},
];

const applyTheme = (theme: string | undefined) => {
    document.documentElement.setAttribute('data-theme', theme ?? THEMES[0].value);
};

const withTheme = (StoryFn: () => unknown, context: {globals: {theme?: string}}) => {
    applyTheme(context.globals.theme);

    return StoryFn();
};

// MDX pages without stories never run the decorator, so the theme also follows the toolbar directly.
const onGlobals = ({globals}: {globals: {theme?: string}}) => applyTheme(globals.theme);

addons.getChannel().on(SET_GLOBALS, onGlobals);
addons.getChannel().on(GLOBALS_UPDATED, onGlobals);

// Layout for multi-example stories, kept out of the code snippet:
// `storyWrapper` wraps the whole story, e.g. 'd-flex gap-2';
// `storyItemWrapper` wraps each example of a fragment, e.g. a frame per example;
// `storyItemLabels` puts a caption above each example of a fragment, in order.
const withStoryWrapper: Decorator = (StoryFn, context) => {
    const {storyWrapper, storyItemWrapper, storyItemLabels} = context.parameters as {
        storyWrapper?: string;
        storyItemWrapper?: string;
        storyItemLabels?: Array<string>;
    };
    let story: React.ReactNode = StoryFn();

    // StoryFn() returns the story as an opaque element, so read its examples from the
    // story function itself. StoryFn() still runs above, which keeps the code snippet.
    if (storyItemWrapper != null || storyItemLabels != null) {
        const examples = context.originalStoryFn(context.args, context);

        if (React.isValidElement(examples) && examples.type === React.Fragment) {
            story = React.Children.map((examples.props as {children?: React.ReactNode}).children, (child, i) => {
                const example =
                    storyItemWrapper == null ? child : React.createElement('div', {className: storyItemWrapper}, child);
                const label = storyItemLabels?.[i];

                return label == null
                    ? example
                    : React.createElement(
                          'div',
                          {className: 'sd-stories-item'},
                          React.createElement('span', {className: 'sd-stories-item-label'}, label),
                          example,
                      );
            });
        }
    }

    return storyWrapper == null
        ? React.createElement(React.Fragment, null, story)
        : React.createElement('div', {className: storyWrapper}, story);
};

const isImplicitAction = (value: unknown): boolean =>
    typeof value === 'function' && (value as {implicit?: boolean}).implicit === true;

// The snippet is built with `useBooleanShorthandSyntax: false`, so `false` props show up;
// the shorthand would drop them. Put `true` props back in their short form.
const shortenTrueProps = (code: string): string => code.replace(/(^|\s)([A-Za-z_][\w-]*)=\{true\}/gm, '$1$2');

// Stories return the component JSX, often several examples in a fragment.
// Show them without the fragment so the snippet is copyable as is.
const unwrapFragment = (source: string): string => {
    const code = shortenTrueProps(source);
    const trimmed = code.trim();

    if (!trimmed.startsWith('<>') || !trimmed.endsWith('</>')) {
        return code;
    }

    const lines = trimmed
        .slice(2, -3)
        .split('\n')
        .filter((line, i, all) => {
            const isEdge = i === 0 || i === all.length - 1;

            return !(isEdge && line.trim() === '');
        });
    const indent = Math.min(...lines.filter((line) => line.trim() !== '').map((line) => line.search(/\S/)));

    return lines.map((line) => line.slice(indent)).join('\n');
};

const preview: Preview = {
    globalTypes: {
        theme: {
            description: 'UI theme',
            toolbar: {
                title: 'Theme',
                icon: 'paintbrush',
                items: THEMES,
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: {
        theme: THEMES[0].value,
    },
    decorators: [withStoryWrapper, withTheme],
    parameters: {
        options: {
            storySort: {
                order: [
                    'Foundations',
                    [
                        'Utilities',
                        [
                            'Border',
                            'Border radius',
                            'Display',
                            'Flex and grid',
                            'Inset',
                            'Object fit',
                            'Object position',
                            'Opacity',
                            'Overflow',
                            'Position',
                            'Shadow',
                            'Spacing',
                            'Text',
                            'Text color',
                            'Surface color',
                            'Extended color palette',
                            'Max height',
                        ],
                    ],
                    'Design guidelines',
                    [
                        'Components',
                        ['Buttons', 'Icon buttons', 'Modals and dialogs', 'Forms', 'Checkbox and radio', 'Switch'],
                        'Layout',
                        ['Layout principles', 'Application structure'],
                        'Image sources',
                    ],
                    'Components',
                    [
                        'Basic Components',
                        [
                            'Alert',
                            'Badge',
                            'Button',
                            'ButtonGroup',
                            'IconV2',
                            [
                                'Docs',
                                'Playground',
                                'Sizes',
                                'Color Inheritance',
                                'Icon Browser',
                                'Icon Workflow',
                                'Sandbox',
                            ],
                            'IconButton',
                            'IconLabel',
                            'Label',
                            'StateLabel',
                        ],
                        'Form Components',
                        'Layout',
                        'Containers',
                        'Lists',
                        'Navigation',
                        'Menus and Overlays',
                        'Text',
                        'Composite Components',
                        'Helpers',
                    ],
                    'Patterns',
                    'Demos',
                ],
            },
        },
        // Control which props get action logs
        actions: {
            argTypesRegex: '^on[A-Z].*',
        },

        // Shows table of contents right column
        docs: {
            toc: true,
            // Show the JSX the story renders, not the story's source.
            source: {
                type: 'dynamic',
                transform: unwrapFragment,
            },
        },

        // Keep props in the order the story writes them, and leave out the handlers
        // `argTypesRegex` adds on its own: the story never passed them.
        jsx: {
            sortProps: false,
            useBooleanShorthandSyntax: false,
            filterProps: (value: unknown) => value !== undefined && !isImplicitAction(value),
        },

        // Control input types
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },

        backgrounds: {disable: true},

        // Layout options
        layout: 'centered',
    },
};

export default preview;

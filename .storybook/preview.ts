import React from 'react';
import type {Decorator, Preview} from '@storybook/react-webpack5';

// Import your existing styles
import '../app/styles/app.scss';
import '../app/styles/_stories.scss';

const THEMES = [
    {value: 'light-ui', icon: 'sun', title: 'Light'},
    {value: 'dark-ui', icon: 'moon', title: 'Dark'},
];

const withTheme = (StoryFn: () => unknown, context: {globals: {theme?: string}}) => {
    const theme = context.globals.theme ?? THEMES[0].value;

    document.documentElement.setAttribute('data-theme', theme);

    return StoryFn();
};

// Layout for multi-example stories, kept out of the code snippet:
// `storyWrapper` wraps the whole story, e.g. 'd-flex gap-2';
// `storyItemWrapper` wraps each example of a fragment, e.g. a frame per example.
const withStoryWrapper: Decorator = (StoryFn, context) => {
    const {storyWrapper, storyItemWrapper} = context.parameters as {storyWrapper?: string; storyItemWrapper?: string};
    let story: React.ReactNode = StoryFn();

    // StoryFn() returns the story as an opaque element, so read its examples from the
    // story function itself. StoryFn() still runs above, which keeps the code snippet.
    if (storyItemWrapper != null) {
        const examples = context.originalStoryFn(context.args, context);

        if (React.isValidElement(examples) && examples.type === React.Fragment) {
            story = React.Children.map((examples.props as {children?: React.ReactNode}).children, (child) =>
                React.createElement('div', {className: storyItemWrapper}, child),
            );
        }
    }

    return storyWrapper == null
        ? React.createElement(React.Fragment, null, story)
        : React.createElement('div', {className: storyWrapper}, story);
};

const isImplicitAction = (value: unknown): boolean =>
    typeof value === 'function' && (value as {implicit?: boolean}).implicit === true;

// Stories return the component JSX, often several examples in a fragment.
// Show them without the fragment so the snippet is copyable as is.
const unwrapFragment = (code: string): string => {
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
                    'Text',
                    'Components',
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

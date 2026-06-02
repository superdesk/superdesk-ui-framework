import type {Preview} from '@storybook/react-webpack5';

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
    decorators: [withTheme],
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

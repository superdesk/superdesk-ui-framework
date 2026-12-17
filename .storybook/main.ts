import type {StorybookConfig} from '@storybook/react-webpack5';

const config: StorybookConfig = {
    stories: ['../app-typescript/**/*.mdx', '../app-typescript/**/*.stories.@(ts|tsx)'],

    addons: ['@storybook/addon-webpack5-compiler-babel', '@storybook/addon-a11y', '@storybook/addon-docs'],

    framework: '@storybook/react-webpack5',

    // Brand logo for manager.ts.
    staticDirs: [{from: './assets', to: '/assets'}],

    typescript: {
        check: false, // We already check with tsc in lint
        reactDocgen: 'react-docgen-typescript',
        reactDocgenTypescriptOptions: {
            shouldExtractLiteralValuesFromEnum: true,
            compilerOptions: {
                allowSyntheticDefaultImports: true,
                esModuleInterop: true,
            },
            propFilter: (prop) => {
                // Filter out node_modules props
                if (prop.parent) {
                    return !prop.parent.fileName.includes('node_modules');
                }
                return true;
            },
        },
    },

    webpackFinal: async (config) => {
        // Add SCSS support
        config.module?.rules?.push({
            test: /\.scss$/,
            use: ['style-loader', 'css-loader', 'sass-loader'],
        });

        // Storybook's built-in rule handles all SVGs as asset/resource (URL).
        // Exclude the sandbox folder from it so our rule below can load them as raw strings.
        const sandboxPattern = /icons-sandbox/;
        config.module?.rules?.forEach((rule) => {
            if (!rule || typeof rule !== 'object' || Array.isArray(rule)) return;
            const r = rule as Record<string, unknown>;
            if (r['test'] instanceof RegExp && (r['test'] as RegExp).test('file.svg')) {
                const existing = r['exclude'];
                r['exclude'] = existing == null ? sandboxPattern : [existing, sandboxPattern].flat();
            }
        });

        // Load sandbox SVGs as raw strings so the sandbox story can render them inline
        config.module?.rules?.push({
            test: /icons-sandbox[\\/][^/\\]+\.svg$/,
            type: 'asset/source',
        });

        return config;
    },
};

export default config;

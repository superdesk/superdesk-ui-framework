import {addons} from 'storybook/manager-api';
import {create} from 'storybook/theming';

// The manager follows the OS colour scheme, as it does without a theme.
const base = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const theme = create({
    base,
    brandTitle:
        '<span class="storybook-brand">' +
        '<img class="storybook-brand__logo" src="assets/sd-ui-framework-logo.svg" alt="" />' +
        'Superdesk UI Framework' +
        '</span>',
    brandUrl: './',
    brandTarget: '_self',
});

// Background for the sticky search box (manager-head.html).
document.documentElement.style.setProperty('--sb-app-bg', theme.appBg ?? 'transparent');

addons.setConfig({theme});

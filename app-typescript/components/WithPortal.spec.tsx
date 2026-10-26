import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {WithPortal} from './WithPortal';

describe('WithPortal', () => {
    let wrapper: ReactWrapper | null = null;
    let host: HTMLDivElement | null = null;

    function openPortal(hostTheme?: string): HTMLElement {
        host = document.createElement('div');

        if (hostTheme != null) {
            host.setAttribute('data-theme', hostTheme);
        }

        document.body.appendChild(host);

        wrapper = mount(
            <WithPortal active={false} data-test-id="with-portal-spec">
                <span>content</span>
            </WithPortal>,
            {attachTo: host},
        );

        // The theme is read on mount, so the portal opens afterwards, as it does in use.
        wrapper.setProps({active: true});

        const portal = document.querySelector<HTMLElement>('[data-test-id="with-portal-spec"]');

        assert.ok(portal);

        return portal;
    }

    afterEach(() => {
        wrapper?.unmount();
        host?.remove();
        document.body.removeAttribute('data-theme');
        wrapper = null;
        host = null;
    });

    it('leaves a theme set on body to the page, so a later switch reaches the portal', () => {
        document.body.setAttribute('data-theme', 'dark-ui');

        const portal = openPortal();

        assert.strictEqual(portal.getAttribute('data-theme'), null);
    });

    it('copies a nested theme scope onto the portal', () => {
        document.body.setAttribute('data-theme', 'dark-ui');

        const portal = openPortal('light-ui');

        assert.strictEqual(portal.getAttribute('data-theme'), 'light-ui');
    });
});

import React from 'react';
import {Controls, Description, Primary, Title} from '@storybook/addon-docs/blocks';
import {Alert} from '../app-typescript/components/Alert';

/**
 * Docs page for the dropdown, menu, select and popover components that are planned to be merged.
 * They keep a Playground only, so the page has no Stories block.
 */
export const ConsolidationDocsPage = () => (
    <>
        <Title />
        <Alert type="warning" style="filled" icon="warning-sign">
            <strong>Planned for consolidation.</strong> This component will be merged with the other dropdown, menu,
            select and popover components into a smaller set. Existing uses keep working, but don&apos;t add new ones
            until the replacement is ready.
        </Alert>
        <Description />
        <Primary />
        <Controls />
    </>
);
